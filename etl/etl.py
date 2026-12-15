"""ETL dashboard Olist: membaca CSV hasil pemodelan (star schema), menghitung KPI
dan agregasi, lalu menulis JSON siap pakai ke folder data/.
Dashboard (D3) hanya membaca JSON ini, tidak menghitung apa pun dari data mentah.

Pemakaian:  python etl.py --raw ../Dataset --out ../data
"""
import argparse, json, math
from pathlib import Path
import pandas as pd

DT = '%d/%m/%Y %H:%M:%S'
PERIOD = ('2017-01', '2018-08')   # periode analisis (B3 poin 3)
PEAK = ('2017-11', '2018-03')     # periode puncak
MIN_ORDERS, LATE_LIMIT = 30, 0.20 # definisi penjual berkinerja buruk
MIN_CAT = 300                     # minimal pesanan per kategori


def log(msg):
    print('[ETL]', msg)


def read(raw):
    o = pd.read_csv(raw / 'fact_order.csv', decimal=',')
    it = pd.read_csv(raw / 'fact_order_item.csv', decimal=',')
    pr = pd.read_csv(raw / 'dim_product.csv')
    rg = pd.read_csv(raw / 'dim_region.csv')
    se = pd.read_csv(raw / 'dim_sellers.csv')
    for c in ['order_purchase_timestamp', 'order_delivered_carrier_date',
              'order_delivered_customer_date', 'order_estimated_delivery_date']:
        o[c] = pd.to_datetime(o[c], format=DT, errors='coerce')
    for c in ['shipping_limit_date', 'order_delivered_carrier_date']:
        it[c] = pd.to_datetime(it[c], format=DT, errors='coerce')
    log(f'baca: orders={len(o)}, items={len(it)}, produk={len(pr)}, penjual={len(se)}')
    return o, it, pr, rg, se


def prepare(o, it):
    o = o.copy()
    o['ym'] = o.order_purchase_timestamp.dt.strftime('%Y-%m')
    n0 = len(o)
    o = o[(o.ym >= PERIOD[0]) & (o.ym <= PERIOD[1])]
    log(f'filter periode {PERIOD[0]}..{PERIOD[1]}: {n0} -> {len(o)} pesanan')
    d = o[(o.order_status == 'delivered') & o.order_delivered_customer_date.notna()].copy()
    log(f'hanya delivered dan punya tanggal diterima: {len(d)} pesanan')
    d['ontime'] = d.order_delivered_customer_date <= d.order_estimated_delivery_date
    d['dur'] = (d.order_delivered_customer_date - d.order_purchase_timestamp).dt.total_seconds() / 86400
    d['low'] = d.review_score.le(2)
    d['peak'] = (d.ym >= PEAK[0]) & (d.ym <= PEAK[1])
    log(f'review kosong: {d.review_score.isna().sum()} ({d.review_score.isna().mean():.1%}), dikeluarkan dari KPI review')
    it = it[it.order_id.isin(d.order_id)].copy()
    it['cl'] = it.order_delivered_carrier_date > it.shipping_limit_date
    # uji fan-out: jumlah pesanan unik tidak boleh berubah setelah gabung item
    assert it.order_id.nunique() <= len(d), 'fan-out terdeteksi'
    co = it.groupby('order_id').cl.any().rename('carlate').reset_index()
    d = d.merge(co, on='order_id', how='left')
    assert len(d) == d.order_id.nunique(), 'fan-out setelah join carrier'
    dc = d[d.carlate.notna() & d.order_delivered_carrier_date.notna()]
    return d, it, dc


def context(o):
    """Konteks pendukung (B3): jumlah pesanan dan GMV bulanan, di luar canceled/unavailable. Bukan KPI."""
    o = o.copy()
    o['ym'] = o.order_purchase_timestamp.dt.strftime('%Y-%m')
    o = o[(o.ym >= PERIOD[0]) & (o.ym <= PERIOD[1]) & ~o.order_status.isin(['canceled', 'unavailable'])]
    g = o.groupby('ym').agg(n=('order_id', 'size'), gmv=('order_gmv', 'sum'))
    return [[k, int(v.n), v.gmv] for k, v in g.iterrows()]


def bad_sellers(d, it):
    x = it.drop_duplicates(['order_id', 'seller_id']).merge(d[['order_id', 'ontime']], on='order_id')
    g = x.groupby('seller_id').ontime.agg(n='size', late=lambda s: 1 - s.mean())
    g = g[g.n >= MIN_ORDERS]
    return [int((g.late > LATE_LIMIT).sum()), len(g)]


def build(d, it, dc, pr, rg, se, ctx):
    r = d[d.review_score.notna()]
    pk = lambda df: df[df.peak]
    out = {}
    out['kpi'] = {
        'otd': [d.ontime.mean() * 100, pk(d).ontime.mean() * 100],
        'low': [r.low.mean() * 100, pk(r).low.mean() * 100],
        'dur': [d.dur.mean(), pk(d).dur.mean()],
        'car': [(1 - dc.carlate.mean()) * 100, (1 - pk(dc).carlate.mean()) * 100],
        'bad': [bad_sellers(d, it), bad_sellers(pk(d), it)],
        'orders': len(d)}
    m = d.groupby('ym').agg(n=('ontime', 'size'), otd=('ontime', 'mean'), dur=('dur', 'mean'))
    m['low'] = r.groupby('ym').low.mean()
    m['car'] = 1 - dc.groupby('ym').carlate.mean()
    out['monthly'] = [[k, int(v.n), v.otd * 100, v.dur, v.low * 100, v.car * 100] for k, v in m.iterrows()]
    out['context'] = ctx
    s = d.groupby('customer_state').agg(n=('ontime', 'size'), late=('ontime', lambda x: (1 - x.mean()) * 100),
                                         dur=('dur', 'mean')).reset_index()
    sp = d.groupby(['customer_state', 'peak']).agg(late=('ontime', lambda x: (1 - x.mean()) * 100),
                                                   dur=('dur', 'mean')).unstack()
    sp.columns = [f"{a}_{'p' if b else 'o'}" for a, b in sp.columns]
    s = s.merge(sp.reset_index(), on='customer_state', how='left')
    s = s.merge(rg, left_on='customer_state', right_on='state_code', how='left')
    log(f'match rate wilayah: {s.region.notna().mean():.0%}')
    out['state'] = [[a.customer_state, a.region, int(a.n), a.late, a.dur, a.late_p, a.late_o, a.dur_p, a.dur_o]
                    for a in s.itertuples()]
    h = d.groupby(['customer_state', 'ym']).agg(n=('ontime', 'size'), late=('ontime', lambda x: (1 - x.mean()) * 100),
                                                 dur=('dur', 'mean')).reset_index()
    h = h[h.n >= 10]  # sel dengan <10 pesanan tidak ditampilkan (terlalu noisy)
    out['heat'] = [[a.customer_state, a.ym, int(a.n), a.late, a.dur] for a in h.itertuples()]
    dist = r.assign(late=~r.ontime).groupby('late').review_score.value_counts(normalize=True).unstack()
    out['review_dist'] = {'ontime': [dist.loc[False, i] * 100 for i in range(1, 6)],
                          'late': [dist.loc[True, i] * 100 for i in range(1, 6)]}
    fi = it.drop_duplicates(['order_id', 'product_id']).merge(
        pr[['product_id', 'product_category_name_en']], on='product_id', how='left')
    log(f'match rate produk: {fi.product_category_name_en.notna().mean():.1%}')
    fi = fi.merge(r[['order_id', 'low', 'ontime']], on='order_id').drop_duplicates('order_id')
    c = fi.groupby('product_category_name_en').apply(lambda g: pd.Series({
        'n': len(g), 'low': g.low.mean() * 100,
        'lowl': g[~g.ontime].low.mean() * 100, 'lowo': g[g.ontime].low.mean() * 100,
        'sl': g[g.low & ~g.ontime].shape[0] / max(g.low.sum(), 1) * 100,
        'nl': int((~g.ontime).sum())})).reset_index()
    c = c[c.n >= MIN_CAT].sort_values('low', ascending=False).head(10)
    out['category'] = [[a.product_category_name_en, int(a.n), a.low, a.lowo, a.lowl, a.sl, int(a.nl)] for a in c.itertuples()]
    x = it.drop_duplicates(['order_id', 'seller_id']).merge(d[['order_id', 'ontime']], on='order_id') \
          .merge(dc[['order_id', 'carlate']], on='order_id', how='left')
    g = x.groupby('seller_id').agg(n=('ontime', 'size'), late=('ontime', lambda s: (1 - s.mean()) * 100),
                                   car=('carlate', lambda s: s.mean() * 100)).reset_index()
    g = g[g.n >= MIN_ORDERS].merge(se[['seller_id', 'seller_state']], on='seller_id', how='left')
    out['sellers'] = [[a.seller_id[:6], int(a.n), a.late, a.car, a.seller_state] for a in g.itertuples()]
    w = g.sort_values('late', ascending=False).head(8)
    out['worst_sellers'] = [[a.seller_id[:6], a.seller_state, int(a.n), a.late, a.car] for a in w.itertuples()]
    return out


def clean(v):
    """Bulatkan angka dan ubah NaN menjadi null agar JSON valid."""
    if isinstance(v, dict):
        return {k: clean(x) for k, x in v.items()}
    if isinstance(v, (list, tuple)):
        return [clean(x) for x in v]
    if hasattr(v, 'item'):
        v = v.item()
    if isinstance(v, float):
        return None if math.isnan(v) else round(v, 2)
    return v


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--raw', default='../Dataset')
    ap.add_argument('--out', default='../data')
    a = ap.parse_args()
    out_dir = Path(a.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    o, it, pr, rg, se = read(Path(a.raw))
    d, it, dc = prepare(o, it)
    for name, val in build(d, it, dc, pr, rg, se, context(o)).items():
        p = out_dir / f'{name}.json'
        p.write_text(json.dumps(clean(val), separators=(',', ':')), encoding='utf-8')
        log(f'tulis {p} ({p.stat().st_size / 1024:.1f} KB)')


if __name__ == '__main__':
    main()
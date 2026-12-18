# BI-Kelompok-B7

## Identitas Kelompok

| Anggota | Peran utama | Nama lengkap | NIM | Peran pendukung |
|---|---|---|---|---|
| Anggota 1 | Business Analyst dan Ketua Proyek | Alya Auralia | 10241008 | |
| Anggota 2 | Data Engineer dan Data Modeler | Wahyu Ramadan | 10241074 | |
| Anggota 3 | Dashboard Developer | Adelia Isra Ekaputri | 10241004 | |
| Anggota 4 | UX Designer dan Penguji Kegunaan | Muhammad Zaldy Syah Firaz | 10241054 | |

## Deskripsi Proyek

Dashboard Business Intelligence (BI) interaktif untuk menganalisis kinerja pengiriman, kepuasan pelanggan, dan kinerja penjual pada marketplace Olist. Proyek ini menggunakan dataset *Brazilian E-Commerce Public Dataset by Olist* pada periode Januari 2017 sampai Agustus 2018 (pesanan berstatus `delivered` yang memiliki tanggal diterima valid).

## KPI yang Ditampilkan

1. K1 - On-Time Delivery Rate
2. K2 - Proporsi Review Rendah (skor 1-2)
3. K3 - Rata-rata Durasi Pengiriman
4. K4 - Serah ke Kurir Tepat Waktu
5. K5 - Penjual Berkinerja Buruk
6. Konteks pendukung: tren jumlah pesanan dan GMV bulanan (tanpa target)

## Teknologi

- HTML5, CSS3, JavaScript native
- D3.js v7
- Python untuk proses ETL dan persiapan data

## Struktur Repositori

- `Dataset/` - dataset mentah Olist dari Kaggle
- `etl/` - skrip Python untuk pembersihan, penggabungan, dan agregasi data
- `data/` - data hasil olahan yang dipakai dashboard
- `js/` - modul JavaScript dashboard (data, helper, KPI, heatmap, review, goals, konteks, main)
- `index.html` - halaman utama dashboard
- `style.css` - tata letak dan tampilan
- `README.md` - dokumentasi proyek

## Cara Menjalankan Dashboard

1. Clone repositori:
   ```bash
   git clone https://github.com/AdeliaIsraE/BI-Kelompok-B7.git
   cd BI-Kelompok-B7

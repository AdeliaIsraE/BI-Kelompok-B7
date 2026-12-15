const SOURCES = {
  kpi: "kpi",
  month: "monthly",
  state: "state",
  dist: "review_dist",
  cat: "category",
  sell: "sellers",
  worst: "worst_sellers",
  heat: "heat",
  ctx: "context",
};

async function init() {
  try {
    const keys = Object.keys(SOURCES);
    const files = await Promise.all(
      keys.map((k) => d3.json(`data/${SOURCES[k]}.json`)),
    );
    D = Object.fromEntries(keys.map((k, i) => [k, files[i]]));
    K = D.kpi;

    AppState.data = D;
  } catch (err) {
    document
      .querySelector("main")
      .insertAdjacentHTML(
        "afterbegin",
        '<div class="card" role="alert" style="margin-bottom:14px"><b>Data tidak dapat dimuat.</b> Buka dashboard lewat server lokal (misalnya ekstensi Live Server di VS Code, atau jalankan <code>python -m http.server</code> di folder ini), bukan dengan klik dua kali file index.html.</div>',
      );
    console.error(err);
    return;
  }

  // Render awal
  renderKpi();
  renderGoals();
  renderContext();
  renderHeat();
  renderTrend();
  renderState();
  renderReview();
  renderCategory();
  renderSeller();
  renderTable();

  // Nyalakan Filter Dropdown
  initFilters();

  // Listener: Setiap filter digeser, render ulang grafik yang butuh update
  AppState.subscribe((filters) => {
    renderState();
    renderHeat();
    renderCategory();
    renderReview();
    renderSeller();
    renderTable();
    renderTrend();
  });
}

init();

// Tujuan strategis (B4) : baseline -> target, langsung dari KPI
function renderGoals() {
  const B = K.bad;
  const g = [
    [
      "T1",
      "Ketepatan pengiriman saat puncak",
      "On-time delivery rate",
      n1(K.otd[1]) + "%",
      "≥ 92%",
      n1(92 - K.otd[1]) + " poin lagi",
      "12 bulan",
      K.otd[1] >= 92,
    ],
    [
      "T2",
      "Review skor 1–2 lebih rendah",
      "Proporsi review rendah",
      n1(K.low[0]) + "%",
      "≤ 10%",
      n1(K.low[0] - 10) + " poin lagi",
      "12 bulan",
      K.low[0] <= 10,
    ],
    [
      "T3",
      "Penjual berkinerja buruk berkurang",
      "Penjual berkinerja buruk",
      B[0][0] + " penjual",
      "≤ 10 penjual",
      B[0][0] - 10 + " penjual lagi",
      "6 bulan",
      B[0][0] <= 10,
    ],
  ];
  d3.select("#goals")
    .selectAll("div")
    .data(g)
    .join("div")
    .attr("class", "card goal")
    .html(
      (d) =>
        `<div class="tag"><b>${d[0]}</b> · ${d[6]} · KPI: ${d[2]}</div><h2>${d[1]}</h2><div class="gl"><span class="bad">${d[3]}</span><i>→</i><span>${d[4]}</span></div><div class="tag">Selisih dari target: <b class="${d[7] ? "" : "bad"}">${d[5]}</b></div>`,
    );
}

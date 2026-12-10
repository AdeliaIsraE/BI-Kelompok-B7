function renderKpi() {
  const B = K.bad;
  const kp = [
    [
      "On-time delivery rate",
      "Hasil",
      K.otd,
      (v) => n1(v) + "%",
      "≥ 92%",
      (v) => v >= 92,
      "Persen pesanan diterima pelanggan ≤ tanggal estimasi."
    ],
    [
      "Proporsi review rendah",
      "Hasil",
      K.low,
      (v) => n1(v) + "%",
      "≤ 10%",
      (v) => v <= 10,
      "Persen pesanan ber-review yang diberi skor 1 atau 2."
    ],
    [
      "Rata-rata durasi pengiriman",
      "Pendorong",
      K.dur,
      (v) => n1(v) + " hari",
      "≤ 12,5 hari",
      (v) => v <= 12.5,
      "Lama waktu dari pesanan dibuat sampai diterima pelanggan."
    ],
    [
      "Serah ke kurir tepat waktu",
      "Pendorong",
      K.car,
      (v) => n1(v) + "%",
      "≥ 91%",
      (v) => v >= 91,
      "Persen pesanan yang diserahkan ke kurir ≤ batas serah (shipping limit)."
    ],
    [
      "Penjual berkinerja buruk",
      "Pendorong",
      [B[0][0], B[1][0]],
      (v) => n0(v) + " penjual",
      "≤ 10 penjual",
      (v) => v <= 10,
      "Jumlah penjual dengan keterlambatan > 20% dan minimal 30 pesanan."
    ],
  ];

  d3.select("#kpis")
    .selectAll("div")
    .data(kp)
    .join("div")
    .attr("class", "card k kpi-card")
    .html(
      (d) =>
        `<div class="lab">${d[0]}</div><div class="tag">KPI ${d[1].toLowerCase()}</div><div class="big">${d[3](d[2][0])}</div><div class="row"><span>Puncak Nov–Mar</span><b class="${d[5](d[2][1]) ? "" : "bad"}">${d[3](d[2][1])}</b></div><div class="row"><span>Target</span><b>${d[4]}</b></div>`,
    )
    // TAMBAHAN INTERAKTIF KPI CARD
    .on("mouseover", function(event, d) {
      d3.select(this).classed("kpi-hover", true);
      showTooltip(event, `<b>${d[0]}</b><br><i style="color:var(--mut); font-size:11px">${d[6]}</i>`);
    })
    .on("mousemove", function(event) {
      // Biar tooltip-nya ngikutin mouse
      d3.select("#tooltip")
        .style("left", (event.pageX + 15) + "px")
        .style("top", (event.pageY - 15) + "px");
    })
    .on("mouseout", function() {
      d3.select(this).classed("kpi-hover", false);
      hideTooltip();
    });
}
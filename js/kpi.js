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
    ],
    [
      "Proporsi review rendah",
      "Hasil",
      K.low,
      (v) => n1(v) + "%",
      "≤ 10%",
      (v) => v <= 10,
    ],
    [
      "Rata-rata durasi pengiriman",
      "Pendorong",
      K.dur,
      (v) => n1(v) + " hari",
      "≤ 12,5 hari",
      (v) => v <= 12.5,
    ],
    [
      "Serah ke kurir tepat waktu",
      "Pendorong",
      K.car,
      (v) => n1(v) + "%",
      "≥ 91%",
      (v) => v >= 91,
    ],
    [
      "Penjual berkinerja buruk",
      "Pendorong",
      [B[0][0], B[1][0]],
      (v) => n0(v) + " penjual",
      "≤ 10 penjual",
      (v) => v <= 10,
    ],
  ];
  d3.select("#kpis")
    .selectAll("div")
    .data(kp)
    .join("div")
    .attr("class", "card k")
    .html(
      (d) =>
        `<div class="lab">${d[0]}</div><div class="tag">KPI ${d[1].toLowerCase()}</div><div class="big">${d[3](d[2][0])}</div><div class="row"><span>Puncak Nov–Mar</span><b class="${d[5](d[2][1]) ? "" : "bad"}">${d[3](d[2][1])}</b></div><div class="row"><span>Target</span><b>${d[4]}</b></div>`,
    );
}

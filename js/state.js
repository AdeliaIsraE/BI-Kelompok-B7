// js/state.js
function renderState() {
  d3.select("#c4").selectAll("*").remove();
  const S = [...D.state].sort((a, b) => b[3] - a[3]),
    nat = 100 - K.otd[0];
  const regs = [...new Set(S.map((d) => d[1]))],
    rc = d3.scaleOrdinal(regs, [
      "var(--r1)",
      "var(--r2)",
      "var(--r3)",
      "var(--r4)",
      "var(--r5)",
    ]);

  d3.select("#regleg")
    .selectAll("span")
    .data(regs)
    .join("span")
    .html((d) => `<i style="background:${rc(d)}"></i>${d}`);

  const w = 560,
    rh = 19,
    h = S.length * rh + 22,
    l = 34,
    s = d3.select("#c4").append("svg").attr("viewBox", `0 0 ${w} ${h}`);
  const x = d3.scaleLinear([0, d3.max(S, (d) => d[3])], [l, w - 46]);

  const activeState = AppState.filters.state;

  s.selectAll("g.bar-group")
    .data(S)
    .join("g")
    .attr("class", "bar-group")
    .attr("transform", (d, i) => `translate(0,${i * rh})`)
    .style("opacity", (d) =>
      activeState === "all" || d[0] === activeState ? 1 : 0.15,
    )
    .style("cursor", "pointer")
    .on("mouseover", function (event, d) {
      d3.select(this).transition().duration(200).style("opacity", 1);
      showTooltip(
        event,
        `<b>${d[0]} (${d[1]})</b><br>Pesanan: ${d[2]}<br>Terlambat: ${n1(d[3])}% (puncak ${n1(d[5])}% · normal ${n1(d[6])}%)<br>Durasi: ${n1(d[4])} hari (puncak ${n1(d[7])} · normal ${n1(d[8])})<br><i style="font-size:10px;color:#aaa">Klik untuk melihat detail (Drill-down)</i>`,
      );
    })
    .on("mouseout", function (event, d) {
      d3.select(this)
        .transition()
        .duration(200)
        .style(
          "opacity",
          activeState === "all" || d[0] === activeState ? 1 : 0.15,
        );
      hideTooltip();
    })
    .on("click", function (event, d) {
      openDrilldown(d); // Panggil Modal Detail
    })
    .call((g) => {
      g.append("text")
        .attr("x", l - 6)
        .attr("y", 13)
        .attr("text-anchor", "end")
        .text((d) => d[0]);
      g.append("rect")
        .attr("x", l)
        .attr("y", 2)
        .attr("height", 14)
        .attr("width", (d) => x(d[3]) - l)
        .attr("rx", 2)
        .style("fill", (d) => rc(d[1]));
      g.append("text")
        .attr("x", (d) => x(d[3]) + 5)
        .attr("y", 13)
        .text((d) => n1(d[3]) + "%");
    });

  s.append("line")
    .attr("x1", x(nat))
    .attr("x2", x(nat))
    .attr("y1", 0)
    .attr("y2", h - 18)
    .style("stroke", "var(--ink)")
    .attr("stroke-dasharray", "4 3");

  s.append("text")
    .attr("x", x(nat) + 4)
    .attr("y", h - 4)
    .text("Nasional " + n1(nat) + "%");
}

// Fungsi buat nampilin Modal Drill-down
function openDrilldown(d) {
  const stateCode = d[0];
  const stateRegion = d[1];
  const totalOrders = d[2];
  const latePct = d[3];

  // Ambil 3 penjual terburuk khusus dari state ini
  const worstSellers = (D.worst || [])
    .filter((s) => s[1] === stateCode)
    .slice(0, 3);

  document.getElementById("modal-title").innerHTML =
    `Detail Wilayah: ${stateCode} (${stateRegion})`;

  let html = `
    <div style="margin-bottom: 16px; padding: 12px; background: #1e1e1e; border-radius: 6px; border: 1px solid #333;">
      <div style="font-size: 12px; color: #aaa;">Total Pesanan Terkirim</div>
      <div style="font-size: 24px; font-weight: bold; color: var(--ok);">${n0(totalOrders)}</div>
      <div style="font-size: 12px; color: #aaa; margin-top: 8px;">Tingkat Keterlambatan</div>
      <div style="font-size: 24px; font-weight: bold; color: var(--bad);">${n1(latePct)}%</div>
    </div>
    <div style="margin-bottom: 16px; font-size: 13px; line-height: 1.7;">
      Terlambat: <b class="bad">${n1(d[5])}%</b> saat puncak vs <b>${n1(d[6])}%</b> di luar puncak<br>
      Durasi: <b class="bad">${n1(d[7])} hari</b> saat puncak vs <b>${n1(d[8])} hari</b> di luar puncak
    </div>
    <h3 style="font-size: 14px; margin-bottom: 8px;">Top 3 Penjual Bermasalah (lokasi penjual) di ${stateCode}</h3>
  `;

  if (worstSellers.length > 0) {
    html += `<ul style="list-style: none; padding: 0; margin: 0;">`;
    worstSellers.forEach((s) => {
      html += `
        <li style="padding: 8px; border-bottom: 1px solid #333; font-size: 13px;">
          <b>${s[0].substring(0, 10)}...</b> 
          <span style="float: right; color: var(--bad);">${n1(s[3])}% telat</span><br>
          <span style="color: #aaa; font-size: 11px;">${s[2]} pesanan</span>
        </li>
      `;
    });
    html += `</ul>`;
  } else {
    html += `<p style="font-size: 13px; color: #aaa; font-style: italic;">Tidak ada data penjual bermasalah di wilayah ini.</p>`;
  }

  document.getElementById("modal-body").innerHTML = html;
  document.getElementById("drilldown-modal").classList.add("active");
}

// Konteks pendukung (B3): volume pesanan dan GMV, bukan KPI, tanpa target
function renderContext() {
  const C = D.ctx;
  function bars(sel, i, fmt) {
    d3.select(sel).selectAll("*").remove();
    const W = 500,
      H = 150,
      m = { l: 44, r: 6, t: 8, b: 22 };
    const s = d3.select(sel).append("svg").attr("viewBox", `0 0 ${W} ${H}`);
    const x = d3
        .scaleBand(
          C.map((d) => d[0]),
          [m.l, W - m.r],
        )
        .padding(0.2),
      y = d3.scaleLinear([0, d3.max(C, (d) => d[i]) * 1.05], [H - m.b, m.t]);
    s.append("g")
      .selectAll("text")
      .data(y.ticks(3))
      .join("text")
      .attr("x", m.l - 6)
      .attr("y", (d) => y(d) + 4)
      .attr("text-anchor", "end")
      .text((d) => fmt(d));
    s.append("g")
      .selectAll("rect")
      .data(C)
      .join("rect")
      .attr("x", (d) => x(d[0]))
      .attr("y", (d) => y(d[i]))
      .attr("width", x.bandwidth())
      .attr("height", (d) => y(0) - y(d[i]))
      .style("fill", (d) =>
        d[0] >= "2017-11" && d[0] <= "2018-03" ? "var(--bad)" : "var(--ok)",
      )
      .on("mouseover", (e, d) =>
        showTooltip(
          e,
          `<b>${d[0]}</b><br>Pesanan: ${n0(d[1])}<br>GMV: R$ ${n0(d[2])}`,
        ),
      )
      .on("mouseout", hideTooltip);
    s.selectAll("text.x")
      .data(C.filter((d, k) => k % 3 == 0))
      .join("text")
      .attr("class", "x")
      .attr("x", (d) => x(d[0]) + x.bandwidth() / 2)
      .attr("y", H - 6)
      .attr("text-anchor", "middle")
      .text((d) => d[0].slice(2).replace("-", "/"));
  }
  bars("#c9", 1, (v) => n0(v));
  bars("#c10", 2, (v) =>
    v >= 1e6 ? n1(v / 1e6) + " jt" : n0(v / 1e3) + " rb",
  );
}

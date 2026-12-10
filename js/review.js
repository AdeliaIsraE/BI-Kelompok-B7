function renderReview() {
  d3.select("#c5").selectAll("*").remove();
  const w = 360,
    h = 190,
    s = d3.select("#c5").append("svg").attr("viewBox", `0 0 ${w} ${h}`),
    k = [1, 2, 3, 4, 5];
  const x0 = d3.scaleBand(k, [24, w - 6]).padding(0.25),
    x1 = d3.scaleBand(["ontime", "late"], [0, x0.bandwidth()]).padding(0.08),
    y = d3.scaleLinear([0, 70], [h - 22, 12]);

  k.forEach((v, i) => {
    ["ontime", "late"].forEach((t) => {
      const val = D.dist[t][i];
      s.append("rect")
        .attr("x", x0(v) + x1(t))
        .attr("y", y(val))
        .attr("width", x1.bandwidth())
        .attr("height", y(0) - y(val))
        .attr("rx", 2)
        .style("fill", t == "late" ? "var(--bad)" : "var(--ok)")
        .style("cursor", "pointer")
        .on("mouseover", function(event) {
          d3.select(this).style("opacity", 0.8);
          showTooltip(event, `<b>Skor ${v}</b><br>${t === 'late' ? 'Terlambat' : 'Tepat Waktu'}: ${n0(val)}%`);
        })
        .on("mouseout", function() {
          d3.select(this).style("opacity", 1);
          hideTooltip();
        });
      s.append("text")
        .attr("x", x0(v) + x1(t) + x1.bandwidth() / 2)
        .attr("y", y(val) - 4)
        .attr("text-anchor", "middle")
        .text(n0(val));
    });
    s.append("text")
      .attr("x", x0(v) + x0.bandwidth() / 2)
      .attr("y", h - 6)
      .attr("text-anchor", "middle")
      .text("Skor " + v);
  });
}
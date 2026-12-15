// P5: tetap tinggi walau tepat waktu (> target 10%) -> kualitas/penjual; selain itu -> logistik
const diag = (d) =>
  d[3] > 10
    ? "Tetap tinggi walau tepat waktu → kontrol kualitas / evaluasi penjual"
    : "Naik karena terlambat → perbaiki logistik";
function renderCategory() {
  d3.select("#c6").selectAll("*").remove();
  const C = D.cat,
    w = 360,
    rh = 24,
    h = C.length * rh + 22,
    l = 118,
    s = d3.select("#c6").append("svg").attr("viewBox", `0 0 ${w} ${h}`),
    x = d3.scaleLinear([0, 80], [l, w - 52]);

  s.append("g")
    .selectAll("text")
    .data([0, 20, 40, 60, 80])
    .join("text")
    .attr("x", x)
    .attr("y", h - 4)
    .attr("text-anchor", "middle")
    .text((d) => d + "%");

  const activeCat = AppState.filters.category;

  const rows = s
    .selectAll("g.r")
    .data(C)
    .join("g")
    .attr("class", "r")
    .attr("transform", (d, i) => `translate(0,${i * rh + 10})`)
    .style("opacity", (d) =>
      activeCat === "all" || d[0] === activeCat ? 1 : 0.2,
    )
    .style("cursor", "pointer")
    .on("mouseover", function (event, d) {
      d3.select(this).transition().duration(200).style("opacity", 1);
      showTooltip(
        event,
        `<b>${d[0].replace(/_/g, " ")}</b><br>Tepat waktu: ${d[3]}%<br>Terlambat: ${d[4]}%<br>Review rendah yang berasal dari pesanan terlambat: ${n0(d[5])}%<br><b>${diag(d)}</b><br><i style="font-size:10px">Klik untuk filter kategori</i>`,
      );
    })
    .on("mouseout", function (event, d) {
      d3.select(this)
        .transition()
        .duration(200)
        .style("opacity", activeCat === "all" || d[0] === activeCat ? 1 : 0.2);
      hideTooltip();
    })
    .on("click", function (event, d) {
      const newCat = activeCat === d[0] ? "all" : d[0];
      AppState.setFilter("category", newCat);
    });

  rows.call((g) => {
    g.append("text")
      .attr("x", l - 8)
      .attr("y", 4)
      .attr("text-anchor", "end")
      .text(
        (d) =>
          d[0].replace(/_/g, " ").substring(0, 15) +
          (d[0].length > 15 ? "..." : ""),
      );
    g.append("line")
      .attr("x1", (d) => x(d[3]))
      .attr("x2", (d) => x(d[4]))
      .style("stroke", "var(--line)")
      .attr("stroke-width", 3);
    g.append("circle")
      .attr("cx", (d) => x(d[3]))
      .attr("r", 5)
      .style("fill", "var(--ok)");
    g.append("text")
      .attr("x", w - 4)
      .attr("y", 4)
      .attr("text-anchor", "end")
      .style("fill", (d) => (d[3] > 10 ? "var(--bad)" : "var(--mut)"))
      .text((d) => (d[3] > 10 ? "kualitas" : "logistik"));
    g.append("circle")
      .attr("cx", (d) => x(d[4]))
      .attr("r", 5)
      .style("fill", "var(--bad)");
  });
}

function renderState() {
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
  {
    const w = 560,
      rh = 19,
      h = S.length * rh + 22,
      l = 34,
      s = d3.select("#c4").append("svg").attr("viewBox", `0 0 ${w} ${h}`);
    const x = d3.scaleLinear([0, d3.max(S, (d) => d[3])], [l, w - 46]);
    s.selectAll("g")
      .data(S)
      .join("g")
      .attr("transform", (d, i) => `translate(0,${i * rh})`)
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
}

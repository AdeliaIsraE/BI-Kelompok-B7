function renderTrend() {
  const M = D.month,
    W = 330,
    H = 210,
    m = { l: 34, r: 8, t: 8, b: 24 };
  function line(sel, i, tgt, fmt, dom) {
    const s = d3.select(sel).append("svg").attr("viewBox", `0 0 ${W} ${H}`);
    const x = d3.scalePoint(
        M.map((d) => d[0]),
        [m.l, W - m.r],
      ),
      y = d3.scaleLinear(dom, [H - m.b, m.t]);
    const pk = M.filter((d) => d[0] >= "2017-11" && d[0] <= "2018-03").map(
      (d) => d[0],
    );
    s.append("rect")
      .attr("x", x(pk[0]) - 5)
      .attr("width", x(pk.at(-1)) - x(pk[0]) + 10)
      .attr("y", m.t)
      .attr("height", H - m.b - m.t)
      .style("fill", "var(--peak)");
    s.append("g")
      .selectAll("g")
      .data(y.ticks(4))
      .join("g")
      .call((g) => {
        g.append("line")
          .attr("x1", m.l)
          .attr("x2", W - m.r)
          .attr("y1", y)
          .attr("y2", y)
          .style("stroke", "var(--line)");
        g.append("text")
          .attr("x", m.l - 6)
          .attr("y", (d) => y(d) + 4)
          .attr("text-anchor", "end")
          .text((d) => fmt(d));
      });
    s.append("line")
      .attr("x1", m.l)
      .attr("x2", W - m.r)
      .attr("y1", y(tgt))
      .attr("y2", y(tgt))
      .style("stroke", "var(--ink)")
      .attr("stroke-dasharray", "4 3");
    s.append("path")
      .datum(M)
      .attr("fill", "none")
      .attr("stroke-width", 2.2)
      .style("stroke", "var(--ok)")
      .attr(
        "d",
        d3
          .line()
          .x((d) => x(d[0]))
          .y((d) => y(d[i])),
      );
    s.selectAll("text.x")
      .data(M.filter((d, k) => k % 3 == 0))
      .join("text")
      .attr("x", (d) => x(d[0]))
      .attr("y", H - 6)
      .attr("text-anchor", "middle")
      .text((d) => d[0].slice(2).replace("-", "/"));
  }
  line("#c1", 2, 92, (v) => v + "%", [75, 100]);
  line("#c2", 4, 10, (v) => v + "%", [0, 25]);
  line("#c3", 3, 12.5, (v) => v, [0, 22]);
}

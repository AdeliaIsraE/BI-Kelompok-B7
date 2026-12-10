function renderSeller() {
  d3.select("#c7").selectAll("*").remove();
  const P = D.sell.filter((d) => d[3] != null && !isNaN(d[3])),
    w = 640,
    h = 380,
    m = { l: 42, r: 12, t: 12, b: 36 },
    s = d3.select("#c7").append("svg").attr("viewBox", `0 0 ${w} ${h}`);
    
  const x = d3.scaleLinear(
      [0, d3.max(P, (d) => d[3]) * 1.05],
      [m.l, w - m.r],
    ),
    y = d3.scaleLinear([0, d3.max(P, (d) => d[2]) * 1.05], [h - m.b, m.t]),
    r = d3.scaleSqrt([30, d3.max(P, (d) => d[1])], [2.5, 12]);

  s.append("g")
    .selectAll("g")
    .data(y.ticks(5))
    .join("g")
    .call((g) => {
      g.append("line")
        .attr("x1", m.l)
        .attr("x2", w - m.r)
        .attr("y1", y)
        .attr("y2", y)
        .style("stroke", "var(--line)");
      g.append("text")
        .attr("x", m.l - 6)
        .attr("y", (d) => y(d) + 4)
        .attr("text-anchor", "end")
        .text((d) => d + "%");
    });
    
  s.append("g")
    .selectAll("text")
    .data(x.ticks(6))
    .join("text")
    .attr("x", x)
    .attr("y", h - 18)
    .attr("text-anchor", "middle")
    .text((d) => d + "%");
    
  s.append("text")
    .attr("x", (m.l + w) / 2)
    .attr("y", h - 2)
    .attr("text-anchor", "middle")
    .text("Pesanan telat diserahkan ke kurir (%)");
    
  s.append("text")
    .attr("transform", `translate(10,${h / 2}) rotate(-90)`)
    .attr("text-anchor", "middle")
    .text("Pesanan telat sampai (%)");
    
  s.append("line")
    .attr("x1", m.l)
    .attr("x2", w - m.r)
    .attr("y1", y(20))
    .attr("y2", y(20))
    .style("stroke", "var(--bad)")
    .attr("stroke-dasharray", "5 3");

  const activeState = AppState.filters.state;
  
  s.selectAll("circle")
    .data(P)
    .join("circle")
    .attr("cx", (d) => x(d[3]))
    .attr("cy", (d) => y(d[2]))
    .attr("r", (d) => r(d[1]))
    .transition().duration(500) // Animasi transisi
    .attr("fill-opacity", d => (activeState === "all" || (d[4] && d[4] === activeState)) ? 0.55 : 0.05)
    .style("fill", (d) => (d[2] > 20 ? "var(--bad)" : "var(--ok)"));
    
  s.selectAll("circle")
    .style("cursor", "pointer")
    .on("mouseover", function(event, d) {
      d3.select(this).transition().duration(200).attr("fill-opacity", 1);
      showTooltip(event, `<b>Penjual: ${d[0].substring(0,8)}...</b><br>Total Pesanan: ${d[1]}<br>Telat Sampai: ${n1(d[2])}%<br>Telat Serah: ${n1(d[3])}%<br>${d[4] ? 'State: '+d[4] : ''}`);
    })
    .on("mouseout", function(event, d) {
      d3.select(this).transition().duration(200).attr("fill-opacity", (activeState === "all" || (d[4] && d[4] === activeState)) ? 0.55 : 0.05);
      hideTooltip();
    });
}
function renderTrend() {
  const M = D.month,
    W = 330,
    H = 210,
    m = { l: 34, r: 8, t: 8, b: 24 };

  function line(sel, i, tgt, fmt, dom) {
    d3.select(sel).selectAll("*").remove();
    const s = d3.select(sel).append("svg").attr("viewBox", `0 0 ${W} ${H}`);
    const x = d3.scalePoint(M.map((d) => d[0]), [m.l, W - m.r]),
      y = d3.scaleLinear(dom, [H - m.b, m.t]);
    const pk = M.filter((d) => d[0] >= "2017-11" && d[0] <= "2018-03").map(
      (d) => d[0],
    );

    // Background Puncak
    s.append("rect")
      .attr("x", x(pk[0]) - 5)
      .attr("width", x(pk.at(-1)) - x(pk[0]) + 10)
      .attr("y", m.t)
      .attr("height", H - m.b - m.t)
      .style("fill", "var(--peak)");

    // Garis Grid Y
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

    // Garis Target
    s.append("line")
      .attr("x1", m.l)
      .attr("x2", W - m.r)
      .attr("y1", y(tgt))
      .attr("y2", y(tgt))
      .style("stroke", "var(--ink)")
      .attr("stroke-dasharray", "4 3");

    // Garis Data Utama
    s.append("path")
      .datum(M)
      .attr("fill", "none")
      .attr("stroke-width", 2.2)
      .style("stroke", "var(--ok)")
      .attr(
        "d",
        d3.line().x((d) => x(d[0])).y((d) => y(d[i])),
      );

    // Titik-Titik (Transparan)
    s.append("g")
      .selectAll("circle")
      .data(M)
      .join("circle")
      .attr("cx", d => x(d[0]))
      .attr("cy", d => y(d[i]))
      .attr("r", 4)
      .attr("fill", "transparent");

    // --- FITUR CROSSHAIR INTERAKTIF ---
    const focus = s.append("g").style("display", "none");
    
    focus.append("line")
      .attr("class", "x-hover-line")
      .attr("y1", m.t)
      .attr("y2", H - m.b)
      .style("stroke", "var(--mut)")
      .style("stroke-width", 1)
      .style("stroke-dasharray", "3 3");

    s.append("rect")
      .attr("width", W)
      .attr("height", H)
      .attr("fill", "none")
      .attr("pointer-events", "all")
      .on("mouseover", () => focus.style("display", null))
      .on("mouseout", () => {
        focus.style("display", "none");
        s.selectAll("circle").attr("fill", "transparent");
        hideTooltip();
      })
      .on("mousemove", function(event) {
        const mouseX = d3.pointer(event)[0];
        
        // Cari titik bulan terdekat dari posisi mouse
        let closest = M[0];
        let minDist = Infinity;
        M.forEach(d => {
          const dist = Math.abs(x(d[0]) - mouseX);
          if (dist < minDist) { minDist = dist; closest = d; }
        });

        // Geser crosshair
        focus.select(".x-hover-line").attr("x1", x(closest[0])).attr("x2", x(closest[0]));
        
        // Sorot titik terdekat
        s.selectAll("circle")
          .attr("fill", d => d[0] === closest[0] ? "var(--ok)" : "transparent");

        // Munculin tooltip
        showTooltip(event, `<b>${closest[0]}</b><br>Nilai: ${fmt(closest[i])}<br><i style="font-size:10px">Klik untuk filter</i>`);
      })
      .on("click", function(event) {
        const mouseX = d3.pointer(event)[0];
        let closest = M[0], minDist = Infinity;
        M.forEach(d => {
          const dist = Math.abs(x(d[0]) - mouseX);
          if (dist < minDist) { minDist = dist; closest = d; }
        });
        AppState.setFilter("time", closest[0]);
      });

    // Sumbu X
    s.selectAll("text.x")
      .data(M.filter((d, k) => k % 3 == 0))
      .join("text")
      .attr("class", "x")
      .attr("x", (d) => x(d[0]))
      .attr("y", H - 6)
      .attr("text-anchor", "middle")
      .text((d) => d[0].slice(2).replace("-", "/"));
  }

  line("#c1", 2, 92, (v) => v + "%", [75, 100]);
  line("#c2", 4, 10, (v) => v + "%", [0, 25]);
  line("#c3", 3, 12.5, (v) => v, [0, 22]);
}
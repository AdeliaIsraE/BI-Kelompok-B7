// P1: negara bagian mana dan bulan apa keterlambatan / durasi tertinggi, puncak vs normal
// Kiri: dumbbell per negara bagian (normal -> puncak). Kanan: tren bulanan negara bagian terparah vs nasional.
let heatMetric = "late";
function renderHeat() {
  const late = heatMetric === "late",
    unit = late ? "%" : " hari",
    iP = late ? 5 : 7, // kolom puncak di D.state
    iO = late ? 6 : 8, // kolom normal
    act = AppState.filters.state,
    fmt = (v) => n1(v) + unit;
  d3.select("#c11").selectAll("*").remove();
  d3.select("#c12").selectAll("*").remove();

  // ---------- kiri: dumbbell ----------
  const S = [...D.state].sort((a, b) => b[iP] - a[iP]),
    W = 560,
    l = 34,
    rh = 17,
    t = 16,
    H = t + S.length * rh + 6;
  const x = d3.scaleLinear(
    [0, d3.max(S, (d) => Math.max(d[iP], d[iO])) * 1.12],
    [l, W - 50],
  );
  const s = d3.select("#c11").append("svg").attr("viewBox", `0 0 ${W} ${H}`);
  s.append("g")
    .selectAll("g")
    .data(x.ticks(5))
    .join("g")
    .call((g) => {
      g.append("line")
        .attr("x1", x)
        .attr("x2", x)
        .attr("y1", t - 4)
        .attr("y2", H - 4)
        .style("stroke", "var(--line)");
      g.append("text")
        .attr("x", x)
        .attr("y", 9)
        .attr("text-anchor", "middle")
        .text((d) => d + (late ? "%" : ""));
    });
  const row = s
    .selectAll("g.dr")
    .data(S)
    .join("g")
    .attr("class", "dr")
    .attr("transform", (d, i) => `translate(0,${t + i * rh})`)
    .style("cursor", "pointer")
    .style("opacity", (d) => (act === "all" || d[0] === act ? 1 : 0.25))
    .on("mouseover", (e, d) =>
      showTooltip(
        e,
        `<b>${d[0]} (${d[1]})</b><br>Puncak: ${fmt(d[iP])}<br>Normal: ${fmt(d[iO])}<br>Selisih: +${n1(d[iP] - d[iO])}${late ? " poin" : " hari"}<br>Pesanan: ${n0(d[2])}`,
      ),
    )
    .on("mouseout", hideTooltip)
    .on("click", (e, d) =>
      AppState.setFilter("state", act === d[0] ? "all" : d[0]),
    );
  row
    .append("text")
    .attr("x", l - 6)
    .attr("y", 11)
    .attr("text-anchor", "end")
    .text((d) => d[0]);
  row
    .append("line")
    .attr("x1", (d) => x(Math.min(d[iO], d[iP])))
    .attr("x2", (d) => x(Math.max(d[iO], d[iP])))
    .attr("y1", 7)
    .attr("y2", 7)
    .style("stroke", "var(--line)")
    .attr("stroke-width", 3);
  row
    .append("circle")
    .attr("cx", (d) => x(d[iO]))
    .attr("cy", 7)
    .attr("r", 4.5)
    .style("fill", "var(--ok)");
  row
    .append("circle")
    .attr("cx", (d) => x(d[iP]))
    .attr("cy", 7)
    .attr("r", 4.5)
    .style("fill", "var(--bad)");
  row
    .append("text")
    .attr("x", (d) => x(Math.max(d[iO], d[iP])) + 8)
    .attr("y", 11)
    .text((d) => n1(d[iP]));

  // ---------- kanan: tren bulanan ----------
  const months = D.month.map((d) => d[0]),
    mi = late ? 3 : 4,
    nat = D.month.map((d) => [d[0], late ? 100 - d[2] : d[3]]),
    w2 = 560,
    h2 = 330,
    m = { l: 34, r: 46, t: 12, b: 24 };
  // negara bagian yang ditampilkan: terpilih, atau 4 terparah (saat puncak) dengan >= 500 pesanan
  const show =
    act !== "all"
      ? [act]
      : S.filter((d) => d[2] >= 500)
          .slice(0, 4)
          .map((d) => d[0]);
  const series = show.map((st) => ({
    st,
    v: D.heat.filter((d) => d[0] === st).map((d) => [d[1], d[mi]]),
  }));
  const ymax =
    d3.max([...nat, ...series.flatMap((q) => q.v)], (d) => d[1]) * 1.08;
  const xs = d3.scalePoint(months, [m.l, w2 - m.r]),
    ys = d3.scaleLinear([0, ymax], [h2 - m.b, m.t]);
  const c = d3.select("#c12").append("svg").attr("viewBox", `0 0 ${w2} ${h2}`);
  const pk = months.filter((q) => q >= "2017-11" && q <= "2018-03");
  c.append("rect")
    .attr("x", xs(pk[0]) - 6)
    .attr("width", xs(pk.at(-1)) - xs(pk[0]) + 12)
    .attr("y", m.t)
    .attr("height", h2 - m.b - m.t)
    .style("fill", "var(--peak)");
  c.append("g")
    .selectAll("g")
    .data(ys.ticks(5))
    .join("g")
    .call((g) => {
      g.append("line")
        .attr("x1", m.l)
        .attr("x2", w2 - m.r)
        .attr("y1", ys)
        .attr("y2", ys)
        .style("stroke", "var(--line)");
      g.append("text")
        .attr("x", m.l - 6)
        .attr("y", (d) => ys(d) + 4)
        .attr("text-anchor", "end")
        .text((d) => d);
    });
  c.selectAll("text.x")
    .data(months.filter((q, i) => i % 3 == 0))
    .join("text")
    .attr("class", "x")
    .attr("x", xs)
    .attr("y", h2 - 6)
    .attr("text-anchor", "middle")
    .text((q) => q.slice(2).replace("-", "/"));
  const palette = ["var(--bad)", "var(--r2)", "var(--r4)", "var(--r5)"],
    ln = d3
      .line()
      .x((d) => xs(d[0]))
      .y((d) => ys(d[1]));
  const draw = (v, color, label, dash) => {
    c.append("path")
      .datum(v)
      .attr("fill", "none")
      .attr("stroke-width", dash ? 2 : 2.2)
      .style("stroke", color)
      .attr("stroke-dasharray", dash ? "4 3" : null)
      .attr("d", ln);
    const e = v.at(-1);
    c.append("text")
      .attr("x", xs(e[0]) + 5)
      .attr("y", ys(e[1]) + 4)
      .style("fill", color)
      .text(label);
    c.append("g")
      .selectAll("circle")
      .data(v)
      .join("circle")
      .attr("cx", (d) => xs(d[0]))
      .attr("cy", (d) => ys(d[1]))
      .attr("r", 5)
      .attr("fill", "transparent")
      .on("mouseover", (ev, d) =>
        showTooltip(ev, `<b>${label} · ${d[0]}</b><br>${fmt(d[1])}`),
      )
      .on("mouseout", hideTooltip);
  };
  draw(nat, "var(--ink)", "Nasional", true);
  series.forEach((q, i) => draw(q.v, palette[i], q.st));

  // ---------- judul dinamis (jawaban P1) ----------
  const off = D.month.filter((d) => d[0] < "2017-11" || d[0] > "2018-03"),
    no = d3.sum(off, (d) => d[1]);
  const natP = late ? 100 - K.otd[1] : K.dur[1],
    natO = late
      ? 100 - d3.sum(off, (d) => d[1] * d[2]) / no
      : d3.sum(off, (d) => d[1] * d[3]) / no;
  const top = S.filter((d) => d[2] >= 300)[0],
    cell = D.heat
      .filter((d) => d[2] >= 30 && (act === "all" || d[0] === act))
      .sort((a, b) => b[mi] - a[mi])[0];
  d3.select("#c11t").text(
    `Nasional ${fmt(natP)} saat puncak vs ${fmt(natO)} di luar puncak; ${top[0]} paling parah (${fmt(top[iP])} vs ${fmt(top[iO])})${cell ? `, bulan terburuk ${cell[0]} ${cell[1]}` : ""}`,
  );
  d3.select("#c12t").text(
    act === "all"
      ? "Tren bulanan: 4 negara bagian terparah saat puncak (min. 500 pesanan) vs nasional"
      : `Tren bulanan ${act} vs nasional`,
  );
  d3.selectAll("#hseg button").classed("on", function () {
    return this.dataset.m === heatMetric;
  });
}
d3.selectAll("#hseg button").on("click", function () {
  heatMetric = this.dataset.m;
  renderHeat();
});

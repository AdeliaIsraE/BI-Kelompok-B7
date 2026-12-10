function renderTable() {
  const activeState = AppState.filters.state;
  // Saring data: jika bukan "all", hanya tampilkan penjual dari state tersebut
  const filteredWorst = D.worst.filter(d => activeState === "all" || d[1] === activeState);
  
  d3.select("#tb").html(
    "<tr><th>Penjual</th><th>Negara bagian</th><th>Pesanan</th><th>Telat sampai</th><th>Telat serah</th></tr>" +
      (filteredWorst.length > 0 ? filteredWorst.map(
          (d) =>
            `<tr class="tb-row"><td>${d[0]}</td><td>${d[1]}</td><td>${n0(d[2])}</td><td class="bad">${n1(d[3])}%</td><td>${n1(d[4])}%</td></tr>`,
        ).join("") : "<tr><td colspan='5' style='text-align:center'>Tidak ada penjual bermasalah di wilayah ini.</td></tr>")
  );
}
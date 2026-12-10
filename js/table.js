function renderTable() {
  d3.select("#tb").html(
    "<tr><th>Penjual</th><th>Negara bagian</th><th>Pesanan</th><th>Telat sampai</th><th>Telat serah</th></tr>" +
      D.worst
        .map(
          (d) =>
            `<tr><td>${d[0]}</td><td>${d[1]}</td><td>${n0(d[2])}</td><td class="bad">${n1(d[3])}%</td><td>${n1(d[4])}%</td></tr>`,
        )
        .join(""),
  );
}

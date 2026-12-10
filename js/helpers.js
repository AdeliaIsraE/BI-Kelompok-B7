let D, K; // diisi oleh main.js setelah JSON dibaca
const css = (n) =>
  getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const f1 = d3.format(",.1f"),
  id = d3.formatLocale({
    decimal: ",",
    thousands: ".",
    grouping: [3],
    currency: ["", ""],
  });
const n1 = (v) => id.format(",.1f")(v),
  n0 = (v) => id.format(",.0f")(v);

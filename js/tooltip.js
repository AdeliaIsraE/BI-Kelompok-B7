// js/tooltip.js
function showTooltip(event, htmlContent) {
  const tooltip = d3.select("#tooltip");
  tooltip.html(htmlContent)
    .style("left", (event.pageX + 15) + "px")
    .style("top", (event.pageY - 15) + "px")
    .style("opacity", 1);
}

function hideTooltip() {
  d3.select("#tooltip").style("opacity", 0);
}
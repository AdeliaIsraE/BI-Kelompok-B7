// js/store.js
const AppState = {
  data: {}, 
  filters: {
    state: "all",
    category: "all",
    time: "all"
  },
  subscribers: [],
  
  subscribe(callback) {
    this.subscribers.push(callback);
  },

  setFilter(key, value) {
    this.filters[key] = value;
    
    // Sinkronisasi nilai dropdown di tab lain
    if (key === "state") {
      if(document.getElementById("f-state-av")) document.getElementById("f-state-av").value = value;
      if(document.getElementById("f-state-diag")) document.getElementById("f-state-diag").value = value;
    }
    if (key === "time" && document.getElementById("f-time-av")) {
      document.getElementById("f-time-av").value = value;
    }
    if (key === "category" && document.getElementById("f-cat")) {
      document.getElementById("f-cat").value = value;
    }
    
    this.notify();
  },

  reset() {
    this.filters = { state: "all", category: "all", time: "all" };
    
    // Reset UI di semua tab
    if(document.getElementById("f-state-av")) document.getElementById("f-state-av").value = "all";
    if(document.getElementById("f-state-diag")) document.getElementById("f-state-diag").value = "all";
    if(document.getElementById("f-time-av")) document.getElementById("f-time-av").value = "all";
    if(document.getElementById("f-cat")) document.getElementById("f-cat").value = "all";
    
    this.notify();
  },

  notify() {
    this.subscribers.forEach(cb => cb(this.filters));
  }
};

function initFilters() {
  // Isi Dropdown Wilayah (dipasang di 2 tempat)
  if (D.state) {
    const states = [...new Set(D.state.map(d => d[0]))].sort();
    
    if(document.getElementById("f-state-av")) {
      d3.select("#f-state-av")
        .selectAll("option.state-opt")
        .data(states)
        .join("option")
        .attr("class", "state-opt")
        .attr("value", d => d)
        .text(d => d);
    }
    
    if(document.getElementById("f-state-diag")) {
      d3.select("#f-state-diag")
        .selectAll("option.state-opt")
        .data(states)
        .join("option")
        .attr("class", "state-opt")
        .attr("value", d => d)
        .text(d => d);
    }
  }

  // Isi Dropdown Kategori (cuma di AV)
  if (D.cat && document.getElementById("f-cat")) {
    const cats = D.cat.map(d => d[0]).sort();
    d3.select("#f-cat")
      .selectAll("option.cat-opt")
      .data(cats)
      .join("option")
      .attr("class", "cat-opt")
      .attr("value", d => d)
      .text(d => d);
  }

  // Isi Dropdown Waktu (cuma di AV)
  if (D.month && document.getElementById("f-time-av")) {
    const months = D.month.map(d => d[0]);
    d3.select("#f-time-av")
      .selectAll("option.time-opt")
      .data(months)
      .join("option")
      .attr("class", "time-opt")
      .attr("value", d => d)
      .text(d => d);
  }

  // Pasang Event Listener
  if(document.getElementById("f-state-av")) {
    d3.select("#f-state-av").on("change", (e) => AppState.setFilter("state", e.target.value));
  }
  if(document.getElementById("f-state-diag")) {
    d3.select("#f-state-diag").on("change", (e) => AppState.setFilter("state", e.target.value));
  }
  if(document.getElementById("f-time-av")) {
    d3.select("#f-time-av").on("change", (e) => AppState.setFilter("time", e.target.value));
  }
  if(document.getElementById("f-cat")) {
    d3.select("#f-cat").on("change", (e) => AppState.setFilter("category", e.target.value));
  }
  
  // Reset Button
  if(document.getElementById("btn-reset-av")) {
    d3.select("#btn-reset-av").on("click", () => AppState.reset());
  }
  if(document.getElementById("btn-reset-diag")) {
    d3.select("#btn-reset-diag").on("click", () => AppState.reset());
  }
}
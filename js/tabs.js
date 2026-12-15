function initTabs() {
  const tabs = [...document.querySelectorAll(".tabs [role=tab]")];
  function show(name) {
    tabs.forEach((t) => {
      const on = t.id === "t-" + name;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById("p-" + t.id.slice(2)).hidden = !on;
    });
    try {
      history.replaceState(null, "", "#" + name);
    } catch (e) {}
  }
  tabs.forEach((t) => t.addEventListener("click", () => show(t.id.slice(2))));
  tabs.forEach((t, i) =>
    t.addEventListener("keydown", (e) => {
      const k = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 }[
        e.key
      ];
      if (!k) return;
      const n = tabs[(i + k + tabs.length) % tabs.length];
      n.focus();
      show(n.id.slice(2));
    }),
  );
  const start = location.hash.slice(1);
  show(tabs.some((t) => t.id === "t-" + start) ? start : "overview");
}
initTabs();

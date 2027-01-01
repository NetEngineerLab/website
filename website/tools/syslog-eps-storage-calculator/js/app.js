(() => {
  "use strict";
  const main = document.getElementById("calculator");
  const engine = window[main.dataset.engine];
  const text = JSON.parse(document.getElementById("nel-copy").textContent);
  const validation = document.getElementById("validation");
  const statusLine = document.getElementById("statusLine");
  const defaults = new Map([...document.querySelectorAll("[data-field], [data-fills]")].map((el) => [el, el.value]));
  function collect() {
    const input = {};
    for (const el of document.querySelectorAll("[data-field]")) input[el.dataset.field] = el.value;
    return input;
  }
  function clearOutputs() {
    for (const node of document.querySelectorAll("[data-out] .num")) node.textContent = "—";
  }
  function showInvalid(code) {
    validation.textContent = (text.errors && text.errors[code]) || text.invalid;
    statusLine.textContent = text.invalid;
    document.getElementById("result").dataset.state = "invalid";
    clearOutputs();
  }
  function render(result) {
    if (!result || !result.ok) { showInvalid(result && result.error); return; }
    validation.textContent = "";
    statusLine.textContent = text.ready;
    document.getElementById("result").dataset.state = "valid";
    for (const [key, value] of Object.entries(result.display)) {
      const node = document.querySelector('[data-out="' + key + '"] .num');
      if (node) node.textContent = (text.status && text.status[value]) || value;
    }
  }
  function run() { render(engine.calculate(collect())); }
  function applyFills(select) {
    if (!select || !select.dataset.fills || select.value === "custom") return;
    let fills;
    try { fills = JSON.parse(select.dataset.fills); } catch (error) { return; }
    const next = fills[select.value];
    if (next == null) return;
    const target = document.getElementById(select.dataset.fillTarget);
    if (target) target.value = next;
  }
  document.getElementById("calculateBtn").addEventListener("click", run);
  main.addEventListener("input", (event) => {
    if (event.target && event.target.dataset && event.target.dataset.fills) applyFills(event.target);
    run();
  });
  main.addEventListener("change", (event) => {
    if (event.target && event.target.dataset && event.target.dataset.fills) applyFills(event.target);
    run();
  });
  document.getElementById("exampleBtn").addEventListener("click", () => {
    for (const el of document.querySelectorAll("[data-example]")) el.value = el.dataset.example;
    for (const select of document.querySelectorAll("[data-fills]")) applyFills(select);
    run();
  });
  document.getElementById("resetBtn").addEventListener("click", () => {
    for (const [el, value] of defaults) el.value = value;
    run();
  });
  document.getElementById("copyBtn").addEventListener("click", async () => {
    const lines = [...document.querySelectorAll("[data-out]")].map((node) => {
      const label = (document.getElementById(node.id.replace(/^out-/, "lbl-")) || {}).textContent || node.id;
      return label.trim() + ": " + node.innerText.replace(/\s+/g, " ").trim();
    });
    const payload = lines.join("\n");
    try { await navigator.clipboard.writeText(payload); } catch (error) {
      const area = document.createElement("textarea");
      area.value = payload;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
  });
  document.getElementById("csvBtn").addEventListener("click", () => {
    const rows = [["name", "value"], ...[...document.querySelectorAll(".metric")].map((node) => [node.querySelector(".lbl").textContent, node.querySelector(".val").innerText.replace(/\s+/g, " ").trim()])];
    const csv = rows.map((row) => row.map((cell) => '"' + String(cell).replaceAll('"', '""') + '"').join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = main.dataset.engine + ".csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
  });
  run();
})();

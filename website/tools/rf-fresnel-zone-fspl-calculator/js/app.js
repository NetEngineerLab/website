(() => {
  "use strict";
  const main = document.getElementById("calculator");
  const engine = window[main.dataset.engine];
  const text = JSON.parse(document.getElementById("nel-copy").textContent);
  const validation = document.getElementById("validation");
  const statusLine = document.getElementById("statusLine");
  const defaults = new Map([...document.querySelectorAll("[data-field]")].map((el) => [el, el.value]));
  const PRESET = {
    "900mhz": { frequency: "900", freqUnit: "mhz" },
    "2.4ghz": { frequency: "2.4", freqUnit: "ghz" },
    "5ghz": { frequency: "5", freqUnit: "ghz" },
    "6ghz": { frequency: "6", freqUnit: "ghz" },
    "18ghz": { frequency: "18", freqUnit: "ghz" },
    "23ghz": { frequency: "23", freqUnit: "ghz" },
    "80ghz": { frequency: "80", freqUnit: "ghz" }
  };
  function collect() {
    const input = {};
    for (const el of document.querySelectorAll("[data-field]")) input[el.dataset.field] = el.value;
    return input;
  }
  function modeValue() {
    const modeEl = document.querySelector("[data-field='mode']");
    if (modeEl) return modeEl.value;
    const duplexEl = document.querySelector("[data-field='duplex']");
    return duplexEl ? duplexEl.value : "";
  }
  function syncModes() {
    const mode = modeValue();
    for (const field of document.querySelectorAll("[data-modes]")) {
      const on = field.dataset.modes.split(",").includes(mode);
      field.hidden = !on;
    }
  }
  function applyPreset(select) {
    if (!select || select.dataset.field !== "freqPreset" || select.value === "custom") return;
    const next = PRESET[select.value];
    if (!next) return;
    const frequency = document.getElementById("frequency");
    const unit = document.getElementById("freqUnit");
    if (frequency) frequency.value = next.frequency;
    if (unit) unit.value = next.freqUnit;
  }
  function clearOutputs() {
    for (const node of document.querySelectorAll("[data-out] .num")) node.textContent = "—";
    const body = document.querySelector("#breakdown tbody");
    if (body) body.innerHTML = "";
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
    const body = document.querySelector("#breakdown tbody");
    if (body && Array.isArray(result.rows)) {
      body.innerHTML = result.rows.map((row) => "<tr><td>" + row[0] + "</td><td>" + row[1] + "</td></tr>").join("");
    }
  }
  function run() { syncModes(); render(engine.calculate(collect())); }
  document.getElementById("calculateBtn").addEventListener("click", run);
  main.addEventListener("input", run);
  main.addEventListener("change", (event) => {
    applyPreset(event.target);
    run();
  });
  document.getElementById("exampleBtn").addEventListener("click", () => {
    for (const el of document.querySelectorAll("[data-example]")) el.value = el.dataset.example;
    const preset = document.getElementById("freqPreset");
    if (preset) applyPreset(preset);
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

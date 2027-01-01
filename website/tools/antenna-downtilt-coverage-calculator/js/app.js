(() => {
  "use strict";
  const main = document.getElementById("calculator");
  const engine = window[main.dataset.engine];
  const text = JSON.parse(document.getElementById("nel-copy").textContent);
  const validation = document.getElementById("validation");
  const statusLine = document.getElementById("statusLine");
  const defaults = new Map([...document.querySelectorAll("[data-field]")].map((el) => [el, el.value]));
  const BAND = {
    n1: { nrArfcn: "428000", frequencyMhz: "2140" },
    n3: { nrArfcn: "368500", frequencyMhz: "1842.5" },
    n5: { nrArfcn: "176300", frequencyMhz: "881.5" },
    n7: { nrArfcn: "531000", frequencyMhz: "2655" },
    n8: { nrArfcn: "188500", frequencyMhz: "942.5" },
    n28: { nrArfcn: "156100", frequencyMhz: "780.5" },
    n41: { nrArfcn: "518600", frequencyMhz: "2593" },
    n77: { nrArfcn: "650000", frequencyMhz: "3750" },
    n78: { nrArfcn: "633334", frequencyMhz: "3500.01" },
    n79: { nrArfcn: "713334", frequencyMhz: "4700.01" },
    n257: { nrArfcn: "2079167", frequencyMhz: "28000.08" },
    n258: { nrArfcn: "2043749", frequencyMhz: "25875" },
    n260: { nrArfcn: "2254165", frequencyMhz: "38499.96" },
    n261: { nrArfcn: "2077917", frequencyMhz: "27925.08" }
  };
  const FREQ = { "6": "6", "11": "11", "13": "13", "15": "15", "18": "18", "23": "23", "38": "38", "80": "80" };
  const RAIN = { A: "8", B: "12", C: "15", D: "19", E: "22", F: "28", G: "30", H: "32", J: "35", K: "42", L: "60", M: "63", N: "95", P: "145" };
  function collect() {
    const input = {};
    for (const el of document.querySelectorAll("[data-field]")) input[el.dataset.field] = el.value;
    return input;
  }
  function modeValue() {
    const modeEl = document.querySelector("[data-field='mode']");
    return modeEl ? modeEl.value : "";
  }
  function syncModes() {
    const mode = modeValue();
    for (const field of document.querySelectorAll("[data-modes]")) {
      const on = field.dataset.modes.split(",").includes(mode);
      field.hidden = !on;
    }
  }
  function setValue(id, value) {
    const el = document.getElementById(id);
    if (el) el.value = value;
  }
  function applyPreset(select) {
    if (!select) return;
    if (select.dataset.field === "bandPreset" && select.value !== "custom" && BAND[select.value]) {
      setValue("nrArfcn", BAND[select.value].nrArfcn);
      setValue("frequencyMhz", BAND[select.value].frequencyMhz);
    }
    if (select.dataset.field === "freqPreset" && select.value !== "custom" && FREQ[select.value]) {
      setValue("frequencyGhz", FREQ[select.value]);
    }
    if (select.dataset.field === "rainZone" && select.value !== "custom" && RAIN[select.value]) {
      setValue("rainRate", RAIN[select.value]);
    }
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
    applyPreset(document.getElementById("bandPreset"));
    applyPreset(document.getElementById("freqPreset"));
    applyPreset(document.getElementById("rainZone"));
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

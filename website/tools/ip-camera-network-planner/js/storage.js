(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELCameraStorage = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const CODEC = { h264: 0.075, h265: 0.045, h265plus: 0.0315, mjpeg: 0.24 };

  function bayCount(usableTb, driveTb, raid) {
    if (!(usableTb > 0) || !(driveTb > 0)) return 0;
    if (raid === "raid5") {
      let bays = 3;
      while ((bays - 1) * driveTb < usableTb - 1e-9) bays += 1;
      return bays;
    }
    if (raid === "raid6") {
      let bays = 4;
      while ((bays - 2) * driveTb < usableTb - 1e-9) bays += 1;
      return bays;
    }
    if (raid === "raid10") {
      let bays = 2;
      while ((bays / 2) * driveTb < usableTb - 1e-9) bays += 2;
      return bays;
    }
    return Math.ceil(usableTb / driveTb);
  }

  function arrayUsableTb(bays, driveTb, raid) {
    if (raid === "raid5") return Math.max(0, bays - 1) * driveTb;
    if (raid === "raid6") return Math.max(0, bays - 2) * driveTb;
    if (raid === "raid10") return (bays / 2) * driveTb;
    return bays * driveTb;
  }

  function plan(input) {
    const mp = Number(input.mp);
    const fps = Number(input.fps);
    const count = Number(input.count);
    const days = Number(input.days);
    const duty = Number(input.duty);
    const driveTb = Number(input.driveTb);
    const factor = CODEC[input.codec];
    const raid = ["none", "raid5", "raid6", "raid10"].includes(input.raid) ? input.raid : "";
    if (!factor || !raid) return { ok: false, errors: ["codec"] };
    if (![mp, fps, count, days, duty, driveTb].every(Number.isFinite)) return { ok: false, errors: ["number"] };
    if (fps < 1 || count < 1 || days < 1 || duty < 1 || duty > 100 || driveTb <= 0) return { ok: false, errors: ["range"] };
    const perCameraMbps = mp * factor * (fps / 15) * 8;
    const totalMbps = perCameraMbps * count * 1.2;
    const effectiveMbps = totalMbps * (duty / 100);
    const dailyGb = effectiveMbps * 10.8;
    const usableTb = dailyGb * days / 1000;
    const bays = bayCount(usableTb, driveTb, raid);
    return {
      ok: true,
      perCameraMbps: perCameraMbps,
      dailyGb: dailyGb,
      usableTb: usableTb,
      rawTb: bays * driveTb,
      bays: bays,
      arrayUsableTb: arrayUsableTb(bays, driveTb, raid),
      raid: raid
    };
  }

  return { CODEC: CODEC, bayCount: bayCount, plan: plan };
});

if (typeof document !== "undefined") {
  const boot = function () {
    const bar = document.getElementById("storageBar");
    const plan = window.NELCameraStorage && window.NELCameraStorage.plan;
    if (!bar || !plan) return;
    const read = function (id) { return document.getElementById(id); };
    const paint = function () {
      const resolution = read("resolution");
      if (!resolution) return;
      const store = plan({
        mp: Number(resolution.value),
        fps: Number(read("fps").value),
        count: Number(read("count").value),
        days: Number(read("days").value),
        codec: read("encoding").value,
        duty: Number(read("duty").value),
        driveTb: Number(read("driveTb").value),
        raid: read("raid").value
      });
      bar.replaceChildren();
      if (!store.ok) { bar.hidden = true; return; }
      bar.hidden = false;
      const head = document.createElement("div");
      head.className = "storage-top";
      [["used", store.usableTb.toFixed(2) + " TB"], ["raw", store.rawTb.toFixed(2) + " TB"], ["bays", String(store.bays)]].forEach(function (pair) {
        const label = document.createElement("span");
        label.textContent = bar.dataset[pair[0]] || "";
        const strong = document.createElement("strong");
        strong.textContent = pair[1];
        head.append(label, strong);
      });
      const track = document.createElement("div");
      track.className = "storage-track";
      const fill = document.createElement("i");
      const pct = store.rawTb > 0 ? Math.max(6, Math.min(100, store.usableTb / store.rawTb * 100)) : 0;
      fill.style.width = pct.toFixed(1) + "%";
      track.appendChild(fill);
      bar.append(head, track);
    };
    document.addEventListener("input", paint, true);
    document.addEventListener("change", paint, true);
    paint();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
}

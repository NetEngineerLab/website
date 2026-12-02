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

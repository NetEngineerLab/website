(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.NELFtthCascadeEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const SPLIT_DB = { 2: 3.7, 4: 7.2, 8: 10.5, 16: 13.8, 32: 17, 64: 20.5 };
  const PRESETS = {
    "gpon-b-plus": { txPower: 1.5, rxSensitivity: -27, wavelength: "1490", attenuation: 0.25 },
    "gpon-c-plus": { txPower: 3, rxSensitivity: -30, wavelength: "1490", attenuation: 0.25 },
    "gpon-c-plus-plus": { txPower: 6, rxSensitivity: -32, wavelength: "1490", attenuation: 0.25 },
    "xgs-n1": { txPower: 2, rxSensitivity: -28, wavelength: "1577", attenuation: 0.21 },
    "xgs-n2": { txPower: 4, rxSensitivity: -28, wavelength: "1577", attenuation: 0.21 }
  };

  function num(value) {
    const number = Number(value);
    return Number.isFinite(number) ? number : NaN;
  }

  function round(value, digits) {
    const factor = 10 ** digits;
    return Math.round((value + Number.EPSILON) * factor) / factor;
  }

  function tapLoss(key) {
    const drop = key === "10/90" ? 0.1 : key === "20/80" ? 0.2 : key === "30/70" ? 0.3 : NaN;
    if (!Number.isFinite(drop)) return null;
    return {
      through: round(-10 * Math.log10(1 - drop) + 0.4, 3),
      drop: round(-10 * Math.log10(drop) + 0.8, 3)
    };
  }

  function statusFor(margin) {
    if (margin >= 3) return "pass";
    if (margin >= 0) return "warn";
    return "fail";
  }

  function row(key, loss, cumulative, power) {
    return { key: key, loss: round(loss, 3), cumulative: round(cumulative, 3), power: round(power, 3) };
  }

  function finish(input, partial) {
    const margin = partial.worstPower - input.rxSensitivity - input.engineeringMargin;
    return Object.assign(partial, {
      ok: true,
      margin: round(margin, 3),
      status: statusFor(margin),
      worstPower: round(partial.worstPower, 3),
      handoff: {
        distance: round(partial.fiberKm, 4),
        otherLoss: round(partial.splitterLoss, 4)
      }
    });
  }

  function calculate(input) {
    const errors = [];
    const preset = PRESETS[input.preset] ? input.preset : "";
    const txPower = num(input.txPower);
    const rxSensitivity = num(input.rxSensitivity);
    const feederKm = num(input.feederKm);
    const distributionKm = num(input.distributionKm);
    const attenuation = num(input.attenuation);
    const spliceCount = num(input.spliceCount);
    const spliceLoss = num(input.spliceLoss);
    const connectorCount = num(input.connectorCount);
    const connectorLoss = num(input.connectorLoss);
    const engineeringMargin = num(input.engineeringMargin);
    const topology = input.topology === "tap" ? "tap" : input.topology === "balanced" ? "balanced" : "";
    if (!topology) errors.push("topology");
    ["txPower", "rxSensitivity", "feederKm", "distributionKm", "attenuation", "spliceCount", "spliceLoss", "connectorCount", "connectorLoss", "engineeringMargin"].forEach(function (key) {
      if (!Number.isFinite(num(input[key]))) errors.push(key);
    });
    if (Number.isFinite(feederKm) && feederKm < 0) errors.push("feederKm");
    if (Number.isFinite(distributionKm) && distributionKm < 0) errors.push("distributionKm");
    if (Number.isFinite(attenuation) && attenuation < 0) errors.push("attenuation");
    if (Number.isFinite(spliceCount) && spliceCount < 0) errors.push("spliceCount");
    if (Number.isFinite(connectorCount) && connectorCount < 0) errors.push("connectorCount");
    if (Number.isFinite(spliceLoss) && spliceLoss < 0) errors.push("spliceLoss");
    if (Number.isFinite(connectorLoss) && connectorLoss < 0) errors.push("connectorLoss");
    if (Number.isFinite(engineeringMargin) && engineeringMargin < 0) errors.push("engineeringMargin");
    const clean = {
      preset: preset,
      topology: topology,
      txPower: txPower,
      rxSensitivity: rxSensitivity,
      feederKm: feederKm,
      distributionKm: distributionKm,
      attenuation: attenuation,
      spliceCount: spliceCount,
      spliceLoss: spliceLoss,
      connectorCount: connectorCount,
      connectorLoss: connectorLoss,
      engineeringMargin: engineeringMargin,
      wavelength: String(input.wavelength || "")
    };
    if (errors.length) return { ok: false, errors: errors };

    const feederLoss = feederKm * attenuation;
    const distributionLoss = distributionKm * attenuation;
    const spliceTotal = spliceCount * spliceLoss;
    const connectorTotal = connectorCount * connectorLoss;
    const common = spliceTotal + connectorTotal;

    if (topology === "balanced") {
      const stage1 = num(input.stage1);
      const stage2 = num(input.stage2);
      if (!SPLIT_DB[stage1] || ![2, 4, 8].includes(stage1)) errors.push("stage1");
      if (!SPLIT_DB[stage2] || ![4, 8, 16, 32].includes(stage2)) errors.push("stage2");
      if (errors.length) return { ok: false, errors: errors };
      const stage1Loss = SPLIT_DB[stage1];
      const stage2Loss = SPLIT_DB[stage2];
      let cumulative = 0;
      const rows = [];
      cumulative += feederLoss;
      rows.push(row("feeder", feederLoss, cumulative, txPower - cumulative));
      cumulative += stage1Loss;
      rows.push(row("stage1", stage1Loss, cumulative, txPower - cumulative));
      cumulative += distributionLoss;
      rows.push(row("distribution", distributionLoss, cumulative, txPower - cumulative));
      cumulative += stage2Loss;
      rows.push(row("stage2", stage2Loss, cumulative, txPower - cumulative));
      cumulative += spliceTotal;
      rows.push(row("splices", spliceTotal, cumulative, txPower - cumulative));
      cumulative += connectorTotal;
      rows.push(row("connectors", connectorTotal, cumulative, txPower - cumulative));
      const onu = txPower - cumulative;
      return finish(clean, {
        topology: "balanced",
        onuCount: stage1 * stage2,
        stage1: stage1,
        stage2: stage2,
        hubCount: stage1,
        fiberKm: feederKm + distributionKm,
        splitterLoss: stage1Loss + stage2Loss,
        rows: rows,
        worstPower: onu,
        nodes: [
          { key: "olt", power: round(txPower, 3) },
          { key: "stage1In", power: round(txPower - feederLoss, 3) },
          { key: "stage1Out", power: round(txPower - feederLoss - stage1Loss, 3) },
          { key: "stage2In", power: round(txPower - feederLoss - stage1Loss - distributionLoss, 3) },
          { key: "onu", power: round(onu, 3) }
        ]
      });
    }

    const hubs = num(input.hubs);
    const local = num(input.localSplit);
    const tap = tapLoss(input.tapRatio);
    if (![2, 3, 4].includes(hubs)) errors.push("hubs");
    if (![4, 8].includes(local)) errors.push("localSplit");
    if (!tap) errors.push("tapRatio");
    if (errors.length) return { ok: false, errors: errors };
    const localLoss = SPLIT_DB[local];
    const hubsOut = [];
    for (let index = 0; index < hubs; index += 1) {
      const throughLoss = index * tap.through;
      const fiber = feederKm + index * distributionKm;
      const splitter = throughLoss + tap.drop + localLoss;
      const power = txPower - fiber * attenuation - splitter - common;
      hubsOut.push({
        index: index,
        power: round(power, 3),
        fiberKm: round(fiber, 4),
        splitterLoss: round(splitter, 4),
        throughLoss: round(throughLoss, 3),
        dropLoss: tap.drop,
        localLoss: localLoss
      });
    }
    const worst = hubsOut.reduce(function (best, hub) { return hub.power < best.power ? hub : best; });
    let cumulative = 0;
    const rows = [];
    cumulative += worst.fiberKm * attenuation;
    rows.push(row("feeder", feederKm * attenuation, feederKm * attenuation, txPower - feederKm * attenuation));
    if (worst.index > 0) {
      rows.push(row("through", worst.throughLoss, feederLoss + worst.throughLoss, txPower - feederLoss - worst.throughLoss));
      rows.push(row("distribution", worst.index * distributionLoss, feederLoss + worst.throughLoss + worst.index * distributionLoss, txPower - feederLoss - worst.throughLoss - worst.index * distributionLoss));
    }
    cumulative = worst.fiberKm * attenuation + worst.throughLoss;
    cumulative += tap.drop;
    rows.push(row("drop", tap.drop, cumulative, txPower - cumulative));
    cumulative += localLoss;
    rows.push(row("local", localLoss, cumulative, txPower - cumulative));
    cumulative += spliceTotal;
    rows.push(row("splices", spliceTotal, cumulative, txPower - cumulative));
    cumulative += connectorTotal;
    rows.push(row("connectors", connectorTotal, cumulative, txPower - cumulative));
    return finish(clean, {
      topology: "tap",
      onuCount: hubs * local,
      hubCount: hubs,
      tapRatio: input.tapRatio,
      localSplit: local,
      throughLoss: tap.through,
      dropLoss: tap.drop,
      fiberKm: worst.fiberKm,
      splitterLoss: worst.splitterLoss,
      rows: rows,
      hubs: hubsOut,
      worstPower: worst.power,
      worstHub: worst.index,
      nodes: [{ key: "olt", power: round(txPower, 3) }].concat(hubsOut.map(function (hub) {
        return { key: "hub", index: hub.index, power: hub.power };
      }))
    });
  }

  return { PRESETS: PRESETS, SPLIT_DB: SPLIT_DB, tapLoss: tapLoss, calculate: calculate };
});

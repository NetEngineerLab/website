"use strict";

function section(id, h2, html) {
  return { id, h2, html };
}

module.exports = [
  {
    slug: "gpon-xgs-pon-coexistence-power-budget",
    tool: "pon-coexistence-wdm-budget-calculator",
    indexGroup: "guides-optical",
    relatedContent: [
      "/tools/pon-coexistence-wdm-budget-calculator/",
      "/tools/pon-splitter-loss/",
      "/topics/ftth-xgs-pon-upgrade/",
      "/guides/pon-splitter-loss-guide/",
      "/guides/onu-rx-power-troubleshooting/"
    ],
    sources: ["https://www.itu.int/rec/T-REC-G.9807.1", "https://www.itu.int/rec/T-REC-G.984.2"],
    associationLinks: [
      { kind: "tool", route: "/tools/pon-coexistence-wdm-budget-calculator/", locales: ["en", "zh"], anchors: { en: "Recheck WDM1r margin on both wavelength sets", zh: "两套波长都按 WDM1r 复算余量" } },
      { kind: "tool", route: "/tools/pon-splitter-loss/", locales: ["en", "zh"], anchors: { en: "Read splitter insertion loss before the class budget", zh: "先读分光插损再套等级预算" } },
      { kind: "article", route: "/guides/pon-splitter-loss-guide/", locales: ["en", "zh"], anchors: { en: "Keep cascade splitter loss in the same ODN", zh: "级联分光损耗仍算在同一条 ODN 里" } },
      { kind: "article", route: "/guides/onu-rx-power-troubleshooting/", locales: ["en", "zh"], anchors: { en: "A passing budget is not an ONU receive reading", zh: "预算通过不等于 ONU 收光读数" } },
      { kind: "topic", role: "return", route: "/topics/ftth-xgs-pon-upgrade/", locales: ["en", "zh"], anchors: { en: "FTTH XGS-PON upgrade topic", zh: "FTTH 升级到 XGS-PON 专题" } }
    ],
    en: {
      title: "GPON and XGS-PON Coexistence Budget: WDM1r Margin Formula | NetEngineerLab",
      description: "Default C+, N2, WDM1r, 10 km and 1:32 prints GPON margin 5.4 dB and XGS-PON margin 3.7 dB. Class budgets, insertion loss and the live calculator.",
      searchIntent: "verify GPON and XGS-PON coexistence optical budget with WDM1r insertion loss",
      h1: "How to check a GPON and XGS-PON coexistence budget",
      eyebrow: "FTTH",
      lead: "Gigabit PON (GPON) and 10-Gigabit Symmetric PON (XGS-PON) share one optical distribution network (ODN) through a coexistence element. The calculator opens on GPON C+, XGS-PON N2, WDM1r, 10 km, 1:32 split, 6 splices, 4 connectors and 3 dB safety. That default prints GPON worst loss 26.6 dB, margin 5.4 dB, XGS-PON worst loss 27.3 dB, margin 3.7 dB, and a pass.",
      meta: ["WDM1r", "GPON margin 5.4 dB", "XGS margin 3.7 dB", "1:32"],
      toolName: "PON Coexistence WDM Budget Calculator",
      toolLead: "Default load is C+, N2, WDM1r, 10 km, 1:32, 6 splices at 0.1 dB, 4 connectors at 0.3 dB and 3 dB safety. Blank IL fields use 0.8 dB GPON and 1.0 dB XGS-PON.",
      toolCta: "Open the coexistence budget calculator",
      cardTitle: "GPON and XGS-PON coexistence: WDM1r budget and split margin",
      cardBlurb: "Default C+, N2, WDM1r, 10 km and 1:32 prints GPON margin 5.4 dB and XGS-PON margin 3.7 dB.",
      toc: [["#formula", "Core formula"], ["#case", "Worked 10 km example"], ["#results", "Result summary"], ["#status", "Status, warning and risk"], ["#standards", "Standards and thresholds"], ["#boundary", "Boundary comparison"]],
      sections: [
        section("formula", "Core formula", `<p>Each wavelength path adds fiber loss, splitter loss, splices, connectors, coexistence insertion loss and safety margin. Margin is the class maximum budget minus the worse of the two wavelengths in that system.</p>
<div class="guide-formula"><p>Path loss = km × α(λ) + split + splices × splice dB + connectors × connector dB + IL + safety</p></div>
<div class="guide-formula"><p>Margin = class max budget − max(downstream path, upstream path)</p></div>
<p>WDM1r default insertion loss is 0.8 dB on GPON and 1.0 dB on XGS-PON. CEx uses 1.2 dB on both. Fiber coefficients in the calculator are 0.40 dB/km at 1270 nm, 0.35 at 1310 nm, 0.25 at 1490 nm and 0.22 at 1577 nm. A 1:32 split is 17.5 dB.</p>`),
        section("case", "Worked 10 km example", `<p>Opened defaults: C+, N2, WDM1r, 10 km, 1:32, 6 × 0.1 dB splices, 4 × 0.3 dB connectors, 3 dB safety.</p>
<div class="guide-formula"><p>Splice total = 0.6 dB; connector total = 1.2 dB; split = 17.5 dB</p></div>
<div class="guide-formula"><p>GPON 1490 nm = 2.5 + 17.5 + 0.6 + 1.2 + 0.8 + 3 = 25.6 dB</p></div>
<div class="guide-formula"><p>GPON 1310 nm = 3.5 + 17.5 + 0.6 + 1.2 + 0.8 + 3 = 26.6 dB</p></div>
<div class="guide-formula"><p>XGS-PON 1577 nm = 2.2 + 17.5 + 0.6 + 1.2 + 1.0 + 3 = 25.5 dB</p></div>
<div class="guide-formula"><p>XGS-PON 1270 nm = 4.0 + 17.5 + 0.6 + 1.2 + 1.0 + 3 = 27.3 dB</p></div>
<div class="guide-formula"><p>GPON margin = 32 − 26.6 = 5.4 dB; XGS-PON margin = 31 − 27.3 = 3.7 dB</p></div>
<p>CEx on the same plant raises GPON IL to 1.2 dB and XGS-PON IL to 1.2 dB. That changed row prints GPON margin 5 dB and XGS-PON margin 3.5 dB.</p>`),
        section("results", "Result summary", `<table><thead><tr><th>Item</th><th>Default result</th></tr></thead><tbody>
<tr><td>GPON 1490 / 1310 nm</td><td>25.6 dB / 26.6 dB</td></tr>
<tr><td>XGS-PON 1577 / 1270 nm</td><td>25.5 dB / 27.3 dB</td></tr>
<tr><td>GPON C+ budget / margin</td><td>32 dB / 5.4 dB</td></tr>
<tr><td>XGS-PON N2 budget / margin</td><td>31 dB / 3.7 dB</td></tr>
<tr><td>Bottleneck</td><td>xgs</td></tr>
<tr><td>Verdict</td><td>pass</td></tr>
</tbody></table>`),
        section("status", "Status, warning and risk", `<p>The default verdict is pass because both margins are at least 3 dB. Margin below 0 dB is fail. Margin below 3 dB, or a worst-path loss below the class minimum, is warn.</p>
<p>Changing the split to 1:64 keeps the other defaults and prints GPON margin 1.9 dB and XGS-PON margin 0.2 dB, with a warn. That 1:64 row is a changed input.</p>`),
        section("standards", "Standards and thresholds", `<p>ITU-T G.984.2 lists GPON B+ 28 dB, C+ 32 dB and C++ 35 dB. ITU-T G.9807.1 lists XGS-PON N1 29 dB, N2 31 dB, E1 33 dB and E2 35 dB. ITU-T G.9805 describes the coexistence element.</p>
<p>The 3 dB warn line is the calculator threshold, not a substitute for the operator residual-margin rule. Connector and splice values are planning defaults.</p>`),
        section("boundary", "Boundary comparison", `<p>B+ with N1 on the default 10 km 1:32 WDM1r plant prints GPON margin 1.4 dB and XGS-PON margin 1.7 dB, both warn. C+ with E1 prints GPON margin 5.4 dB and XGS-PON margin 5.7 dB, pass.</p>
<p>This budget does not replace an OTDR trace, an ONU receive reading or a PON port bandwidth count.</p>`)
      ],
      faq: [
        ["What margin does the default C+ / N2 WDM1r plant print?", "Opened defaults are 10 km, 1:32, 6 splices, 4 connectors and 3 dB safety. GPON margin is 5.4 dB and XGS-PON margin is 3.7 dB. The verdict is pass."],
        ["How much insertion loss does WDM1r add compared with CEx?", "Blank IL fields use 0.8 dB GPON and 1.0 dB XGS-PON for WDM1r, and 1.2 dB on both systems for CEx. On the default plant, CEx lowers the margins to 5 dB and 3.5 dB."],
        ["Does a 1:32 pass still pass at 1:64?", "Not on the default C+ / N2 plant. Changing only the split to 1:64 prints GPON margin 1.9 dB and XGS-PON margin 0.2 dB, which is a warn."],
        ["Can a passing coexistence budget replace an ONU receive check?", "No. The budget is a design loss against the class maximum. ONU receive power is a field reading against sensitivity."]
      ],
      hubReturn: `Part of the <a href="../../topics/ftth-xgs-pon-upgrade/">FTTH XGS-PON upgrade</a> topic.`
    },
    zh: {
      title: "GPON 与 XGS-PON 共存光功率预算：WDM1r 余量计算公式（附在线计算器） | NetEngineerLab",
      description: "默认 C+、N2、WDM1r、10 km、1:32，GPON 余量 5.4 dB，XGS-PON 余量 3.7 dB。附等级预算、插损公式与在线计算器。",
      searchIntent: "核算 GPON 与 XGS-PON 共存光功率预算和 WDM1r 插损余量",
      h1: "GPON 与 XGS-PON 共存预算怎么校核",
      eyebrow: "光纤接入",
      lead: "吉比特无源光网络（GPON）和对称 10G 无源光网络（XGS-PON）通过共存器件共用一条光分配网（ODN）。计算器默认加载 GPON C+、XGS-PON N2、WDM1r、10 km、1:32 分光、6 个熔接点、4 个连接器和 3 dB 安全余量。默认结果是 GPON 最坏损耗 26.6 dB、余量 5.4 dB，XGS-PON 最坏损耗 27.3 dB、余量 3.7 dB，判定通过。",
      meta: ["WDM1r", "GPON 余量 5.4 dB", "XGS 余量 3.7 dB", "1:32"],
      toolName: "PON 共存波分预算计算器",
      toolLead: "默认加载 C+、N2、WDM1r、10 km、1:32、熔接 6×0.1 dB、连接器 4×0.3 dB、安全余量 3 dB。插损留空时 GPON 用 0.8 dB，XGS-PON 用 1.0 dB。",
      toolCta: "PON 共存预算在线计算器",
      cardTitle: "GPON 与 XGS-PON 共存：WDM1r 预算与分光余量",
      cardBlurb: "默认 C+、N2、WDM1r、10 km、1:32，GPON 余量 5.4 dB，XGS-PON 余量 3.7 dB。",
      toc: [["#formula", "核心计算公式"], ["#case", "10 km 默认算例"], ["#results", "计算结果汇总"], ["#status", "状态、告警与风险解读"], ["#standards", "工程标准与常用门限"], ["#boundary", "边界条件与多场景对比"]],
      sections: [
        section("formula", "核心计算公式", `<p>每个波长路径把光纤损耗、分光损耗、熔接、连接器、共存插损和安全余量相加。余量等于该系统等级上限减去两个波长中较差的那条路径。</p>
<div class="guide-formula"><p>路径损耗 = 公里数 × α(λ) + 分光 + 熔接数 × 熔接 dB + 连接器数 × 连接器 dB + 插损 + 安全余量</p></div>
<div class="guide-formula"><p>余量 = 等级上限 − max(下行路径, 上行路径)</p></div>
<p>WDM1r 默认插损是 GPON 0.8 dB、XGS-PON 1.0 dB。CEx 两边都是 1.2 dB。计算器光纤系数是 1270 nm 0.40 dB/km、1310 nm 0.35、1490 nm 0.25、1577 nm 0.22。1:32 分光按 17.5 dB。</p>`),
        section("case", "10 km 默认算例", `<p>打开后的默认输入是 C+、N2、WDM1r、10 km、1:32、熔接 6×0.1 dB、连接器 4×0.3 dB、安全余量 3 dB。</p>
<div class="guide-formula"><p>熔接合计 = 0.6 dB；连接器合计 = 1.2 dB；分光 = 17.5 dB</p></div>
<div class="guide-formula"><p>GPON 1490 nm = 2.5 + 17.5 + 0.6 + 1.2 + 0.8 + 3 = 25.6 dB</p></div>
<div class="guide-formula"><p>GPON 1310 nm = 3.5 + 17.5 + 0.6 + 1.2 + 0.8 + 3 = 26.6 dB</p></div>
<div class="guide-formula"><p>XGS-PON 1577 nm = 2.2 + 17.5 + 0.6 + 1.2 + 1.0 + 3 = 25.5 dB</p></div>
<div class="guide-formula"><p>XGS-PON 1270 nm = 4.0 + 17.5 + 0.6 + 1.2 + 1.0 + 3 = 27.3 dB</p></div>
<div class="guide-formula"><p>GPON 余量 = 32 − 26.6 = 5.4 dB；XGS-PON 余量 = 31 − 27.3 = 3.7 dB</p></div>
<p>同一条线路改成 CEx 后，两边插损都变成 1.2 dB。这一组改动后的结果是 GPON 余量 5 dB，XGS-PON 余量 3.5 dB。</p>`),
        section("results", "计算结果汇总", `<table><thead><tr><th>项目</th><th>默认结果</th></tr></thead><tbody>
<tr><td>GPON 1490 / 1310 nm</td><td>25.6 dB / 26.6 dB</td></tr>
<tr><td>XGS-PON 1577 / 1270 nm</td><td>25.5 dB / 27.3 dB</td></tr>
<tr><td>GPON C+ 预算 / 余量</td><td>32 dB / 5.4 dB</td></tr>
<tr><td>XGS-PON N2 预算 / 余量</td><td>31 dB / 3.7 dB</td></tr>
<tr><td>瓶颈</td><td>xgs</td></tr>
<tr><td>判定</td><td>通过</td></tr>
</tbody></table>`),
        section("status", "状态、告警与风险解读", `<p>默认判定为通过，因为两边余量都不低于 3 dB。余量小于 0 dB 为失败。余量小于 3 dB，或最坏路径损耗低于等级下限，为警告。</p>
<p>只把分光比改成 1:64，其他默认不变时，GPON 余量 1.9 dB，XGS-PON 余量 0.2 dB，判定警告。1:64 是改过输入后的结果。</p>`),
        section("standards", "工程标准与常用门限", `<p>ITU-T G.984.2 给出 GPON B+ 28 dB、C+ 32 dB、C++ 35 dB。ITU-T G.9807.1 给出 XGS-PON N1 29 dB、N2 31 dB、E1 33 dB、E2 35 dB。ITU-T G.9805 说明共存器件。</p>
<p>3 dB 警告线是计算器自己的分档，不能代替运营商的剩余余量规定。连接器和熔接取值是规划默认值。</p>`),
        section("boundary", "边界条件与多场景对比", `<p>默认 10 km、1:32、WDM1r 线路改成 B+ 和 N1 后，GPON 余量 1.4 dB，XGS-PON 余量 1.7 dB，两边都是警告。改成 C+ 和 E1 后，GPON 余量 5.4 dB，XGS-PON 余量 5.7 dB，判定通过。</p>
<p>这条预算不能代替 OTDR 曲线、ONU 收光读数或 PON 口带宽统计。</p>`)
      ],
      faq: [
        ["默认 C+ / N2、WDM1r 线路的余量是多少？", "打开后默认是 10 km、1:32、6 个熔接点、4 个连接器、安全余量 3 dB。GPON 余量 5.4 dB，XGS-PON 余量 3.7 dB，判定通过。"],
        ["WDM1r 和 CEx 的插损差多少？", "插损留空时，WDM1r 按 GPON 0.8 dB、XGS-PON 1.0 dB；CEx 两边都按 1.2 dB。默认线路改成 CEx 后，余量变成 5 dB 和 3.5 dB。"],
        ["1:32 能通过，改成 1:64 还能通过吗？", "默认 C+ / N2 线路不能。只把分光比改成 1:64 时，GPON 余量 1.9 dB，XGS-PON 余量 0.2 dB，判定警告。"],
        ["共存预算通过能否代替 ONU 收光检查？", "不能。预算是设计损耗对等级上限。ONU 收光是现场读数对灵敏度。"]
      ],
      hubReturn: `属于<a href="../../topics/ftth-xgs-pon-upgrade/">FTTH 升级到 XGS-PON</a>专题。`
    }
  }
];

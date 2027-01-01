"use strict";

function section(id, h2, html) {
  return { id, h2, html };
}

module.exports = [
  {
    slug: "5g-nr-throughput-calculation-guide",
    tool: "5g-nr-throughput-calculator",
    indexGroup: "guides-wireless",
    relatedContent: [
      "/tools/5g-nr-throughput-calculator/",
      "/tools/5g-nr-link-budget-coverage-calculator/",
      "/topics/5g-wireless-radio-planning/",
      "/guides/rf-fresnel-zone-clearance-fspl-guide/",
      "/guides/wireless-link-budget-fade-margin/"
    ],
    sources: ["https://www.3gpp.org/dynareport/38306.htm"],
    associationLinks: [
      { kind: "tool", route: "/tools/5g-nr-throughput-calculator/", locales: ["en", "zh"], anchors: { en: "Recalculate the TS 38.306 peak on the live form", zh: "用同一组默认输入复算峰值速率" } },
      { kind: "tool", route: "/tools/5g-nr-link-budget-coverage-calculator/", locales: ["en", "zh"], anchors: { en: "Check MAPL after the peak-rate arithmetic", zh: "峰值算完后再核 MAPL 和小区半径" } },
      { kind: "article", route: "/guides/rf-fresnel-zone-clearance-fspl-guide/", locales: ["en", "zh"], anchors: { en: "Keep Fresnel clearance separate from NR peak rate", zh: "菲涅尔净空不要和 NR 峰值混成一项" } },
      { kind: "article", route: "/guides/wireless-link-budget-fade-margin/", locales: ["en", "zh"], anchors: { en: "Read fade margin on a separate RF hop", zh: "独立射频跳距再看衰落余量" } },
      { kind: "topic", role: "return", route: "/topics/5g-wireless-radio-planning/", locales: ["en", "zh"], anchors: { en: "5G NR radio planning topic", zh: "5G NR 无线规划专题" } }
    ],
    en: {
      title: "5G NR Throughput Formula: TS 38.306 Peak Rate, TDD Split | NetEngineerLab",
      description: "Default FR1 100 MHz, 30 kHz SCS, 4 layers and 256QAM prints 2337 Mbps peak downlink. With 70% TDD downlink the net rate is 1635.9 Mbps. Formula, overhead and calculator.",
      searchIntent: "calculate 5G NR peak throughput with the TS 38.306 formula, TDD split and FR1 overhead",
      h1: "How to calculate 5G NR peak throughput",
      eyebrow: "5G NR",
      lead: "The 3GPP TS 38.306 peak rate is carrier arithmetic. The calculator opens on FR1, 100 MHz, 30 kHz subcarrier spacing (SCS), 4 MIMO layers, 256QAM, scaling 1, one carrier, TDD with 70% downlink, and blank overhead so FR1 uses 0.14 downlink and 0.08 uplink. That default prints 273 PRBs, 2337 Mbps peak downlink, 2500.05 Mbps peak uplink, 1635.9 Mbps net downlink and 750.01 Mbps net uplink.",
      meta: ["273 PRB", "2337 Mbps peak DL", "1635.9 Mbps net DL", "TDD 70/30"],
      toolName: "5G NR Peak Throughput Calculator",
      toolLead: "Default load is FR1, 100 MHz, 30 kHz SCS, 4 layers, 256QAM, scaling 1, CA 1, TDD 70% downlink. Overhead fields stay blank, so the page uses 0.14 and 0.08.",
      toolCta: "Open the 5G NR throughput calculator",
      cardTitle: "5G NR throughput: TS 38.306 formula and the 100 MHz example",
      cardBlurb: "Default FR1 100 MHz, 30 kHz, 4 layers and 256QAM prints 2337 Mbps peak downlink. TDD 70% leaves 1635.9 Mbps net downlink.",
      toc: [["#formula", "Core formula"], ["#case", "Worked 100 MHz example"], ["#results", "Result summary"], ["#status", "Status, warning and risk"], ["#standards", "Standards and thresholds"], ["#boundary", "Boundary comparison"]],
      sections: [
        section("formula", "Core formula", `<p>TS 38.306 clause 4.1.2 writes the approximate peak data rate from layers, modulation order, scaling, the 948/1024 maximum code rate, PRB count, numerology and overhead.</p>
<div class="guide-formula"><p>Ts = 10<sup>−3</sup> / (14 × 2<sup>μ</sup>)</p></div>
<div class="guide-formula"><p>Peak Mbps = 10<sup>−6</sup> × layers × Qm × f × (948/1024) × (NPRB × 12 / Ts) × (1 − OH) × CA</p></div>
<div class="guide-formula"><p>Net DL = Peak DL × TDD DL share; Net UL = Peak UL × (1 − TDD DL share)</p></div>
<p>FR1 downlink overhead defaults to 0.14 and uplink to 0.08. FR2 uses 0.18 and 0.10. FDD sets both TDD shares to 1, so net rate equals peak rate.</p>`),
        section("case", "Worked 100 MHz example", `<p>The opened calculator uses FR1, 100 MHz, 30 kHz SCS, 4 layers, 256QAM (Qm = 8), scaling 1, CA 1 and TDD 70% downlink.</p>
<div class="guide-formula"><p>NPRB = 273; μ = 1; Ts = 0.001 / 28 s</p></div>
<div class="guide-formula"><p>NPRB × 12 / Ts = 91,728,000 resource elements per second</p></div>
<div class="guide-formula"><p>Peak DL = 10<sup>−6</sup> × 4 × 8 × 1 × (948/1024) × 91,728,000 × (1 − 0.14) = 2337.00 Mbps</p></div>
<div class="guide-formula"><p>Peak UL uses OH 0.08 and prints 2500.05 Mbps</p></div>
<div class="guide-formula"><p>Net DL = 2337.00 × 0.70 = 1635.90 Mbps; Net UL = 2500.05 × 0.30 = 750.01 Mbps</p></div>
<p>If the TDD downlink share is changed to 80%, peak rates stay 2337 and 2500.05 Mbps, and the net rates become 1869.6 Mbps downlink and 500.01 Mbps uplink. That 80% row is a changed input, not the opened default.</p>`),
        section("results", "Result summary", `<table><thead><tr><th>Item</th><th>Default result</th></tr></thead><tbody>
<tr><td>NPRB / μ</td><td>273 / 1</td></tr>
<tr><td>Rmax</td><td>948/1024</td></tr>
<tr><td>OH DL / OH UL</td><td>0.14 / 0.08</td></tr>
<tr><td>Peak DL / Peak UL</td><td>2337 Mbps / 2500.05 Mbps</td></tr>
<tr><td>Net DL / Net UL</td><td>1635.9 Mbps / 750.01 Mbps</td></tr>
<tr><td>Verdict</td><td>pass</td></tr>
</tbody></table>`),
        section("status", "Status, warning and risk", `<p>The default verdict is pass. The calculator warns when layers are at least 8, modulation is 256QAM and bandwidth is at least 100 MHz, or when carrier aggregation count is above 8. Those warnings flag an aggressive peak assumption. They do not change the printed Mbps.</p>
<p>A high peak rate with a thin TDD downlink share still leaves a small net downlink. Read peak and net as two different numbers.</p>`),
        section("standards", "Standards and thresholds", `<p>3GPP TS 38.306 defines the peak-rate approximation and the FR1/FR2 overhead defaults used here. 3GPP TS 38.101 gives the FR1 PRB table: 100 MHz at 30 kHz SCS is 273 PRBs.</p>
<p>The 0.14 / 0.08 overhead pair is the calculator default for FR1, not a measured cell overhead. Live scheduler overhead, control channels and retransmission sit outside this peak formula.</p>`),
        section("boundary", "Boundary comparison", `<p>The same 100 MHz, 4-layer, 256QAM, TDD 70% inputs on FR2 at 120 kHz SCS use 66 PRBs and FR2 overhead 0.18 / 0.10. That changed case prints 2154.84 Mbps peak downlink and 1508.39 Mbps net downlink. FR2 is a different PRB table and overhead pair.</p>
<p>Peak throughput does not prove cell radius, MAPL or fronthaul bandwidth. Those checks stay on the coverage and fronthaul calculators.</p>`)
      ],
      faq: [
        ["What peak downlink rate does the default 100 MHz NR carrier print?", "The opened calculator uses FR1, 100 MHz, 30 kHz SCS, 4 layers, 256QAM, scaling 1, one carrier and TDD 70% downlink. Peak downlink is 2337 Mbps and peak uplink is 2500.05 Mbps."],
        ["Why is uplink peak higher than downlink peak on the default row?", "Both directions use the same layers, Qm, PRB count and numerology. FR1 uplink overhead defaults to 0.08 and downlink overhead defaults to 0.14, so the uplink peak is higher before the TDD split."],
        ["How does the 70% TDD downlink share change the default result?", "Net downlink is 2337 × 0.70 = 1635.9 Mbps. Net uplink is 2500.05 × 0.30 = 750.01 Mbps. Peak rates stay unchanged."],
        ["Does a TS 38.306 peak rate prove coverage or fronthaul capacity?", "No. Peak throughput is carrier arithmetic. MAPL, cell radius and eCPRI bandwidth are separate checks."]
      ],
      hubReturn: `Part of the <a href="../../topics/5g-wireless-radio-planning/">5G NR radio planning</a> topic.`
    },
    zh: {
      title: "5G NR 吞吐计算公式：TS 38.306 峰值与 TDD 时隙（附在线计算器） | NetEngineerLab",
      description: "默认 FR1、100 MHz、30 kHz SCS、4 层、256QAM，峰值下行 2337 Mbps。TDD 下行占比 70% 时，净下行 1635.9 Mbps。附计算公式与在线计算器。",
      searchIntent: "按 TS 38.306 公式计算 5G NR 峰值吞吐、TDD 占比和 FR1 开销",
      h1: "5G NR 峰值吞吐怎么算",
      eyebrow: "5G NR",
      lead: "3GPP TS 38.306 按单载波定义峰值速率：先用该载波的带宽、子载波间隔、层数和调制算出峰值，载波聚合时再按载波数叠加。计算器默认加载 FR1、100 MHz、30 kHz 子载波间隔（SCS）、4 层 MIMO、256QAM、缩放因子 1、单载波、TDD 下行 70%，开销栏留空，因此 FR1 下行开销 0.14、上行开销 0.08。默认结果是 273 个 PRB，峰值下行 2337 Mbps，峰值上行 2500.05 Mbps，净下行 1635.9 Mbps，净上行 750.01 Mbps。",
      meta: ["273 PRB", "峰值下行 2337 Mbps", "净下行 1635.9 Mbps", "TDD 70/30"],
      toolName: "5G NR 峰值吞吐计算器",
      toolLead: "默认加载 FR1、100 MHz、30 kHz SCS、4 层、256QAM、缩放 1、载波聚合 1、TDD 下行 70%。开销留空时使用 0.14 和 0.08。",
      toolCta: "5G NR 峰值吞吐在线计算器",
      cardTitle: "5G NR 吞吐：TS 38.306 公式与 100 MHz 算例",
      cardBlurb: "默认 FR1、100 MHz、30 kHz、4 层、256QAM，峰值下行 2337 Mbps。TDD 70% 后净下行 1635.9 Mbps。",
      toc: [["#formula", "核心计算公式"], ["#case", "100 MHz 默认算例"], ["#results", "计算结果汇总"], ["#status", "状态、告警与风险解读"], ["#standards", "工程标准与常用门限"], ["#boundary", "边界条件与多场景对比"]],
      sections: [
        section("formula", "核心计算公式", `<p>TS 38.306 第 4.1.2 条用层数、调制阶数、缩放因子、最大码率 948/1024、PRB 数、参数集和开销估算峰值速率。</p>
<div class="guide-formula"><p>Ts = 10<sup>−3</sup> / (14 × 2<sup>μ</sup>)</p></div>
<div class="guide-formula"><p>峰值 Mbps = 10<sup>−6</sup> × 层数 × Qm × f × (948/1024) × (NPRB × 12 / Ts) × (1 − OH) × 载波数</p></div>
<div class="guide-formula"><p>净下行 = 峰值下行 × TDD 下行占比；净上行 = 峰值上行 × (1 − TDD 下行占比)</p></div>
<p>FR1 下行开销默认 0.14，上行默认 0.08。FR2 分别是 0.18 和 0.10。FDD 时两个方向占比都按 1，净速率等于峰值速率。</p>`),
        section("case", "100 MHz 默认算例", `<p>打开计算器后的默认输入是 FR1、100 MHz、30 kHz SCS、4 层、256QAM（Qm = 8）、缩放 1、载波聚合 1、TDD 下行 70%。</p>
<div class="guide-formula"><p>NPRB = 273；μ = 1；Ts = 0.001 / 28 s</p></div>
<div class="guide-formula"><p>NPRB × 12 / Ts = 每秒 91,728,000 个资源单元</p></div>
<div class="guide-formula"><p>峰值下行 = 10<sup>−6</sup> × 4 × 8 × 1 × (948/1024) × 91,728,000 × (1 − 0.14) = 2337.00 Mbps</p></div>
<div class="guide-formula"><p>峰值上行改用开销 0.08，结果是 2500.05 Mbps</p></div>
<div class="guide-formula"><p>净下行 = 2337.00 × 0.70 = 1635.90 Mbps；净上行 = 2500.05 × 0.30 = 750.01 Mbps</p></div>
<p>若把 TDD 下行占比改成 80%，峰值仍是 2337 Mbps 和 2500.05 Mbps，净下行变成 1869.6 Mbps，净上行变成 500.01 Mbps。80% 这一组是改过输入后的结果，不是打开即得。</p>`),
        section("results", "计算结果汇总", `<table><thead><tr><th>项目</th><th>默认结果</th></tr></thead><tbody>
<tr><td>NPRB / μ</td><td>273 / 1</td></tr>
<tr><td>Rmax</td><td>948/1024</td></tr>
<tr><td>下行开销 / 上行开销</td><td>0.14 / 0.08</td></tr>
<tr><td>峰值下行 / 峰值上行</td><td>2337 Mbps / 2500.05 Mbps</td></tr>
<tr><td>净下行 / 净上行</td><td>1635.9 Mbps / 750.01 Mbps</td></tr>
<tr><td>判定</td><td>通过</td></tr>
</tbody></table>`),
        section("status", "状态、告警与风险解读", `<p>默认判定为通过。层数不少于 8、调制为 256QAM 且带宽不少于 100 MHz，或载波聚合数大于 8 时，计算器给出警告。警告表示峰值假设偏满，不改写已经算出的 Mbps。</p>
<p>峰值很高而 TDD 下行占比偏低时，净下行仍然可能不够。峰值和净速率要分开读。</p>`),
        section("standards", "工程标准与常用门限", `<p>3GPP TS 38.306 给出峰值近似公式和本页使用的 FR1/FR2 开销默认值。3GPP TS 38.101 给出 FR1 的 PRB 表：100 MHz、30 kHz SCS 对应 273 个 PRB。</p>
<p>0.14 / 0.08 是计算器的 FR1 默认开销，不是现场测到的小区开销。调度开销、控制信道和重传不在这条峰值公式里。</p>`),
        section("boundary", "边界条件与多场景对比", `<p>同样 100 MHz、4 层、256QAM、TDD 70%，改到 FR2、120 kHz SCS 后，PRB 变成 66，开销变成 0.18 / 0.10。这一组改动后的结果是峰值下行 2154.84 Mbps，净下行 1508.39 Mbps。FR2 使用另一张 PRB 表和另一对开销。</p>
<p>峰值吞吐不能证明小区半径、最大允许路径损耗（MAPL）或前传带宽。这三项分别在覆盖计算器和前传计算器里核对。</p>`),
      ],
      faq: [
        ["默认 100 MHz NR 载波的峰值下行是多少？", "打开计算器后默认是 FR1、100 MHz、30 kHz SCS、4 层、256QAM、缩放 1、单载波、TDD 下行 70%。峰值下行 2337 Mbps，峰值上行 2500.05 Mbps。"],
        ["默认为什么上行峰值高于下行峰值？", "两个方向的层数、Qm、PRB 和参数集相同。FR1 上行开销默认 0.08，下行开销默认 0.14，所以在 TDD 分割之前上行峰值更高。"],
        ["TDD 下行占比 70% 怎样改写默认结果？", "净下行 = 2337 × 0.70 = 1635.9 Mbps。净上行 = 2500.05 × 0.30 = 750.01 Mbps。峰值速率不变。"],
        ["TS 38.306 峰值速率能否证明覆盖或前传容量？", "不能。TS 38.306 峰值是按单载波算出的速率，载波聚合前先得到这一路的峰值。MAPL、小区半径和 eCPRI 带宽是另外三项核对。"]
      ],
      hubReturn: `属于<a href="../../topics/5g-wireless-radio-planning/">5G NR 无线规划</a>专题。`
    }
  }
];

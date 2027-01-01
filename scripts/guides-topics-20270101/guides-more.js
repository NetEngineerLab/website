"use strict";

function section(id, h2, html) {
  return { id, h2, html };
}

module.exports = [
  {
    slug: "rf-fresnel-zone-clearance-fspl-guide",
    tool: "rf-fresnel-zone-fspl-calculator",
    indexGroup: "guides-wireless",
    relatedContent: [
      "/tools/rf-fresnel-zone-fspl-calculator/",
      "/tools/wireless-link-budget-calculator/",
      "/topics/microwave-point-to-point-links/",
      "/guides/wireless-link-budget-fade-margin/",
      "/guides/5g-nr-throughput-calculation-guide/"
    ],
    sources: ["https://www.itu.int/rec/R-REC-P.526", "https://www.itu.int/rec/R-REC-P.530"],
    associationLinks: [
      { kind: "tool", route: "/tools/rf-fresnel-zone-fspl-calculator/", locales: ["en", "zh"], anchors: { en: "Recalculate FSPL and 60% Fresnel clearance", zh: "复算自由空间损耗和 60% 菲涅尔净空" } },
      { kind: "tool", route: "/tools/wireless-link-budget-calculator/", locales: ["en", "zh"], anchors: { en: "Read fade margin after the clearance check", zh: "净空核对后再看衰落余量" } },
      { kind: "article", route: "/guides/wireless-link-budget-fade-margin/", locales: ["en", "zh"], anchors: { en: "Fade margin is a separate hop check", zh: "衰落余量是另一项跳距核对" } },
      { kind: "article", route: "/guides/5g-nr-throughput-calculation-guide/", locales: ["en", "zh"], anchors: { en: "NR peak rate does not replace path clearance", zh: "NR 峰值速率不能代替路径净空" } },
      { kind: "topic", role: "return", route: "/topics/microwave-point-to-point-links/", locales: ["en", "zh"], anchors: { en: "Microwave point-to-point topic", zh: "微波点对点链路专题" } }
    ],
    en: {
      title: "RF Fresnel Zone Clearance and FSPL Formula: 60% Rule | NetEngineerLab",
      description: "Default 5 GHz, 10 km, 30 m antennas and a 10 m midpoint obstacle prints FSPL 126.42 dB, F1 12.25 m and 18.53 m clearance. Pass. Formula and calculator.",
      searchIntent: "calculate FSPL, first Fresnel radius, 60% clearance and Earth bulge for a microwave hop",
      h1: "How to check RF Fresnel clearance and FSPL",
      eyebrow: "Microwave",
      lead: "A microwave hop needs free-space path loss (FSPL) and first Fresnel-zone clearance. The calculator opens on 5 GHz, 10 km, 30 m transmit and receive height, a 10 m obstacle at 5 km, and K = 1.333. That default prints FSPL 126.42 dB, first-zone radius 12.25 m at the midpoint and at the obstacle, 60% clearance 7.35 m, Earth bulge 1.47 m, line-of-sight height 28.53 m, net clearance 18.53 m and a pass.",
      meta: ["FSPL 126.42 dB", "F1 12.25 m", "Clearance 18.53 m", "Pass"],
      toolName: "RF Fresnel Zone and FSPL Calculator",
      toolLead: "Default load is 5 GHz, 10 km, 30 m / 30 m antennas, obstacle at 5 km and 10 m high, K = 1.333.",
      toolCta: "Open the Fresnel and FSPL calculator",
      cardTitle: "Fresnel clearance and FSPL: 60% rule on a 10 km hop",
      cardBlurb: "Default 5 GHz, 10 km and a 10 m midpoint obstacle prints FSPL 126.42 dB and 18.53 m clearance. The verdict is pass.",
      toc: [["#formula", "Core formula"], ["#case", "Worked 10 km example"], ["#results", "Result summary"], ["#status", "Status, warning and risk"], ["#standards", "Standards and thresholds"], ["#boundary", "Boundary comparison"]],
      sections: [
        section("formula", "Core formula", `<p>The calculator uses the kilometre / gigahertz FSPL form, the 17.32 first-zone approximation, 60% of the obstacle radius, and Earth bulge with the entered K factor.</p>
<div class="guide-formula"><p>FSPL dB = 20 log10(D km) + 20 log10(f MHz) + 32.44</p></div>
<div class="guide-formula"><p>F1 m = 17.32 × sqrt(d1 × d2 / (f GHz × D km))</p></div>
<div class="guide-formula"><p>60% clearance = 0.6 × F1 at the obstacle</p></div>
<div class="guide-formula"><p>Earth bulge m = (d1 × d2) / (12.75 × K)</p></div>
<div class="guide-formula"><p>LOS height = Tx + (Rx − Tx) × (d1 / D) − bulge; net clearance = LOS − obstacle height</p></div>`),
        section("case", "Worked 10 km example", `<p>Opened defaults: 5 GHz, 10 km, 30 m and 30 m, obstacle at 5 km and 10 m, K = 1.333.</p>
<div class="guide-formula"><p>FSPL = 20 log10(10) + 20 log10(5000) + 32.44 = 126.42 dB</p></div>
<div class="guide-formula"><p>F1 midpoint = F1 obstacle = 17.32 × sqrt(5 × 5 / (5 × 10)) = 12.25 m</p></div>
<div class="guide-formula"><p>60% clearance = 0.6 × 12.25 = 7.35 m</p></div>
<div class="guide-formula"><p>Bulge = (5 × 5) / (12.75 × 1.333) = 1.47 m</p></div>
<div class="guide-formula"><p>LOS = 30 − 1.47 = 28.53 m; clearance = 28.53 − 10 = 18.53 m</p></div>
<p>Raising only the obstacle to 20 m prints clearance 8.53 m, still above 7.35 m, so the verdict stays pass. That 20 m row is a changed input.</p>`),
        section("results", "Result summary", `<table><thead><tr><th>Item</th><th>Default result</th></tr></thead><tbody>
<tr><td>FSPL</td><td>126.42 dB</td></tr>
<tr><td>F1 midpoint / obstacle</td><td>12.25 m / 12.25 m</td></tr>
<tr><td>60% clearance</td><td>7.35 m</td></tr>
<tr><td>Earth bulge</td><td>1.47 m</td></tr>
<tr><td>LOS height / net clearance</td><td>28.53 m / 18.53 m</td></tr>
<tr><td>Margin / clearance percent</td><td>11.18 m / 151.3%</td></tr>
<tr><td>Verdict</td><td>pass</td></tr>
</tbody></table>`),
        section("status", "Status, warning and risk", `<p>Pass means net clearance is at least 60% of the first-zone radius at the obstacle. Warn means the path still clears the obstacle, but clearance is below that 60% line. Fail means the obstacle cuts the geometric line of sight, so clearance is negative.</p>
<p>A pass on clearance does not prove fade margin. Rain, multipath and antenna alignment stay on the link-budget and availability calculators.</p>`),
        section("standards", "Standards and thresholds", `<p>ITU-R P.526 covers diffraction and Fresnel clearance practice. ITU-R P.530 covers terrestrial line-of-sight design, including Earth-radius factor K. The calculator default K = 1.333 is the common 4/3 Earth model.</p>
<p>The 60% line is the calculator threshold used for pass versus warn. Some operators use 0.6 F1 plus a fixed extra metre; that extra is not in this engine.</p>`),
        section("boundary", "Boundary comparison", `<p>The same 10 km path at 18 GHz prints FSPL 137.55 dB and F1 6.45 m. Clearance stays 18.53 m because antenna and obstacle heights did not change. Frequency changes FSPL and Fresnel radius, not the geometric LOS height.</p>
<p>FSPL here is free-space loss only. It is not a fade margin and not a fiber power budget.</p>`)
      ],
      faq: [
        ["What FSPL and clearance does the default 5 GHz, 10 km hop print?", "Opened defaults are 30 m antennas, a 10 m obstacle at 5 km and K = 1.333. FSPL is 126.42 dB, F1 is 12.25 m and net clearance is 18.53 m. The verdict is pass."],
        ["Why is 60% of the first Fresnel zone the pass line?", "The calculator treats clearance below 0.6 F1 as warn when the path still clears the obstacle. On the default hop, 60% of 12.25 m is 7.35 m, and 18.53 m is above that line."],
        ["How does K = 4/3 change the default clearance?", "Earth bulge is (5 × 5) / (12.75 × 1.333) = 1.47 m. LOS height is 28.53 m, so a 10 m obstacle leaves 18.53 m."],
        ["Does a Fresnel pass prove fade margin?", "No. Clearance checks geometry. Fade margin still needs EIRP, FSPL, receive level and the fade allowance."]
      ],
      hubReturn: `Part of the <a href="../../topics/microwave-point-to-point-links/">microwave point-to-point</a> topic.`
    },
    zh: {
      title: "射频菲涅尔区净空与自由空间损耗计算公式：60% 标准（附在线计算器） | NetEngineerLab",
      description: "默认 5 GHz、10 km、天线 30 m、中点障碍 10 m，自由空间损耗 126.42 dB，第一菲涅尔半径 12.25 m，净空 18.53 m，判定通过。附公式与在线计算器。",
      searchIntent: "计算微波路径自由空间损耗、第一菲涅尔半径、60% 净空和地球凸起",
      h1: "射频菲涅尔净空和自由空间损耗怎么算",
      eyebrow: "微波",
      lead: "微波跳距要同时核对自由空间路径损耗（FSPL）和第一菲涅尔区净空。计算器默认加载 5 GHz、10 km、收发高度 30 m、障碍在 5 km 处高 10 m、K = 1.333。默认结果是 FSPL 126.42 dB，中点和障碍处第一区半径都是 12.25 m，60% 净空 7.35 m，地球凸起 1.47 m，视距高度 28.53 m，净空 18.53 m，判定通过。",
      meta: ["FSPL 126.42 dB", "F1 12.25 m", "净空 18.53 m", "通过"],
      toolName: "射频菲涅尔区与自由空间损耗计算器",
      toolLead: "默认加载 5 GHz、10 km、天线 30 m / 30 m、障碍 5 km 处高 10 m、K = 1.333。",
      toolCta: "菲涅尔区与自由空间损耗在线计算器",
      cardTitle: "菲涅尔净空与自由空间损耗：10 km 路径的 60% 标准",
      cardBlurb: "默认 5 GHz、10 km、中点障碍 10 m，FSPL 126.42 dB，净空 18.53 m，判定通过。",
      toc: [["#formula", "核心计算公式"], ["#case", "10 km 默认算例"], ["#results", "计算结果汇总"], ["#status", "状态、告警与风险解读"], ["#standards", "工程标准与常用门限"], ["#boundary", "边界条件与多场景对比"]],
      sections: [
        section("formula", "核心计算公式", `<p>计算器使用公里/吉赫形式的自由空间损耗、17.32 第一区近似、障碍处半径的 60%，以及按所填 K 因子计算的地球凸起。</p>
<div class="guide-formula"><p>FSPL dB = 20 log10(D km) + 20 log10(f MHz) + 32.44</p></div>
<div class="guide-formula"><p>F1 m = 17.32 × sqrt(d1 × d2 / (f GHz × D km))</p></div>
<div class="guide-formula"><p>60% 净空 = 0.6 × 障碍处 F1</p></div>
<div class="guide-formula"><p>地球凸起 m = (d1 × d2) / (12.75 × K)</p></div>
<div class="guide-formula"><p>视距高度 = 发端高度 + (收端高度 − 发端高度) × (d1 / D) − 凸起；净空 = 视距高度 − 障碍高度</p></div>`),
        section("case", "10 km 默认算例", `<p>打开后的默认输入是 5 GHz、10 km、30 m 和 30 m、障碍在 5 km 处高 10 m、K = 1.333。</p>
<div class="guide-formula"><p>FSPL = 20 log10(10) + 20 log10(5000) + 32.44 = 126.42 dB</p></div>
<div class="guide-formula"><p>中点 F1 = 障碍处 F1 = 17.32 × sqrt(5 × 5 / (5 × 10)) = 12.25 m</p></div>
<div class="guide-formula"><p>60% 净空 = 0.6 × 12.25 = 7.35 m</p></div>
<div class="guide-formula"><p>凸起 = (5 × 5) / (12.75 × 1.333) = 1.47 m</p></div>
<div class="guide-formula"><p>视距高度 = 30 − 1.47 = 28.53 m；净空 = 28.53 − 10 = 18.53 m</p></div>
<p>只把障碍高度改成 20 m 时，净空变成 8.53 m，仍高于 7.35 m，判定仍是通过。20 m 是改过输入后的结果。</p>`),
        section("results", "计算结果汇总", `<table><thead><tr><th>项目</th><th>默认结果</th></tr></thead><tbody>
<tr><td>自由空间损耗</td><td>126.42 dB</td></tr>
<tr><td>中点 / 障碍处 F1</td><td>12.25 m / 12.25 m</td></tr>
<tr><td>60% 净空</td><td>7.35 m</td></tr>
<tr><td>地球凸起</td><td>1.47 m</td></tr>
<tr><td>视距高度 / 净空</td><td>28.53 m / 18.53 m</td></tr>
<tr><td>余量 / 净空百分比</td><td>11.18 m / 151.3%</td></tr>
<tr><td>判定</td><td>通过</td></tr>
</tbody></table>`),
        section("status", "状态、告警与风险解读", `<p>通过表示净空不低于障碍处第一区半径的 60%。警告表示路径仍高于障碍，但净空低于这条 60% 线。失败表示障碍切断几何视距，净空为负。</p>
<p>净空通过不能证明衰落余量。雨衰、多径和天线对准仍要在链路预算和可用度计算器里核对。</p>`),
        section("standards", "工程标准与常用门限", `<p>ITU-R P.526 说明绕射和菲涅尔净空。ITU-R P.530 说明地面视距设计，包括地球半径因子 K。计算器默认 K = 1.333，对应常用的 4/3 地球模型。</p>
<p>60% 是计算器用来区分通过和警告的门限。有的运维单位在 0.6 F1 之外再加固定米数，那一项不在这台计算器里。</p>`),
        section("boundary", "边界条件与多场景对比", `<p>同一条 10 km 路径改到 18 GHz 后，FSPL 变成 137.55 dB，F1 变成 6.45 m。天线和障碍高度没改，净空仍是 18.53 m。频率改变的是损耗和菲涅尔半径，不是几何视距高度。</p>
<p>这里的 FSPL 只是自由空间损耗。它不是衰落余量，也不是光纤光功率预算。</p>`)
      ],
      faq: [
        ["默认 5 GHz、10 km 跳距的自由空间损耗和净空是多少？", "打开后默认是天线 30 m、障碍在 5 km 处高 10 m、K = 1.333。FSPL 为 126.42 dB，F1 为 12.25 m，净空 18.53 m，判定通过。"],
        ["为什么通过线取第一菲涅尔区的 60%？", "路径仍高于障碍、但净空低于 0.6 F1 时，计算器给出警告。默认跳距上 12.25 m 的 60% 是 7.35 m，18.53 m 高于这条线。"],
        ["K = 4/3 怎样改写默认净空？", "地球凸起 = (5 × 5) / (12.75 × 1.333) = 1.47 m。视距高度 28.53 m，10 m 障碍后还剩 18.53 m。"],
        ["菲涅尔净空通过能否证明衰落余量？", "不能。净空核对的是几何关系。衰落余量还要 EIRP、FSPL、接收电平和衰落预留。"]
      ],
      hubReturn: `属于<a href="../../topics/microwave-point-to-point-links/">微波点对点链路</a>专题。`
    }
  },
  {
    slug: "kubernetes-node-memory-requests-limits-guide",
    tool: "kubernetes-memory-planner",
    indexGroup: "guides-host-optical-checks",
    relatedContent: [
      "/tools/kubernetes-memory-planner/",
      "/tools/server-memory-planner/",
      "/topics/memory-planning/",
      "/topics/cloud-kubernetes-addressing/",
      "/guides/server-vcpu-and-nic-ports/",
      "/guides/raid-write-penalty-storage-iops-guide/"
    ],
    sources: ["https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"],
    associationLinks: [
      { kind: "tool", route: "/tools/kubernetes-memory-planner/", locales: ["en", "zh"], anchors: { en: "Recalculate allocatable, requests and limits", zh: "复算可分配内存、请求和限制" } },
      { kind: "tool", route: "/tools/server-memory-planner/", locales: ["en", "zh"], anchors: { en: "Size host DIMMs before the node reserve", zh: "先配主机内存条再扣节点预留" } },
      { kind: "article", route: "/guides/server-vcpu-and-nic-ports/", locales: ["en", "zh"], anchors: { en: "CPU and NIC counts stay a separate host check", zh: "CPU 和网卡端口仍是另一项主机核对" } },
      { kind: "article", route: "/guides/raid-write-penalty-storage-iops-guide/", locales: ["en", "zh"], anchors: { en: "Storage IOPS does not replace node memory fit", zh: "存储 IOPS 不能代替节点内存是否放得下" } },
      { kind: "topic", role: "return", route: "/topics/memory-planning/", locales: ["en", "zh"], anchors: { en: "Server and memory planning topic", zh: "服务器与内存规划专题" } }
    ],
    en: {
      title: "Kubernetes Memory Requests and Limits: Allocatable Fit Formula | NetEngineerLab",
      description: "Default 16 GiB node minus 2 GiB reserved leaves 14 GiB allocatable. Eight pods at 1 GiB request 8 GiB and fit at 57.14%. Formula, overcommit and calculator.",
      searchIntent: "check Kubernetes node allocatable memory against pod requests, limits and overcommit",
      h1: "How to check Kubernetes requests, limits and allocatable memory",
      eyebrow: "Kubernetes",
      lead: "The scheduler places a pod from its memory request. A limit is the ceiling that pod may use. The calculator opens on a 16 GiB node, 2 GiB reserved, and 8 replicas of a 1 GiB request and 1 GiB limit. Allocatable memory is 14 GiB, total request is 8 GiB, remaining is 6 GiB, request utilization is 57.14%, requests fit, and limits do not overcommit.",
      meta: ["Allocatable 14 GiB", "Requested 8 GiB", "57.14%", "Requests fit"],
      toolName: "Kubernetes Memory Planner",
      toolLead: "Default load is node mode, GiB, 16 GiB node memory, 2 GiB reserved, and 8 replicas at 1 GiB request and 1 GiB limit.",
      toolCta: "Open the Kubernetes memory planner",
      cardTitle: "Kubernetes memory: allocatable, requests, limits and overcommit",
      cardBlurb: "Default 16 GiB node minus 2 GiB reserved leaves 14 GiB. Eight 1 GiB requests use 8 GiB and fit at 57.14%.",
      toc: [["#formula", "Core formula"], ["#case", "Worked default and 4-pod example"], ["#results", "Result summary"], ["#status", "Status, warning and risk"], ["#standards", "Standards and thresholds"], ["#boundary", "Boundary comparison"]],
      sections: [
        section("formula", "Core formula", `<p>In node mode, allocatable memory is node memory minus reserved memory. Binary GiB uses 2<sup>30</sup> bytes. A blank limit is unlimited, not zero.</p>
<div class="guide-formula"><p>Allocatable = node memory − reserved memory</p></div>
<div class="guide-formula"><p>Total requested = Σ (pod request × replicas)</p></div>
<div class="guide-formula"><p>Total limit = Σ (pod limit × replicas), unless any used row has a blank limit</p></div>
<div class="guide-formula"><p>Requests fit when total requested ≤ allocatable. Limit overcommit when total limit &gt; allocatable, or when any limit is blank.</p></div>`),
        section("case", "Worked default and 4-pod example", `<p>Opened defaults: 16 GiB node, 2 GiB reserved, 8 replicas, request 1 GiB, limit 1 GiB.</p>
<div class="guide-formula"><p>Allocatable = 16 − 2 = 14 GiB</p></div>
<div class="guide-formula"><p>Total requested = 8 × 1 = 8 GiB; remaining = 6 GiB; utilization = 8 / 14 = 57.14%</p></div>
<p>A 4-row example, entered after the default load, uses a 32 GiB node and 4 GiB reserved, so allocatable is 28 GiB. Row 1 is 2 GiB request, 4 GiB limit, 4 replicas. Row 2 is 1 / 2 / 4. Row 3 is 0.5 / 1 / 8. Row 4 is 4 / 8 / 1. Total requested is 20 GiB, total limit is 40 GiB, remaining is 8 GiB, utilization is 71.43%. Requests fit. Limits overcommit because 40 GiB is above 28 GiB. Those 4-row numbers are changed inputs, not the opened default.</p>`),
        section("results", "Result summary", `<table><thead><tr><th>Item</th><th>Default result</th></tr></thead><tbody>
<tr><td>Node / reserved / allocatable</td><td>16 GiB / 2 GiB / 14 GiB</td></tr>
<tr><td>Total requested / total limit</td><td>8 GiB / 8 GiB</td></tr>
<tr><td>Remaining</td><td>6 GiB</td></tr>
<tr><td>Request utilization</td><td>57.14%</td></tr>
<tr><td>Requests fit</td><td>Yes</td></tr>
<tr><td>Limit overcommit</td><td>No</td></tr>
</tbody></table>`),
        section("status", "Status, warning and risk", `<p>If total requested is above allocatable, the scheduler cannot place the plan. That is a fit failure. If requests fit and limits exceed allocatable, or a limit is blank, the page reports limit overcommit. Overcommit is a risk, not a scheduling failure.</p>
<p>The overcommit preset keeps 16 GiB and 2 GiB reserved, then uses 10 replicas at 0.5 GiB request and 2 GiB limit. Requested memory is 5 GiB and fits. Limit memory is 20 GiB and overcommits the 14 GiB allocatable.</p>`),
        section("standards", "Standards and thresholds", `<p>Kubernetes documents requests as the scheduling reservation and limits as the usage ceiling. Allocatable is the node capacity left after kube-reserved, system-reserved and eviction thresholds. This calculator does not invent those reserves; the reserved field is the value you enter.</p>
<p>The fit test is total requested ≤ allocatable. There is no extra utilization target inside the engine.</p>`),
        section("boundary", "Boundary comparison", `<p>The no-fit preset uses 8 GiB allocatable and 5 replicas at 2 GiB request and limit. Total requested is 10 GiB, remaining is −2 GiB, utilization is 125%, and requests do not fit.</p>
<p>This node check does not size DIMMs, CPU, or pod CIDR ranges. Those stay on the host memory, vCPU and Kubernetes addressing tools.</p>`)
      ],
      faq: [
        ["What allocatable memory does the default Kubernetes node print?", "The opened calculator uses a 16 GiB node and 2 GiB reserved, so allocatable is 14 GiB. Eight 1 GiB requests use 8 GiB and leave 6 GiB."],
        ["When do requests fit but limits still overcommit?", "Requests fit when the request sum is at most allocatable. Limits overcommit when the limit sum is above allocatable, or when any used row has a blank limit."],
        ["What does a blank memory limit mean in this planner?", "A blank limit is unlimited, not zero. The limit total is then unbounded, and the page reports limit overcommit even if requests fit."],
        ["Does a fitting request sum prove the node will not OOM?", "No. Fit only means the scheduler can reserve the requests. Limits above allocatable, or missing limits, can still overcommit the node."]
      ],
      hubReturn: `Part of the <a href="../../topics/memory-planning/">server and memory planning</a> topic.`
    },
    zh: {
      title: "Kubernetes 节点内存请求与限制计算公式：可分配容量校核（附在线计算器） | NetEngineerLab",
      description: "默认 16 GiB 节点减去 2 GiB 预留后，可分配 14 GiB。8 个 1 GiB 请求合计 8 GiB，利用率 57.14%，请求放得下。附公式与在线计算器。",
      searchIntent: "用可分配内存校核 Kubernetes Pod 请求、限制和超分风险",
      h1: "Kubernetes 请求、限制和可分配内存怎么校核",
      eyebrow: "Kubernetes",
      lead: "调度器按内存请求放置 Pod。限制是这个 Pod 可以使用的上限。计算器默认加载 16 GiB 节点、2 GiB 预留，以及 8 个副本、每个请求 1 GiB、限制 1 GiB。可分配内存 14 GiB，请求合计 8 GiB，剩余 6 GiB，请求利用率 57.14%，请求放得下，限制也没有超分。",
      meta: ["可分配 14 GiB", "请求 8 GiB", "57.14%", "请求放得下"],
      toolName: "Kubernetes 内存规划器",
      toolLead: "默认加载节点模式、GiB、节点内存 16 GiB、预留 2 GiB，以及 8 个副本、请求 1 GiB、限制 1 GiB。",
      toolCta: "Kubernetes 内存规划在线计算器",
      cardTitle: "Kubernetes 内存：可分配、请求、限制与超分",
      cardBlurb: "默认 16 GiB 节点减去 2 GiB 预留后可分配 14 GiB。8 个 1 GiB 请求占用 8 GiB，利用率 57.14%。",
      toc: [["#formula", "核心计算公式"], ["#case", "默认算例与四行示例"], ["#results", "计算结果汇总"], ["#status", "状态、告警与风险解读"], ["#standards", "工程标准与常用门限"], ["#boundary", "边界条件与多场景对比"]],
      sections: [
        section("formula", "核心计算公式", `<p>节点模式下，可分配内存等于节点内存减去预留内存。二进制 GiB 按 2<sup>30</sup> 字节。限制留空表示无上限，不是 0。</p>
<div class="guide-formula"><p>可分配 = 节点内存 − 预留内存</p></div>
<div class="guide-formula"><p>请求合计 = Σ（Pod 请求 × 副本数）</p></div>
<div class="guide-formula"><p>限制合计 = Σ（Pod 限制 × 副本数）；任一使用中的行限制留空时，限制合计无上限</p></div>
<div class="guide-formula"><p>请求合计 ≤ 可分配时，请求放得下。限制合计高于可分配，或存在空白限制时，属于限制超分。</p></div>`),
        section("case", "默认算例与四行示例", `<p>打开后的默认输入是节点 16 GiB、预留 2 GiB、8 个副本、请求 1 GiB、限制 1 GiB。</p>
<div class="guide-formula"><p>可分配 = 16 − 2 = 14 GiB</p></div>
<div class="guide-formula"><p>请求合计 = 8 × 1 = 8 GiB；剩余 = 6 GiB；利用率 = 8 / 14 = 57.14%</p></div>
<p>四行示例要在默认加载之后另行填写：节点 32 GiB、预留 4 GiB，可分配 28 GiB。第 1 行请求 2 GiB、限制 4 GiB、4 副本。第 2 行 1 / 2 / 4。第 3 行 0.5 / 1 / 8。第 4 行 4 / 8 / 1。请求合计 20 GiB，限制合计 40 GiB，剩余 8 GiB，利用率 71.43%。请求放得下。限制合计 40 GiB 高于 28 GiB，属于限制超分。这组四行数字是改过输入后的结果，不是打开即得。</p>`),
        section("results", "计算结果汇总", `<table><thead><tr><th>项目</th><th>默认结果</th></tr></thead><tbody>
<tr><td>节点 / 预留 / 可分配</td><td>16 GiB / 2 GiB / 14 GiB</td></tr>
<tr><td>请求合计 / 限制合计</td><td>8 GiB / 8 GiB</td></tr>
<tr><td>剩余</td><td>6 GiB</td></tr>
<tr><td>请求利用率</td><td>57.14%</td></tr>
<tr><td>请求是否放得下</td><td>是</td></tr>
<tr><td>限制是否超分</td><td>否</td></tr>
</tbody></table>`),
        section("status", "状态、告警与风险解读", `<p>请求合计高于可分配时，调度器不能放置这套规划，这是放不下。请求放得下、但限制高于可分配，或限制留空时，页面报告限制超分。超分是风险，不是调度失败。</p>
<p>超分预设仍用 16 GiB 和 2 GiB 预留，改成 10 个副本、请求 0.5 GiB、限制 2 GiB。请求合计 5 GiB，放得下。限制合计 20 GiB，超过 14 GiB 可分配内存。</p>`),
        section("standards", "工程标准与常用门限", `<p>Kubernetes 文档把请求写成调度预留，把限制写成使用上限。可分配内存是扣除 kube 预留、系统预留和驱逐阈值之后的节点容量。这台计算器不自动填写这些预留，预留栏就是你输入的值。</p>
<p>放得下的判定是请求合计 ≤ 可分配。引擎里没有另设利用率目标。</p>`),
        section("boundary", "边界条件与多场景对比", `<p>放不下预设使用 8 GiB 可分配，以及 5 个副本、请求和限制都是 2 GiB。请求合计 10 GiB，剩余 −2 GiB，利用率 125%，请求放不下。</p>
<p>这项节点校核不能代替内存条选型、CPU 或 Pod CIDR。那些分别在主机内存、vCPU 和 Kubernetes 地址工具里核对。</p>`)
      ],
      faq: [
        ["默认可分配内存是多少？", "打开后默认是 16 GiB 节点、2 GiB 预留，可分配 14 GiB。8 个 1 GiB 请求占用 8 GiB，剩余 6 GiB。"],
        ["什么时候请求放得下，限制仍然超分？", "请求合计不超过可分配时，请求放得下。限制合计高于可分配，或任一使用中的行限制留空时，属于限制超分。"],
        ["内存限制留空表示什么？", "限制留空表示无上限，不是 0。这时限制合计没有上限，即使请求放得下，页面也会报告限制超分。"],
        ["请求合计放得下，能否证明节点不会 OOM？", "不能。放得下只说明调度器能预留这些请求。限制高于可分配，或缺少限制，节点仍可能超分。"]
      ],
      hubReturn: `属于<a href="../../topics/memory-planning/">服务器与内存规划</a>专题。`
    }
  },
  {
    slug: "raid-write-penalty-storage-iops-guide",
    tool: "server-storage-iops-planner",
    indexGroup: "guides-host-optical-checks",
    relatedContent: [
      "/tools/server-storage-iops-planner/",
      "/tools/raid-storage-capacity-calculator/",
      "/topics/storage-iops-raid-performance/",
      "/guides/kubernetes-node-memory-requests-limits-guide/",
      "/guides/server-vcpu-and-nic-ports/"
    ],
    sources: ["https://www.snia.org/"],
    associationLinks: [
      { kind: "tool", route: "/tools/server-storage-iops-planner/", locales: ["en", "zh"], anchors: { en: "Recalculate RAID write penalty and effective IOPS", zh: "复算 RAID 写惩罚和有效 IOPS" } },
      { kind: "tool", route: "/tools/raid-storage-capacity-calculator/", locales: ["en", "zh"], anchors: { en: "Check usable RAID capacity after the IOPS mix", zh: "IOPS 组合算完后再核可用容量" } },
      { kind: "article", route: "/guides/kubernetes-node-memory-requests-limits-guide/", locales: ["en", "zh"], anchors: { en: "Node memory fit is a separate host check", zh: "节点内存是否放得下是另一项主机核对" } },
      { kind: "article", route: "/guides/server-vcpu-and-nic-ports/", locales: ["en", "zh"], anchors: { en: "vCPU and NIC ports do not size disk IOPS", zh: "vCPU 和网卡端口不能代替磁盘 IOPS" } },
      { kind: "topic", role: "return", route: "/topics/storage-iops-raid-performance/", locales: ["en", "zh"], anchors: { en: "Storage IOPS and RAID topic", zh: "存储 IOPS 与 RAID 专题" } }
    ],
    en: {
      title: "RAID Write Penalty and Storage IOPS Formula: RAID 10 Example | NetEngineerLab",
      description: "Default 4 drives, 200 IOPS, 75% read and RAID 10 penalty 2 prints 800 raw IOPS and 640 effective IOPS. Formula, media comparison and calculator.",
      searchIntent: "calculate RAID write penalty, effective IOPS and mixed read-write storage throughput",
      h1: "How to calculate RAID write penalty and storage IOPS",
      eyebrow: "Storage",
      lead: "Random IOPS on a RAID set are not the raw drive sum once writes pay a penalty. The calculator opens on 4 drives, 200 IOPS per drive, 75% read, RAID 1 or 10 with write penalty 2, and 16 KB blocks. That default prints 800 raw IOPS, 640 effective IOPS, 480 read IOPS, 160 write IOPS and 10 MB/s.",
      meta: ["800 raw IOPS", "640 effective IOPS", "Penalty 2", "10 MB/s"],
      toolName: "Server Storage IOPS and Throughput Planner",
      toolLead: "Default load is 4 drives, 200 IOPS per drive, 75% read, RAID 1 or 10 penalty 2, and 16 KB blocks.",
      toolCta: "Open the storage IOPS planner",
      cardTitle: "RAID write penalty and IOPS: the default RAID 10 row",
      cardBlurb: "Default 4 × 200 IOPS, 75% read and penalty 2 prints 800 raw IOPS and 640 effective IOPS.",
      toc: [["#formula", "Core formula"], ["#case", "Worked RAID 10 example"], ["#results", "Result summary"], ["#status", "Status, warning and risk"], ["#standards", "Standards and thresholds"], ["#boundary", "Boundary comparison"]],
      sections: [
        section("formula", "Core formula", `<p>Raw IOPS are drive count times per-drive random IOPS. The mixed workload divides that raw figure by the read share plus the write share times the write penalty.</p>
<div class="guide-formula"><p>Raw IOPS = drives × IOPS per drive</p></div>
<div class="guide-formula"><p>Effective IOPS = raw IOPS / (read ratio + write ratio × write penalty)</p></div>
<div class="guide-formula"><p>Read IOPS = effective × read ratio; write IOPS = effective × write ratio</p></div>
<div class="guide-formula"><p>Throughput MB/s = effective IOPS × block KB / 1024</p></div>
<p>The preset penalties are RAID 0 = 1, RAID 1 or 10 = 2, RAID 5 = 4, RAID 6 = 6.</p>`),
        section("case", "Worked RAID 10 example", `<p>Opened defaults: 4 drives, 200 IOPS, 75% read, penalty 2, 16 KB.</p>
<div class="guide-formula"><p>Raw IOPS = 4 × 200 = 800</p></div>
<div class="guide-formula"><p>Denominator = 0.75 + 0.25 × 2 = 1.25</p></div>
<div class="guide-formula"><p>Effective IOPS = 800 / 1.25 = 640</p></div>
<div class="guide-formula"><p>Read IOPS = 480; write IOPS = 160; throughput = 640 × 16 / 1024 = 10 MB/s</p></div>
<p>Keeping the same drives, IOPS, mix and block size, RAID 5 penalty 4 prints 457.1429 effective IOPS and 7.1429 MB/s. RAID 6 penalty 6 prints 355.5556 effective IOPS and 5.5556 MB/s. Those RAID 5 and RAID 6 rows are changed inputs.</p>`),
        section("results", "Result summary", `<table><thead><tr><th>Item</th><th>Default result</th></tr></thead><tbody>
<tr><td>Raw IOPS</td><td>800</td></tr>
<tr><td>Write percent / penalty</td><td>25% / 2</td></tr>
<tr><td>Effective IOPS</td><td>640</td></tr>
<tr><td>Read / write IOPS</td><td>480 / 160</td></tr>
<tr><td>Throughput</td><td>10 MB/s</td></tr>
</tbody></table>
<table><thead><tr><th>Media, entered IOPS</th><th>Effective IOPS</th><th>Throughput</th></tr></thead><tbody>
<tr><td>8 × NVMe at 50,000, 70% read, RAID 5, 8 KB</td><td>210526.3158</td><td>1644.7368 MB/s</td></tr>
<tr><td>8 × SATA SSD at 20,000, same mix</td><td>84210.5263</td><td>657.8947 MB/s</td></tr>
<tr><td>8 × SAS HDD at 200, same mix</td><td>842.1053</td><td>6.5789 MB/s</td></tr>
</tbody></table>
<p>The media table uses entered per-drive IOPS. Those figures are not the opened default.</p>`),
        section("status", "Status, warning and risk", `<p>This planner prints IOPS and throughput. It does not emit a pass/fail badge. Risk shows up when the effective IOPS sit under the application random-I/O demand, or when a rebuild must read surviving members while the same penalty still applies to writes.</p>
<p>A higher raw IOPS number with RAID 5 or RAID 6 can still lose to RAID 10 on a write-heavy mix, because the penalty is 4 or 6 instead of 2.</p>`),
        section("standards", "Standards and thresholds", `<p>The write-penalty values 1, 2, 4 and 6 are the calculator presets for RAID 0, RAID 1/10, RAID 5 and RAID 6. They are planning factors for random writes, not a SNIA certification result.</p>
<p>Per-drive IOPS must come from the media and queue depth you intend to run. The default 200 IOPS row is a small planning example, not an NVMe rating.</p>`),
        section("boundary", "Boundary comparison", `<p>RAID capacity is a different check: usable tebibytes after parity or mirrors. Log and flow retention are also different: NetFlow and syslog storage grow with events per second and days kept.</p>
<p>Effective IOPS do not prove latency, rebuild time or cache hit rate.</p>`)
      ],
      faq: [
        ["What effective IOPS does the default RAID 10 row print?", "Opened defaults are 4 drives, 200 IOPS, 75% read, penalty 2 and 16 KB. Raw IOPS are 800 and effective IOPS are 640. Throughput is 10 MB/s."],
        ["Why is the RAID 5 write penalty 4?", "A random RAID 5 write typically reads old data and old parity, then writes new data and new parity. The calculator preset uses 4. RAID 6 uses 6. RAID 1 or 10 uses 2."],
        ["How does the 75/25 mix change 800 raw IOPS?", "The denominator is 0.75 + 0.25 × 2 = 1.25, so 800 / 1.25 = 640 effective IOPS. Read IOPS are 480 and write IOPS are 160."],
        ["Does a higher raw IOPS count prove the array meets the application?", "No. Compare effective IOPS after the write penalty with the random-I/O demand. Capacity, latency and rebuild time are separate checks."]
      ],
      hubReturn: `Part of the <a href="../../topics/storage-iops-raid-performance/">storage IOPS and RAID</a> topic.`
    },
    zh: {
      title: "RAID 写惩罚与存储 IOPS 计算公式：RAID 10 算例（附在线计算器） | NetEngineerLab",
      description: "默认 4 块盘、每盘 200 IOPS、读 75%、RAID 10 写惩罚 2，原始 IOPS 800，有效 IOPS 640。附公式、介质对比与在线计算器。",
      searchIntent: "计算 RAID 写惩罚、有效 IOPS 和读写混合吞吐",
      h1: "RAID 写惩罚和存储 IOPS 怎么算",
      eyebrow: "存储",
      lead: "RAID 组的随机 IOPS 不能直接用各盘 IOPS 相加，因为写操作要付出惩罚。计算器默认加载 4 块盘、每盘 200 IOPS、读 75%、RAID 1 或 10 写惩罚 2、块大小 16 KB。默认结果是原始 IOPS 800，有效 IOPS 640，读 IOPS 480，写 IOPS 160，吞吐 10 MB/s。",
      meta: ["原始 800 IOPS", "有效 640 IOPS", "惩罚 2", "10 MB/s"],
      toolName: "服务器存储 IOPS 与吞吐规划器",
      toolLead: "默认加载 4 块盘、每盘 200 IOPS、读 75%、RAID 1 或 10 惩罚 2、块大小 16 KB。",
      toolCta: "存储 IOPS 在线计算器",
      cardTitle: "RAID 写惩罚与 IOPS：默认 RAID 10 算例",
      cardBlurb: "默认 4×200 IOPS、读 75%、惩罚 2，原始 IOPS 800，有效 IOPS 640。",
      toc: [["#formula", "核心计算公式"], ["#case", "RAID 10 默认算例"], ["#results", "计算结果汇总"], ["#status", "状态、告警与风险解读"], ["#standards", "工程标准与常用门限"], ["#boundary", "边界条件与多场景对比"]],
      sections: [
        section("formula", "核心计算公式", `<p>原始 IOPS 等于盘数乘以单盘随机 IOPS。混合负载再用读比例加上写比例乘写惩罚，去除原始值。</p>
<div class="guide-formula"><p>原始 IOPS = 盘数 × 单盘 IOPS</p></div>
<div class="guide-formula"><p>有效 IOPS = 原始 IOPS / (读比例 + 写比例 × 写惩罚)</p></div>
<div class="guide-formula"><p>读 IOPS = 有效 IOPS × 读比例；写 IOPS = 有效 IOPS × 写比例</p></div>
<div class="guide-formula"><p>吞吐 MB/s = 有效 IOPS × 块大小 KB / 1024</p></div>
<p>预设写惩罚是 RAID 0 = 1，RAID 1 或 10 = 2，RAID 5 = 4，RAID 6 = 6。</p>`),
        section("case", "RAID 10 默认算例", `<p>打开后的默认输入是 4 块盘、200 IOPS、读 75%、惩罚 2、16 KB。</p>
<div class="guide-formula"><p>原始 IOPS = 4 × 200 = 800</p></div>
<div class="guide-formula"><p>分母 = 0.75 + 0.25 × 2 = 1.25</p></div>
<div class="guide-formula"><p>有效 IOPS = 800 / 1.25 = 640</p></div>
<div class="guide-formula"><p>读 IOPS = 480；写 IOPS = 160；吞吐 = 640 × 16 / 1024 = 10 MB/s</p></div>
<p>盘数、单盘 IOPS、读写比和块大小不变，改成 RAID 5 惩罚 4 时，有效 IOPS 为 457.1429，吞吐 7.1429 MB/s。改成 RAID 6 惩罚 6 时，有效 IOPS 为 355.5556，吞吐 5.5556 MB/s。RAID 5 和 RAID 6 是改过输入后的结果。</p>`),
        section("results", "计算结果汇总", `<table><thead><tr><th>项目</th><th>默认结果</th></tr></thead><tbody>
<tr><td>原始 IOPS</td><td>800</td></tr>
<tr><td>写比例 / 写惩罚</td><td>25% / 2</td></tr>
<tr><td>有效 IOPS</td><td>640</td></tr>
<tr><td>读 / 写 IOPS</td><td>480 / 160</td></tr>
<tr><td>吞吐</td><td>10 MB/s</td></tr>
</tbody></table>
<table><thead><tr><th>介质与填入的单盘 IOPS</th><th>有效 IOPS</th><th>吞吐</th></tr></thead><tbody>
<tr><td>8 块 NVMe、每盘 50000、读 70%、RAID 5、8 KB</td><td>210526.3158</td><td>1644.7368 MB/s</td></tr>
<tr><td>8 块 SATA SSD、每盘 20000、同一组合</td><td>84210.5263</td><td>657.8947 MB/s</td></tr>
<tr><td>8 块 SAS HDD、每盘 200、同一组合</td><td>842.1053</td><td>6.5789 MB/s</td></tr>
</tbody></table>
<p>介质对比表使用另行填入的单盘 IOPS，不是打开即得的默认结果。</p>`),
        section("status", "状态、告警与风险解读", `<p>这台规划器给出 IOPS 和吞吐，不给出通过或失败徽章。风险出现在有效 IOPS 低于应用随机 I/O 需求时，或重建期间仍要读取存活成员、写惩罚也还在时。</p>
<p>原始 IOPS 更高的 RAID 5 或 RAID 6，在写比例偏高时仍可能不如 RAID 10，因为惩罚是 4 或 6，而不是 2。</p>`),
        section("standards", "工程标准与常用门限", `<p>写惩罚 1、2、4、6 是计算器对 RAID 0、RAID 1/10、RAID 5、RAID 6 的预设。它们是随机写的规划因子，不是 SNIA 认证结果。</p>
<p>单盘 IOPS 要按准备运行的介质和队列深度填写。默认 200 IOPS 是小型规划示例，不是 NVMe 标称值。</p>`),
        section("boundary", "边界条件与多场景对比", `<p>RAID 容量是另一项核对：镜像或校验之后的可用太字节。日志和流量保留也是另一项：NetFlow 和 syslog 存储随每秒事件数和保留天数增长。</p>
<p>有效 IOPS 不能证明时延、重建时间或缓存命中率。</p>`)
      ],
      faq: [
        ["默认 RAID 10 的有效 IOPS 是多少？", "打开后默认是 4 块盘、200 IOPS、读 75%、惩罚 2、16 KB。原始 IOPS 800，有效 IOPS 640，吞吐 10 MB/s。"],
        ["为什么 RAID 5 的写惩罚是 4？", "随机 RAID 5 写通常要读旧数据和旧校验，再写新数据和新校验。计算器预设用 4。RAID 6 用 6。RAID 1 或 10 用 2。"],
        ["75/25 读写比怎样改写 800 原始 IOPS？", "分母是 0.75 + 0.25 × 2 = 1.25，所以 800 / 1.25 = 640 有效 IOPS。读 IOPS 480，写 IOPS 160。"],
        ["原始 IOPS 更高能否证明阵列满足应用？", "不能。要把写惩罚之后的有效 IOPS 和应用随机 I/O 需求对比。容量、时延和重建时间是另外的核对。"]
      ],
      hubReturn: `属于<a href="../../topics/storage-iops-raid-performance/">存储 IOPS 与 RAID</a>专题。`
    }
  }
];

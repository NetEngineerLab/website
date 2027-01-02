"use strict";

function table(headers, rows) {
  const head = headers.map((cell) => `<th>${cell}</th>`).join("");
  const body = rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("");
  return `<table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
}

function sections(map) {
  return Object.entries(map).map(([id, block]) => ({ id, h2: block.h2, html: block.html }));
}

function toc(map) {
  return Object.entries(map).map(([id, block]) => [`#${id}`, block.h2]);
}

const gpon = {
  overview: { h2: "Opened default", html: `<p>The optical power budget calculator opens on Gigabit Passive Optical Network (GPON) Class C+, 10 km, 0.30 dB/km, and a 1:8 plus 1:8 cascade. That default prints fiber 3.0 dB, splice 0.6 dB, connector 1.2 dB, splitter 21.0 dB, physical loss 25.8 dB, design loss 28.8 dB, remaining margin 3.2 dB and receive power -22.8 dBm. The status is healthy.</p>` },
  formula: { h2: "Core formula", html: `<p>Physical loss adds fiber, splices, connectors and splitter insertion. Design loss adds the engineering margin. Remaining margin is the Class budget minus design loss. Receive power is transmit power minus physical loss.</p><div class="guide-formula"><p>Fiber = distance × attenuation</p></div><div class="guide-formula"><p>Physical = fiber + splices + connectors + splitter</p></div><div class="guide-formula"><p>Design = physical + margin; Remain = budget − design; Rx = Tx − physical</p></div><p>On the opened default: fiber 10 × 0.30 = 3.0 dB, splices 6 × 0.1 = 0.6 dB, connectors 4 × 0.3 = 1.2 dB, splitters 10.5 + 10.5 = 21.0 dB. Physical 25.8 dB. Design 25.8 + 3 = 28.8 dB. Class C+ budget 32 dB leaves 3.2 dB. Rx = 3 − 25.8 = -22.8 dBm.</p>` },
  case: { h2: "20 km 1:32 case", html: `<p>The 20 km Fiber to the Home (FTTH) case changes the inputs. Distance 20 km, attenuation 0.30 dB/km, 8 splices, 6 connectors and one 1:32 splitter at 17.0 dB. These are changed inputs, not the opened default.</p><div class="guide-formula"><p>Fiber = 20 × 0.30 = 6.0 dB; splices = 0.8 dB; connectors = 1.8 dB; splitter = 17.0 dB</p></div><div class="guide-formula"><p>Physical = 25.6 dB; design = 28.6 dB; remain = 3.4 dB; Rx = 3 − 25.6 = -22.6 dBm</p></div><p>The same changed case stays healthy. Sensitivity margin is 7.4 dB and overload margin is 10.6 dB. Maximum optical distance prints 31.33 km.</p><p>A 1:4 plus 1:8 cascade is a second changed case. On the optical power budget calculator the 1:4 insertion is 7.0 dB and the 1:8 insertion is 10.5 dB, total 17.5 dB. Physical loss becomes 26.1 dB, design loss 29.1 dB, remaining margin 2.9 dB and Rx -23.1 dBm. Remaining margin below 3 dB marks a warning.</p><p>The PON splitter loss calculator uses 7.2 dB for 1:4, not 7.0 dB. The same cascade on that calculator prints splitter 17.7 dB, physical 26.3 dB, design 29.3 dB, remain 2.7 dB and Rx -23.3 dBm, also a warning. Use the insertion table of the calculator you are reading.</p><p>Class B+ is another changed case: Tx 1.5 dBm, Tx max 5 dBm, sensitivity -28 dBm and penalty 0.5 dB, still 20 km and 1:32. Remaining margin falls to 0.4 dB and the status is warning.</p><p>The Optical Network Unit (ONU) receive calculator opens on a measured -18 dBm against -27 dBm sensitivity, margin 9 dB, healthy. The changed model uses Tx 3 dBm, 20 km, 0.3 dB/km, 8 splices, 6 connectors and 1:32. Modeled loss is 25.6 dB and expected Rx is -22.6 dBm. A measured -24.6 dBm is 2 dB worse than the model. Inferred extra loss is 2 dB. Sensitivity margin is 3.4 dB and the status stays healthy.</p>` },
  results: { h2: "Result summary", html: table(["Check", "Inputs", "Result", "Status"], [["Opened C+ default", "10 km, 1:8+1:8", "Physical 25.8 dB, remain 3.2 dB, Rx -22.8 dBm", "healthy"], ["20 km 1:32 case", "Changed 20 km, 1:32", "Physical 25.6 dB, remain 3.4 dB, Rx -22.6 dBm", "healthy"], ["OPB 1:4+1:8 cascade", "Changed 7.0+10.5 dB", "Physical 26.1 dB, remain 2.9 dB, Rx -23.1 dBm", "warning"], ["Splitter 1:4+1:8 cascade", "Changed 7.2+10.5 dB", "Physical 26.3 dB, remain 2.7 dB, Rx -23.3 dBm", "warning"], ["Class B+ 20 km 1:32", "Changed Tx 1.5, sens -28", "Remain 0.4 dB, Rx -24.1 dBm", "warning"], ["ONU model vs measured", "Expected -22.6, measured -24.6", "Extra 2 dB, margin 3.4 dB", "healthy"]]) },
  status: { h2: "Status, warning and risk", html: `<p>Healthy means remaining design margin is at least 3 dB and receive power sits inside the sensitivity and overload window. Warning means the path still closes, but remaining margin is under 3 dB or the ONU reading is inside the warning band. A fail would mean design loss exceeds the class budget or receive power is outside the window.</p><p>The 20 km 1:32 C+ case passes. The cascade cases warn because remaining margin is 2.9 dB or 2.7 dB. Class B+ warns at 0.4 dB. Treat a warning as a splice, connector or class review, not as an automatic cutover approval.</p>` },
  standards: { h2: "Standards and thresholds", html: `<p>ITU-T G.984 sets the GPON optical budgets used here: Class B+ 28 dB and Class C+ 32 dB. The 3 dB remaining-margin warning is the calculator band, not a clause that replaces a measured Optical Distribution Network (ODN) acceptance test. Splitter planning insertion of 17.0 dB for 1:32 is the calculator planning value. Ideal split loss is 10 log10(32) = 15.05 dB.</p>` },
  boundary: { h2: "Boundary comparison", html: `<p>The opened 10 km 1:8+1:8 default and the 20 km 1:32 case are different input sets. A healthy C+ result does not prove Class B+ will pass, and a power-budget pass does not prove ONU receive troubleshooting is finished. The 2 dB measured deviation still needs a connector and splice inspection even though the sensitivity margin stays healthy.</p>` }
};

const dns = {
  overview: { h2: "Opened default", html: `<p>The Domain Name System (DNS) Time to Live (TTL) calculator opens on old TTL 3600 s, new TTL 300 s, elapsed 0, authoritative delay 60 s, lower-before 24 h and negative TTL 300 s. It prints remaining 60 min, typical 31 min, worst 61 min, stable after 5 min, queries from 24 to 288 per day and a 12× increase. The status is pass.</p>` },
  formula: { h2: "Core formula", html: `<p>RFC 1035 stores TTL in seconds. Convert before you write a change window.</p><div class="guide-formula"><p>minutes = seconds / 60; hours = seconds / 3600</p></div><div class="guide-formula"><p>300 s = 5 min; 3600 s = 60 min = 1 h; 14400 s = 240 min = 4 h</p></div><p>On the opened default the old cache can last 3600 s. Adding the 60 s authoritative delay gives a worst wait of 61 min. Typical wait is half the old TTL plus the delay, 31 min. After the new record is published, resolvers that already fetched it can keep it for the new 300 s TTL, 5 min.</p>` },
  case: { h2: "Cutover playbook", html: `<p>The migration case compares three old TTL values. If the record is already at 300 s, that is a changed input: remaining 5 min, typical 3.5 min, worst 6 min, query increase 1×, pass. If the old TTL is 14400 s and you lower it 24 h ahead, remaining is 240 min, typical 121 min, worst 241 min, queries rise from 6 to 288, a 48× increase, and the status is still pass. If that 14400 s TTL is lowered only 2 h ahead, the calculator warns that the lower step is too late.</p><p>A zero-downtime cutover lowers TTL first, waits at least the old TTL, then changes the address. Cache expiry is per resolver. One successful lookup after the change does not prove every resolver has expired the old answer.</p>` },
  results: { h2: "Result summary", html: table(["Old TTL", "Lower ahead", "Worst wait", "Query increase", "Status"], [["3600 s opened default", "24 h", "61 min", "12×", "pass"], ["300 s changed", "already low", "6 min", "1×", "pass"], ["14400 s changed", "24 h", "241 min", "48×", "pass"], ["14400 s changed", "2 h", "241 min", "48×", "warning"]]) + `<p>Conversion table: 300 s = 5 min = 1/12 h. 3600 s = 60 min = 1 h. 14400 s = 240 min = 4 h.</p>` },
  status: { h2: "Status, warning and risk", html: `<p>Pass means the lower step happened far enough ahead of the cutover for the old TTL to expire. Warning means the lower step is too late, so some resolvers can still hold the old address after the change. The query increase is the cost of a shorter TTL. It is not a failure by itself.</p>` },
  standards: { h2: "Standards and thresholds", html: `<p>RFC 1035 defines TTL as a 32-bit second count. The 24 h lower-before value and the pass/warning split are calculator planning rules. They are not a guarantee that every public resolver honors the published TTL.</p>` },
  boundary: { h2: "Boundary comparison", html: `<p>A 300 s TTL shortens the stale window to minutes. A 14400 s TTL leaves a 4 h stale window unless it is lowered a full old-TTL interval before the change. Negative caching can hide a missing record for the negative TTL even after the positive record has moved.</p>` }
};

const nr = {
  overview: { h2: "Opened default", html: `<p>The 5G New Radio (NR) throughput calculator opens on FR1, 100 MHz, 30 kHz subcarrier spacing, 4 layers, 256QAM, scaling 1, one carrier and Time Division Duplex (TDD) 70% downlink. It prints 273 Physical Resource Blocks (PRB), peak downlink 2337 Mbps, peak uplink 2500.05 Mbps, net downlink 1635.9 Mbps and net uplink 750.01 Mbps. The verdict is pass.</p>` },
  formula: { h2: "Core formula", html: `<p>3GPP TS 38.306 approximates peak rate from layers, modulation order, the 948/1024 code rate, PRB count, numerology and overhead.</p><div class="guide-formula"><p>Peak Mbps = 10^-6 × layers × Qm × f × (948/1024) × (NPRB × 12 / Ts) × (1 − OH) × CA</p></div><div class="guide-formula"><p>Net DL = peak DL × TDD DL share; net UL = peak UL × (1 − TDD DL share)</p></div><p>FR1 downlink overhead defaults to 0.14 and uplink to 0.08. The opened 100 MHz, 30 kHz row uses 273 PRB and prints 2337 Mbps peak downlink. Net downlink is 2337 × 0.70 = 1635.9 Mbps.</p>` },
  case: { h2: "n78 urban macro case", html: `<p>The n78 case keeps the opened 100 MHz 4×4 throughput row, then checks coverage and downtilt with changed inputs where noted. The link-budget calculator opens on 3.5 GHz Urban Macro (UMa) Non-Line-of-Sight (NLOS), gNB transmit 46 dBm, gain 18 dBi and 100 MHz. Maximum Allowable Path Loss (MAPL) is 136 dB downlink and 116.5 dB uplink. The limiting MAPL is 116.5 dB, cell radius 0.226 km, area 0.16 km². The uplink is the bottleneck and the verdict is warn.</p><p>Raising gNB transmit power to 49 dBm and height to 30 m is a changed input. Downlink MAPL becomes 139 dB, uplink MAPL stays 116.5 dB and radius stays about 0.225 km. Extra downlink power does not repair an uplink-limited radius.</p><p>The downtilt calculator opens on 30 m antenna, 1.5 m User Equipment (UE), 7° vertical beamwidth, 1° mechanical tilt, 3° electrical tilt and a 400 m target. Total tilt is 4° and the main beam lands at 407.6 m. The fit is pass. Changing mechanical tilt to 2°, electrical tilt to 4° and the target to 500 m prints total tilt 6° and main beam 271.2 m. That undershoot is a warning.</p>` },
  results: { h2: "Result summary", html: table(["Check", "Key result", "Verdict"], [["Throughput opened default", "2337 Mbps peak DL, 1635.9 Mbps net DL", "pass"], ["Link budget opened default", "MAPL 116.5 dB, radius 0.226 km, UL limited", "warn"], ["Link budget changed Tx 49 / 30 m", "MAPL DL 139 dB, radius 0.225 km", "warn"], ["Downtilt opened default", "4°, main beam 407.6 m vs 400 m", "pass"], ["Downtilt changed 6° / 500 m", "main beam 271.2 m, undershoot", "warn"]]) },
  status: { h2: "Status, warning and risk", html: `<p>A throughput pass only says the carrier arithmetic closed. A link-budget warn says the modeled radius is uplink limited. A downtilt undershoot means the main beam falls short of the target radius, so the cell edge is outside the main lobe.</p>` },
  standards: { h2: "Standards and thresholds", html: `<p>3GPP TS 38.306 defines the peak-rate approximation. 3GPP TS 38.104 and the n78 band plan place this carrier near 3.5 GHz. The 0.14 / 0.08 overhead pair and the warn verdicts are calculator defaults, not a drive-test acceptance.</p>` },
  boundary: { h2: "Boundary comparison", html: `<p>Peak throughput, MAPL radius and downtilt fit are three separate checks. A 2337 Mbps peak does not prove a 0.226 km uplink radius, and a passing 4° downtilt does not prove the 6° changed tilt still covers 500 m.</p>` }
};

const backup = {
  overview: { h2: "Opened default", html: `<p>The bandwidth calculator opens on 10 GB at 100 Mbps, 95% protocol efficiency and 90% utilization. Combined efficiency is 85.5%. Transfer time is 935.67 s, about 15 min 35.67 s.</p>` },
  formula: { h2: "Core formula", html: `<div class="guide-formula"><p>Payload rate = link rate × efficiency × utilization</p></div><div class="guide-formula"><p>Time = file bits / payload rate</p></div><p>The opened default uses decimal 10 GB = 80 gigabits. Payload rate is 100 Mbps × 0.855 = 85.5 Mbps. Time is 80e9 / 85.5e6 = 935.67 s.</p>` },
  case: { h2: "10 TB overnight case", html: `<p>The offsite backup case changes the file to 10 TB decimal, 10e12 bytes, 80 terabits. At 1 Gbps the same 85.5% efficiency needs 93567.25 s, which is 1 d 1 h 59 min 27.25 s. At 10 Gbps the time falls to 9356.73 s, which is 2 h 35 min 56.73 s. Both rows are changed inputs.</p><p>An 8-hour overnight window is a required-bandwidth question. Payload needed is 2777.78 Mbps. After the 85.5% efficiency the required link is 3248.86 Mbps, about 3.249 Gbps. A 1 Gbps Wide Area Network (WAN) misses that window. A 10 Gbps WAN finishes the copy in under 3 hours on this efficiency model.</p>` },
  results: { h2: "Result summary", html: table(["Case", "Link", "Time or rate", "Fits 8 h?"], [["Opened default", "100 Mbps, 10 GB", "15 min 35.67 s", "yes"], ["Changed 10 TB", "1 Gbps", "1 d 1 h 59 min 27.25 s", "no"], ["Changed 10 TB", "10 Gbps", "2 h 35 min 56.73 s", "yes"], ["Changed 10 TB in 8 h", "required", "payload 2777.78 Mbps, link 3248.86 Mbps", "needs about 3.25 Gbps"]]) },
  status: { h2: "Status, warning and risk", html: `<p>The calculator marks these transfer rows healthy when the inputs are valid. The engineering risk is the window, not the status word. A 1 Gbps path that needs almost 26 hours cannot finish a 10 TB copy overnight. TCP/IP overhead is already inside the 95% × 90% model. A lower measured efficiency lengthens every row.</p>` },
  standards: { h2: "Standards and thresholds", html: `<p>The 85.5% combined efficiency is the calculator Ethernet-style preset used by the opened page, not a measured backup-application goodput. File size uses decimal TB, so 10 TB is 10^12 bytes. An 8-hour Recovery Point Objective is an operations target, not a calculator constant.</p>` },
  boundary: { h2: "Boundary comparison", html: `<p>Line-rate time ignores protocol overhead. The 10 Gbps row at 85.5% is 2 h 35 min, not the 2 h 13 min line-rate figure. Required bandwidth for 8 hours is about 3.25 Gbps, so a 1 Gbps circuit and a 10 Gbps circuit are not interchangeable for this window.</p>` }
};

const memory = {
  overview: { h2: "Opened default", html: `<p>The memory bandwidth calculator opens on DDR5-5600 and 2 channels. Peak theoretical bandwidth is 89.6 GB/s. The latency calculator opens on DDR5-5600 CL40 and prints a 2800 MHz clock, CAS latency 14.285714 ns and tRAS 27.5 ns. The cost calculator opens on 12 × 32 GB at 25 per GB, total 9600, about 26.84 per GiB.</p>` },
  formula: { h2: "Core formula", html: `<div class="guide-formula"><p>Bandwidth GB/s = transfer rate MT/s × 8 bytes × channels / 1000</p></div><div class="guide-formula"><p>CAS ns = CL / (transfer rate / 2) × 1000</p></div><p>Opened bandwidth: 5600 × 8 × 2 / 1000 = 89.6 GB/s. Opened CAS: 40 / 2800 × 1000 = 14.285714 ns. Cost: 12 × 32 × 25 = 9600.</p>` },
  case: { h2: "Dual-socket DDR5 case", html: `<p>A dual-socket server with 8 populated channels is a changed input. DDR5-4800 on 8 channels prints 307.2 GB/s. DDR5-5600 on 8 channels prints 358.4 GB/s. A measured 180000 MB/s against the 8-channel DDR5-4800 peak is 58.59375% utilization. That usable figure is a changed input, not the opened default.</p><p>DDR5-4800 CL40 is also a changed latency input: CAS 16.666667 ns and tRAS 32.083333 ns. The same CL40 is slower in nanoseconds at 4800 than at 5600 because the clock is lower.</p><p>A cost compare of 16 × 32 GB at 18 per GB versus 22 per GB prints 9216 versus 11264, difference -2048. Rank count, 1R versus 2R, changes channel loading and interleaving. The bandwidth calculator uses channel count and transfer rate. It does not print a separate 1R or 2R bandwidth.</p>` },
  results: { h2: "Result summary", html: table(["Check", "Result"], [["Opened DDR5-5600, 2 channels", "89.6 GB/s"], ["Changed 8-channel DDR5-4800", "307.2 GB/s"], ["Changed 8-channel DDR5-5600", "358.4 GB/s"], ["Changed usable 180000 MB/s", "58.59375% of 307.2 GB/s"], ["Opened CAS DDR5-5600 CL40", "14.285714 ns"], ["Changed CAS DDR5-4800 CL40", "16.666667 ns"], ["Opened cost 12 × 32 GB", "9600, about 26.84 per GiB"], ["Changed 18 vs 22 per GB", "9216 vs 11264, difference -2048"]]) },
  status: { h2: "Status, warning and risk", html: `<p>These calculators return arithmetic, not a pass badge. The risk is mixing peak bandwidth with usable bandwidth, or comparing CL numbers without converting to nanoseconds. An empty channel cuts the peak in proportion to the missing channels. A cheaper module that drops the populated speed can erase the purchase saving.</p>` },
  standards: { h2: "Standards and thresholds", html: `<p>JEDEC DDR5 timing names CL, tRCD, tRP and tRAS in clocks. Nanoseconds depend on the data rate. The 58.59% utilization is this worked measurement against the theoretical peak, not a JEDEC limit. Dual-socket population should fill channels evenly before adding ranks.</p>` },
  boundary: { h2: "Boundary comparison", html: `<p>89.6 GB/s is the opened dual-channel desktop-style default. A dual-socket 8-channel server is a different population. Peak bandwidth does not equal STREAM or application bandwidth, and cost per GB does not include the latency change from 5600 to 4800.</p>` }
};

const firewall = {
  overview: { h2: "Opened default", html: `<p>The firewall sizing calculator opens on 10 Gbps, IMIX 350-byte packets, 500000 sessions, 50000 connections per second and 30% headroom. Required throughput is 13 Gbps. Packet rate is 3.3784 Mpps and required packet rate is 4.3919 Mpps. Required sessions are 650000 and required connections per second are 65000.</p>` },
  formula: { h2: "Core formula", html: `<div class="guide-formula"><p>Required throughput = peak traffic × (1 + headroom)</p></div><div class="guide-formula"><p>Packet rate = traffic bits / ((packet bytes + 20) × 8)</p></div><p>Opened default: 10 × 1.30 = 13 Gbps. Wire size 370 bytes gives 3.3784 Mpps, and 30% headroom raises that to 4.3919 Mpps. Sessions 500000 × 1.30 = 650000.</p>` },
  case: { h2: "1000-user edge case", html: `<p>The 1000-user case changes the firewall inputs to 4 Gbps peak, 200000 sessions and 20000 connections per second, still 350-byte IMIX and 30% headroom. Required throughput is 5.2 Gbps, packet rate 1.3514 Mpps, required packet rate 1.7568 Mpps, sessions 260000 and connections 26000 per second. A datasheet firewall throughput is not the threat-inspection throughput. Size the Next-Generation Firewall (NGFW) against the inspected rate, then keep the 30% calculator headroom.</p><p>Cloud Network Address Translation (NAT) opens on 2 addresses × 64512 ports, 256 ports × 200 instances and peak 128. Pool 129024, allocated 51200, utilization 39.6825%, pass. The changed Carrier-Grade NAT (CGNAT) case uses 4 addresses, 512 ports × 400 instances and peak 256. Pool 258048, allocated 204800, utilization 79.3651%, still pass because it stays under 80%.</p><p>WAN failover opens on 1000/500 Mbps, critical 200, bulk 150 and 80% threshold. Demand 350 Mbps, failover-all 70%, headroom 50 Mbps, pass. The changed dual-ISP case uses 2000/1000 Mbps, critical 600 and bulk 400. Demand 1000 Mbps, failover-all 100%, headroom -200 Mbps, warning. The backup circuit carries the full demand with no spare.</p>` },
  results: { h2: "Result summary", html: table(["Check", "Result", "Status"], [["Firewall opened default", "13 Gbps, 4.3919 Mpps, 650000 sessions", "sized"], ["Firewall changed 4 Gbps case", "5.2 Gbps, 1.7568 Mpps, 260000 sessions", "sized"], ["NAT opened default", "util 39.6825%", "pass"], ["NAT changed CGNAT case", "util 79.3651%", "pass"], ["WAN opened default", "failover 70%, headroom 50 Mbps", "pass"], ["WAN changed 1000 Mbps demand", "failover 100%, headroom -200 Mbps", "warning"]]) },
  status: { h2: "Status, warning and risk", html: `<p>NAT pass means allocated ports stay inside the pool and under the utilization band. WAN warning means failover utilization reaches 100% or headroom goes negative. Firewall sizing prints the required rates; the risk is buying a chassis whose inspected throughput is below 5.2 Gbps even if the raw firewall datasheet says 10 Gbps.</p>` },
  standards: { h2: "Standards and thresholds", html: `<p>The 30% headroom and the 80% NAT and WAN bands are calculator thresholds. IPsec adds encapsulation overhead on top of the inspected throughput, so a VPN path needs a separate packet-size check. RFC 4301 describes IPsec architecture; it does not publish a vendor Mpps rating.</p>` },
  boundary: { h2: "Boundary comparison", html: `<p>A firewall throughput pass does not prove the NAT port pool or the backup WAN. The changed NAT case passes at 79.37%, close to the 80% band. The changed WAN case warns even though the primary 2000 Mbps circuit can carry 1000 Mbps in the normal state.</p>` }
};

const office = {
  overview: { h2: "Opened default", html: `<p>The subnet calculator opens on IPv4 192.168.10.130/24. The Variable Length Subnet Mask (VLSM) planner opens on 10.10.0.0/20. The VLAN planner opens on 335 planned hosts, two /24 VLANs and 65.9% utilization, pass. The DHCP calculator opens on a /24, 10 reserved addresses, peak 180 clients and an 8 h lease: pool 244, utilization 73.7705%, 64 free, 45 renewals per hour, pass.</p>` },
  formula: { h2: "Core formula", html: `<div class="guide-formula"><p>Usable hosts = 2^(32 − prefix) − 2</p></div><div class="guide-formula"><p>DHCP pool = usable − reserved; utilization = peak / pool</p></div><p>A /24 has 254 usable addresses. A /22 has 1024 addresses and 1022 usable if counted as one subnet. VLSM assigns the largest host request first and aligns each block to its prefix.</p>` },
  case: { h2: "500-user office case", html: `<p>The office case changes the VLSM base to 10.20.0.0/22 and asks for users 500, Wi-Fi 250, VoIP 200, servers 60 and management 30. The planner assigns users 10.20.0.0/23 with 510 usable, Wi-Fi 10.20.2.0/24 with 254 usable and VoIP 10.20.3.0/24 with 254 usable. Servers and management then fail with insufficient space. Used addresses are 1024 and remaining addresses are 0. A /22 cannot hold that five-way split.</p><p>Changing the base to 10.20.0.0/21 fits the same requests: servers 10.20.4.0/26 with 62 usable and management 10.20.4.64/27 with 30 usable. Used 1120, remaining 928, utilization 54.69%.</p><p>The VLAN planner does not take a /22 as input. The changed 500-user VLAN row uses 0.2 extra addresses per user, 40 infrastructure addresses, 15% growth and 200 hosts per VLAN. It plans 736 hosts, four /24 VLANs and 72.4% utilization, pass.</p><p>DHCP on the user /23 is a changed input: reserved 20, peak 420, lease 8 h. Pool 490, utilization 85.7143%, warning. A VoIP /24 with reserved 8, peak 180 and lease 24 h stays at 73.1707% with 15 renewals per hour, pass.</p>` },
  results: { h2: "Result summary", html: table(["Check", "Result", "Status"], [["VLSM opened base", "10.10.0.0/20", "opened default"], ["VLSM changed /22 office split", "servers and management have no space", "fail"], ["VLSM changed /21 office split", "used 1120, remain 928, 54.69%", "fits"], ["VLAN opened default", "335 hosts, 65.9%", "pass"], ["VLAN changed 500-user row", "736 hosts, 4 × /24, 72.4%", "pass"], ["DHCP opened /24", "pool 244, 73.7705%", "pass"], ["DHCP changed user /23", "pool 490, 85.7143%", "warning"], ["DHCP changed VoIP /24, 24 h", "73.1707%, 15 renewals/h", "pass"]]) },
  status: { h2: "Status, warning and risk", html: `<p>VLSM insufficient space means the base prefix is exhausted before every named subnet is placed. DHCP warning means peak clients exceed the utilization threshold even if free addresses remain. A VLAN pass only counts addresses. It does not write an access list.</p>` },
  standards: { h2: "Standards and thresholds", html: `<p>RFC 4632 describes Classless Inter-Domain Routing (CIDR). Usable host counts subtract network and broadcast. The DHCP 80% threshold and the VLAN utilization bands are calculator rules. Lease time changes renewal rate: a longer lease lowers renewals per hour for the same client count.</p>` },
  boundary: { h2: "Boundary comparison", html: `<p>A /22 looks large until 500 users take a /23 and Wi-Fi plus VoIP take the rest. The VLAN 72.4% pass does not repair the /22 VLSM failure. DHCP on the /23 warns at 85.71%, so the address plan and the lease plan have to be read together.</p>` }
};

const poe = {
  overview: { h2: "Opened default", html: `<p>The Power over Ethernet (PoE) budget calculator opens on the camera preset: 160 W, 8 ports, 8 devices at 12.95 W, 10% cable loss, 20% headroom and IEEE 802.3af. Required budget is 138.13 W and utilization is 86.33%. The status is warning. The camera planner opens on 2 MP, H.265, 15 fps, 100 cameras, 30 days and RAID none: 0.72 Mbps per camera, 933.12 GB per day, 27.9936 TB usable, 4 bays and 32 TB raw.</p>` },
  formula: { h2: "Core formula", html: `<div class="guide-formula"><p>Source per device = device watts / (1 − cable loss)</p></div><div class="guide-formula"><p>Required budget = source per device × count × (1 + headroom)</p></div><p>Opened preset: 12.95 / 0.90 = 14.3889 W at the switch. Eight devices draw 115.11 W. With 20% headroom the required budget is 138.13 W. Utilization 138.13 / 160 = 86.33%.</p>` },
  case: { h2: "24 AP and camera case", html: `<p>The campus case changes the inputs to 24 Wi-Fi access points at 18 W on a 740 W, 48-port switch, 10% cable loss, 20% headroom and IEEE 802.3at. Source per device is 20 W, load 480 W, required budget 576 W, remaining 164 W, utilization 77.84%. The status is pass and the switch can feed 30 such devices. 802.3at allows 30 W at the Power Sourcing Equipment (PSE) and 25.5 W at the Powered Device (PD).</p><p>A mixed 36-device row at 16 W on the same 740 W switch needs 768 W and fails. The same 36 devices on a 1000 W switch use 76.8% and pass.</p><p>Twelve 4 MP cameras are a changed camera-planner input: H.265, RAID6, 8 TB drives. Each camera is 1.44 Mbps, daily storage 223.9488 GB, usable 6.718 TB, 4 bays and 16 TB array usable.</p><p>Direct-current voltage drop is a separate calculator. Its opened default is 90 m, 24 AWG, 2 pairs, 12 W and 48 V, and it returns 45.64 V. That voltage result is not a PoE watt-budget result. Cat6 length still has to be checked on the voltage page before a 90 m camera or access-point run is accepted.</p>` },
  results: { h2: "Result summary", html: table(["Check", "Result", "Status"], [["PoE opened camera preset", "required 138.13 W, 86.33%", "warning"], ["Changed 24 AP at 18 W on 740 W", "required 576 W, remain 164 W, 77.84%", "pass"], ["Changed 36 × 16 W on 740 W", "required 768 W", "fail"], ["Changed 36 × 16 W on 1000 W", "76.8%", "pass"], ["Camera opened default", "0.72 Mbps, 27.9936 TB, RAID none", "sized"], ["Changed 12 × 4 MP RAID6", "1.44 Mbps, 6.718 TB, array 16 TB", "sized"], ["Voltage opened default", "90 m, 45.64 V", "pass"]]) },
  status: { h2: "Status, warning and risk", html: `<p>PoE pass means ports, standard limit and required budget all fit and utilization is at most 80%. Warning means the budget fits but utilization is above 80%. Fail means the required watts exceed the switch budget or the device exceeds the selected standard. A watt pass does not prove the far-end voltage stays above the PD minimum.</p>` },
  standards: { h2: "Standards and thresholds", html: `<p>IEEE 802.3af PSE limit is 15.4 W and PD limit is 12.95 W. IEEE 802.3at PSE limit is 30 W and PD limit is 25.5 W. The 20% headroom and 80% utilization band are calculator rules. Cable loss percent is a planning allowance inside the watt calculator, not the voltage-drop equation.</p>` },
  boundary: { h2: "Boundary comparison", html: `<p>24 access points at 18 W pass a 740 W budget. Adding 12 cameras at 16 W makes 36 devices and fails the same 740 W budget. Camera storage and PoE watts are separate. The 45.64 V default is a 12 W, 2-pair check, not the 18 W access-point load.</p>` }
};

const microwave = {
  overview: { h2: "Opened default", html: `<p>The Fresnel calculator opens on 5 GHz, 10 km, 30 m and 30 m antennas, a 10 m midpoint obstacle and k-factor 1.333. Free-Space Path Loss (FSPL) is 126.42 dB, first Fresnel radius 12.25 m, 60% clearance 7.35 m, earth bulge 1.47 m and net clearance 18.53 m. The verdict is pass. The rain calculator opens on 18 GHz, 5 km, vertical polarization, 42 mm/h, 28 dB margin and 99.99% target. A0.01 is 12.88 dB and availability is 99.999%, pass.</p>` },
  formula: { h2: "Core formula", html: `<div class="guide-formula"><p>FSPL dB = 32.44 + 20 log10(f MHz) + 20 log10(d km)</p></div><div class="guide-formula"><p>F1 = 17.3 × sqrt((d1 × d2) / (f GHz × d km))</p></div><p>Clearance subtracts obstacle height and earth bulge from the line-of-sight height. The 60% rule asks for at least 0.6 × F1 of clear radius. Rain fade uses the ITU specific attenuation and a path-reduction factor before availability is compared with the target.</p>` },
  case: { h2: "15 km 18 GHz case", html: `<p>The licensed hop changes the Fresnel inputs to 18 GHz, 15 km, 40 m antennas and a 12 m obstacle at 7.5 km. FSPL is 141.07 dB, F1 is 7.91 m, 60% clearance is 4.74 m, earth bulge is 3.31 m, line-of-sight height is 36.69 m and net clearance is 24.69 m. The verdict is pass.</p><p>The rain case changes path length to 15 km and fade margin to 32 dB. A0.01 is 27.16 dB, availability 99.9936% and yearly outage 33.4 min, pass against 99.99%. Changing only the margin to 22 dB keeps A0.01 at 27.16 dB but availability falls to 99.9828% and 90.5 min, which fails the 99.99% target.</p>` },
  results: { h2: "Result summary", html: table(["Check", "Result", "Verdict"], [["Fresnel opened default", "FSPL 126.42 dB, clearance 18.53 m", "pass"], ["Changed 18 GHz 15 km hop", "FSPL 141.07 dB, clearance 24.69 m", "pass"], ["Rain opened default", "A0.01 12.88 dB, 99.999%", "pass"], ["Changed 15 km, margin 32 dB", "A0.01 27.16 dB, 99.9936%, 33.4 min", "pass"], ["Changed 15 km, margin 22 dB", "99.9828%, 90.5 min", "fail"]]) },
  status: { h2: "Status, warning and risk", html: `<p>Fresnel pass means net clearance meets the 60% first-zone rule after earth bulge. Rain pass means modeled availability meets the target. A clearance pass does not create fade margin, and a fade-margin fail can happen on a path that still clears the Fresnel zone.</p>` },
  standards: { h2: "Standards and thresholds", html: `<p>FSPL follows the free-space formula used by the calculator. Rain attenuation follows the ITU-R rain model implemented on the rain page. The 60% clearance rule and the 99.99% target are engineering planning thresholds. Licensed 18 GHz hops still need the local fade-margin and antenna-height survey.</p>` },
  boundary: { h2: "Boundary comparison", html: `<p>The opened 5 GHz 10 km hop and the 18 GHz 15 km hop are different frequencies and distances. Raising antennas to 40 m clears the 12 m obstacle. Cutting fade margin from 32 dB to 22 dB fails availability even though A0.01 stays 27.16 dB.</p>` }
};

const siem = {
  overview: { h2: "Opened default", html: `<p>The syslog calculator opens on 50 devices, 20 events per second (EPS) each, 200-byte messages, compression 2 and 90-day retention. Total load is 1000 EPS, ingest 1.6 Mbps and retention 0.7776 TB. The NetFlow calculator opens on 10000 flows per second, 48-byte records and 30 days: 3.84 Mbps and 0.62208 TB. The SNMP calculator opens on 500 devices, 24 items, 8 OIDs, 60 s, 80 bytes and a 70% window: 96000 OIDs, 1600 OID/s, required 2285.7143 OID/s, 1.024 Mbps and 11.0592 GB/day.</p>` },
  formula: { h2: "Core formula", html: `<div class="guide-formula"><p>EPS = devices × EPS per device</p></div><div class="guide-formula"><p>Ingest Mbps = EPS × message bytes × 8 / 1e6</p></div><div class="guide-formula"><p>Retention = daily volume × days / compression</p></div><p>Opened syslog: 50 × 20 = 1000 EPS. 1000 × 200 × 8 / 1e6 = 1.6 Mbps. SNMP opened poll: 500 × 24 × 8 = 96000 OIDs, 96000 / 60 = 1600 OID/s.</p>` },
  case: { h2: "500-device observability case", html: `<p>The Security Information and Event Management (SIEM) case changes syslog to 500 devices, 8 EPS, 220-byte messages, compression 2 and 90 days. Total load is 4000 EPS, ingest 7.04 Mbps and retention 3.4214 TB. NetFlow changes to 25000 flows per second, 64-byte records and 90 days: 12.8 Mbps and 6.2208 TB.</p><p>The 500-device SNMP row is the opened default, not a changed input. It already uses 500 devices and prints 1.024 Mbps and 11.0592 GB/day. Required poll rate is 2285.7143 OID/s because the 70% window leaves only part of the 60 s interval for the poll.</p>` },
  results: { h2: "Result summary", html: table(["Check", "Rate", "Retention or daily volume"], [["Syslog opened default", "1000 EPS, 1.6 Mbps", "0.7776 TB / 90 d"], ["Syslog changed 500 devices", "4000 EPS, 7.04 Mbps", "3.4214 TB / 90 d"], ["NetFlow opened default", "3.84 Mbps", "0.62208 TB / 30 d"], ["NetFlow changed 90 d", "12.8 Mbps", "6.2208 TB / 90 d"], ["SNMP opened 500-device default", "1.024 Mbps, 2285.7143 OID/s required", "11.0592 GB/day"]]) },
  status: { h2: "Status, warning and risk", html: `<p>These calculators size ingest and storage. They do not score collector health. The risk is adding syslog, flow and SNMP retention into one disk without compression assumptions, or polling 500 devices inside a window the collector cannot finish. A 90-day flow store at 6.2208 TB is larger than the syslog store in this case.</p>` },
  standards: { h2: "Standards and thresholds", html: `<p>Syslog message format is described in RFC 5424. IP Flow Information Export (IPFIX) is described in RFC 7011. SNMP polling uses the OID and interval inputs on the calculator. Compression ratio 2 and the 70% poll window are calculator planning factors, not a vendor license limit.</p>` },
  boundary: { h2: "Boundary comparison", html: `<p>Syslog EPS, NetFlow records and SNMP OID polls are three loads. The opened syslog default is 50 devices. The 500-device case is a changed syslog input. The SNMP 500-device numbers are the opened default and should not be described as a changed row.</p>` }
};

function pack(meta, blocks) {
  return {
    ...meta,
    toc: toc(blocks),
    sections: sections(blocks)
  };
}

module.exports = {
  "gpon-1x32-splitter-20km-optical-budget-case": pack({
    title: "GPON 1:32 20 km Optical Budget Case | NetEngineerLab",
    description: "Changed 20 km GPON 1:32 case prints 25.6 dB physical loss, 3.4 dB remaining margin and -22.6 dBm. Cascade and Class B+ rows warn.",
    h1: "GPON 1:32 splitter optical budget on a 20 km FTTH path",
    eyebrow: "GPON CASE",
    lead: "A 20 km FTTH path with a 1:32 splitter can still close a Class C+ budget, but a 1:4 plus 1:8 cascade and a Class B+ radio both fall into warning. The opened calculator default is the 10 km 1:8 plus 1:8 row, not this case.",
    meta: ["C+ 32 dB", "20 km 1:32", "Remain 3.4 dB", "Rx -22.6 dBm"],
    toolName: "Optical power budget calculator",
    toolLead: "The page opens on Class C+, 10 km and 1:8 plus 1:8. Enter the 20 km 1:32 inputs to repeat the case.",
    toolCta: "Open the optical power budget calculator",
    tools: [
      { id: "optical-power-budget", label: "Optical power budget calculator" },
      { id: "pon-splitter-loss", label: "PON splitter loss calculator" },
      { id: "onu-rx-power", label: "ONU receive power calculator" }
    ],
    afterTable: "Repeat the 20 km 1:32 inputs, then check splitter insertion and the measured ONU level on the same locale pages.",
    faq: [
      ["Does a 20 km GPON 1:32 path pass Class C+?", "With the changed 20 km, 0.30 dB/km, 8 splice, 6 connector and 17.0 dB splitter inputs, physical loss is 25.6 dB, remaining margin is 3.4 dB and receive power is -22.6 dBm. The status is healthy."],
      ["Why does the 1:4 plus 1:8 cascade warn?", "On the optical power budget calculator the cascade uses 7.0 + 10.5 = 17.5 dB. Remaining margin falls to 2.9 dB, below the 3 dB band, so the status is warning."],
      ["Is the splitter calculator 1:4 loss the same 7.0 dB?", "No. The PON splitter loss calculator uses 7.2 dB for 1:4. That cascade prints physical loss 26.3 dB and remaining margin 2.7 dB."],
      ["What does a measured ONU level of -24.6 dBm mean on this path?", "The changed model expects -22.6 dBm. A -24.6 dBm reading is 2 dB worse, infers 2 dB extra loss and still leaves 3.4 dB above sensitivity."]
    ],
    hubReturn: `Part of the <a href="../../topics/ftth-xgs-pon-upgrade/">FTTH coexistence and upgrade</a> topic.`,
    cardTitle: "GPON 1:32 budget on a 20 km FTTH path",
    cardBlurb: "Changed 20 km 1:32 inputs print 25.6 dB and 3.4 dB remaining. The 1:4 plus 1:8 cascade warns.",
    searchIntent: "check a 20 km GPON 1:32 optical budget, ONU receive margin and cascade warning",
    topicAnchor: "20 km GPON 1:32 optical budget case"
  }, gpon),

  "dns-ttl-300-3600-14400-migration-case": pack({
    title: "DNS TTL 300 3600 14400 Cutover Case | NetEngineerLab",
    description: "Opened TTL 3600 to 300 leaves a 61 min worst wait. 14400 s is 4 h, and lowering it only 2 h ahead warns.",
    h1: "DNS TTL 300, 3600 and 14400 cutover timing",
    eyebrow: "DNS CASE",
    lead: "A zero-downtime DNS cutover depends on the old TTL. The opened calculator uses 3600 s and prints a 61 min worst wait. A 14400 s record needs a longer lower-ahead window.",
    meta: ["300 s = 5 min", "3600 s = 1 h", "14400 s = 4 h", "Worst 61 min"],
    toolName: "DNS TTL propagation calculator",
    toolLead: "The page opens on old TTL 3600 s, new TTL 300 s and a 24 h lower-before window.",
    toolCta: "Open the DNS TTL propagation calculator",
    tools: [{ id: "dns-ttl-propagation-calculator", label: "DNS TTL propagation calculator" }],
    afterTable: "Repeat the old TTL, new TTL and lower-before hours on the calculator before the address change.",
    faq: [
      ["How many minutes are 300, 3600 and 14400 DNS TTL seconds?", "300 s is 5 min, 3600 s is 60 min or 1 h, and 14400 s is 240 min or 4 h."],
      ["What worst wait does the opened 3600 s default print?", "With new TTL 300 s and 60 s authoritative delay, remaining time is 60 min, typical wait is 31 min and worst wait is 61 min."],
      ["Can a 14400 s TTL be lowered only 2 hours before cutover?", "No. The changed 14400 s row lowered only 2 h ahead returns a warning because the old cache can still last 240 min."],
      ["Does a shorter TTL finish the cutover by itself?", "No. Lower the TTL, wait at least the old TTL, then change the record. One resolver expiry is not a network-wide cutover."]
    ],
    hubReturn: `Part of the <a href="../../topics/enterprise-dhcp-dns-ipam/">enterprise DHCP, DNS and IPAM</a> topic.`,
    cardTitle: "DNS TTL 300, 3600 and 14400 cutover case",
    cardBlurb: "Opened 3600 s default prints a 61 min worst wait. A 14400 s TTL lowered only 2 h ahead warns.",
    searchIntent: "plan a DNS cutover by comparing TTL 300, 3600 and 14400 seconds",
    topicAnchor: "DNS TTL 300 3600 14400 cutover case"
  }, dns),

  "5g-nr-n78-100mhz-throughput-coverage-case": pack({
    title: "5G NR n78 100 MHz Throughput Case | NetEngineerLab",
    description: "Opened 100 MHz NR default prints 2337 Mbps peak downlink. The n78 link budget radius is 0.226 km and uplink limited.",
    h1: "5G NR n78 100 MHz throughput, radius and downtilt",
    eyebrow: "5G NR CASE",
    lead: "An n78 100 MHz 4x4 carrier can print a 2337 Mbps peak and still have a short uplink radius. Throughput, MAPL and downtilt are separate checks.",
    meta: ["2337 Mbps peak DL", "Radius 0.226 km", "MAPL UL 116.5 dB", "Downtilt 4 deg"],
    toolName: "5G NR throughput calculator",
    toolLead: "The page opens on FR1, 100 MHz, 30 kHz, 4 layers, 256QAM and TDD 70% downlink.",
    toolCta: "Open the 5G NR throughput calculator",
    tools: [
      { id: "5g-nr-throughput-calculator", label: "5G NR throughput calculator" },
      { id: "5g-nr-link-budget-coverage-calculator", label: "5G NR link budget calculator" },
      { id: "antenna-downtilt-coverage-calculator", label: "Antenna downtilt calculator" }
    ],
    afterTable: "Repeat the peak-rate inputs, then check MAPL radius and downtilt on the same locale calculators.",
    faq: [
      ["What peak downlink rate does the opened 100 MHz NR default print?", "FR1, 100 MHz, 30 kHz, 4 layers, 256QAM and TDD 70% print 273 PRB, 2337 Mbps peak downlink and 1635.9 Mbps net downlink."],
      ["What cell radius does the opened n78 link budget print?", "The opened 3.5 GHz UMa NLOS row prints limiting MAPL 116.5 dB and radius 0.226 km. The uplink is the bottleneck."],
      ["Does raising gNB power from 46 dBm to 49 dBm extend that radius?", "No. The changed 49 dBm and 30 m row raises downlink MAPL to 139 dB, but uplink MAPL stays 116.5 dB and radius stays about 0.225 km."],
      ["When does the downtilt check warn?", "The opened 4 degree tilt lands at 407.6 m and passes a 400 m target. A changed 6 degree tilt lands at 271.2 m and undershoots a 500 m target."]
    ],
    hubReturn: `Part of the <a href="../../topics/5g-wireless-radio-planning/">5G NR radio planning</a> topic.`,
    cardTitle: "5G NR n78 100 MHz throughput and coverage case",
    cardBlurb: "Opened 100 MHz default prints 2337 Mbps. The n78 radius is 0.226 km and uplink limited.",
    searchIntent: "size an n78 100 MHz cell for peak throughput, uplink radius and downtilt",
    topicAnchor: "n78 100 MHz throughput and coverage case"
  }, nr),

  "10tb-backup-1gbps-10gbps-transfer-time-case": pack({
    title: "10 TB Backup on 1 Gbps and 10 Gbps | NetEngineerLab",
    description: "10 TB at 1 Gbps needs 1 d 1 h 59 min. At 10 Gbps it needs 2 h 35 min. An 8 h window needs a 3248.86 Mbps link.",
    h1: "10 TB backup time on 1 Gbps and 10 Gbps links",
    eyebrow: "BACKUP CASE",
    lead: "A 10 TB offsite copy does not fit an overnight window on 1 Gbps after protocol efficiency. The opened calculator default is 10 GB at 100 Mbps, not this backup case.",
    meta: ["1 Gbps: 1 d 1 h 59 min", "10 Gbps: 2 h 35 min", "8 h link 3248.86 Mbps"],
    toolName: "Bandwidth calculator",
    toolLead: "The page opens on 10 GB at 100 Mbps with 95% efficiency and 90% utilization.",
    toolCta: "Open the bandwidth calculator",
    tools: [{ id: "bandwidth-calculator", label: "Bandwidth calculator" }],
    afterTable: "Enter 10 TB and the WAN rate, then switch to required bandwidth for the 8-hour window.",
    faq: [
      ["How long does 10 TB take on 1 Gbps?", "With the changed 10 TB input and the same 85.5% combined efficiency, 1 Gbps needs 1 d 1 h 59 min 27.25 s."],
      ["How long does 10 TB take on 10 Gbps?", "The changed 10 Gbps row needs 2 h 35 min 56.73 s."],
      ["What bandwidth finishes 10 TB in 8 hours?", "Required payload is 2777.78 Mbps. After 85.5% efficiency the required link is 3248.86 Mbps."],
      ["Why is the opened default not the 10 TB result?", "The calculator opens on 10 GB at 100 Mbps and prints about 15 min 35.67 s. The 10 TB rows need changed inputs."]
    ],
    hubReturn: `Part of the <a href="../../topics/throughput-channel-capacity/">throughput and channel capacity</a> topic.`,
    cardTitle: "10 TB backup time on 1 Gbps and 10 Gbps",
    cardBlurb: "10 TB needs almost 26 h on 1 Gbps and 2 h 35 min on 10 Gbps. An 8 h window needs 3248.86 Mbps.",
    searchIntent: "calculate 10 TB backup transfer time on 1 Gbps and 10 Gbps and the 8 hour bandwidth",
    topicAnchor: "10 TB backup window on 1 Gbps and 10 Gbps"
  }, backup),

  "server-ddr5-memory-bandwidth-latency-case": pack({
    title: "DDR5 Server Memory Bandwidth Case | NetEngineerLab",
    description: "Opened DDR5-5600 dual-channel default is 89.6 GB/s. Eight-channel DDR5-4800 is 307.2 GB/s and CL40 is 16.67 ns.",
    h1: "Dual-socket DDR5 bandwidth, CAS latency and cost",
    eyebrow: "MEMORY CASE",
    lead: "Server memory sizing needs channel population, peak bandwidth, CAS nanoseconds and cost per GB. The opened bandwidth default is dual-channel DDR5-5600 at 89.6 GB/s.",
    meta: ["89.6 GB/s default", "307.2 GB/s 8-ch 4800", "CAS 14.29 ns", "9600 cost"],
    toolName: "Memory bandwidth calculator",
    toolLead: "The page opens on DDR5-5600 and 2 channels, which prints 89.6 GB/s.",
    toolCta: "Open the memory bandwidth calculator",
    tools: [
      { id: "memory-bandwidth-calculator", label: "Memory bandwidth calculator" },
      { id: "ram-latency-calculator", label: "RAM latency calculator" },
      { id: "memory-cost-calculator", label: "Memory cost calculator" }
    ],
    afterTable: "Repeat channel count and data rate, then convert CL to nanoseconds and compare cost per GB.",
    faq: [
      ["What bandwidth does the opened DDR5-5600 default print?", "Two channels at 5600 MT/s print 89.6 GB/s."],
      ["What changes on an 8-channel DDR5-4800 server?", "The changed 8-channel DDR5-4800 input prints 307.2 GB/s. Eight-channel DDR5-5600 prints 358.4 GB/s."],
      ["Is CL40 the same latency on DDR5-4800 and DDR5-5600?", "No. Opened DDR5-5600 CL40 is 14.285714 ns. Changed DDR5-4800 CL40 is 16.666667 ns."],
      ["Does the bandwidth calculator print a 1R versus 2R result?", "No. It uses transfer rate and channel count. Rank population is a separate loading note, not a printed bandwidth."]
    ],
    hubReturn: `Part of the <a href="../../topics/memory-planning/">server and memory planning</a> topic.`,
    cardTitle: "DDR5 server bandwidth, latency and cost case",
    cardBlurb: "Opened dual-channel DDR5-5600 prints 89.6 GB/s. Eight-channel DDR5-4800 prints 307.2 GB/s.",
    searchIntent: "compare DDR5-4800 and DDR5-5600 server bandwidth, CAS nanoseconds and cost per GB",
    topicAnchor: "DDR5 server memory bandwidth and latency case"
  }, memory),

  "firewall-10gbps-ipsec-nat-port-sizing-case": pack({
    title: "Firewall IPsec NAT and WAN Sizing Case | NetEngineerLab",
    description: "Opened firewall default needs 13 Gbps. The 4 Gbps case needs 5.2 Gbps. Changed WAN failover headroom is -200 Mbps.",
    h1: "Enterprise firewall, NAT port pool and WAN failover",
    eyebrow: "EDGE CASE",
    lead: "A 1000-user edge needs inspected firewall throughput, a NAT port pool and a backup WAN that still has headroom. Datasheet firewall throughput is not the inspected rate.",
    meta: ["Default 13 Gbps", "Case 5.2 Gbps", "NAT 79.37%", "WAN headroom -200"],
    toolName: "Firewall throughput sizing calculator",
    toolLead: "The page opens on 10 Gbps, 350-byte IMIX, 500000 sessions and 30% headroom.",
    toolCta: "Open the firewall throughput sizing calculator",
    tools: [
      { id: "firewall-throughput-sizing-calculator", label: "Firewall throughput sizing calculator" },
      { id: "cloud-nat-port-capacity-calculator", label: "Cloud NAT port capacity calculator" },
      { id: "wan-failover-capacity-planner", label: "WAN failover capacity planner" }
    ],
    afterTable: "Size inspected throughput first, then check the NAT port pool and the backup WAN.",
    faq: [
      ["What does the opened firewall default require?", "10 Gbps, 350-byte IMIX, 500000 sessions and 30% headroom require 13 Gbps, 4.3919 Mpps and 650000 sessions."],
      ["What does the changed 4 Gbps user case require?", "4 Gbps, 200000 sessions and 20000 connections per second require 5.2 Gbps, 1.7568 Mpps and 260000 sessions."],
      ["Does the changed NAT case still pass?", "Yes. Four addresses, 512 ports and 400 instances allocate 204800 ports from a 258048 pool, 79.3651% utilization, still under 80%."],
      ["Why does the changed WAN case warn?", "Demand is 1000 Mbps and the backup circuit is 1000 Mbps, so failover utilization is 100% and headroom is -200 Mbps."]
    ],
    hubReturn: `Part of the <a href="../../topics/edge-firewall-nat-wan-failover/">edge firewall, NAT and WAN failover</a> topic.`,
    cardTitle: "Firewall, NAT port and WAN failover case",
    cardBlurb: "Opened firewall default needs 13 Gbps. The changed WAN case leaves -200 Mbps of failover headroom.",
    searchIntent: "size firewall inspected throughput, CGNAT ports and dual ISP failover for an enterprise edge",
    topicAnchor: "firewall NAT and WAN failover sizing case"
  }, firewall),

  "office-vlan-slash24-dhcp-scope-capacity-case": pack({
    title: "Office VLAN /22 and DHCP Scope Case | NetEngineerLab",
    description: "A /22 cannot hold 500 users plus Wi-Fi, VoIP, servers and management. The user /23 DHCP scope warns at 85.71%.",
    h1: "500-user office VLANs, VLSM split and DHCP headroom",
    eyebrow: "OFFICE CASE",
    lead: "A 500-user office can exhaust a /22 before servers and management receive a subnet. VLAN count, VLSM fit and DHCP utilization are separate checks.",
    meta: ["/22 remaining 0", "/21 fits", "VLAN 72.4%", "DHCP 85.71%"],
    toolName: "Subnet calculator",
    toolLead: "IPv4 opens on 192.168.10.130/24. The VLSM planner opens on 10.10.0.0/20.",
    toolCta: "Open the subnet calculator",
    tools: [
      { id: "subnet-calculator", label: "Subnet calculator" },
      { id: "vlan-ip-capacity-planner", label: "VLAN IP capacity planner" },
      { id: "dhcp-scope-capacity-calculator", label: "DHCP scope capacity calculator" }
    ],
    afterTable: "Split the office prefix in VLSM, then check VLAN host count and DHCP scope utilization.",
    faq: [
      ["Can 10.20.0.0/22 hold the 500-user office split?", "No. Users take /23, Wi-Fi and VoIP take the two /24 blocks, and servers plus management fail with insufficient space."],
      ["Which prefix fits the same five requests?", "10.20.0.0/21 fits. Servers receive /26, management receives /27, and 928 addresses remain."],
      ["What does the changed 500-user VLAN row print?", "736 planned hosts, four /24 VLANs and 72.4% utilization, pass. The VLAN planner does not take a /22 as input."],
      ["Why does the user DHCP scope warn?", "The changed /23 scope with 20 reserved addresses and 420 peak clients uses pool 490 and 85.7143% utilization."]
    ],
    hubReturn: `Part of the <a href="../../topics/ip-subnet-planning/">IP and subnet planning</a> topic.`,
    cardTitle: "Office /22 VLSM, VLAN and DHCP case",
    cardBlurb: "A /22 runs out before servers and management. The user /23 DHCP scope warns at 85.71%.",
    searchIntent: "split an office prefix into user, VoIP, Wi-Fi, server and management subnets and check DHCP headroom",
    topicAnchor: "office VLAN VLSM and DHCP scope case"
  }, office),

  "poe-plus-24-ap-camera-switch-budget-case": pack({
    title: "PoE+ Budget for 24 APs and Cameras | NetEngineerLab",
    description: "24 access points at 18 W need 576 W and pass a 740 W switch. Adding 12 cameras at 16 W needs 768 W and fails.",
    h1: "PoE+ switch budget for 24 access points and cameras",
    eyebrow: "POE CASE",
    lead: "A 740 W access switch can feed 24 Wi-Fi access points at 18 W with 20% headroom. The same switch fails when 12 cameras raise the device count to 36.",
    meta: ["24 AP: 576 W", "Remain 164 W", "36 devices fail", "802.3at"],
    toolName: "PoE power budget calculator",
    toolLead: "The page opens on the camera preset: 160 W, 8 ports and 12.95 W devices.",
    toolCta: "Open the PoE power budget calculator",
    tools: [
      { id: "poe-power-budget-calculator", label: "PoE power budget calculator" },
      { id: "ip-camera-network-planner", label: "IP camera network planner" }
    ],
    afterTable: "Repeat the watt budget, then size camera bitrate and storage on the camera planner.",
    faq: [
      ["Does a 740 W switch feed 24 access points at 18 W?", "Yes. The changed 802.3at inputs need 576 W, leave 164 W and use 77.84% of the budget."],
      ["Why does the opened PoE preset warn?", "The camera preset needs 138.13 W from a 160 W budget, 86.33% utilization, which is above the 80% band."],
      ["What happens if 12 cameras at 16 W join the 24 access points?", "36 devices need 768 W. A 740 W switch fails. A 1000 W switch passes at 76.8%."],
      ["Is 45.64 V the PoE budget result?", "No. 45.64 V is the opened voltage-drop default for 90 m, 24 AWG, 2 pairs, 12 W and 48 V."]
    ],
    hubReturn: `Part of the <a href="../../topics/ip-camera-network-bandwidth-poe/">camera bandwidth and PoE</a> topic.`,
    cardTitle: "PoE+ budget for 24 access points and cameras",
    cardBlurb: "24 access points need 576 W and pass 740 W. Thirty-six mixed devices need 768 W and fail.",
    searchIntent: "size a PoE+ switch for 24 access points and IP cameras with headroom and storage",
    topicAnchor: "PoE+ budget for 24 access points and cameras"
  }, poe),

  "microwave-15km-18ghz-rain-fade-fresnel-case": pack({
    title: "15 km 18 GHz Rain Fade and Fresnel Case | NetEngineerLab",
    description: "Changed 18 GHz 15 km hop prints FSPL 141.07 dB and 24.69 m clearance. Margin 32 dB passes 99.99%; margin 22 dB fails.",
    h1: "15 km 18 GHz microwave clearance and rain availability",
    eyebrow: "MICROWAVE CASE",
    lead: "A 15 km 18 GHz hop can clear the first Fresnel zone and still fail 99.99% availability if fade margin is only 22 dB. Clearance and rain are separate checks.",
    meta: ["FSPL 141.07 dB", "Clearance 24.69 m", "99.9936% at 32 dB", "Fail at 22 dB"],
    toolName: "RF Fresnel zone and FSPL calculator",
    toolLead: "The page opens on 5 GHz, 10 km and a 10 m midpoint obstacle.",
    toolCta: "Open the Fresnel and FSPL calculator",
    tools: [
      { id: "rf-fresnel-zone-fspl-calculator", label: "RF Fresnel and FSPL calculator" },
      { id: "microwave-rain-fade-availability-calculator", label: "Microwave rain fade calculator" }
    ],
    afterTable: "Check Fresnel clearance first, then rain fade margin and annual availability.",
    faq: [
      ["What clearance does the changed 15 km 18 GHz hop print?", "FSPL is 141.07 dB, first Fresnel radius is 7.91 m, earth bulge is 3.31 m and net clearance is 24.69 m. The verdict is pass."],
      ["Does a 32 dB fade margin meet 99.99% on 15 km?", "Yes. The changed 15 km row prints A0.01 27.16 dB, availability 99.9936% and 33.4 min of yearly outage."],
      ["What happens if fade margin is only 22 dB?", "Availability falls to 99.9828% and yearly outage rises to 90.5 min, which fails the 99.99% target."],
      ["Is the opened Fresnel default the 18 GHz case?", "No. The calculator opens on 5 GHz and 10 km and prints FSPL 126.42 dB and clearance 18.53 m."]
    ],
    hubReturn: `Part of the <a href="../../topics/microwave-point-to-point-links/">microwave point-to-point</a> topic.`,
    cardTitle: "15 km 18 GHz Fresnel and rain fade case",
    cardBlurb: "The 15 km hop clears 24.69 m. Margin 32 dB passes 99.99%; margin 22 dB fails.",
    searchIntent: "check 15 km 18 GHz microwave FSPL, Fresnel clearance, rain fade and 99.99% availability",
    topicAnchor: "15 km 18 GHz rain fade and Fresnel case"
  }, microwave),

  "siem-500-devices-syslog-netflow-storage-case": pack({
    title: "SIEM Syslog NetFlow for 500 Devices | NetEngineerLab",
    description: "Changed 500-device syslog is 4000 EPS and 3.4214 TB for 90 days. NetFlow is 6.2208 TB. SNMP stays the 500-device default.",
    h1: "Syslog, NetFlow and SNMP sizing for 500 devices",
    eyebrow: "SIEM CASE",
    lead: "A 500-device observability stack needs syslog EPS, 90-day flow storage and SNMP poll load. The opened syslog default is 50 devices, not this case.",
    meta: ["4000 EPS", "Syslog 3.4214 TB", "NetFlow 6.2208 TB", "SNMP 1.024 Mbps"],
    toolName: "Syslog EPS storage calculator",
    toolLead: "The page opens on 50 devices, 20 EPS, 200-byte messages and 90-day retention.",
    toolCta: "Open the syslog EPS storage calculator",
    tools: [
      { id: "syslog-eps-storage-calculator", label: "Syslog EPS storage calculator" },
      { id: "netflow-ipfix-storage-calculator", label: "NetFlow IPFIX storage calculator" },
      { id: "snmp-polling-capacity-calculator", label: "SNMP polling capacity calculator" }
    ],
    afterTable: "Size syslog retention, then flow storage and SNMP poll bandwidth.",
    faq: [
      ["What syslog load does the changed 500-device case print?", "500 devices at 8 EPS print 4000 EPS, 7.04 Mbps and 3.4214 TB for 90 days at compression 2."],
      ["How much storage does 90-day NetFlow need in this case?", "25000 flows per second and 64-byte records print 12.8 Mbps and 6.2208 TB for 90 days."],
      ["Is the SNMP 500-device row a changed input?", "No. The SNMP calculator opens on 500 devices and prints 1600 OID/s, 2285.7143 OID/s required, 1.024 Mbps and 11.0592 GB/day."],
      ["Can syslog retention replace flow retention?", "No. Syslog events and NetFlow records are different stores. In this case the 90-day flow store is 6.2208 TB and the syslog store is 3.4214 TB."]
    ],
    hubReturn: `Part of the <a href="../../topics/network-monitoring-observability/">network monitoring and observability</a> topic.`,
    cardTitle: "SIEM syslog and NetFlow sizing for 500 devices",
    cardBlurb: "Changed 500-device syslog is 4000 EPS and 3.4214 TB. Ninety-day NetFlow is 6.2208 TB.",
    searchIntent: "size syslog EPS, NetFlow retention and SNMP polling for 500 network devices",
    topicAnchor: "500-device syslog NetFlow and SNMP case"
  }, siem)
};

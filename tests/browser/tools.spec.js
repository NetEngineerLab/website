const {test,expect}=require("@playwright/test");
const catalog=require("../../website/data/tools-catalog.json");
const {recordConsoleError}=require("./runtime-errors");

const tools=catalog.filter(tool=>tool.status==="active");
const calculationOutputs={
  "fiber-loss":["#designLoss","0.00"],
  "fiber-latency-calculator":["#oneWay","—"],
  "chromatic-dispersion-calculator":["#residualCd","—"],
  "pmd-budget-calculator":["#meanDgd","—"],
  "ethernet-serialization-delay-calculator":["#perHop","—"],
  "stp-path-cost-calculator":["#totalA","—"],
  "all-reduce-traffic-estimator":["#perRank","—"],
  "optical-power-budget":["#remainingBudget","0.00"],
  "pon-splitter-loss":["#remaining","0.00"],
  "onu-rx-power":["#measuredResult","0.00"],
  "pon-distance":["#effectiveMax","0.00"],
  "otdr-event":["#eventCount","0"],
  "mtu-calculator":["#statusBadge","—"],
  "subnet-calculator":["#ipv4Network",""],
  "bandwidth-calculator":["#transferHeadline","—"],
  "48v-battery-runtime":["#simpleRuntime","—"],
  "ipv6-nat-planner":["#v6ChildCount","—"],
  "wifi-coverage-capacity-planner":["#coverageApCount","—"],
  "poe-power-budget-calculator":["#required","—"],
  "sfp-qsfp-compatibility-calculator":["#rxPower","—"],
  "wireless-link-budget-calculator":["#status","—"],
  "poe-voltage-drop-calculator":["#status","—"],
  "network-rack-power-cooling-calculator":["#status","—"],
  "vlan-ip-capacity-planner":["#status","—"],
  "switch-uplink-oversubscription-calculator":["#status","—"],
  "dns-ttl-propagation-calculator":["#status","—"],
  "acl-generator-validator":["#score","—"],
  "network-change-planner-mop-generator":["#riskCard .metric b","—"]
  ,"pue-data-center-energy-efficiency":["#pue","—"]
  ,"telecom-solar-battery-sizing-calculator":["#requiredPV","—"]
  ,"generator-fuel-runtime-calculator":["#runtime","—"]
  ,"telecom-rectifier-dc-power-sizing":["#reqA","—"]
  ,"telecom-ac-dc-breaker-sizing":["#acdesign","—"]
  ,"ups-capacity-battery-runtime-calculator":["#reqKVA","—"]
  ,"data-center-cooling-load-calculator":["#design","—"]
  ,"dc-plant-efficiency-load-sharing":["#recommended","—"]
  ,"data-center-airflow-containment-planner":["#design","—"]
  ,"generator-ups-transfer-ride-through-planner":["#overall","—"]
  ,"transmission-ring-optimization-risk-analyzer":["#risk","—"]
  ,"olt-dual-uplink-transport-mse-planner":["#risk","—"]
  ,"data-center-network-convergence-fabric-capacity-planner":["#designStatus","—"]
  ,"network-risk-hidden-hazard-assessment-generator":["#overall",null]
  ,"odf-odn-resource-planner":["#ponPorts","—"]
  ,"ospf-cost-calculator":["#totalCost","—"]
  ,"network-capacity-forecast-planner":["#headline","—"]
  ,"route-summarization-calculator":["#summaryList",""]
  ,"itu-dwdm-grid-calculator":["#out-frequencyTHz .num","—"]
  ,"edfa-ase-osnr-estimator":["#out-osnrDb .num","—"]
  ,"ethernet-line-coding-calculator":["#out-lineGbps .num","—"]
  ,"tcp-mathis-throughput-estimator":["#out-throughputMbps .num","—"]
  ,"mm1-queue-delay-calculator":["#out-sojournMs .num","—"]
  ,"path-availability-calculator":["#out-availability .num","—"]
  ,"dc-feeder-voltage-drop-calculator":["#out-dropV .num","—"]
  ,"pathway-fill-calculator":["#out-fillPercent .num","—"]
  ,"ieee8023-pcs-lane-rate-calculator":["#out-laneRateGbps .num","—"]
  ,"pon-coexistence-wdm-budget-calculator":["#out-gponMargin .num","—"]
  ,"optical-dbm-mw-return-loss-calculator":["#out-dbm .num","—"]
  ,"rf-fresnel-zone-fspl-calculator":["#out-fspl .num","—"]
  ,"5g-nr-link-budget-coverage-calculator":["#out-radiusKm .num","—"]
  ,"5g-nr-throughput-calculator":["#out-peakDlMbps .num","—"]
  ,"optical-osnr-q-factor-ber-calculator":["#out-qDb .num","—"]
  ,"fiber-macrobend-loss-radius-calculator":["#out-totalDb .num","—"]
  ,"microwave-rain-fade-availability-calculator":["#out-a001 .num","—"]
  ,"antenna-downtilt-coverage-calculator":["#out-mainM .num","—"]
  ,"5g-nr-arfcn-frequency-calculator":["#out-freqMhz .num","—"]
  ,"ieee8023-oma-power-calculator":["#out-omaDbm .num","—"]
  ,"clos-leaf-spine-radix-calculator":["#out-oversub .num","—"]
  ,"tia568-copper-channel-loss-calculator":["#out-limitDb .num","—"]
  ,"ieee8023-poe-class-power-calculator":["#out-pdMaxW .num","—"]
  ,"copper-propagation-delay-calculator":["#out-delayNs .num","—"]
  ,"shannon-capacity-calculator":["#out-capacityMbps .num","—"]
  ,"ftth-cascade-splitter-topology-calculator":["#cascadeResult","—"]
  ,"raid-storage-capacity-calculator":["#usableAfter","—"]
  ,"ram-capacity-calculator":["#totalCapacity","—"]
  ,"memory-bandwidth-calculator":["#headline","—"]
  ,"ram-latency-calculator":["#casNs","—"]
  ,"server-hardware-planner":["#ramOut","—"]
  ,"vm-memory-planner":["#overcommitRatio","—"]
  ,"server-memory-planner":["#installed","—"]
  ,"memory-utilization-calculator":["#clusterUtilization","—"]
  ,"memory-cost-calculator":["#cost","—"]
  ,"database-memory-planner":["#demand","—"]
  ,"memory-rank-configuration":["#freeSlots","—"]
  ,"gpu-cluster-network-bandwidth":["#aggregate","—"]
  ,"ai-training-fabric-capacity-planner":["#oversub","—"]
  ,"vpc-cidr-planner":["#vpcList","—"]
  ,"multi-vpc-cidr-conflict-checker":["#conflictCount","—"]
  ,"kubernetes-pod-cidr-planner":["#nodePrefixOut","—"]
  ,"kubernetes-service-cidr-planner":["#usableOut","—"]
  ,"netconf-rpc-builder":["#requestOut",""]
  ,"restconf-request-builder":["#requestOut",""]
  ,"server-vcpu-oversubscription-planner":["#out-allocatableVcpu .num","—"]
  ,"dwdm-channel-capacity-planner":["#out-totalGbps .num","—"]
  ,"ethernet-ber-test-time-calculator":["#out-measuredBer .num","—"]
  ,"pon-port-user-bandwidth-calculator":["#out-averageMbps .num","—"]
  ,"ran-fronthaul-bandwidth-calculator":["#out-iqGbps .num","—"]
  ,"server-nic-port-bandwidth-planner":["#out-usableGbps .num","—"]
  ,"interface-error-packet-loss-calculator":["#out-errorPercent .num","—"]
  ,"otn-link-capacity-planner":["#out-totalGbps .num","—"]
  ,"yang-path-explorer":["#out-yangPath .num","—"]
  ,"olt-pon-port-capacity-planner":["#out-portsRequired .num","—"]
  ,"isis-metric-calculator":["#out-pathMetric .num","—"]
  ,"satellite-propagation-delay-calculator":["#out-oneWayMs .num","—"]
  ,"satellite-doppler-shift-calculator":["#out-shiftHz .num","—"]
  ,"itu-e-model-mos-calculator":["#out-mos .num","—"]
  ,"rfc2697-srtcm-policer-calculator":["#out-tcAfter .num","—"]
  ,"roce-pfc-headroom-calculator":["#out-headroomBytes .num","—"]
  ,"qos-queue-bandwidth-allocator":["#out-queue1Mbps .num","—"]
  ,"erlang-b-blocking-calculator":["#out-blocking .num","—"]
  ,"voip-delay-budget-calculator":["#out-mouthToEarMs .num","—"]
  ,"nyquist-symbol-rate-calculator":["#out-maxBitRate .num","—"]
  ,"firewall-throughput-sizing-calculator":["#out-requiredThroughputGbps .num","—"]
  ,"cloud-nat-port-capacity-calculator":["#out-totalPortPool .num","—"]
  ,"snmp-polling-capacity-calculator":["#out-totalOids .num","—"]
  ,"dhcp-scope-capacity-calculator":["#out-poolSize .num","—"]
  ,"wan-failover-capacity-planner":["#out-failoverAllPercent .num","—"]
  ,"server-storage-iops-planner":["#out-effectiveIops .num","—"]
  ,"mimo-throughput-estimator":["#out-netMbps .num","—"]
  ,"netflow-ipfix-storage-calculator":["#out-retentionGB .num","—"]
  ,"syslog-eps-storage-calculator":["#out-retentionGB .num","—"]
  ,"lacp-member-failure-planner":["#out-survivingGbps .num","—"]
  ,"kubernetes-memory-planner":["#totalRequest","—"]
  ,"mts-to-mhz-calculator":["#outClock","1600 MHz"]
};
const contentContracts={
  "fiber-loss":{
    faqCount:6,
    contentRoot:"body",
    faqRoot:".faq-section",
    references:[
      "https://www.itu.int/rec/T-REC-G.652-202408-I/en",
      "https://www.itu.int/rec/T-REC-G.671/en",
      "https://webstore.iec.ch/en/publication/77134"
    ]
  },
  "optical-power-budget":{
    faqCount:7,
    contentRoot:"body",
    faqRoot:"#faq",
    references:[
      "https://www.itu.int/rec/T-REC-G.984.2/en",
      "https://www.itu.int/rec/T-REC-G.652-202408-I/en",
      "https://webstore.iec.ch/en/publication/77134"
    ]
  },
  "pon-splitter-loss":{
    faqCount:7,
    contentRoot:"body",
    faqRoot:"#faq",
    references:[
      "https://www.itu.int/rec/T-REC-G.984.2/en",
      "https://www.itu.int/rec/T-REC-G.671/en",
      "https://www.itu.int/rec/T-REC-G.652-202408-I/en"
    ]
  },
  "onu-rx-power":{
    faqCount:6,
    contentRoot:"body",
    faqRoot:"#faq",
    references:[
      "https://www.itu.int/rec/T-REC-G.984.2/en",
      "https://www.itu.int/rec/T-REC-G.671/en",
      "https://www.itu.int/rec/T-REC-G.650.3/en"
    ]
  },
  "pon-distance":{
    faqCount:6,
    contentRoot:"body",
    faqRoot:"#faq",
    references:[
      "https://www.itu.int/rec/T-REC-G.984.2/en",
      "https://www.itu.int/rec/T-REC-G.671/en",
      "https://www.itu.int/rec/T-REC-G.650.3/en"
    ]
  },
  "otdr-event":{
    faqCount:6,
    contentRoot:"body",
    faqRoot:"#faq",
    references:[
      "https://www.itu.int/rec/T-REC-G.650.1/en",
      "https://www.itu.int/rec/T-REC-G.650.3/en",
      "https://www.itu.int/rec/T-REC-G.671/en"
    ]
  },
  "poe-power-budget-calculator":{
    faqCount:5,
    references:[
      "https://www.ieee802.org/3/bt/",
      "https://www.ieee802.org/3/at/objectives.html",
      "https://ethernetalliance.org/poecert/",
      "https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/7-x/interfaces/configuration/Hidden/b_Power_Over_Ethernet/b_Power_Over_Ethernet_chapter_00.html",
      "https://www.flukenetworks.com/blog/cabling-chronicles/bundle-or-not-bundle"
    ]
  },
  "sfp-qsfp-compatibility-calculator":{
    faqCount:5,
    contentRoot:"body",
    faqRoot:"#faq",
    references:[
      "https://members.snia.org/document/dl/25916",
      "https://www.snia.org/node/19611",
      "https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/gigabit-ethernet-gbic-sfp-modules/datasheet-c78-366584.html",
      "https://www.juniper.net/documentation/us/en/hardware/800g-optics-cables-guide/optics/topics/concept/800g-optics-faqs.html"
    ]
  },
  "vlan-ip-capacity-planner":{
    faqCount:5,
    references:[
      "https://www.rfc-editor.org/rfc/rfc1918.html",
      "https://www.rfc-editor.org/rfc/rfc4632.html",
      "https://www.rfc-editor.org/rfc/rfc3021.html"
    ]
  },
  "dns-ttl-propagation-calculator":{
    faqCount:6,
    references:[
      "https://www.rfc-editor.org/rfc/rfc1035.html",
      "https://www.rfc-editor.org/rfc/rfc2308.html",
      "https://www.rfc-editor.org/rfc/rfc8767.html",
      "https://www.rfc-editor.org/rfc/rfc9199.html"
    ]
  },
  "switch-uplink-oversubscription-calculator":{
    faqCount:6,
    references:[
      "https://standards.ieee.org/ieee/802.1AX/6768/",
      "https://datatracker.ietf.org/doc/rfc7424/",
      "https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html"
    ]
  },
  "network-rack-power-cooling-calculator":{
    faqCount:5,
    references:[
      "https://handbook.ashrae.org/Handbooks/A23/IP/A23_Ch20/a23_ch20_ip.aspx",
      "https://www.nist.gov/document/fs376-bpdf",
      "https://www.energy.gov/cmei/femp/incorporate-minimum-efficiency-requirements-heating-and-cooling-products-federal",
      "https://www.thegreengrid.org/resources/glossary?combine=pue"
    ]
  },
  "poe-voltage-drop-calculator":{
    faqCount:5,
    references:[
      "https://www.ieee802.org/3/bt/",
      "https://ethernetalliance.org/wp-content/uploads/2020/02/EthernetAlliance_Gen2PoECertProgram_techbrief-FINAL-19DEC19.pdf",
      "https://www.ieee802.org/3/bt/public/may16/stover_02_0516_rev002.pdf",
      "https://www.flukenetworks.com/blog/cabling-chronicles/upgrading-four-pair-poe-what-you-need-know"
    ]
  },
  "wireless-link-budget-calculator":{
    faqCount:5,
    references:[
      "https://www.itu.int/rec/R-REC-P.525-5-202411-I/en",
      "https://www.itu.int/rec/R-REC-P.530/en",
      "https://www.itu.int/rec/R-REC-P.676/en",
      "https://www.itu.int/rec/R-REC-P.526-16-202511-I/en"
    ]
  },
  "acl-generator-validator":{
    faqCount:5,
    references:[
      "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf",
      "https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/sec_data_acl/configuration/15-sy/sec-data-acl-15-sy-book/sec-access-list-ov.html",
      "https://www.juniper.net/documentation/us/en/software/junos/routing-policy/topics/concept/firewall-filter-qfx-series-evaluation-understanding.html",
      "https://www.iana.org/assignments/service-names-port-numbers/"
    ]
  }
};

function captureRuntimeErrors(page){
  const errors=[];
  page.on("console",message=>recordConsoleError(message,errors,text=>`console: ${text}`));
  page.on("pageerror",error=>errors.push(`page: ${error.message}`));
  return errors;
}

function sourceCanonical(html){
  const tag=[...html.matchAll(/<link\b[^>]*>/gi)].map(match=>match[0]).find(value=>/\brel=["']canonical["']/i.test(value));
  return tag?.match(/\bhref=["']([^"']+)["']/i)?.[1]??null;
}

test.describe("all configured tools",()=>{
  for(const tool of tools){
    for(const locale of ["en","zh"]){
      const route=`/tools/${tool.id}/${locale==="zh"?"zh/":""}`;
      test(`${tool.id} ${locale}`,async({page,request})=>{
        const errors=captureRuntimeErrors(page);
        const expectedCanonical=`https://netengineerlab.com${route}`;
        const sourceResponse=await request.get(route);
        expect(sourceResponse.status()).toBe(200);
        expect(sourceCanonical(await sourceResponse.text())).toBe(expectedCanonical);
        const response=await page.goto(route,{waitUntil:"load"});
        expect(response?.status()).toBe(200);
        await expect(page.locator("main").first()).toBeVisible();
        expect((await page.title()).trim().length).toBeGreaterThan(10);
        expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBe(expectedCanonical);
        expect((await page.locator("body").innerText()).length).toBeGreaterThan(200);
        const contentContract=contentContracts[tool.id];
        if(contentContract){
          const migratedV3=await page.locator("body[data-nel-v3-migrated]").count()===1;
          const contentRoot=contentContract.contentRoot||(migratedV3?".below .prose":".content");
          const faqRoot=contentContract.faqRoot||(migratedV3?"#faq":contentRoot);
          // V3 section folds wrap the FAQ entries; only those wrappers are excluded.
          const faqEntries=`${faqRoot} details:not(.fb-fold)`;
          await expect(page.locator(faqEntries)).toHaveCount(contentContract.faqCount);
          for(const reference of contentContract.references){
            const referenceLink=page.locator(`${contentRoot} a[href="${reference}"]`);
            await expect(referenceLink).toHaveCount(1);
            // Open enclosing section folds through their summaries, as a user would.
            const folds=referenceLink.locator('xpath=ancestor::details[contains(concat(" ", normalize-space(@class), " "), " fb-fold ")]');
            for(const fold of await folds.all()){
              if(await fold.getAttribute("open")===null){
                await fold.locator(":scope > summary").click();
                await expect(fold).toHaveAttribute("open","");
              }
            }
            await expect(referenceLink).toBeVisible();
          }
          const faqMatchesVisible=await page.evaluate((rootSelector)=>{
            const schema=JSON.parse(document.querySelector('script[data-nel-schema="faq"]')?.textContent||"null");
            const visible=[...document.querySelectorAll(rootSelector)].map(item=>({
              question:item.querySelector("summary")?.textContent.trim(),
              answer:item.querySelector("p")?.textContent.trim()
            }));
            return schema?.mainEntity?.length===visible.length&&schema.mainEntity.every(entity=>visible.some(item=>
              item.question===entity.name&&item.answer===entity.acceptedAnswer?.text
            ));
          },faqEntries);
          expect(faqMatchesVisible).toBe(true);
        }
        const engineLoaded=await page.evaluate(()=>performance.getEntriesByType("resource").some(entry=>/\/js\/engine\.js(?:\?|$)/.test(entry.name)));
        expect(engineLoaded).toBe(true);
        if(tool.id==="engineering-report-batch-export-center"){
          await page.locator("#sample").click();
          await expect(page.locator("#count")).toHaveText("2");
          await expect(page.locator("#deliverables")).toBeVisible();
          await expect(page.locator("#exportReport")).toBeVisible();
          const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+1);
          expect(overflow).toBe(false);
          expect(errors).toEqual([]);
          return;
        }
        const calculationOutput=calculationOutputs[tool.id];
        expect(calculationOutput,`${tool.id} must declare a calculation output`).toBeTruthy();
        const calculate=page.locator("#calculateBtn, #calculate, #analyzeBtn, #validate, #planBtn, button.primary-action, button[type=submit]").first();
        if(await calculate.count())await calculate.click();
        const output=page.locator(calculationOutput[0]);
        await expect(output).toBeVisible();
        if(calculationOutput[1]===null){
          await expect(output).toHaveAttribute("data-state",/^(safe|critical|action-required|needs-verification)$/);
        }else{
          await expect.poll(async()=>(await output.textContent())?.trim()??"").not.toBe(calculationOutput[1]);
        }
        await expect(page.locator("#error")).toBeHidden();
        const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+1);
        expect(overflow).toBe(false);
        expect(errors).toEqual([]);
      });
    }
  }
});

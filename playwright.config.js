const {defineConfig,devices}=require("@playwright/test");

module.exports=defineConfig({
  testDir:"./tests/browser",
  timeout:45000,
  expect:{timeout:5000},
  fullyParallel:true,
  // GitHub-hosted runners have 4 vCPUs. Keep one retry because Chromium can SIGSEGV under load.
  workers:process.env.CI?4:1,
  retries:process.env.CI?1:0,
  reporter:[["line"],["html",{open:"never"}]],
  use:{baseURL:"http://127.0.0.1:4173",serviceWorkers:"allow",trace:"retain-on-failure",screenshot:"only-on-failure"},
  projects:[
    // The headless shell of this Chromium revision SIGSEGV at 0x1b0.
    // chrome-for-testing selects the full Chromium binary Playwright already installed.
    {name:"chrome-desktop",use:{...devices["Desktop Chrome"],channel:"chrome-for-testing",deviceScaleFactor:1}},
    {name:"edge-desktop",use:{...devices["Desktop Edge"],channel:"msedge",deviceScaleFactor:1}},
    {name:"edge-android",use:{...devices["Pixel 7"],channel:"msedge",deviceScaleFactor:1}},
    {name:"edge-iphone",use:{...devices["iPhone 13"],browserName:"chromium",channel:"msedge",deviceScaleFactor:1}}
  ]
});

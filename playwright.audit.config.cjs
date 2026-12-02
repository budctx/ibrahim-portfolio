const {defineConfig} = require('@playwright/test');
module.exports = defineConfig({
  testDir:'./tests',
  testMatch:['audit-improvements.spec.cjs','review-fixes.spec.cjs','safe-spacing.spec.cjs'],
  timeout:45000, workers:2,
  reporter:[['list'],['json',{outputFile:'test-results/audit-results.json'}]],
  use:{baseURL:process.env.CASE_STUDY_BASE_URL || 'http://127.0.0.1:3102',headless:true,
    launchOptions:process.env.GALLERY_CHROME_PATH ? {executablePath:process.env.GALLERY_CHROME_PATH} : undefined,
    trace:'retain-on-failure',screenshot:'only-on-failure'},
});

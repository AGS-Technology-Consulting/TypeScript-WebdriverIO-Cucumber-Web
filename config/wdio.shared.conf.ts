import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config();

export const config = {
  runner: 'local',
  
  specs: [
    path.join(__dirname, '../src/features/**/*.feature')
  ],
  
  exclude: [],
  
  maxInstances: 1,
  
  capabilities: [],
  
  logLevel: 'info',
  
  bail: 0,
  
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
  
  waitforTimeout: 30000,
  
  connectionRetryTimeout: 120000,
  
  connectionRetryCount: 3,
  
  framework: 'cucumber',
  
  reporters: [
    'spec',
    ['allure', {
      outputDir: path.join(__dirname, '../allure-results'),
      disableWebdriverStepsReporting: true,
      disableWebdriverScreenshotsReporting: false,
      useCucumberStepReporter: true
    }]
  ],
  
  cucumberOpts: {
    require: [
      path.join(__dirname, '../src/step-definitions/**/*.ts')
    ],
    backtrace: false,
    requireModule: [
      'ts-node/register'
    ],
    dryRun: false,
    failFast: false,
    snippets: true,
    source: true,
    strict: false,
    tagExpression: '',
    timeout: 60000,
    ignoreUndefinedDefinitions: false
  },
  
  beforeSession: function () {
    console.log('Starting test session...');
  },
  
  before: function () {
    const chai = require('chai');
    global.expect = chai.expect;
    global.assert = chai.assert;
  },
  
  afterStep: async function (step, scenario, { error, passed }) {
    if (error) {
      const screenshot = await browser.takeScreenshot();
      const screenshotPath = path.join(
        __dirname,
        '../screenshots',
        `FAILED_${scenario.pickle.name.replace(/\s+/g, '_')}_${Date.now()}.png`
      );
      require('fs').writeFileSync(screenshotPath, screenshot, 'base64');
    }
  },
  
  afterSession: function () {
    console.log('Test session completed.');
  }
};
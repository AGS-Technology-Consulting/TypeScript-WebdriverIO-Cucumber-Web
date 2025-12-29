import { Before, After, BeforeAll, AfterAll } from '@wdio/cucumber-framework';
import Logger from '../support/Logger';
import * as fs from 'fs';
import * as path from 'path';

BeforeAll(async function () {
  Logger.info('========== Test Suite Starting ==========');
  
  // Create necessary directories
  const dirs = ['screenshots', 'logs', 'reports', 'allure-results'];
  dirs.forEach(dir => {
    const dirPath = path.join(__dirname, `../../${dir}`);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
  });
});

Before(async function (scenario: any) {
  Logger.scenario(scenario.pickle.name, 'STARTED');
});

After(async function (scenario: any) {
  const status = scenario.result?.status === 'PASSED' ? 'PASSED' : 'FAILED';
  
  Logger.scenario(scenario.pickle.name, status as 'PASSED' | 'FAILED');

  // Take screenshot on failure
  if (scenario.result?.status === 'FAILED') {
    try {
      const screenshot = await browser.takeScreenshot();
      const screenshotName = `FAILED_${scenario.pickle.name.replace(/\s+/g, '_')}_${Date.now()}.png`;
      const screenshotPath = path.join(__dirname, '../../screenshots', screenshotName);
      
      fs.writeFileSync(screenshotPath, screenshot, 'base64');
      Logger.info(`Screenshot saved: ${screenshotName}`);
    } catch (error) {
      Logger.error('Failed to take screenshot', error as Error);
    }
  }
});

AfterAll(async function () {
  Logger.info('========== Test Suite Completed ==========');
});
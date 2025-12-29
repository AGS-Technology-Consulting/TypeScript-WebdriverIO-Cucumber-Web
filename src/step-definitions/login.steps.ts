import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from 'chai';
import LoginPage from '../pages/LoginPage';
import InventoryPage from '../pages/InventoryPage';
import Logger from '../support/Logger';

Given('I am on the login page', async function () {
  Logger.step('Opening login page');
  await LoginPage.openLoginPage();
  const isDisplayed = await LoginPage.isLoginPageDisplayed();
  expect(isDisplayed).to.be.true;
});

When('I login with username {string} and password {string}', async function (username: string, password: string) {
  Logger.step(`Logging in with username: ${username}`);
  await LoginPage.login(username, password);
  await browser.pause(1000);
});

When('I enter username {string}', async function (username: string) {
  Logger.step(`Entering username: ${username}`);
  await LoginPage.enterUsername(username);
});

When('I enter password {string}', async function (password: string) {
  Logger.step('Entering password');
  await LoginPage.enterPassword(password);
});

When('I click the login button', async function () {
  Logger.step('Clicking login button');
  await LoginPage.clickLoginButton();
  await browser.pause(1000);
});

Then('I should be on the inventory page', async function () {
  Logger.step('Verifying inventory page is displayed');
  const isDisplayed = await InventoryPage.isInventoryPageDisplayed();
  expect(isDisplayed).to.be.true;
});

Then('I should see {string} as page title', async function (expectedTitle: string) {
  Logger.step(`Verifying page title: ${expectedTitle}`);
  const actualTitle = await InventoryPage.getPageTitle();
  expect(actualTitle).to.equal(expectedTitle);
});

Then('I should see an error message', async function () {
  Logger.step('Verifying error message is displayed');
  const isError = await LoginPage.isErrorDisplayed();
  expect(isError).to.be.true;
});

Then('I should see an error message containing {string}', async function (expectedText: string) {
  Logger.step(`Verifying error contains: ${expectedText}`);
  const errorMessage = await LoginPage.getErrorMessage();
  expect(errorMessage.toLowerCase()).to.include(expectedText.toLowerCase());
});

Then('I should remain on the login page', async function () {
  Logger.step('Verifying still on login page');
  const isDisplayed = await LoginPage.isLoginPageDisplayed();
  expect(isDisplayed).to.be.true;
});

Then('the login should {string}', async function (result: string) {
  Logger.step(`Verifying login result: ${result}`);
  await browser.pause(2000);
  
  if (result === 'pass') {
    const isInventoryDisplayed = await InventoryPage.isInventoryPageDisplayed();
    expect(isInventoryDisplayed).to.be.true;
  } else {
    const isError = await LoginPage.isErrorDisplayed();
    const isStillOnLogin = await LoginPage.isLoginPageDisplayed();
    expect(isError || isStillOnLogin).to.be.true;
  }
});

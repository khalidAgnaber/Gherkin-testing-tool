const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Given('I navigate to {string}', async function (url) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
});

When('I fill the {string} field with {string}', async function (fieldLabel, value) {
    // Locate the input field using its accessible name (label or placeholder)
    const input = this.page.getByRole('textbox', { name: fieldLabel });
    await input.fill(value);
});

When('I fill the password field with {string}', async function (value) {
    // Locate password fields by their type or accessible name
    const passwordField = this.page.getByRole('textbox', { name: /password/i }).or(this.page.locator('input[type="password"]'));
    await passwordField.fill(value);
});

When('I click on the {string} button', async function (buttonText) {
    const button = this.page.getByRole('button', { name: buttonText });
    await button.waitFor({ state: 'visible', timeout: 10000 });
    await button.click();
});

Then('I should see {string} on the page', async function (expectedText) {
    const content = await this.page.textContent('body');
    try {
        expect(content).toContain(expectedText);
    } catch (error) {
        const simpleError = new Error(`Expected to find "${expectedText}" on the page, but it was not found.`);
        simpleError.stack = '';
        throw simpleError;
    }
});

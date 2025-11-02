const { setWorldConstructor } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');

class CustomWorld {
    constructor() {
        this.page = null;
        this.browser = null;
        this.context = null;
    }
}

setWorldConstructor(CustomWorld);

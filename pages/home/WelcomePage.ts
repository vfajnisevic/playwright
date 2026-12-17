import { BasePage } from '../base/BasePage.ts';
import { Locator, Page } from '@playwright/test';

export class WelcomePage extends BasePage {

    public selectors: Record<string, Locator> = {};

    public constructor(page: Page) {

        super(page);

        // define selectors for the welcome page elements with locator
        this.selectors = {

            agent: page.locator('div:has(> div:text-is("Agent"))'),
            underwriter: page.locator('div:has(> div:text-is("Underwriter"))'),
            seniorUnderwriter: page.locator('div:has(> div:text-is("Senior Underwriter"))'),
            designer: page.locator('div:has(> div:text-is("Designer"))'),
            enterButton: page.locator('button:has-text("Enter")')
        };
    }

    public async loginAsRole(role: string): Promise<void> {

        await this.selectors[role].click();
        await this.selectors.enterButton.click();
        await super.waitForLoadState();
    }
/*
    public async selectRole(role: string): Promise<void> {
        await this.selectors[role].click();
    }

    public async clickEnterButton(): Promise<void> {

        await this.selectors.enterButton.click();
        await super.waitForLoadState();
    }
*/
}
/* BASE PAGE CLASS THAT PROVIDES COMMON FUNCTIONALITY FOR ALL PAGES */

import { Locator, Page } from '@playwright/test';

export class BasePage {
    
    // Define variables for BasePage class
    private page: Page;
    private static baseUrl: string = 'https://pas-six.vercel.app';

    // Constructor for BasePage class
    public constructor(page: Page) {
        this.page = page;
    }

    // Methods for BasePage class
    public async navigateTo(path: string): Promise<void> {
        await this.page.goto(`${BasePage.baseUrl}${path}`);
    }

    public async waitForLoadState(): Promise<void> {
        await this.page.waitForLoadState('networkidle');
    }

    private async waitForSelector(selector: string, time: number): Promise<void> {

        // Wait for the element to be visible and clickable
        await this.page.waitForSelector(selector, { state: 'visible', timeout: time });
    }

    public async clickElement(selector: string) {
        
        // Wait for element (timeout: 2s) to be visible and clickable
        await this.waitForSelector(selector, 2000);

        // Click on the element
        await this.page.click(selector);
    }

    public async typeText(selector: string, text: string) {

        // Wait for element (timeout: 2s) to be visible and clickable
        await this.waitForSelector(selector, 2000);

        // Clear the field before typing
        await this.page.fill(selector, '');

        // Fill the field with the provided text
        await this.page.fill(selector, text);
    }
    
}
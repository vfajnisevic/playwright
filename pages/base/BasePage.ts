/* BASE PAGE CLASS THAT PROVIDES COMMON FUNCTIONALITY FOR ALL PAGES */

import { Locator, Page } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') }); // Load environment variables from .env file

export class BasePage {
    
    // Define variables for BasePage class
    private page: Page;
    public static baseUrl: string = process.env.BASE_URL || 'http://localhost:3000';
    public static inforcePASURL: string = process.env.INFORCEPAS_URL || 'http://localhost:3000';

    // Constructor for BasePage class
    public constructor(page: Page) {
        this.page = page;
    }

    // Methods for BasePage class
    public async navigateTo(path: string): Promise<void> {
        await this.page.goto(`${BasePage.baseUrl}${path}`);
    }

    public async waitForLoadState(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded'); //load, networkidle
    }

    private async waitForSelector(selector: string, time: number): Promise<void> {

        // Wait for the selector to be visible and clickable
        await this.page.waitForSelector(selector, { state: 'visible', timeout: time });
    }

    public async waitForElement(selector: string, options = {}): Promise<Locator> {
        
        const locator: Locator = this.page.locator(selector);
        await locator.waitFor({ state: 'visible', ...options});
        return locator;
    }

    public async clickElement(selector: string) {
        
        // Wait for element (timeout: 2s) to be visible and clickable
        await this.waitForSelector(selector, 2000);

        // Click on the element
        await this.page.click(selector);
    }

    public async typeText(selector: string, text: string) {

        // Wait for element (timeout: 1s) to be visible and clickable
        await this.waitForSelector(selector, 1000);

        // Clear the field before typing
        await this.page.fill(selector, '');

        // Fill the field with the provided text
        await this.page.fill(selector, text);
    }
    
}
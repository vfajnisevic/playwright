/* BASE PAGE CLASS THAT PROVIDES COMMON FUNCTIONALITY FOR ALL PAGES */

import { Page } from '@playwright/test';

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
    

}
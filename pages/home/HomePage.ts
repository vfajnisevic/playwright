import { BasePage } from '../base/BasePage';
import { Locator, Page } from '@playwright/test';

export class HomePage extends BasePage {

    public selectors: Record<string, Locator> = {};

    public constructor(page: Page) {

        super(page);

        // define selectors for the home page elements with locator
        this.selectors = {

            // Quick Actions Button
            newQuoteButton: page.locator('button:has-text("New Quote")'),
            loadDemoDataButton: page.locator('button:text-is("Load Demo Data")'),
            clearDemoDataButton: page.getByRole('button', { name: 'Clear Demo Data', exact: true }),
            
            // Navbar
            homeNavbar: page.locator('//*[@id="root"]/div/div[1]/nav/div[1]/div[1]'),
            customersNavbar: page.locator('//*[@id="root"]/div/div[1]/nav/div[1]/div[2]'),
            quotesNavbar: page.locator('//*[@id="root"]/div/div[1]/nav/div[1]/div[3]'),
            policiesNavbar: page.locator('//*[@id="root"]/div/div[1]/nav/div[1]/div[4]')
        };

    }

    // You don't need click methods for button, locator already has those integrated

}
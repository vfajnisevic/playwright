import { BasePage } from '../base/BasePage.ts';
import { Page, Locator } from '@playwright/test';

export class EnvironmentPage extends BasePage {

    public testingEnvironmentButton!: Locator;

    public constructor(page: Page) {

        super(page);

        this.testingEnvironmentButton = page.getByRole('button', { name: 'Open QA: Testing Environment (opens in a new tab)' });
    }


}
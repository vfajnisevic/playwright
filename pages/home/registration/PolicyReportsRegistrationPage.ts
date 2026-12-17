import { Page, Locator } from "@playwright/test";
import { BasePage } from "../../base/BasePage";

export class PolicyReportsRegistrationPage extends BasePage {

    public saveButton!: Locator;
    public nextButton!: Locator;

    public orderReportButtons!: Locator;

    public popUpCloseButton!: Locator;

    public constructor(page: Page) {
        
        super(page);

        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.nextButton = page.getByRole('button', { name: 'Next' });

        this.orderReportButtons = page.locator('button[title="Order report"]')
            .and(page.locator('button:not(:disabled)'));

        this.popUpCloseButton = page.getByRole('button', { name: 'Close', exact: true });
        // html class: pas985-btn pas985-btn-secondary
    }

    public async getFields(): Promise<Locator[]> {
        
        // since we have more report buttons:
        const orderReportCount = await this.orderReportButtons.count();

        const orderReportLocators = await Array.from(
            { length: orderReportCount },
            (_, index) => this.orderReportButtons.nth(index)
        );
        
        return [
            this.saveButton,
            this.nextButton,
            ...orderReportLocators
        ];
    }

    public async orderReports(page: Page): Promise<void> {

        const count = await this.orderReportButtons.count();
 
        // from bottom to top; indexes are scrambled when button is clicked ???
        for (let i = count - 1; i >= 0; i--) {

            // POPUP Close Button
            if (await this.popUpCloseButton.isVisible())
                await this.popUpCloseButton.click();

            await this.orderReportButtons.nth(i).click();

            // Simulate human pause after the click
            await page.waitForTimeout(1500);
        }

        await page.waitForTimeout(1500);
    }

    public async saveAndContinue() {

        if (await this.popUpCloseButton.isVisible())
            await this.popUpCloseButton.click();

        await this.saveButton.click();

        await this.nextButton.click();

    }
}
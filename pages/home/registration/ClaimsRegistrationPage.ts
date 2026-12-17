import { Locator, Page } from "@playwright/test";
import { BasePage } from "../../base/BasePage";

export class ClaimsRegistrationPage extends BasePage {

    public saveButton!: Locator;
    public nextButton!: Locator;

    public constructor(page: Page) {
        
        super(page);

        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.nextButton = page.getByRole('button', { name: 'Next' });

    }

    public async getFields(): Promise<Locator[]> {
        return [
            this.saveButton,
            this.nextButton
        ];
    }
}
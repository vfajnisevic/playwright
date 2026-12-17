import { Page, Locator } from "@playwright/test";
import { BasePage } from "../../base/BasePage";

export class PropertiesRegistrationPage extends BasePage {

    public selectedProperty!: Locator;
    public residenceType!: Locator;
    private riskAddress!: Locator;
    public addProperty!: Locator;
    public saveButton!: Locator;
    public nextButton!: Locator;

    public constructor(page: Page) {

        super(page);

        this.selectedProperty = page.locator('//select[option[contains(@value, "PROP")]]');
        this.residenceType = page.locator('//select[option[@value="homeowner" or @value="condo" or @value="tenant"]]');
        this.addProperty = page.getByRole('button', { name: '+ Add property' });
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.nextButton = page.getByRole('button', { name: 'Next →' });
    }

    public async getFields(): Promise<Locator[]> {
        return [
            this.selectedProperty,
            this.residenceType,
            this.addProperty,
            this.saveButton,
            this.nextButton
        ];
    }
}
import { Page, Locator } from "@playwright/test";
import { BasePage } from "../../base/BasePage";
import testData from "../../../test-data/TestData.json";

export class PerilsDeductiblesRegistrationPage extends BasePage {

    private data = testData.testData.PerilsAndDeductible;

    public perilsDeductible!: Locator;
    public windstormHailDeductible!: Locator;
    public saveButton!: Locator;
    public nextButton!: Locator;

    public property!: Locator;

    public constructor(page: Page) {
        
        super(page);

        this.perilsDeductible = page.locator('//select[option[@value="1000"]]');
        this.windstormHailDeductible = page.locator('//select[option[@value="PCT_1"]]');
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.nextButton = page.getByRole('button', { name: 'Next' });
        this.property = page.locator('//select[option[contains(@value, "PROP")]]')
    }

    public async getFields(): Promise<Locator[]> {
        return [
            this.perilsDeductible,
            this.windstormHailDeductible,
            this.saveButton,
            this.nextButton,
            this.property
        ];
    }

    public async fillData(): Promise<void> {
        await this.perilsDeductible.selectOption(this.data.AllPerilsDeductible);
        await this.windstormHailDeductible.selectOption(this.data.WindstormHailDeductible);
    }
}
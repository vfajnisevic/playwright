import { Page, Locator } from "@playwright/test";
import { BasePage } from "../../base/BasePage";
import testData from "../../../test-data/TestData.json";

export class CoverageOptionsRegistrationPage extends BasePage {

    private data = testData.testData.CoveragesAndOptions;

    public residenceType!: Locator
    public replacementCost!: Locator;
    public contents!: Locator;
    public lossOfUse!: Locator;
    public otherStructures!: Locator;
    public liability!: Locator;
    public medicalPayments!: Locator;

    public saveButton!: Locator;
    public nextButton!: Locator;

    public constructor(page: Page) {

        super(page);

        this.residenceType = page.locator('//select[option[contains(@value, "PROP")]]')
        this.replacementCost = page.getByLabel('Replacement Cost, Coverage A Dwelling');
        this.contents = page.getByLabel('Contents, Coverage C Personal Property');
        this.lossOfUse = page.getByLabel('Loss of Use, Coverage D');
        this.otherStructures = page.getByLabel('Other Structures, Coverage B');
        this.liability = page.locator('//select[option[@value="300000"]]');
        this.medicalPayments = page.locator('//select[option[@value="1000"]]');
        this.saveButton = page.getByRole('button', {name: 'Save' });
        this.nextButton = page.getByRole('button', { name: 'Next' });
    }

    public async getFields(): Promise<Locator[]> {
        return [
            this.residenceType,
            this.replacementCost,
            this.contents,
            this.lossOfUse,
            this.otherStructures,
            this.liability,
            this.medicalPayments,
            this.saveButton,
            this.nextButton
        ];
    }

    public async enterData(): Promise<void> {
        await this.replacementCost.fill(this.data.ReplacementCost);
        await this.contents.fill(this.data.Contents);
        await this.lossOfUse.fill(this.data.LossOfUse);
        await this.otherStructures.clear();
        await this.otherStructures.fill(this.data.OtherStructures);
        await this.liability.selectOption(this.data.Liability);
        await this.medicalPayments.selectOption(this.data.MedicalPayments);
    }
}
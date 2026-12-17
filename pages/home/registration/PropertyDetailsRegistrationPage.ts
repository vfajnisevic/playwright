import { Page, Locator } from "@playwright/test";
import { BasePage } from "../../base/BasePage";
import testData from "../../../test-data/TestData.json";

export class PropertyDetailsRegistrationPage extends BasePage {

    private data = testData.testData.PropertyDetails;

    public occupancyType!: Locator;
    public yearBuilt!: Locator;
    public constructionType!: Locator;
    public roofYear!: Locator;
    public isResidenceNoButton!: Locator;
    public hasCustomerNoButton!: Locator;
    public addressLine!: Locator;
    public city!: Locator;
    public state!: Locator;
    public zipCode!: Locator;
    public protectionClass!: Locator;
    public saveButton!: Locator;
    public nextButton!: Locator;

    // Perils
    public wildfire!: Locator;
    public flood!: Locator;
    public windHail!: Locator;
    public coastalWind!: Locator;
    public crime!: Locator;
    public fireProtection!: Locator;


    public constructor(page: Page) {

        super(page);

        this.occupancyType = page.locator('//select[option[@value="primary"]]');
        this.yearBuilt = page.getByPlaceholder('1890 or later').nth(0);
        this.constructionType = page.locator('//select[option[@value="Poured Concrete"]]');
        this.roofYear = page.getByPlaceholder('1890 or later').nth(1);
        this.isResidenceNoButton = page.getByRole('button', { name: 'No' }).nth(0);
        this.hasCustomerNoButton = page.getByRole('button', { name: 'No' }).nth(1);
        this.addressLine = page.getByPlaceholder('Risk address line 1');
        this.city = page.getByPlaceholder('City');
        this.state = page.getByLabel('Risk State');
        this.zipCode = page.getByPlaceholder('ZIP');
        this.protectionClass = page.locator('//select[option[@value="1"]]');
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.nextButton = page.getByRole('button', { name: 'Next'});

        this.wildfire = page.locator('[data-testid="property-risk-perils"] div.pas985-risk-peril').nth(0);
        this.flood = page.locator('[data-testid="property-risk-perils"] div.pas985-risk-peril').nth(1);
        this.windHail = page.locator('[data-testid="property-risk-perils"] div.pas985-risk-peril').nth(2);
        this.coastalWind = page.locator('[data-testid="property-risk-perils"] div.pas985-risk-peril').nth(3);
        this.crime = page.locator('[data-testid="property-risk-perils"] div.pas985-risk-peril').nth(4);
        this.fireProtection = page.locator('[data-testid="property-risk-perils"] div.pas985-risk-peril').nth(5);
    }

    public async getFieldsWithoutPerils(): Promise<Locator[]> {
        return [
            this.occupancyType,
            this.yearBuilt,
            this.constructionType,
            this.roofYear,
            this.isResidenceNoButton,
            this.hasCustomerNoButton,
            this.addressLine,
            this.city,
            this.state,
            this.zipCode,
            this.protectionClass,
            this.saveButton,
            this.nextButton
        ];
    }

    public async getPerilFields(): Promise<Locator[]> {
        return [
            this.wildfire
        ]
    }

    public async fillPropertyDetails(): Promise<void> {
        await this.occupancyType.selectOption(this.data.OccupancyType);
        await this.yearBuilt.fill(this.data.YearBuilt);
        await this.constructionType.selectOption(this.data.ConstructionType);
        await this.roofYear.fill(this.data.RoofYear);
        await this.isResidenceNoButton.click();
        await this.hasCustomerNoButton.click();
        await this.protectionClass.selectOption(this.data.ProtectionClass);
    }

    public async printRisks(): Promise<void> {
        console.log('Wildfire: ', await this.wildfire.locator('span.pas985-risk-meaning').textContent());
        console.log('Flood: ', await this.flood.locator('span.pas985-risk-meaning').textContent());
        console.log('Wind / Hail: ', await this.windHail.locator('span.pas985-risk-meaning').textContent());
        console.log('Coastal Wind: ', await this.coastalWind.locator('span.pas985-risk-meaning').textContent());
        console.log('Crime: ', await this.crime.locator('span.pas985-risk-meaning').textContent());
        console.log('Fire protection: ', await this.fireProtection.locator('span.pas985-risk-meaning').textContent());
    }

}

interface Peril {
    peril: string;
    grade: string;
}
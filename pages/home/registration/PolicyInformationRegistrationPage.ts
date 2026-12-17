import { Page, Locator } from "@playwright/test";
import { BasePage } from "../../base/BasePage";
import testData from "../../../test-data/TestData.json";

export class PolicyInformationRegistrationPage extends BasePage {

    private data = testData.testData.PolicyInformation;

    public effectiveDate!: Locator;
    public expiryDate!: Locator;
    public term!: Locator;
    public billingMethod!: Locator;
    public priorInsuranceContinuity!: Locator;
    public continuousInsuredMonths!: Locator;
    public insuredFullName!: Locator;
    public insuredDateOfBirth!: Locator;
    public insuredType!: Locator;
    public addInsuredButton!: Locator;

    public additionalFirstname!: Locator;
    public additionalLastname!: Locator;
    public additionalDateOfBith!: Locator;
    public additionalType!: Locator;

    public childOrDayCareNo!: Locator;
    public tanksNo!: Locator;
    public rentedNo!: Locator;
    public vacantResidenceNo!: Locator;
    public petsNo!: Locator;

    public saveButton!: Locator;
    public nextButton!: Locator;

    public constructor(page: Page) {

        super(page);

        this.effectiveDate = page.locator('//*[@id="root"]/div/div[1]/main/div/div/div/div[2]/div[1]/div');
        this.expiryDate = page.getByTestId('quote-policy-expiry-date');
        this.term = page.locator('//select[option[@value="Short Term"] and option[@value="Full Term"]]');
        this.billingMethod = page.getByTestId('policy-info-billing-method');
        this.priorInsuranceContinuity = page.locator('//select[option[@value="CONTINUOUS"]]');
        this.continuousInsuredMonths = page.getByPlaceholder('Completed uninterrupted months');
        this.insuredFullName = page.locator('xpath=//*[@id="root"]/div/div[1]/main/div/div/div/div[5]/div/div[2]/div[1]/div');
        this.insuredDateOfBirth = page.locator('xpath=//*[@id="root"]/div/div[1]/main/div/div/div/div[5]/div/div[2]/div[2]/div');
        this.insuredType = page.locator('//select[option[@value="individual"]]');
        this.addInsuredButton = page.getByRole('button', { name: '+ Add Named Insured #2'});

        //this.childOrDayCareNo = page.locator('xpath=//*[@id="root"]/div/div[1]/main/div/div/div/div[7]/div[1]/div[2]/label[1]/span');
        this.childOrDayCareNo = page.locator('//label[input[@name="eligibility-childOrDayCare"] and span[normalize-space()="No"]]/input');
        //this.tanksNo = page.locator('xpath=//*[@id="root"]/div/div[1]/main/div/div/div/div[7]/div[2]/div[2]/label[1]/span');
        this.tanksNo = page.locator('//label[input[@name="eligibility-undergroundOilOrStorageTanks"] and span[normalize-space()="No"]]/input');
        //this.rentedNo = page.locator('xpath=//*[@id="root"]/div/div[1]/main/div/div/div/div[7]/div[3]/div[2]/label[1]/span');
        this.rentedNo = page.locator('//label[input[@name="eligibility-rentedMoreThanTenWeeks"] and span[normalize-space()="No"]]/input');
        //this.vacantResidenceNo = page.locator('xpath=//*[@id="root"]/div/div[1]/main/div/div/div/div[7]/div[4]/div[2]/label[1]/span');
        this.vacantResidenceNo = page.locator('//label[input[@name="eligibility-residenceVacant"] and span[normalize-space()="No"]]/input');
        //this.petsNo = page.locator('xpath=//*[@id="root"]/div/div[1]/main/div/div/div/div[7]/div[5]/div[2]/label[2]/span');
        this.petsNo = page.locator('//label[input[@name="eligibility-animalsOrExoticPets"] and span[normalize-space()="Yes"]]/input');

        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.nextButton = page.getByRole('button', { name: 'Next' });
    }

    public async getFields(): Promise<Locator[]> {
        return [
            this.effectiveDate,
            this.expiryDate,
            this.term,
            this.billingMethod,
            this.priorInsuranceContinuity,
            this.continuousInsuredMonths,
            this.insuredFullName,
            this.insuredDateOfBirth,
            this.insuredType,
            this.addInsuredButton,
            this.childOrDayCareNo,
            this.tanksNo,
            this.rentedNo,
            this.vacantResidenceNo,
            this.petsNo,
            this.saveButton,
            this.nextButton
        ];
    }

    public async fillInsuranceInformation(): Promise<void> {

        await this.term.selectOption(this.data.Term);
        await this.billingMethod.selectOption(this.data.BillingMethod);
        await this.priorInsuranceContinuity.selectOption(this.data.PriorInsuranceContinuity);
        await this.continuousInsuredMonths.fill(this.data.ContinuousInsuredMonths);
        await this.childOrDayCareNo.click();
        await this.tanksNo.click();
        await this.rentedNo.click();
        await this.vacantResidenceNo.click();
        await this.petsNo.click();
    }

    public async addAdditionalInsured(page: Page): Promise<void> {

        await this.addInsuredButton.click();

        this.additionalFirstname = await page.getByPlaceholder('First name');
        this.additionalLastname = await page.getByPlaceholder('Last name');
        this.additionalDateOfBith = await page.getByPlaceholder('DOB optional');
        this.additionalType = await page.locator('xpath=//*[@id="root"]/div/div[1]/main/div/div/div/div[5]/div[2]/div[2]/div[6]/select');

        await this.additionalFirstname.fill(this.data.AdditionalInsured.AdditionalFirstname);
        await this.additionalLastname.fill(this.data.AdditionalInsured.AdditionalLastname);
        await this.additionalDateOfBith.fill(this.data.AdditionalInsured.AdditionalDateOfBirth);
        await this.additionalType.selectOption(this.data.AdditionalInsured.AdditionalType);
    }


}
import { Page, Locator } from "@playwright/test";
import { BasePage } from "../../base/BasePage";
import testData from '../../../test-data/TestData.json';

export class QuoteRegistrationPage extends BasePage {

    private quoteData = testData.testData.QuoteRegistration1;

    public lobField!: Locator;
    public stateField!: Locator;
    public market!: Locator;
    public effectiveDate!: Locator;
    public agency!: Locator;
    public producer!: Locator;
    public submissionType!: Locator;
    public saveButton!: Locator;
    public nextButton!: Locator;
    public backToQuotesButton!: Locator;
    public quoteId!: Locator;
    public quoteStatus!: Locator;

    public constructor(page: Page) {
        
        super(page);

        this.lobField = page.getByTestId('quote-registration-lob');
        this.stateField = page.getByTestId('quote-registration-state');
        this.market = page.getByTestId('quote-registration-surplus');
        this.effectiveDate = page.getByPlaceholder('MM/DD/YYYY');
        this.agency = page.getByTestId('quote-registration-agency');
        this.producer = page.getByTestId('quote-registration-producer');
        this.submissionType = page.getByTestId('quote-registration-submission-type');
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.nextButton = page.getByRole('button', { name: 'Next' });
        this.backToQuotesButton = page.getByRole('button', { name: 'Back to Quotes' });
        this.quoteId = page.getByTestId('quote-header-id');
        this.quoteStatus = page.getByTestId('quote-header-status');
    }

    public async createQuote(): Promise<void> {

        await this.lobField.selectOption(this.quoteData.LineOfBusiness);
        await this.stateField.selectOption(this.quoteData.State);
        await this.market.selectOption(this.quoteData.Market);
        await this.effectiveDate.fill(this.quoteData.EffectiveDate);
        await this.agency.selectOption(this.quoteData.Agency);
        await this.producer.selectOption(this.quoteData.Producer);
        await this.submissionType.selectOption(this.quoteData.SubmissionType);
    }

    // Maybe rename it to getLocators() ???
    // Maybe create a method in BasePage that gets a Class as a parameter
    public async getFields(): Promise<Locator[]> {
        return [
            this.lobField,
            this.stateField,
            this.market,
            this.effectiveDate,
            this.agency,
            this.producer,
            this.submissionType,
            this.saveButton,
            this.nextButton,
            this.backToQuotesButton
        ];
    }

}
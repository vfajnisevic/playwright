import { Page, Locator } from "@playwright/test";
import { BasePage } from "../../base/BasePage";
import testData from "../../../test-data/TestData.json";

export class UnderwriterReviewRegistrationPage extends BasePage {

    private data = testData.testData.UnderwriterReview;

    public agentComment!: Locator;

    public saveButton!: Locator;
    public referToUnderwriter!: Locator;

    public reviewAndApproveMessage !: Locator;

    public constructor(page: Page) {

        super(page);

        this.agentComment = page.getByPlaceholder('Add comment for underwriter...');
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.referToUnderwriter = page.getByRole('button', { name: 'Refer to Underwriter' });
        this.reviewAndApproveMessage = page.getByText('Log in as Underwriter to review and approve', { exact: false });
    }

    public async getFields(): Promise<Locator[]> {

        return [
            this.agentComment,
            this.saveButton,
            this.referToUnderwriter
        ];
    }

    public async fillData() {

        await this.agentComment.fill(this.data.Approved);
    }
}
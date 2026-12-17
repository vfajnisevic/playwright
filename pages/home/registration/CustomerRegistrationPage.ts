import { Page, Locator } from "@playwright/test";
import { BasePage } from "../../base/BasePage";
import testData from '../../../test-data/TestData.json';

export class CustomerRegistrationPage extends BasePage {
    
    private customerData = testData.testData.Customer1;

    public customerStatus!: Locator;
    public prefix!: Locator;
    public firstName!: Locator;
    public lastName!: Locator;
    public email!: Locator;
    public phoneNumber!: Locator;
    public dateOfBirth!: Locator;
    public ssn!: Locator;
    public addressLine!: Locator;
    public zip!: Locator;
    public city!: Locator;
    public checkAddressButton!: Locator;
    public saveButton!: Locator;
    public nextButton!: Locator;

    public constructor(page: Page) {

        super(page);

        this.prefix = page.getByTestId('customer-prefix');
        this.firstName = page.getByPlaceholder('First name');
        this.lastName = page.getByPlaceholder('Last name');
        this.email = page.getByPlaceholder('email@example.com');
        this.phoneNumber = page.getByPlaceholder('(555) 000-0000');
        this.dateOfBirth = page.getByPlaceholder('MM/DD/YYYY');
        this.ssn = page.getByPlaceholder('###-##-####');
        this.addressLine = page.getByPlaceholder('123 Main Street');
        this.zip = page.getByPlaceholder('00000');
        this.city = page.getByPlaceholder('City');
        this.checkAddressButton = page.getByRole('button', { name: 'Check address'});
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.nextButton = page.getByRole('button', { name: 'Next' });
    }

    public async createCustomer(): Promise<void> {

        await this.prefix.selectOption(this.customerData.Prefix);
        await this.firstName.fill(this.customerData.Firstname);
        await this.lastName.fill(this.customerData.LastName);
        await this.email.fill(this.customerData.Email);
        await this.phoneNumber.fill(this.customerData.PhoneNumber);
        await this.dateOfBirth.fill(this.customerData.DateOfBirth);
        await this.ssn.fill(this.customerData.SSN);
        await this.addressLine.fill(this.customerData.AddressLine);
        await this.zip.fill(this.customerData.ZIP);
        await this.city.fill(this.customerData.City);
    }

    public async getFields(): Promise<Locator[]> {
        return [
            this.prefix,
            this.firstName,
            this.lastName,
            this.email,
            this.phoneNumber,
            this.dateOfBirth,
            this.ssn,
            this.addressLine,
            this.zip,
            this.city,
            this.checkAddressButton
        ];
    }
} 
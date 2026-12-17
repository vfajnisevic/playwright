import { test, expect, Locator } from '@playwright/test';
import { InforcePASPage } from '../pages/home/InforcePASPage.ts';
import { WelcomePage } from '../pages/home/WelcomePage.ts';
import { BasePage } from '../pages/base/BasePage.ts';

import testData from '../test-data/TestData.json';
import { HomePage } from '../pages/home/HomePage.ts';
import { QuoteRegistrationPage } from '../pages/home/registration/QuoteRegistrationPage.ts';
import { CustomerRegistrationPage } from '../pages/home/registration/CustomerRegistrationPage.ts';
import { PolicyInformationRegistrationPage } from '../pages/home/registration/PolicyInformationRegistrationPage.ts';
import { PropertiesRegistrationPage } from '../pages/home/registration/PropertiesRegistrationPage.ts';
import { PropertyDetailsRegistrationPage } from '../pages/home/registration/PropertyDetailsRegistrationPage.ts';
import { PerilsDeductiblesRegistrationPage } from '../pages/home/registration/PerilsDeductiblesRegistrationPage.ts';
import { CoverageOptionsRegistrationPage } from '../pages/home/registration/CoveragesOptionsRegistrationPage.ts';
import { ClaimsRegistrationPage } from '../pages/home/registration/ClaimsRegistrationPage.ts';
import { PolicyReportsRegistrationPage } from '../pages/home/registration/PolicyReportsRegistrationPage.ts';
import { UnderwriterReviewRegistrationPage } from '../pages/home/registration/UnderwriterReviewRegistrationPage.ts';

/* TESTS */
test.describe('Inforce PAS Test', () => {

    const username = testData.username;

    // Before each Test - Login as testuser on Inforce PAS
    test.beforeEach('Inforce PAS Login Page', async ({ page }) => {

        // Initialize Inforce PAS Login Page
        const inforcePASPage = new InforcePASPage(page);

        console.log('Login as: ', username);
        
        await page.goto(BasePage.inforcePASURL);

        // Verify that the username field is visible
        const usernameField = await page.locator(inforcePASPage.selectors.usernameField);
        await expect(usernameField).toBeVisible();

        // Verify that the continue button is visible
        const continueButton = await page.locator(inforcePASPage.selectors.continueButton);
        await expect(continueButton).toBeVisible();

        // Login with the username from the test data
        await inforcePASPage.enterUsername(username);
        await expect(usernameField).toHaveValue('testuser');

        // Click the continue button
        await inforcePASPage.clickContinueButton();

        await page.waitForLoadState('networkidle');
    });

    // Test 1 - Welcome Page
    test('Welcome Page Test', async ({ page }) => {

        // Initialize the WelcomePage
        const welcomePage = new WelcomePage(page);

        // Verify that all elements are visible
        for (const role in welcomePage.selectors) {
            const roleSelector = await welcomePage.selectors[role];
            await expect(roleSelector).toBeVisible();
        }

    });

    // Test 2 - Agent Home Page Test
    test('Agent Home Page Test', async ({ page }) => {

        // Initialize page objects
        const welcomePage = new WelcomePage(page);
        const homePage = new HomePage(page);

        // Log in as Agent Role
        await welcomePage.loginAsRole('agent');

        // Wait for page to load ??? IDK Maybe use something else ??
        //await page.waitForTimeout(500);

        // Verify that all Navbar buttons are visible
        await expect(homePage.selectors.homeNavbar).toBeVisible();
        await expect(homePage.selectors.customersNavbar).toBeVisible();
        await expect(homePage.selectors.quotesNavbar).toBeVisible();
        await expect(homePage.selectors.policiesNavbar).toBeVisible();

        // Verify that all Quick Actions button are visible
        await expect(homePage.selectors.newQuoteButton).toBeVisible();
        await expect(homePage.selectors.loadDemoDataButton).toBeVisible();
        await expect(homePage.selectors.clearDemoDataButton).toBeVisible(); 

    });

    test('Test Registration processes', async ({page}) => {
        
        // Initialize page objects
        const welcomePage = new WelcomePage(page);
        const homePage = new HomePage(page);
        const quoteRegistration = new QuoteRegistrationPage(page);
        const customerRegistration = new CustomerRegistrationPage(page);
        const policyInformation = new PolicyInformationRegistrationPage(page);
        const properties = new PropertiesRegistrationPage(page);
        const propertyDetails = new PropertyDetailsRegistrationPage(page);
        const perilsDeductible = new PerilsDeductiblesRegistrationPage(page);
        const coveragesOptions = new CoverageOptionsRegistrationPage(page);
        const claims = new ClaimsRegistrationPage(page);
        const policyReports = new PolicyReportsRegistrationPage(page);
        const underwriterReview = new UnderwriterReviewRegistrationPage(page);

        // Get to the Agent Role Home Page
        await welcomePage.loginAsRole('agent');

        
        ////// QUOTE REGISTRATION TEST //////

        //await page.waitForLoadState();
        await homePage.selectors.newQuoteButton.click();

        // Verify the fields
        for (const field of await quoteRegistration.getFields()) {
            await expect(field).toBeVisible();
        }

        await quoteRegistration.createQuote();

        // Verify the entered data
        await expect(quoteRegistration.lobField).toHaveValue('HO');
        await expect(quoteRegistration.stateField).toHaveValue('CA');
        await expect(quoteRegistration.market).toHaveValue('ADMITTED');
        await expect(quoteRegistration.effectiveDate).toHaveValue('01/01/2027');
        await expect(quoteRegistration.agency).toHaveValue('CPA');
        await expect(quoteRegistration.producer).toHaveValue('PRD-005');
        await expect(quoteRegistration.submissionType).toHaveValue('New Business');

        // Create New Quote
        await quoteRegistration.saveButton.click();

        // Verify that Quote is saved
        await expect(quoteRegistration.quoteId).toBeVisible();
        var value = await quoteRegistration.quoteId.textContent();
        console.log(value);

        // Verify status
        await expect(quoteRegistration.quoteStatus).toBeVisible();
        value = await quoteRegistration.quoteStatus.textContent();
        console.log('Quote status: ', value);

        await quoteRegistration.nextButton.click();

        ////// CUSTOMER REGISTRATION TEST //////

        // Verify that Customer's fields
        for (const field of await customerRegistration.getFields())
            await expect(field).toBeVisible();

        // Create New Customer
        await customerRegistration.createCustomer();

        // Save
        await customerRegistration.saveButton.click();

        // Verify the entered data
        await expect(customerRegistration.prefix).toHaveValue('MR');
        await expect(customerRegistration.firstName).toHaveValue('John');
        await expect(customerRegistration.lastName).toHaveValue('Doe');
        await expect(customerRegistration.email).toHaveValue('john@doe.io');
        await expect(customerRegistration.phoneNumber).toHaveValue('(123) 123-1234');
        await expect(customerRegistration.dateOfBirth).toHaveValue('04/09/2001');
        await expect(customerRegistration.ssn).toHaveValue('123-12-1234');
        await expect(customerRegistration.addressLine).toHaveValue('969 Stone Canyon Rd');
        await expect(customerRegistration.zip).toHaveValue('90077');
        await expect(customerRegistration.city).toHaveValue('Los Angeles');

        await customerRegistration.nextButton.click();

        ////// POLICY INFO REGISTRATION TEST //////

        // Verify Policy Information fields
        for (const field of await policyInformation.getFields())
            await expect(field).toBeVisible();

        // Verify prepopulated data (Effective data, Full name, Date of Birth):
        await expect(policyInformation.insuredFullName).toContainText(`${testData.testData.Customer1.Firstname} ${testData.testData.Customer1.LastName}`);
        //await expect(policyInformation.insuredDateOfBirth).toContainText(`${testData.testData.Customer1.DateOfBirth}`); // Uncorrect date format
        //await expect(policyInformation.effectiveDate).toContainText(`${testData.testData.QuoteRegistration1.EffectiveDate}`); // Uncorrect date format

        // New Policy
        await policyInformation.fillInsuranceInformation();

        // Add additional policy insured
        await policyInformation.addAdditionalInsured(page);

        // Save
        await policyInformation.saveButton.click();

        // Verify data:
        await expect(policyInformation.effectiveDate).toHaveText('2027-01-01');
        await expect(policyInformation.term).toHaveValue('Short Term');
        await expect(policyInformation.insuredFullName).toHaveText('Mr. John Doe');
        console.log('Policy Insured: ' + await policyInformation.insuredFullName.textContent());

        await policyInformation.nextButton.click();

        ////// PROPERTIES REGISTRATION TEST //////
        
        // Verify fields
        for (const field of await properties.getFields())
            await expect(field).toBeVisible();

        await properties.saveButton.click();
        await properties.nextButton.click();

        ////// PROPERTIES DETAILS REGISTRATION TEST //////

        // Verify fields
        for(const field of await propertyDetails.getFieldsWithoutPerils())
            await expect(field).toBeVisible();

        // Verify pre populated values:
        await expect(propertyDetails.addressLine).toHaveValue('969 Stone Canyon Rd');
        await expect(propertyDetails.zipCode).toHaveValue('90077');

        // Property Details data
        await propertyDetails.fillPropertyDetails();

        await propertyDetails.saveButton.click();

        // Verify Perils Fields after the save
        for(const peril of await propertyDetails.getPerilFields())
            await expect(peril).toBeVisible();

        // Verify data
        await expect(propertyDetails.occupancyType).toHaveValue('primary');
        await expect(propertyDetails.yearBuilt).toHaveValue('2012');
        await expect(propertyDetails.constructionType).toHaveValue('Brick Veneer');
        await expect(propertyDetails.roofYear).toHaveValue('2013');
        await expect(propertyDetails.protectionClass).toHaveValue('1');

        // Print Risks
        await propertyDetails.printRisks();

        await propertyDetails.nextButton.click();

        ////// PROPERTIES DETAILS REGISTRATION TEST //////

        // Verify fields
        for (const field of await perilsDeductible.getFields())
            await expect(field).toBeVisible();

        // Enter data
        await perilsDeductible.fillData();

        await perilsDeductible.saveButton.click();

        // Verify data
        await expect(perilsDeductible.property).toContainText('969 Stone Canyon Rd');
        await expect(perilsDeductible.perilsDeductible).toHaveValue('1000');
        await expect(perilsDeductible.windstormHailDeductible).toHaveValue('PCT_1');

        await perilsDeductible.nextButton.click();

        ////// COVERAGES & OPTIONS REGISTRATION TEST //////

        // Verify fields
        for (const field of await coveragesOptions.getFields())
            await expect(field).toBeVisible();

        // Enter data
        await coveragesOptions.enterData();

        await coveragesOptions.saveButton.click();

        // Verify data
        await expect(coveragesOptions.residenceType).toContainText(testData.testData.Customer1.AddressLine);
        await expect(coveragesOptions.replacementCost).toHaveValue('10,000.00');
        await expect(coveragesOptions.contents).toHaveValue('7,500.00');
        await expect(coveragesOptions.lossOfUse).toHaveValue('3,000.00');
        await expect(coveragesOptions.otherStructures).toHaveValue('1,000.00');
        await expect(coveragesOptions.liability).toHaveValue('300000');
        await expect(coveragesOptions.medicalPayments).toHaveValue('2000');

        await coveragesOptions.nextButton.click();

        ////// CLAIMS REGISTRATION TEST //////

        // Verify fields
        for (const field of await claims.getFields())
            await expect(field).toBeVisible();

        await claims.nextButton.click();

        ////// POLICY REPORTS REGISTRATION TEST //////

        // Verify fields
        for (const field of await policyReports.getFields()){
            await expect(field).toBeVisible();
        }

        await policyReports.orderReports(page);

        // Verify data:


        await policyReports.saveAndContinue();

        ////// POLICY REPORTS REGISTRATION TEST //////

        // Verify fields
        for (const field of await underwriterReview.getFields())
            await expect(field).toBeVisible();

        await underwriterReview.fillData();

        await underwriterReview.saveButton.click();
        await underwriterReview.referToUnderwriter.click();

        await expect(underwriterReview.reviewAndApproveMessage).toBeVisible();
    });

    test.afterEach(async ({ page }, testInfo) => {
        console.log(`${testInfo.title}: ${testInfo.status}`);
    });

});
import { expect } from '@playwright/test';
import { test as base } from '@playwright/test';

import { WelcomePage } from '../pages/home/WelcomePage';
import { HomePage } from '../pages/home/HomePage';
import { InforcePASPage } from '../pages/home/InforcePASPage';
import { QuoteRegistrationPage } from '../pages/home/registration/QuoteRegistrationPage';
import { CustomerRegistrationPage } from '../pages/home/registration/CustomerRegistrationPage';
import { PolicyInformationRegistrationPage } from '../pages/home/registration/PolicyInformationRegistrationPage';
import { PropertiesRegistrationPage } from '../pages/home/registration/PropertiesRegistrationPage';
import { PropertyDetailsRegistrationPage } from '../pages/home/registration/PropertyDetailsRegistrationPage';
import { PerilsDeductiblesRegistrationPage } from '../pages/home/registration/PerilsDeductiblesRegistrationPage';
import { CoverageOptionsRegistrationPage } from '../pages/home/registration/CoveragesOptionsRegistrationPage';
import { ClaimsRegistrationPage } from '../pages/home/registration/ClaimsRegistrationPage';
import { PolicyReportsRegistrationPage } from '../pages/home/registration/PolicyReportsRegistrationPage';
import { UnderwriterReviewRegistrationPage } from '../pages/home/registration/UnderwriterReviewRegistrationPage';

// Define all Page Objects
type Pages = {

    inforcePASPage: InforcePASPage;
    welcomePage: WelcomePage;
    homePage: HomePage;
    quoteRegistration: QuoteRegistrationPage;
    customerRegistration: CustomerRegistrationPage;
    policyInformation: PolicyInformationRegistrationPage;
    properties: PropertiesRegistrationPage;
    propertyDetails: PropertyDetailsRegistrationPage;
    perilsDeductible: PerilsDeductiblesRegistrationPage;
    coveragesOptions: CoverageOptionsRegistrationPage;
    claims: ClaimsRegistrationPage;
    policyReports: PolicyReportsRegistrationPage;
    underwriterReview: UnderwriterReviewRegistrationPage;

};

// Integrate Page Objects into Playwright's Fixture lifecycle
export const test = base.extend<Pages>({

    inforcePASPage: async ({ page }, use) => {
        await use(new InforcePASPage(page));
    },

    welcomePage: async ({ page }, use) => {
        await use(new WelcomePage(page));
    },
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },

    quoteRegistration: async ({ page }, use) => {
        await use(new QuoteRegistrationPage(page));
    },

    customerRegistration: async ({ page }, use) => {
        await use(new CustomerRegistrationPage(page));
    },

    policyInformation: async ({ page }, use) => {
        await use(new PolicyInformationRegistrationPage(page));
    },

    properties: async ({ page }, use) => {
        await use(new PropertiesRegistrationPage(page));
    },

    propertyDetails: async ({ page }, use) => {
        await use(new PropertyDetailsRegistrationPage(page));
    },

    perilsDeductible: async ({ page }, use) => {
        await use(new PerilsDeductiblesRegistrationPage(page));
    },

    coveragesOptions: async ({ page }, use) => {
        await use(new CoverageOptionsRegistrationPage(page));
    },

    claims: async ({ page }, use) => {
        await use(new ClaimsRegistrationPage(page));
    },

    policyReports: async ({ page }, use) => {
        await use(new PolicyReportsRegistrationPage(page));
    },

    underwriterReview: async ({ page }, use) => {
        await use(new UnderwriterReviewRegistrationPage(page));
    },

});

export { expect };
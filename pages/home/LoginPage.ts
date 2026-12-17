import { BasePage } from '../base/BasePage.ts';
import { Page, Locator } from '@playwright/test';

export class LoginPage extends BasePage {

    public static email: string = process.env.email || '';
    public static password: string = process.env.password || '';

    public emailField!: Locator;
    public passwordField!: Locator;
    public signInButton!: Locator;

    public constructor(page: Page) {

        super(page);

        // Declare fields
        this.emailField = page.locator('#login-email');
        this.passwordField = page.locator('#login-password');
        this.signInButton = page.getByRole('button', { name: 'Sign in' });
    }


}
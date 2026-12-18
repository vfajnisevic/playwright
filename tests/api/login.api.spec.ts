import { test, expect } from '@playwright/test';
import { BasePage } from '../../pages/base/BasePage';

// Simple API testing
test.describe('Login API', () => {

    test('Check if Application is UP', async ({ request }) => {

        console.log('Checking application availability...');

        const response = await request.get(BasePage.baseUrl);

        if (response.ok()) {
            console.log('APPLICATION IS UP!');
            console.log('Status code: ', response.status());
        }
        else {
            console.log('APPLICATION IS DOWN!');
            console.log('Status code: ', response.status());
        }

        await expect(response.ok()).toBeTruthy();
    });

    test('Login API - POST request', async ({ request }) => {

        const loginData = {
            email: process.env.email || '',
            password: process.env.password || ''
        };

        const response = await request.post(BasePage.baseUrl + '/api/login', {
            data: loginData
        });

        const responseBody = await response.json();

        console.log('Status Code: ', response.status());
        console.log('Response Body: ', await response.text());

        await expect(response.status()).toBe(200);
        await expect(responseBody.user.role).toBe('member');

    });

    test('Login API - Invalid Credentials', async ({ request }) => {

        const loginData = {
            email: 'wrongemail@inforce.io',
            password: 'wrongpassword'
        };

        const response = await request.post(BasePage.baseUrl + '/api/login', {
            data: loginData
        });

        console.log('Status Code: ', response.status());
        console.log('Response: ', await response.text());

        await expect(response.status()).toBe(401);
    });

});
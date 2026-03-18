const {test, expect} = require('@playwright/test');

test('My smoke test', async ({page}) => {

    await page.goto('https://google.com')
    await expect(page).toHaveTitle('Google')

    await page.getByRole('link', { name: 'Free trial - Acrobat Pro - Individuals' })
})
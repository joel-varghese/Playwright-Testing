import {test, expect} from '@playwright/test';

test('My smoke test', async ({page}) => {
    await page.goto('https://www.adobe.com/creativecloud/adobe/campaign/pricing.html?sdid=29NMCGTN&mv=search&mv2=paidsearch&ef_id=Cj0KCQjwmunNBhDbARIsAOndKpmH68T8DnBVanDRvyn3cdQCUcKfT9MUZyuRIWo52kREuCB_OKChKmkaAmBUEALw_wcB:G:s&s_kwcid=AL!3085!3!356459423190!e!!g!!adobe!50818900!3060803800&mv=search&gad_source=1&gad_campaignid=50818900&gbraid=0AAAAAD5r4AzZGw3Jjz-QKjMrRhy9TdVhY&gclid=Cj0KCQjwmunNBhDbARIsAOndKpmH68T8DnBVanDRvyn3cdQCUcKfT9MUZyuRIWo52kREuCB_OKChKmkaAmBUEALw_wcB')
    await page.pause()

    await page.locator(`//div[@class='bc-floating-input']`).click()

    await page.locator(`//input[@id='ai-chat-input']`).fill('What is Illustrator ?')

    await page.locator(`//button[@aria-label='Send message']//*[name()='svg']//*[name()='path' and contains(@d,'M18.6485 9')]`).click()
});
import { Locator, launch } from 'puppeteer'; // v25.0.0 or later

const browser = await launch({
    headless: false,
    slowMo: 150
});
const page = await browser.newPage();
const timeout = 20000;
page.setDefaultTimeout(timeout);

{
    const targetPage = page;
    await targetPage.setViewport({
        width: 932,
        height: 631
    })
}
{
    const targetPage = page;
    await targetPage.goto('http://localhost:5173/');
}
{
    const targetPage = page;
    await Locator.race([
        targetPage.locator('::-p-aria(Đăng nhập)'),
        targetPage.locator('a:nth-of-type(2)'),
        targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/div/header/nav/a[2])'),
        targetPage.locator(':scope >>> a:nth-of-type(2)'),
        targetPage.locator('::-p-text(Đăng nhập)')
    ])
        .setTimeout(timeout)
        .click({
            offset: {
                x: 49.125,
                y: 6,
            },
        });
}
{
    const targetPage = page;
    await Locator.race([
        targetPage.locator("[data-cy='email']"),
        targetPage.locator('::-p-xpath(//*[@data-cy=\\"email\\"])'),
        targetPage.locator(":scope >>> [data-cy='email']")
    ])
        .setTimeout(timeout)
        .click({
            offset: {
                x: 141,
                y: 18.333328247070312,
            },
        });
}
{
    const targetPage = page;
    await Locator.race([
        targetPage.locator("[data-cy='email']"),
        targetPage.locator('::-p-xpath(//*[@data-cy=\\"email\\"])'),
        targetPage.locator(":scope >>> [data-cy='email']")
    ])
        .setTimeout(timeout)
        .fill('test@');
}
{
    const targetPage = page;
    await targetPage.keyboard.up('2');
}
{
    const targetPage = page;
    await Locator.race([
        targetPage.locator("[data-cy='email']"),
        targetPage.locator('::-p-xpath(//*[@data-cy=\\"email\\"])'),
        targetPage.locator(":scope >>> [data-cy='email']")
    ])
        .setTimeout(timeout)
        .fill('test@eshop.com');
}
{
    const targetPage = page;
    await Locator.race([
        targetPage.locator("[data-cy='password']"),
        targetPage.locator('::-p-xpath(//*[@data-cy=\\"password\\"])'),
        targetPage.locator(":scope >>> [data-cy='password']")
    ])
        .setTimeout(timeout)
        .click({
            offset: {
                x: 121,
                y: 5,
            },
        });
}
{
    const targetPage = page;
    await Locator.race([
        targetPage.locator("[data-cy='password']"),
        targetPage.locator('::-p-xpath(//*[@data-cy=\\"password\\"])'),
        targetPage.locator(":scope >>> [data-cy='password']")
    ])
        .setTimeout(timeout)
        .fill('T');
}
{
    const targetPage = page;
    await targetPage.keyboard.up('t');
}
{
    const targetPage = page;
    await Locator.race([
        targetPage.locator("[data-cy='password']"),
        targetPage.locator('::-p-xpath(//*[@data-cy=\\"password\\"])'),
        targetPage.locator(":scope >>> [data-cy='password']")
    ])
        .setTimeout(timeout)
        .fill('Test1234!');
}
{
    const targetPage = page;
    await targetPage.keyboard.up('1');
}
{
    const targetPage = page;
    await Locator.race([
        targetPage.locator('::-p-aria(Sign In)'),
        targetPage.locator('button'),
        targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/div/main/div/form/button)'),
        targetPage.locator(':scope >>> button'),
        targetPage.locator('::-p-text(Sign In)')
    ])
        .setTimeout(timeout)
        .click({
            offset: {
                x: 224,
                y: 8.666656494140625,
            },
        });
}
{
    const targetPage = page;
    await Locator.race([
        targetPage.locator('div.grid > div:nth-of-type(1) button'),
        targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/div/main/div/div[2]/div[1]/div/button)'),
        targetPage.locator(':scope >>> div.grid > div:nth-of-type(1) button')
    ])
        .setTimeout(timeout)
        .click({
            offset: {
                x: 87.89582824707031,
                y: 20,
            },
        });
}
{
    const targetPage = page;
    await Locator.race([
        targetPage.locator('::-p-aria(Giỏ hàng)'),
        targetPage.locator('nav > a'),
        targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/div/header/nav/a)'),
        targetPage.locator(':scope >>> nav > a'),
        targetPage.locator('::-p-text(Giỏ hàng)')
    ])
        .setTimeout(timeout)
        .click({
            offset: {
                x: 48.8125,
                y: 14,
            },
        });
}
{
    const targetPage = page;
    await Locator.race([
        targetPage.locator('::-p-aria(Thoát)'),
        targetPage.locator('header button'),
        targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/div/header/nav/div/button)'),
        targetPage.locator(':scope >>> header button'),
        targetPage.locator('::-p-text(Thoát)')
    ])
        .setTimeout(timeout)
        .click({
            offset: {
                x: 40.375,
                y: 9,
            },
        });
}

await browser.close();


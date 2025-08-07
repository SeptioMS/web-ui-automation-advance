import { Builder, By, until } from 'selenium-webdriver';
import assert from 'assert';
import chrome from 'selenium-webdriver/chrome.js';

import fs from 'fs';
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";
import page_login from '../pages/page_login.js';

describe('SauceDemo automation test', function () {
    this.timeout(20000); // Tambahkan timeout agar cukup waktu untuk eksekusi

    let driver;

    beforeEach(async function () {
        let options = new chrome.Options();
        options.addArguments('--incognito');
        driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
        await driver.get('https://www.saucedemo.com/');
        await driver.findElement(page_login.usernameInput).sendKeys('standard_user');
        await driver.findElement(page_login.passwordInput).sendKeys('secret_sauce');
        await driver.findElement(page_login.loginButton).click();
        await driver.wait(until.urlContains('inventory'), 5000);
    });

    afterEach(async function () {
        await driver.quit();
    });

    it('should login success', async function () {
        let productTitle = await driver.findElement(By.className('title')).getText();
        assert.strictEqual(productTitle, 'Products');
    });

    it('should sort products from A to Z', async function () {
        // Pilih sorting "Name (A to Z)"
        let sortDropdown = await driver.findElement(By.className('product_sort_container'));
        await sortDropdown.click();
        await sortDropdown.findElement(By.css('option[value="az"]')).click();

        // Ambil semua nama produk setelah sorting
        await driver.sleep(1000); // Tunggu sebentar agar sorting selesai
        let productElements = await driver.findElements(By.className('inventory_item_name'));
        let productNames = [];
        for (let el of productElements) {
            productNames.push(await el.getText());
        }

        // Buat salinan dan sort ascending
        let sortedNames = [...productNames].sort((a, b) => a.localeCompare(b));

        // Pastikan urutan produk sudah sesuai A-Z
        assert.deepStrictEqual(productNames, sortedNames);
    });
     it('Cek Visual halaman inventory', async function () {
       
        const title = await driver.getTitle();
        assert.strictEqual(title, 'Swag Labs');

        // screenshot keadaan inventory page sekarang, current.png
        let screenshot = await driver.takeScreenshot();
        let imgBuffer = Buffer.from(screenshot, "base64");
        fs.writeFileSync("current.png", imgBuffer);

        // ambil baseline untuk komparasi
        // jika belum ada baseline, jadikan current.png sebagai baseline
        if (!fs.existsSync("baseline.png")) {
            fs.copyFileSync("current.png", "baseline.png");
            console.log("Baseline image saved.");
        }

        // Compare baseline.png dan current.png apakah sama
        let img1 = PNG.sync.read(fs.readFileSync("baseline.png"));
        let img2 = PNG.sync.read(fs.readFileSync("current.png"));
        let { width, height } = img1;
        let diff = new PNG({ width, height });

        let numDiffPixels = pixelmatch(img1.data, img2.data, diff.data, width, height, { threshold: 0.1 });

        fs.writeFileSync("diff.png", PNG.sync.write(diff));

        if (numDiffPixels > 0) {
            console.log(`Visual differences found! Pixels different: ${numDiffPixels}`);
        } else {
            console.log("No visual differences found.");
        }

       
    })
});
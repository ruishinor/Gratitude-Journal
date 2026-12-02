import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const target = process.argv[2] ?? 'http://127.0.0.1:4173/';
const origin = new URL(target).origin;
assert.equal(origin, 'http://127.0.0.1:4173', 'Only run against isolated local preview');
const browser = await chromium.launch({headless:true});
const errors = [], external = [];
let submits = 0;
async function prepare(options = {}) {
    const page = await browser.newPage({viewport:{width:1440,height:1080},colorScheme:'light',...options});
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', async route => {
        const url = new URL(route.request().url());
        if (url.origin === origin) return route.continue();
        external.push(url.hostname);
        if (url.hostname === 'formspree.io') { submits++; return route.fulfill({status:200,body:'Synthetic acknowledgement'}); }
        if (url.hostname === 'gc.zgo.at') return route.fulfill({contentType:'application/javascript',body:'window.goatcounter = {count() {}};'});
        return route.fulfill({status:200,contentType:'text/css',body:''});
    });
    return page;
}
async function ready(page) {
    await page.goto(target,{waitUntil:'domcontentloaded'});
    await page.locator('#reflect-button:not([disabled])').waitFor({state:'visible'});
}
async function nextPrompt(page) {
    const previous = (await page.locator('#prompt-display').textContent()).trim();
    await page.locator('#new-prompt-button').click();
    await page.waitForFunction(old => document.querySelector('#prompt-display').textContent.trim() !== old, previous);
    await page.locator('#reflect-button:not([disabled])').waitFor();
}
async function close(page,id) {
    await page.locator('#'+id+' [data-close-overlay]').click();
    await page.locator('#'+id).waitFor({state:'hidden'});
}
try {
    const page = await prepare();
    await page.addInitScript(() => {
        if (!sessionStorage.getItem('seeded')) {
            localStorage.setItem('adminToken','synthetic-retired-token');
            localStorage.setItem('unrelated','preserve');
            sessionStorage.setItem('seeded','true');
        }
    });
    await ready(page);
    assert.equal(await page.evaluate(() => localStorage.getItem('adminToken')),null);
    assert.equal(await page.locator('#admin-token-input').count(),0);
    assert.equal(await page.locator('#cookie-banner').isVisible(),true);
    assert.equal(external.includes('gc.zgo.at'),false);
    await page.locator('#cookie-decline-btn').click();
    await page.locator('#cookie-banner').waitFor({state:'hidden'});
    await page.locator('[data-overlay-trigger="settingsOverlay"]').click();
    await page.locator('#settingsOverlay').waitFor();
    assert.equal(await page.locator('.site-shell').evaluate(el=>el.inert),true);
    const closeButton = page.locator('#settingsOverlay [data-close-overlay]');
    const lastLink = page.locator('#settingsOverlay .support-contact a');
    assert.equal(await closeButton.evaluate(el=>el===document.activeElement),true);
    await page.keyboard.press('Shift+Tab');
    assert.equal(await lastLink.evaluate(el=>el===document.activeElement),true);
    await page.keyboard.press('Tab');
    assert.equal(await closeButton.evaluate(el=>el===document.activeElement),true);
    await page.keyboard.press('Escape');
    await page.locator('#settingsOverlay').waitFor({state:'hidden'});
    assert.equal(await page.locator('.site-shell').evaluate(el=>el.inert),false);
    assert.equal(await page.locator('[data-overlay-trigger="settingsOverlay"]').evaluate(el=>el===document.activeElement),true);
    await page.goForward({waitUntil:'domcontentloaded'});
    await page.locator('#settingsOverlay').waitFor();
    await page.goBack({waitUntil:'domcontentloaded'});
    await page.locator('#settingsOverlay').waitFor({state:'hidden'});
    await page.locator('[data-overlay-trigger="galleryOverlay"]').click();
    await page.locator('#galleryOverlay').waitFor();
    const gallery = await page.locator('.gallery-entry').count();
    assert.ok(gallery > 0);
    assert.equal(Number(await page.locator('#notes-count').textContent()),gallery);
    await close(page,'galleryOverlay');
    await nextPrompt(page);
    const prompt = (await page.locator('#prompt-display').textContent()).trim();
    const draft = 'Synthetic draft for regression testing.';
    await page.locator('#reflect-button').click();
    await page.locator('#reflection-text').fill(draft);
    assert.equal(await page.locator('#hidden-prompt-input').inputValue(),prompt);
    assert.equal((await page.locator('#reflection-count').textContent()).trim(),draft.length+' / 2000');
    await close(page,'reflectOverlay');
    await nextPrompt(page);
    assert.equal((await page.locator('#reflect-button').textContent()).trim(),'Resume reflection');
    await page.locator('#reflect-button').click();
    assert.equal(await page.locator('#hidden-prompt-input').inputValue(),prompt);
    assert.equal(await page.locator('#reflection-text').inputValue(),draft);
    const newPrompt = (await page.locator('#prompt-display').textContent()).trim();
    page.once('dialog',dialog=>dialog.dismiss());
    await page.locator('#start-new-reflection').click();
    assert.equal(await page.locator('#reflection-text').inputValue(),draft);
    page.once('dialog',dialog=>dialog.accept());
    await page.locator('#start-new-reflection').click();
    assert.equal(await page.locator('#reflection-text').inputValue(),'');
    assert.equal(await page.locator('#hidden-prompt-input').inputValue(),newPrompt);
    await close(page,'reflectOverlay');
    await page.locator('[data-theme-toggle]').click();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
    await ready(page);
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
    await page.locator('[data-overlay-trigger="settingsOverlay"]').click();
    await page.locator('#cookie-consent-checkbox').check();
    await page.waitForFunction(() => typeof window.goatcounter?.count === 'function');
    assert.ok(external.includes('gc.zgo.at'));
    await page.locator('#cookie-consent-checkbox').uncheck();
    assert.equal(await page.evaluate(() => localStorage.getItem('cookieConsent')),'false');
    await close(page,'settingsOverlay');
    await page.locator('[data-overlay-trigger="settingsOverlay"]').click();
    page.on('dialog',dialog=>dialog.accept());
    await page.locator('#delete-data-btn').click();
    await page.locator('#cookie-banner').waitFor({state:'visible'});
    assert.equal(await page.evaluate(()=>localStorage.getItem('unrelated')),'preserve');
    assert.equal(await page.evaluate(()=>sessionStorage.getItem('seeded')),'true');
    assert.equal(await page.evaluate(()=>localStorage.getItem('theme')),null);
    assert.equal((await page.request.get(origin+'/Archive/index.html')).status(),404);
    assert.equal((await page.request.get(origin+'/package.json')).status(),404);
    await page.close();

    const blocked = await prepare({viewport:{width:390,height:844}});
    await blocked.addInitScript(()=>{
        for(const key of ['getItem','setItem','removeItem']) Object.defineProperty(Storage.prototype,key,{
            value(){throw new DOMException('Blocked','SecurityError');},configurable:true
        });
    });
    await ready(blocked);
    await blocked.locator('#cookie-decline-btn').click();
    await blocked.locator('#cookie-banner').waitFor({state:'hidden'});
    await blocked.locator('#reflect-button').click();
    await blocked.locator('#reflectOverlay').waitFor();
    await close(blocked,'reflectOverlay');
    await nextPrompt(blocked);
    assert.equal(await blocked.locator('#cookie-banner').isVisible(),false);
    await blocked.close();
    assert.equal(submits,0,'Unexpected submission during tests');
    assert.deepEqual(errors,[]);
    console.log('Browser regression passed; no external requests forwarded.');
} finally {await browser.close();}

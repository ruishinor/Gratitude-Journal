import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const target = process.argv[2] ?? 'http://127.0.0.1:4173/';
const preview = new URL(target);
const origin = preview.origin;
assert.equal(target, `${origin}/`, 'Use the loopback preview root');
assert.equal(preview.protocol, 'http:');
assert.equal(preview.hostname, '127.0.0.1', 'Only run against isolated local preview');
const browser = await chromium.launch({headless:true});
const errors = [], analytics = [], unexpectedExternalRequests = [];
const submissions = [];
let respondToSubmission = route => route.abort();
async function prepare(options = {}, context) {
    const browserContext = context ?? await browser.newContext({viewport:{width:1440,height:1080},colorScheme:'light',...options});
    const page = await browserContext.newPage();
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', async route => {
        const url = new URL(route.request().url());
        if (url.origin === origin) return route.continue();
        if (url.hostname === 'formspree.io') {
            assert.equal(route.request().method(), 'POST');
            submissions.push({ url, body: route.request().postData() });
            return respondToSubmission(route);
        }
        if (url.hostname === 'ruishinor.goatcounter.com') {
            assert.equal(route.request().method(), 'GET');
            assert.equal(url.pathname, '/count');
            assert.deepEqual([...url.searchParams.keys()], ['p', 't', 'e']);
            assert.equal(route.request().headers().referer, undefined);
            assert.equal(route.request().headers().cookie, undefined);
            analytics.push(url.searchParams.get('p'));
            return route.fulfill({status: 204});
        }
        unexpectedExternalRequests.push(url.hostname);
        return route.abort();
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
    const served = await page.request.get(origin);
    assert.match(served.headers()['content-security-policy'], /frame-ancestors 'none'/);
    assert.equal(served.headers()['x-content-type-options'], 'nosniff');
    const font = await page.request.head(`${origin}/fonts/lora-normal-400-500-latin.woff2`);
    assert.equal(font.status(), 200);
    assert.equal(font.headers()['content-type'], 'font/woff2');
    const typeface = await page.evaluate(async () => (await document.fonts.load('400 16px Lora')).map(face => face.status));
    assert.ok(typeface.includes('loaded'), 'Browser should load the locally published Lora font');
    assert.equal(await page.evaluate(() => localStorage.getItem('adminToken')),null);
    assert.equal(await page.locator('#admin-token-input').count(),0);
    assert.equal(await page.locator('#cookie-banner').isVisible(),true);
    assert.deepEqual(analytics, []);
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
    assert.deepEqual(analytics, []);
    const otherTab = await prepare({}, page.context());
    await ready(otherTab);
    await page.evaluate(() => history.replaceState(history.state, '', '/?synthetic=private#test'));
    await page.locator('[data-overlay-trigger="settingsOverlay"]').click();
    const pageView = page.waitForRequest(request => request.url().includes('goatcounter.com/count'));
    const otherView = otherTab.waitForRequest(request => request.url().includes('goatcounter.com/count'));
    await page.locator('#cookie-consent-checkbox').check();
    await Promise.all([pageView, otherView]);
    await close(page,'settingsOverlay');
    const eventRequest = page.waitForRequest(request => new URL(request.url()).searchParams.get('e') === 'true');
    await nextPrompt(page);
    await eventRequest;
    await page.locator('[data-overlay-trigger="settingsOverlay"]').click();
    await otherTab.locator('[data-overlay-trigger="settingsOverlay"]').click();
    await page.locator('#cookie-consent-checkbox').uncheck();
    assert.equal(await page.evaluate(() => localStorage.getItem('cookieConsent')),'false');
    await otherTab.waitForFunction(() => !document.querySelector('#cookie-consent-checkbox').checked);
    await close(otherTab,'settingsOverlay');
    await nextPrompt(otherTab);
    await otherTab.close();
    await close(page,'settingsOverlay');
    await nextPrompt(page);
    assert.deepEqual(analytics, ['/', '/', '/event/prompt-delivered']);
    await page.locator('#reflect-button').click();
    await page.locator('#reflection-text').fill(draft);
    await close(page, 'reflectOverlay');
    await page.locator('[data-overlay-trigger="settingsOverlay"]').click();
    const downloadReady = page.waitForEvent('download');
    await page.locator('#export-data-btn').click();
    const download = await downloadReady;
    const stream = await download.createReadStream();
    const data = JSON.parse(await stream.toArray().then(chunks => Buffer.concat(chunks)));
    assert.equal(download.suggestedFilename(), 'gratitude-journal-data.json');
    assert.deepEqual(Object.keys(data), ['exportedAt', 'application', 'theme', 'promptsViewed', 'cookieConsent']);
    assert.equal(data.theme, 'dark');
    assert.equal(data.cookieConsent, false);
    assert.equal(data.promptsViewed, Number((await page.locator('#prompt-count').textContent()).replaceAll(',', '')));
    page.once('dialog',dialog=>dialog.accept());
    await page.locator('#delete-data-btn').click();
    assert.equal(await page.locator('#local-data-status').textContent(), 'Saved settings and prompt count cleared.');
    await page.locator('#cookie-banner').waitFor({state:'visible'});
    assert.equal(await page.locator('#prompt-count').textContent(), '0');
    assert.equal(await page.evaluate(()=>localStorage.getItem('unrelated')),'preserve');
    assert.equal(await page.evaluate(()=>sessionStorage.getItem('seeded')),'true');
    assert.equal(await page.evaluate(()=>localStorage.getItem('theme')),null);
    await close(page, 'settingsOverlay');
    await page.locator('#reflect-button').click();
    assert.equal(await page.locator('#reflection-text').inputValue(), draft);
    await page.evaluate(() => window.dispatchEvent(new ErrorEvent('error', {message: 'synthetic internal detail'})));
    const recovery = page.locator('#reflectOverlay #crash-banner');
    assert.match(await recovery.textContent(), /Copy any unfinished writing/);
    assert.doesNotMatch(await recovery.textContent(), /synthetic internal detail/);
    await recovery.getByRole('button', {name: 'Reload Page'}).focus();
    assert.equal(await recovery.evaluate(element => element.contains(document.activeElement)), true);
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

    const partial = await prepare();
    await partial.addInitScript(() => {
        localStorage.setItem('cookieConsent', 'true');
        localStorage.setItem('theme', 'dark');
        localStorage.setItem('promptsViewed', '-50');
        const set = Storage.prototype.setItem;
        const remove = Storage.prototype.removeItem;
        Storage.prototype.setItem = function (key, value) {
            if (key === 'cookieConsent') throw new DOMException('Blocked', 'SecurityError');
            return set.call(this, key, value);
        };
        Storage.prototype.removeItem = function (key) {
            if (key === 'theme' || key === 'cookieConsent') throw new DOMException('Blocked', 'SecurityError');
            return remove.call(this, key);
        };
    });
    const analyticsBeforePartial = analytics.length;
    await ready(partial);
    assert.equal(await partial.locator('#prompt-count').textContent(), '1');
    assert.equal(await partial.locator('html').getAttribute('data-theme'), 'dark');
    await partial.locator('.top-nav [data-overlay-trigger="settingsOverlay"]').click();
    assert.equal(await partial.locator('#cookie-consent-checkbox').isChecked(), false);
    assert.match(await partial.locator('#analytics-status').textContent(), /couldn’t save/);
    partial.once('dialog', dialog => dialog.accept());
    await partial.locator('#delete-data-btn').click();
    assert.match(await partial.locator('#local-data-status').textContent(), /may still be saved/);
    assert.equal(await partial.locator('html').getAttribute('data-theme'), null);
    assert.equal(await partial.locator('#prompt-count').textContent(), '0');
    assert.equal(await partial.evaluate(() => localStorage.getItem('theme')), 'dark');
    await close(partial, 'settingsOverlay');
    await nextPrompt(partial);
    assert.equal(analytics.length, analyticsBeforePartial);
    await partial.close();

    assert.equal(submissions.length, 0, 'Opening and editing forms must not send data');

    const compact = await prepare({viewport: {width: 320, height: 568}, hasTouch: true, isMobile: true, reducedMotion: 'reduce'});
    await ready(compact);
    assert.equal(await compact.locator('#cookie-banner p').evaluate(element => {
        const bounds = element.getBoundingClientRect();
        return bounds.top >= 0 && bounds.bottom <= window.innerHeight;
    }), true);
    assert.equal(await compact.evaluate(() => document.documentElement.scrollWidth), 320);
    await compact.locator('#cookie-settings-trigger').tap();
    await close(compact, 'settingsOverlay');
    assert.equal(await compact.locator('#cookie-settings-trigger').evaluate(element => element === document.activeElement), true);
    await compact.locator('#cookie-decline-btn').tap();
    assert.equal(await compact.locator('#reflect-button').evaluate(element => element === document.activeElement), true);
    await compact.evaluate(() => { Math.random = () => 0; });
    const rotate = compact.locator('#new-prompt-button');
    await rotate.focus();
    for (let i = 0; i < 5; i++) {
        const previous = await compact.locator('#prompt-display').textContent();
        await compact.keyboard.press('Enter');
        assert.notEqual(await compact.locator('#prompt-display').textContent(), previous);
        assert.equal(await rotate.evaluate(element => element === document.activeElement), true);
    }
    assert.equal(await compact.locator('#prompt-display').evaluate(element => element.getAnimations().length), 0);
    await compact.locator('#reflect-button').tap();
    await compact.locator('#reflection-text').fill(draft);
    const leave = compact.waitForEvent('dialog', {timeout: 5000}).then(async dialog => {
        assert.equal(dialog.type(), 'beforeunload');
        await dialog.dismiss();
    });
    await compact.evaluate(() => { setTimeout(() => window.location.reload(), 0); });
    await leave;
    assert.equal(await compact.locator('#reflection-text').inputValue(), draft);
    compact.once('dialog', dialog => dialog.accept());
    await compact.getByRole('button', {name: 'Discard draft'}).tap();
    assert.equal(await compact.locator('#reflection-text').inputValue(), '');
    await compact.reload();
    assert.equal(await compact.locator('#reflection-text').inputValue(), '');
    await compact.close();

    const writer = await prepare({viewport: {width: 390, height: 844}});
    await ready(writer);
    await writer.locator('#cookie-decline-btn').click();
    await writer.locator('#reflect-button').click();
    const reflection = writer.locator('#reflection-text');
    const sendReflection = writer.getByRole('button', {name: 'Submit Reflection'});
    const reflectionStatus = writer.locator('#reflection-status');
    await reflection.fill('   ');
    await sendReflection.click();
    assert.equal(await reflectionStatus.textContent(), 'Write a reflection before sending.');
    await reflection.evaluate(field => { field.value = 'a'.repeat(2001); });
    await sendReflection.click();
    assert.match(await reflectionStatus.textContent(), /2000 characters/);
    await reflection.fill('Synthetic contact: example@example.org');
    writer.once('dialog', dialog => dialog.dismiss());
    await sendReflection.click();
    assert.equal(submissions.length, 0);

    await reflection.fill(draft);
    const locked = await writer.locator('#hidden-prompt-input').inputValue();
    await sendReflection.click();
    await reflectionStatus.filter({hasText: 'We couldn’t confirm'}).waitFor();
    assert.equal(await reflection.inputValue(), draft);
    assert.equal(submissions[0].url.pathname, '/f/xdaloqzj');
    assert.ok(submissions[0].body.includes(draft));
    assert.ok(submissions[0].body.includes(locked));
    await close(writer, 'reflectOverlay');
    await nextPrompt(writer);
    await writer.locator('#reflect-button').click();
    assert.equal(await writer.locator('#hidden-prompt-input').inputValue(), locked);

    let acknowledge;
    const pending = new Promise(resolve => { acknowledge = resolve; });
    respondToSubmission = async route => {
        await pending;
        await route.fulfill({json: {next: 'https://formspree.io/thanks'}});
    };
    await sendReflection.click();
    assert.equal(await reflectionStatus.textContent(), 'Sending…');
    assert.equal(await reflection.evaluate(field => field.readOnly), true);
    await sendReflection.press('Enter');
    acknowledge();
    await reflectionStatus.filter({hasText: 'Your reflection was sent for review.'}).waitFor();
    assert.equal(await reflection.inputValue(), '');
    assert.equal(submissions.length, 2, 'Only one request may be pending per form');
    await close(writer, 'reflectOverlay');

    await writer.getByRole('button', {name: 'Give Feedback'}).click();
    const sendFeedback = writer.getByRole('button', {name: 'Send Feedback'});
    const feedbackStatus = writer.locator('#feedback-status');
    await sendFeedback.click();
    assert.match(await feedbackStatus.textContent(), /Choose an answer/);
    assert.equal(submissions.length, 2);
    await writer.locator('#experience-select').selectOption({index: 1});
    respondToSubmission = route => route.fulfill({status: 422, json: {ok: false}});
    await sendFeedback.click();
    await feedbackStatus.filter({hasText: 'We couldn’t confirm'}).waitFor();
    assert.equal(await writer.locator('#experience-select').inputValue(), 'Positive: Good');
    assert.equal(submissions[2].url.pathname, '/f/mqedazqy');
    respondToSubmission = route => route.fulfill({json: {ok: true}});
    await sendFeedback.click();
    await feedbackStatus.filter({hasText: 'Your feedback was sent. Thank you.'}).waitFor();
    assert.equal(await writer.locator('#experience-select').inputValue(), '');
    assert.equal(submissions.length, 4);
    assert.equal(await writer.locator('.gallery-entry').count(), gallery);
    await close(writer, 'feedbackOverlay');
    await writer.evaluate(() => {
        history.replaceState(history.state, '', '/?synthetic=private#section');
        Object.defineProperty(navigator, 'clipboard', {value: {
            async writeText(link) { window.copiedLink = link; }
        }});
        window.open = (url, target, flags) => { window.sharedLink = {url, target, flags}; };
    });
    const shareStatus = writer.locator('#share-status');
    await writer.getByRole('button', {name: 'Copy Link'}).click();
    await shareStatus.filter({hasText: 'Link copied'}).waitFor();
    assert.equal(await writer.evaluate(() => window.copiedLink), `${origin}/`);
    await writer.getByRole('button', {name: 'X', exact: true}).click();
    const share = await writer.evaluate(() => window.sharedLink);
    assert.equal(new URL(share.url).searchParams.get('url'), `${origin}/`);
    assert.equal(share.target, '_blank');
    assert.equal(share.flags, 'noopener,noreferrer');
    await writer.evaluate(() => { navigator.clipboard.writeText = async () => { throw new Error('Blocked'); }; });
    await writer.getByRole('button', {name: 'Copy Link'}).click();
    await shareStatus.filter({hasText: 'Copy failed'}).waitFor();
    assert.equal(await shareStatus.textContent(), `Copy failed. You can select and copy this link: ${origin}/`);
    await writer.close();
    assert.deepEqual(unexpectedExternalRequests, []);
    assert.deepEqual(errors,[]);
    console.log('Browser regression passed; no external requests forwarded.');
} finally {await browser.close();}

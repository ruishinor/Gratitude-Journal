import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
test('build ships only runtime files and licensed fonts',async()=>{
    execFileSync(process.execPath,['scripts/build.mjs']);
    const css = await readFile('styles.css', 'utf8');
    const fonts = [...css.matchAll(/url\((fonts\/[-\w]+\.woff2)\)/g)].map(match => match[1]);
    const notices = ['atkinsonhyperlegible', 'inter', 'lora'].map(family => `fonts/${family}-OFL.txt`);
    assert.equal(fonts.length, 10);
    const expected = ['_headers', 'app.js', 'index.html', 'styles.css', ...fonts, ...notices];
    assert.deepEqual((await readdir('dist', {recursive: true})).sort(), ['fonts', ...expected].sort());
    for (const file of expected) assert.deepEqual(await readFile(`dist/${file}`), await readFile(file));
    for (const notice of notices) assert.match(await readFile(notice, 'utf8'), /SIL OPEN FONT LICENSE/);
});
test('publication policies match and permit only the intended external services', async () => {
    const config = JSON.parse(await readFile('vercel.json', 'utf8'));
    const headers = Object.fromEntries(config.headers.find(rule => rule.source === '/(.*)').headers
        .map(({key, value}) => [key, value]));
    const fallbackHeaders = (await readFile('_headers', 'utf8')).trim().split('\n').slice(1)
        .map(line => line.trim().split(/: (.*)/).slice(0, 2));
    assert.deepEqual(Object.fromEntries(fallbackHeaders), headers);
    const html = await readFile('index.html', 'utf8');
    const policy = html.match(/http-equiv="Content-Security-Policy"\s+content="([^"]+)"/)[1];
    assert.equal(headers['Content-Security-Policy'].replace(" frame-ancestors 'none';", ''), policy);
    const directives = Object.fromEntries(policy.split('; ').map(directive => {
        const [name, ...values] = directive.split(' ');
        return [name, values];
    }));
    for (const directive of ['script-src', 'font-src', 'style-src']) {
        assert.deepEqual(directives[directive], ["'self'"]);
    }
    assert.deepEqual(directives['connect-src'], ["'self'", 'https://formspree.io', 'https://ruishinor.goatcounter.com']);
});
test('public admin credential UI and authenticated requests absent',async()=>{
    assert.doesNotMatch(await readFile('index.html','utf8'),/admin-token-input|fetch-admin-stats-btn/);
    const js=await readFile('app.js','utf8');
    assert.doesNotMatch(js,/Authorization:|fetchAdminStats|initAdminStats/);
    assert.ok(js.includes('storage.remove("adminToken")'));
});
test('runtime parses and Vercel hold is configured',async()=>{
    execFileSync(process.execPath,['--check','app.js']);
    const c=JSON.parse(await readFile('vercel.json','utf8'));
    assert.equal(c.git.deploymentEnabled,false);
    assert.equal(c.outputDirectory,'dist');
});

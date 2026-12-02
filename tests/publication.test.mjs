import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
test('build allowlists four runtime files',async()=>{
    execFileSync(process.execPath,['scripts/build.mjs']);
    const expected=['_headers','app.js','index.html','styles.css'];
    assert.deepEqual((await readdir('dist')).sort(),expected);
    for(const file of expected)assert.equal(await readFile('dist/'+file,'utf8'),await readFile(file,'utf8'));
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

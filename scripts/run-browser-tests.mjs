import { spawn, execFileSync } from 'node:child_process';
import { once } from 'node:events';

execFileSync(process.execPath, ['scripts/build.mjs'], {stdio: 'inherit'});
const server = spawn(process.execPath, ['preview-server.mjs', '--dist'], {
    env: {...process.env, PORT: '0'},
    stdio: ['ignore', 'pipe', 'inherit']
});

try {
    const url = await new Promise((resolve, reject) => {
        const startupTimer = setTimeout(() => reject(new Error('Preview did not start')), 10000);
        server.once('error', error => {
            clearTimeout(startupTimer);
            reject(error);
        });
        server.once('exit', code => {
            clearTimeout(startupTimer);
            reject(new Error(`Preview exited with code ${code}`));
        });
        server.stdout.on('data', chunk => {
            const match = String(chunk).match(/Preview server running at (http:\/\/127\.0\.0\.1:\d+\/)/);
            if (match) {
                clearTimeout(startupTimer);
                resolve(match[1]);
            }
        });
    });
    const child = spawn(process.execPath, ['verify-site.mjs', url], {stdio: 'inherit'});
    const [code] = await once(child, 'exit');
    if (code !== 0) process.exitCode = 1;
} finally {
    server.kill();
}

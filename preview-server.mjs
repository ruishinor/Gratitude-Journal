import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { siteFiles } from './scripts/site-files.mjs';

const host = '127.0.0.1';
const port = Number(process.env.PORT ?? '4173');
const siteRoot = new URL(process.argv.includes('--dist') ? './dist/' : './', import.meta.url);
const config = JSON.parse(await readFile(new URL('vercel.json', import.meta.url), 'utf8'));
const headers = Object.fromEntries(config.headers.find(rule => rule.source === '/(.*)').headers
    .map(({key, value}) => [key, value]));

const server = createServer(async (request, response) => {
    if (!['GET', 'HEAD'].includes(request.method)) {
        response.writeHead(405, {...headers, Allow: 'GET, HEAD'}).end();
        return;
    }

    let pathname;
    try {
        pathname = new URL(request.url, 'http://localhost').pathname;
    } catch {
        response.writeHead(400, headers).end('Invalid URL');
        return;
    }
    const file = pathname === '/' ? 'index.html' : pathname.slice(1);
    const contentType = siteFiles.get(file);
    if (!contentType) {
        response.writeHead(404, headers).end('Not found');
        return;
    }

    try {
        const content = await readFile(new URL(file, siteRoot));
        response.writeHead(200, {...headers, 'Content-Type': contentType});
        response.end(request.method === 'HEAD' ? undefined : content);
    } catch {
        response.writeHead(500, headers).end('Unable to read site file');
    }
});

server.listen(port, host, () => console.log(`Preview server running at http://${host}:${server.address().port}/`));

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const host = '127.0.0.1';
const port = Number(process.env.PORT ?? '4173');
const files = new Map([
    ['/', ['index.html','text/html; charset=utf-8']],
    ['/index.html', ['index.html','text/html; charset=utf-8']],
    ['/styles.css', ['styles.css','text/css; charset=utf-8']],
    ['/app.js', ['app.js','application/javascript; charset=utf-8']]
]);
const server = createServer(async (req, res) => {
    if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405, {Allow:'GET, HEAD'}).end(); return; }
    const file = files.get(new URL(req.url ?? '/', 'http://localhost').pathname);
    if (!file) { res.writeHead(404).end('Not Found'); return; }
    try {
        const content = await readFile(new URL(file[0], import.meta.url));
        res.writeHead(200, {'Content-Type':file[1], 'X-Content-Type-Options':'nosniff'});
        res.end(req.method === 'HEAD' ? undefined : content);
    } catch { res.writeHead(500).end('Unable to read site file'); }
});
server.listen(port,host,()=>console.log('Preview server running at http://' + host + ':' + port + '/'));

import { copyFile, mkdir, rm } from 'node:fs/promises';
import { siteFiles } from './site-files.mjs';

const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
await rm(output, { recursive: true, force: true });
await mkdir(new URL('fonts/', output), { recursive: true });
for (const name of ['_headers', ...siteFiles.keys()]) {
    const source = new URL(name, root);
    const destination = new URL(name, output);
    await copyFile(source, destination);
}

export const siteFiles = new Map([
    ['index.html', 'text/html; charset=utf-8'],
    ['styles.css', 'text/css; charset=utf-8'],
    ['app.js', 'text/javascript; charset=utf-8'],
    ...[
        'atkinson-hyperlegible-normal-400-latin-ext.woff2',
        'atkinson-hyperlegible-normal-400-latin.woff2',
        'atkinson-hyperlegible-normal-700-latin-ext.woff2',
        'atkinson-hyperlegible-normal-700-latin.woff2',
        'inter-normal-300-600-latin-ext.woff2',
        'inter-normal-300-600-latin.woff2',
        'lora-italic-400-latin-ext.woff2',
        'lora-italic-400-latin.woff2',
        'lora-normal-400-500-latin-ext.woff2',
        'lora-normal-400-500-latin.woff2'
    ].map(file => [`fonts/${file}`, 'font/woff2']),
    ...['atkinsonhyperlegible', 'inter', 'lora']
        .map(family => [`fonts/${family}-OFL.txt`, 'text/plain; charset=utf-8'])
]);

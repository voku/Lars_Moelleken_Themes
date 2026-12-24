// Refreshes src/data/packagist.json with the current Packagist numbers: npm run stats
import {writeFile} from 'node:fs/promises';

const names = ['portable-ascii', 'portable-utf8', 'anti-xss', 'stop-words', 'simple_html_dom', 'arrayy', 'html-min', 'weather'];

const packages = await Promise.all(
  names.map(async (name) => {
    const response = await fetch(`https://packagist.org/packages/voku/${name}.json`);
    if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
    const {package: pkg} = await response.json();
    return [name, {downloads: pkg.downloads.total, stars: pkg.github_stars, repository: pkg.repository}];
  }),
);

const target = new URL('../src/data/packagist.json', import.meta.url);
const snapshot = {fetchedAt: new Date().toISOString().slice(0, 10), packages: Object.fromEntries(packages)};
await writeFile(target, `${JSON.stringify(snapshot, null, 2)}\n`);
console.log(`Saved ${packages.length} packages to ${target.pathname}`);

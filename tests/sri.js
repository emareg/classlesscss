// Checks the cdnjs links on the demo page and in the Readme:
//  - the SRI hash must match the local file (cdnjs serves the files of the git tag unchanged)
//  - the version in the link must match the version in the header of classless.css
// Before tagging a release:  node tests/sri.js --fix   (updates the hashes)
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('..', import.meta.url);
const files = ['docs/index.html', 'Readme.md'];
const fix = process.argv.includes('--fix');
const link = /(cdnjs\.cloudflare\.com\/ajax\/libs\/classlesscss\/)([\d.]+)\/([\w./-]+\.css)("[\s\S]{0,40}?integrity=")(sha512-[A-Za-z0-9+/=]*)/g;
const version = readFileSync(new URL('docs/classless.css', root), 'utf8').match(/Classless\.css v([\d.]+)/)[1];
const sri = (file) => 'sha512-' + createHash('sha512').update(readFileSync(new URL('docs/' + file, root))).digest('base64');
const problems = [];
let found = 0;

for (const name of files) {
  const text = readFileSync(new URL(name, root), 'utf8');
  const updated = text.replace(link, (all, host, ver, file, mid, hash) => {
    found++;
    if (ver !== version) problems.push(`${name}: ${file} links version ${ver}, classless.css says v${version}`);
    const want = sri(file);
    if (hash === want) return all;
    if (!fix) problems.push(`${name}: ${file} has an outdated SRI hash`);
    return host + ver + '/' + file + mid + want;
  });
  if (fix && updated !== text) { writeFileSync(new URL(name, root), updated); console.log(`updated ${name}`); }
}

if (problems.length) {
  console.error(problems.join('\n') + (fix ? '' : '\nRun: node tests/sri.js --fix'));
  process.exit(1);
}
console.log(`SRI OK: ${found} cdnjs link(s) match the local files (v${version})`);

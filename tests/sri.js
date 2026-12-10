// Checks the cdnjs links on the demo page and in the Readme. cdnjs serves the files of each git tag unchanged:
//  - links to the current version (header of classless.css): the hash must match the local file
//  - links to an older version: the hash must match the file in that git tag (v1.1, ...)
//  - minified files (.min.css) are made by cdnjs: the hash must match the one cdnjs publishes (needs internet)
// Before tagging a release:  node tests/sri.js --fix   (updates hashes of the current version and of tagged files)
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const root = new URL('..', import.meta.url);
const files = ['docs/index.html', 'Readme.md'];
const fix = process.argv.includes('--fix');
const link = /(cdnjs\.cloudflare\.com\/ajax\/libs\/classlesscss\/)([\d.]+)\/([\w./-]+\.css)("[\s\S]{0,40}?integrity=")(sha512-[A-Za-z0-9+/=]*)/g;
const version = readFileSync(new URL('docs/classless.css', root), 'utf8').match(/Classless\.css v([\d.]+)/)[1];
const hash = (buf) => 'sha512-' + createHash('sha512').update(buf).digest('base64');
const published = {};  // cdnjs hashes per version

async function expected(file, ver) {
  if (file.endsWith('.min.css')) {
    published[ver] ??= await fetch(`https://api.cdnjs.com/libraries/classlesscss/${ver}?fields=sri`)
      .then((r) => (r.ok ? r.json() : {})).then((j) => j.sri ?? {}).catch(() => null);
    if (published[ver] === null) return { skip: `${file} ${ver}: cdnjs not reachable, not checked` };
    return published[ver][file] ? { hash: published[ver][file], remote: true } : { skip: `${file} ${ver}: not published on cdnjs yet` };
  }
  if (ver === version) return { hash: hash(readFileSync(new URL('docs/' + file, root))) };
  try {
    return { hash: hash(execFileSync('git', ['show', `v${ver}:docs/${file}`], { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] })) };
  } catch {
    return { error: `${file} links version ${ver}, but there is no git tag v${ver}` };
  }
}

const problems = [], notes = [];
let found = 0;
for (const name of files) {
  const text = readFileSync(new URL(name, root), 'utf8');
  const matches = [...text.matchAll(link)];
  let updated = text;
  for (const m of matches) {
    const [all, host, ver, file, mid, current] = m;
    found++;
    const want = await expected(file, ver);
    if (want.error) { problems.push(`${name}: ${want.error}`); continue; }
    if (want.skip) { notes.push(`${name}: ${want.skip}`); continue; }
    if (current === want.hash) continue;
    if (fix && !want.remote) updated = updated.replace(all, host + ver + '/' + file + mid + want.hash);
    else problems.push(`${name}: ${file} (${ver}) has a wrong SRI hash` + (want.remote ? `; cdnjs publishes ${want.hash}` : ''));
  }
  if (updated !== text) { writeFileSync(new URL(name, root), updated); console.log(`updated ${name}`); }
}

if (notes.length) console.log(notes.join('\n'));
if (problems.length) {
  console.error(problems.join('\n') + (fix ? '' : '\nRun: node tests/sri.js --fix'));
  process.exit(1);
}
console.log(`SRI OK: ${found} cdnjs link(s) checked (current version: v${version})`);

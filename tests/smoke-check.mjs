import { readFileSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');
const css = readFileSync('style.css', 'utf8');
const js = readFileSync('app.js', 'utf8');

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map(match => match[1]));
const refs = new Set([...js.matchAll(/getElementById\(['"]([^'"]+)['"]\)/g)].map(match => match[1]));
for (const ref of refs) assert(ids.has(ref), `Missing HTML id referenced by app.js: ${ref}`);
assert(ids.size === [...html.matchAll(/id="([^"]+)"/g)].length, 'Duplicate HTML id found');
assert((css.match(/\{/g) || []).length === (css.match(/\}/g) || []).length, 'CSS brace mismatch');
assert(html.includes("default-src 'self'"), 'Missing static CSP self policy');
assert(!/https?:\/\//.test(js), 'app.js should not contain remote URLs');
assert(!/eval\s*\(/.test(js), 'app.js must not use eval');

const modelBlock = js.slice(js.indexOf('models: ['), js.indexOf('  getById', js.indexOf('models: [')));
const models = [...modelBlock.matchAll(/\{ id:'([^']+)', name:'([^']+)'.*?voices:\[([^\]]*)\].*?rhythms:\[([^\]]*)\].*?lessonSongs:\[([^\]]*)\].*?skin:'([^']+)'.*?demoSong:'([^']+)'/gs)];
assert(models.length >= 11, `Expected at least 11 models, found ${models.length}`);
const modelIds = new Set(models.map(match => match[1]));
assert(modelIds.size === models.length, 'Duplicate model id found');

const voices = new Set([...js.slice(js.indexOf('VOICE:{'), js.indexOf('  presetOverrides')).matchAll(/\n\s*'([^']+)':\s*\{ osc:\[/g)].map(match => match[1]));
const rhythms = new Set([...js.slice(js.indexOf('BUILT_IN:{'), js.indexOf('  customPatterns')).matchAll(/\n\s*'?(\w[\w-]*)'?:\s*\{sig:/g)].map(match => match[1]));
const songStart = js.indexOf('songs: {');
const songs = new Set([...js.slice(songStart, js.indexOf('  custom:', songStart)).matchAll(/id:'([^']+)'/g)].map(match => match[1]));
const skinBlock = js.slice(js.indexOf('MODEL_CLASS'), js.indexOf('  apply', js.indexOf('MODEL_CLASS')));
const skinPairs = new Map([...skinBlock.matchAll(/'([^']+)':'([^']+)'/g)].map(match => [match[1], match[2]]));
const cssSkins = new Set([...css.matchAll(/body\.(msk-[\w-]+)/g)].map(match => match[1]));

for (const match of models) {
  const [, id, name, voiceList, rhythmList, songList, skin, demoSong] = match;
  assert(id && name, 'Model id/name missing');
  for (const voice of [...voiceList.matchAll(/'([^']+)'/g)].map(m => m[1])) assert(voices.has(voice), `${name} references missing voice: ${voice}`);
  for (const rhythm of [...rhythmList.matchAll(/'([^']+)'/g)].map(m => m[1])) assert(rhythms.has(rhythm), `${name} references missing rhythm: ${rhythm}`);
  for (const song of [...songList.matchAll(/'([^']+)'/g)].map(m => m[1]).concat(demoSong)) assert(songs.has(song), `${name} references missing song: ${song}`);
  assert(skinPairs.has(skin), `${name} references missing skin mapping: ${skin}`);
  assert(cssSkins.has(skinPairs.get(skin)), `${name} references missing CSS skin class: ${skinPairs.get(skin)}`);
}

console.log(`Smoke check passed: ${models.length} models, ${voices.size} voices, ${rhythms.size} rhythms, ${songs.size} songs.`);

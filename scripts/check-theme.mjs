// Validates the OpenIDEA theme plugin: manifest references, JSON syntax
// (// comments allowed) and token value shapes. Run: node scripts/check-theme.mjs
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'resources');
const errors = [];
const fail = (message) => errors.push(message);

const stripComments = (text) => text.replace(/^\s*\/\/.*$/gm, '');

const toml = readFileSync(join(root, 'plugin.toml'), 'utf8');
const required = ['id', 'name', 'version', 'description', 'authors', 'license', 'icon', 'engines.openidea'];
for (const key of required) {
  if (!new RegExp(`^${key.replace('.', '\\.')}\\s*=`, 'm').test(toml)) fail(`plugin.toml: missing ${key}`);
}
if (!/categories\s*=\s*\["themes"\]/.test(toml)) fail('plugin.toml: categories must contain "themes"');

const referenced = [...toml.matchAll(/^(?:path|editor-scheme|icon)\s*=\s*"([^"]+)"/gm)].map((match) => match[1]);
if (referenced.length < 3) fail('plugin.toml: expected icon plus a [[contributes.themes]] entry');
for (const relative of referenced) {
  if (!existsSync(join(root, relative))) fail(`plugin.toml: referenced file not found: ${relative}`);
}

const color = /^#(?:[0-9a-f]{6}|[0-9a-f]{8})$/;
const keywords = new Set(['transparent', 'inherit', 'bold', 'italic', 'normal', 'none', 'bold italic']);

for (const relative of referenced.filter((file) => file.endsWith('.json'))) {
  let parsed;
  try {
    parsed = JSON.parse(stripComments(readFileSync(join(root, relative), 'utf8')));
  } catch (error) {
    fail(`${relative}: ${error.message}`);
    continue;
  }
  if (!parsed.tokens || typeof parsed.tokens !== 'object') {
    fail(`${relative}: missing tokens object`);
    continue;
  }
  for (const [token, value] of Object.entries(parsed.tokens)) {
    if (!token.startsWith('--')) fail(`${relative}: bad token name ${token}`);
    if (typeof value !== 'string') {
      fail(`${relative}: ${token} must be a string`);
    } else if (!(color.test(value) || keywords.has(value) || /^(?:var|color-mix)\(/.test(value) || /^(?:underline|0 )/.test(value) || /^rgba?\(/.test(value))) {
      fail(`${relative}: ${token} has unexpected value ${value}`);
    }
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('Vuesion OpenIDEA theme is valid.');

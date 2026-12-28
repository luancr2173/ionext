// Nenhuma página publicada pode carregar JavaScript de outro domínio (CDN) sem integrity:
// se o CDN ou o pacote for adulterado, o código roda em ionext.com.br. Também confere se
// os scripts locais apontados pelas páginas existem.
// Uso: node --test scripts/test-external-scripts.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');

const pages = [
  path.join(root, 'src/index.html'),
  ...fs
    .readdirSync(publicDir, { recursive: true })
    .filter((file) => file.endsWith('.html'))
    .map((file) => path.join(publicDir, file)),
];
const modules = fs
  .readdirSync(publicDir, { recursive: true })
  .filter((file) => file.endsWith('.js') && !file.split(path.sep).includes('_vendor'))
  .map((file) => path.join(publicDir, file));

const isExternal = (url) => /^(https?:)?\/\//i.test(url);
const scriptTags = (html) =>
  [...html.matchAll(/<script\b[^>]*>/gi)]
    .map(([tag]) => ({ tag, src: /\ssrc\s*=\s*["']?([^"'\s>]+)/i.exec(tag)?.[1] }))
    .filter(({ src }) => src);

test('páginas não carregam script externo sem integrity', () => {
  assert.ok(pages.length > 1);
  const found = pages.flatMap((page) =>
    scriptTags(fs.readFileSync(page, 'utf8'))
      .filter(({ tag, src }) => isExternal(src) && !/\sintegrity\s*=/i.test(tag))
      .map(({ src }) => `${path.relative(root, page)}: ${src}`),
  );
  assert.deepEqual(found, []);
});

test('módulos e importmaps não importam código de outro domínio', () => {
  const remoteImport = /(?:\bfrom\s*|\bimport\s*\(?\s*)["'](?:https?:)?\/\/[^"']+/g;
  const found = [...pages, ...modules].flatMap((file) => {
    const text = fs.readFileSync(file, 'utf8');
    const maps = [...text.matchAll(/<script\b[^>]*type=["']importmap["'][^>]*>([\s\S]*?)<\/script>/gi)]
      .flatMap(([, json]) => Object.values(JSON.parse(json).imports ?? {}))
      .filter(isExternal);
    return [...(text.match(remoteImport) ?? []), ...maps].map((hit) => `${path.relative(root, file)}: ${hit}`);
  });
  assert.deepEqual(found, []);
});

test('scripts locais dos modelos existem', () => {
  const missing = pages.slice(1).flatMap((page) =>
    scriptTags(fs.readFileSync(page, 'utf8'))
      .filter(({ src }) => !isExternal(src))
      .map(({ src }) => src.split('?')[0])
      .filter((src) => !fs.existsSync(src.startsWith('/') ? path.join(publicDir, src) : path.resolve(path.dirname(page), src)))
      .map((src) => `${path.relative(root, page)}: ${src}`),
  );
  assert.deepEqual(missing, []);
});

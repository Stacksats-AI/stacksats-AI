#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';
import { relative } from 'node:path';
import fg from 'fast-glob';
import * as parser from '@babel/parser';
import generate from '@babel/generator';

const ROOT = process.cwd();

const patterns = [
'src/**/*.{ts,tsx,js,jsx,mjs,cjs}',
'scripts/**/*.{ts,tsx,js,jsx,mjs,cjs}',
'docs/**/*.{ts,tsx,js,jsx,mjs,cjs}'];


const ignore = [
'**/node_modules/**',
'**/.next/**',
'**/public/**',
'**/backups/**',
'**/certificates/**'];


function stripJsxComments(source) {


  return source.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
}

function processFile(path) {
  const input = readFileSync(path, 'utf8');
  const preprocessed = stripJsxComments(input);
  let ast;
  try {
    ast = parser.parse(preprocessed, {
      sourceType: 'module',
      allowReturnOutsideFunction: true,
      plugins: [
      'jsx',
      'typescript',
      'importAssertions',
      'classProperties',
      'classPrivateProperties',
      'classPrivateMethods',
      ['decorators', { decoratorsBeforeExport: true }],
      'topLevelAwait',
      'dynamicImport']

    });
  } catch (e) {
    console.warn(`[skip] Parse failed: ${relative(ROOT, path)} -> ${e.message}`);
    return { changed: false };
  }

  const { code } = generate.default(ast, {
    comments: false,
    retainLines: true,
    compact: false,
    jsescOption: { minimal: true }
  }, preprocessed);

  if (code !== input) {
    writeFileSync(path, code, 'utf8');
    return { changed: true };
  }
  return { changed: false };
}

async function run() {
  const files = await fg(patterns, { ignore, onlyFiles: true, dot: true });
  let changed = 0;
  for (const file of files) {
    const res = processFile(file);
    if (res.changed) changed++;
  }
  console.log(`Comment stripping complete. Files updated: ${changed}/${files.length}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
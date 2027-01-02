// Run with node verifyscript.test.mjs from this directory on Node 26.
import { findCounterexample } from '@verifyscript/core';
import { deepStrictEqual } from 'node:assert/strict';

function check(generate, property) {
  const failure = findCounterexample(generate, property, { numRuns: 5000 });
  deepStrictEqual(failure, undefined);
}

import { readFileSync } from 'node:fs';
import ts from 'typescript';

// Load a closed, file-private declaration unchanged without exposing it in the package API.
async function loadHelper(path, name) {
  const source = ts.createSourceFile(path, readFileSync(new URL(path, import.meta.url), 'utf8'), ts.ScriptTarget.Latest);
  const declaration = source.statements.find(s =>
    ts.isFunctionDeclaration(s) ? s.name?.text === name :
    ts.isVariableStatement(s) && s.declarationList.declarations[0].name.getText(source) === name);
  if (!declaration) throw new Error('Missing helper ' + name);
  const code = ts.transpileModule(declaration.getText(source) + '\nexport default ' + name,
    { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ESNext } }).outputText;
  return (await import('data:text/javascript,' + encodeURIComponent(code))).default;
}

import { isNewlineCharacter as newline } from './src/scene/text/utils/isNewlineCharacter.ts';
const bucketKey = await loadHelper('./src/rendering/renderers/shared/texture/CanvasPool.ts', 'bucketKey');
const corner = await loadHelper('./src/maths/shapes/RoundedRectangle.ts', 'isCornerWithinStroke');

check(i => Array.from({ length: i(0, 5) }, () => 'a\r\n '[i(0, 3)]).join(''),
  char => newline(char) === ['\r', '\n', '\r\n'].includes(char));
check(i => [i(0, 65536), i(0, 65536)], ([w, h]) => bucketKey(w, h) === (w << 17) + (h << 2));
check(i => Array.from({ length: 7 }, () => i(-1000, 1000) / 10), args => {
  const [x, y, cx, cy, radius, inner, outer] = args;
  const d = Math.sqrt((x - cx) * (x - cx) + (y - cy) * (y - cy));
  return corner(...args) === (d >= radius - inner && d <= radius + outer);
});

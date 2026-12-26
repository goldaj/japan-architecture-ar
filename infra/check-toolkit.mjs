import assert from 'node:assert/strict';
import test from 'node:test';
import {createRequire} from 'node:module';
import {Telemetry} from '../live/core/telemetry.mjs';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const revision = '523e0e49f1f8b31658f267d4bbf9733318e4a02c';
const toolkit = process.env.AGENT_TOOLKIT_DIR;

function blob(file) {
  return execFileSync('git', ['--no-replace-objects', '-C', toolkit, 'cat-file', 'blob', revision + ':' + file], {
    encoding: 'utf8',
    env: {...process.env, GIT_ALLOW_PROTOCOL: '', GIT_NO_LAZY_FETCH: '1'},
  });
}

function pinnedFile(id, file) {
  if (!toolkit) throw new Error('Set AGENT_TOOLKIT_DIR to a trusted local clone');
  const catalog = JSON.parse(blob('catalog/capabilities.json'));
  const entry = catalog.capabilities.find(item => item.id === id);
  if (entry?.status !== 'available' || !entry.entrypoints.includes(file)) {
    throw new Error('Unavailable capability: ' + id);
  }
  const local = path.resolve(toolkit, file);
  if (fs.readFileSync(local, 'utf8').replace(/\r\n/g, '\n') !== blob(file)) {
    throw new Error('Local module differs from pinned revision: ' + id);
  }
  return local;
}


const require = createRequire(import.meta.url);
const folder = 'tools/data-measurement/ar/';

test('patch tracking on synthetic frames and borders', () => {
  const local = require('../archive/experiments/tracking-2d/web/tracking.js');
  const shared = require(pinnedFile('ar-local-patch-tracking', folder + 'patch-tracking.cjs'));
  const gray = Uint8Array.from({length: 80 * 60}, (_, i) => (17 * i + i * i) % 251);
  const shifted = new Uint8Array(gray.length);
  for (let y = 0; y < 59; y++) {
    for (let x = 0; x < 78; x++) shifted[(y + 1) * 80 + x + 2] = gray[y * 80 + x];
  }
  for (const [a, b, x, y] of [[gray, shifted, 30, 30], [shifted, gray, 35, 25], [gray, gray, 2, 2]]) {
    assert.deepEqual(shared.estimate(a, b, 80, 60, x, y), local.estimate(a, b, 80, 60, x, y));
  }
  assert.deepEqual(shared.summarize([10, 2, 90, 8]), local.summarize([10, 2, 90, 8]));
});

test('presentation and RTC counters without camera or peer', async () => {
  const shared = await import(pathToFileURL(pinnedFile('presentation-telemetry', folder + 'presentation-telemetry.mjs')));
  function sample(Type) {
    const t = new Type(0);
    t.frame('raw', 12);
    t.frame('output', 14);
    t.frame('raw', 22);
    t.frame('output', 25);
    t.requestReveal(30, 'output');
    t.drawn('original', 48);
    t.setRtc(new Map([['sample', {type: 'inbound-rtp', kind: 'video', framesDecoded: 10}]]));
    return t.snapshot(50);
  }
  assert.deepEqual(sample(shared.Telemetry), sample(Telemetry));
});

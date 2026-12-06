import assert from 'node:assert/strict';
import test from 'node:test';
import {formatMediaDuration} from '../shared/web-app/duration.mjs';

test('SoundCloud metadata with fractional seconds displays whole m:ss',()=>{
  // Metadata-only yt-dlp result for https://soundcloud.com/govindamusic/giza
  assert.equal(formatMediaDuration(329.554),'5:29');
});

test('invalid or empty durations are hidden',()=>{
  assert.equal(formatMediaDuration(0),'');
  assert.equal(formatMediaDuration(-1),'');
  assert.equal(formatMediaDuration(Number.NaN),'');
});

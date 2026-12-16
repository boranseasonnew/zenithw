import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const language = read('frontend/site-language.js');
const boot = language.slice(0, language.indexOf('window.ZWAppearance')) + '})();';
const dribble = read('shared/web-app/dribble.mjs').match(/const reduced = (.*);/)[1];
const reducedQuery = '(prefers-reduced-motion: reduce) and (not (pointer: fine))';

for (const fine of [false, true]) {
  for (const osReduce of [false, true]) {
    for (const reduceMotion of [false, true]) {
      test('motion ' + JSON.stringify({fine, osReduce, reduceMotion}), () => {
        const classes = new Set();
        const context = {
          document: { documentElement: { classList: {
            add: name => classes.add(name), contains: name => classes.has(name)
          }}},
          localStorage: { getItem: key => key === 'zw_s' ? JSON.stringify({reduceMotion}) : null },
          window: { matchMedia(query) {
            assert.equal(query, reducedQuery);
            return { matches: osReduce && !fine };
          }}
        };
        runInNewContext(boot, context);
        assert.equal(classes.has('zw-reduce-motion'), reduceMotion);
        assert.equal(runInNewContext(dribble, context), reduceMotion || (osReduce && !fine));
      });
    }
  }
}

test('desktop styles and scripts use the same pointer policy', () => {
  const theme = read('assets/workspaces/lavender.css');
  assert.ok(theme.includes('@media (prefers-reduced-motion: no-preference), (pointer: fine)'));
  assert.ok(theme.includes('@media ' + reducedQuery));
  assert.ok(theme.includes('html:not(.zw-reduce-motion) .zw-eyes'));
  for (const name of ['app-pages', 'android-tutorial', 'support-sponsor', 'typing']) {
    assert.ok(read('frontend/' + name + '.js').includes(reducedQuery), name);
  }
});

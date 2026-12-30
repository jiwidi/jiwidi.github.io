import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../../worker.js';
import photos from '../assets/imageMeta.json' with { type: 'json' };

test('only published originals are available at their gallery URLs', async () => {
  const path = Object.keys(photos).find(path => path.includes(' '));
  const get = async key => {
    assert.equal(key, path.split('/original/')[1]);
    return { body: 'jpeg', size: 4, httpEtag: '"photo"', writeHttpMetadata() {} };
  };
  const fetch = (path, method = 'GET') => worker.fetch(new Request('https://jaimefh.com' + path, { method }), { ORIGINALS: { get } });
  assert.equal(await (await fetch(path)).text(), 'jpeg');
  assert.equal((await fetch('/assets/img/photography/original/unlisted.jpg')).status, 404);
  assert.equal((await fetch('/%zz')).status, 400);
  assert.equal((await fetch(path, 'PUT')).status, 405);
});

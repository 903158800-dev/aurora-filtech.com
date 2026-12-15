import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestGet, detectPreferredLanguage } from '../shared/geo-function.js';

test('Spanish-speaking countries suggest es regardless of Accept-Language', () => {
  for (const country of ['ES', 'MX', 'CL', 'PE', 'CO', 'AR', 'EC', 'UY', 'CR', 'PA']) {
    assert.equal(detectPreferredLanguage(country, 'en-US,en;q=0.9'), 'es', country);
  }
});

test('Spanish browser language suggests es even from non-Spanish IP', () => {
  assert.equal(detectPreferredLanguage('US', 'es-MX,es;q=0.9,en;q=0.8'), 'es');
  assert.equal(detectPreferredLanguage('GB', 'es,en;q=0.7'), 'es');
});

test('Non-Spanish IP and browser suggest en', () => {
  assert.equal(detectPreferredLanguage('US', 'en-US,en;q=0.9'), 'en');
  assert.equal(detectPreferredLanguage('DE', 'de-DE,de;q=0.9,en;q=0.8'), 'en');
  assert.equal(detectPreferredLanguage('CN', 'zh-CN,zh;q=0.9'), 'en');
  assert.equal(detectPreferredLanguage('', ''), 'en');
});

test('GET /api/geo returns private no-store JSON with noindex', async () => {
  const req = new Request('https://www.aurora-filtech.com/api/geo', {
    headers: { 'Accept-Language': 'en-US', 'CF-IPCountry': 'CL' }
  });
  const res = onRequestGet({ request: req });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('cache-control'), 'private, no-store');
  assert.equal(res.headers.get('x-robots-tag'), 'noindex');
  const body = await res.json();
  assert.deepEqual(body, { ok: true, country: 'CL', suggestLang: 'es' });
});

const assert = require('assert');
const https = require('https');
const http = require('http');

const targetUrl = process.argv[2];
if (!targetUrl) {
  console.error('Uso: node tests/test_cloud_live.js <URL>');
  process.exit(1);
}

function fetchUrl(base, reqPath, method = 'GET', body = null) {
  return new Promise((resolve, reject) => {
    const full = new URL(reqPath, base);
    const mod = full.protocol === 'https:' ? https : http;
    const payload = body ? JSON.stringify(body) : null;
    const req = mod.request(
      full,
      {
        method,
        rejectUnauthorized: false,
        headers: payload
          ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) }
          : {},
      },
      (res) => {
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => resolve({ status: res.statusCode, body: Buffer.concat(chunks).toString('utf8') }));
      }
    );
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function run() {
  const health = await fetchUrl(targetUrl, '/api/health');
  assert.strictEqual(health.status, 200);
  const h = JSON.parse(health.body);
  assert.strictEqual(h.status, 'ok');

  const home = await fetchUrl(targetUrl, '/');
  assert.strictEqual(home.status, 200);
  assert.ok(home.body.includes('Agency Machine'));

  const termos = await fetchUrl(targetUrl, '/termos');
  assert.strictEqual(termos.status, 200);

  const privacidade = await fetchUrl(targetUrl, '/privacidade');
  assert.strictEqual(privacidade.status, 200);

  const chat = await fetchUrl(targetUrl, '/api/chat', 'POST', { message: 'precisa de claude?', agentId: 'arquiteto' });
  assert.strictEqual(chat.status, 200);

  console.log(`CLOUD LIVE E2E PASSED for ${targetUrl}`);
}

run().catch((err) => {
  console.error('CLOUD TEST FAILURE:', err);
  process.exit(1);
});

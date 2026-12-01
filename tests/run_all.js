const assert = require('assert');
const http = require('http');
const { createServer } = require('../server');

function request(port, method, reqPath, body = null) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path: reqPath,
        method,
        headers: payload
          ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) }
          : {},
      },
      (res) => {
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: Buffer.concat(chunks).toString('utf8'),
          });
        });
      }
    );
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function run() {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  try {
    // 1. /api/health
    const health = await request(port, 'GET', '/api/health');
    assert.strictEqual(health.status, 200);
    const healthJson = JSON.parse(health.body);
    assert.strictEqual(healthJson.status, 'ok');
    assert.strictEqual(healthJson.app, 'Agency Machine Studio');
    assert.strictEqual(healthJson.version, '2.0.0');
    assert.strictEqual(typeof healthJson.uptime_seconds, 'number');

    // 2. Home page & static assets
    const home = await request(port, 'GET', '/');
    assert.strictEqual(home.status, 200);
    assert.ok(home.body.includes('Agency Machine'));
    assert.ok(home.body.includes('STUDIO 2.0'));

    const css = await request(port, 'GET', '/styles.css');
    assert.strictEqual(css.status, 200);
    const js = await request(port, 'GET', '/app.js');
    assert.strictEqual(js.status, 200);

    // 3. Legal pages
    const termos = await request(port, 'GET', '/termos');
    assert.strictEqual(termos.status, 200);
    assert.ok(termos.body.includes('afiliado independente'));

    const privacidade = await request(port, 'GET', '/privacidade');
    assert.strictEqual(privacidade.status, 200);
    assert.ok(privacidade.body.includes('LGPD'));

    // 4. Interactive /api/chat
    const chatOk = await request(port, 'POST', '/api/chat', { message: 'quanto custa?', agentId: 'copy-oferta' });
    assert.strictEqual(chatOk.status, 200);
    const chatJson = JSON.parse(chatOk.body);
    assert.ok(chatJson.reply.includes('R$ 39,70'));
    assert.strictEqual(chatJson.intent, 'oferta/preco');

    const chatEmpty = await request(port, 'POST', '/api/chat', { message: '   ' });
    assert.strictEqual(chatEmpty.status, 400);

    // 5. SPA fallback
    const spa = await request(port, 'GET', '/qualquer-rota');
    assert.strictEqual(spa.status, 200);
    assert.ok(spa.body.includes('Agency Machine'));

    console.log('ALL TESTS PASSED (5/5 suites)');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

run().catch((err) => {
  console.error('TEST FAILURE:', err);
  process.exit(1);
});

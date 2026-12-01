const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT || 3000);
const APP_NAME = 'Agency Machine Studio';
const APP_VERSION = '2.0.0';
const AFFILIATE_URL = 'https://go.hotmart.com/M108746757J';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

const STATIC_ROOTS = [
  path.join(__dirname, 'public'),
  path.join(process.cwd(), 'public'),
  __dirname,
  process.cwd(),
];

// Simple in-memory rate limiter for /api/* routes (60 req/min per IP)
const rateMap = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 60_000;
  const entry = rateMap.get(ip);
  if (!entry || now - entry.start > windowMs) {
    rateMap.set(ip, { start: now, count: 1 });
    return false;
  }
  entry.count += 1;
  return entry.count > 60;
}

function setSecurityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
}

function resolveStaticFile(relPath) {
  const cleanRel = relPath.replace(/^\/+/, '').split('?')[0];
  if (!cleanRel || cleanRel.includes('..')) return null;
  for (const root of STATIC_ROOTS) {
    const candidate = path.join(root, cleanRel);
    if (candidate.startsWith(root) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}

function readJsonBody(req, maxBytes = 16 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8').trim();
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

function buildDemoReply(message, agentId) {
  const q = String(message || '').toLowerCase().trim();

  if (q.includes('preço') || q.includes('preco') || q.includes('valor') || q.includes('custa') || q.includes('quanto')) {
    return {
      reply:
        'O Agency Machine tem referência de assinatura anual em 12x de R$ 39,70 (R$ 476,40 total ou R$ 390,64 à vista). Importante: exige assinatura paga do Claude (Pro ou Max, a partir de US$ 20/mês) contratada à parte junto à Anthropic, mais conta gratuita do GitHub.',
      intent: 'oferta/preco',
      confidence: 0.98,
      agent: agentId || 'copy-oferta',
      contextUpdates: { 'Assunto': 'Investimento e Requisitos', 'Transparência': 'Claude Pro+ à parte' },
    };
  }

  if (q.includes('claude') || q.includes('chatgpt') || q.includes('amnésia') || q.includes('amnesia')) {
    return {
      reply:
        'Chats soltos esquecem sua marca toda semana ("Amnésia do Chat"). No Agency Machine, 15 especialistas leem continuamente sua Ficha-DNA, Ficha-COP, Provas e Erros-Corrigidos direto no seu computador, com aprovação humana antes de qualquer publicação ou gasto.',
      intent: 'mecanismo/diferencial',
      confidence: 0.97,
      agent: agentId || 'arquiteto',
      contextUpdates: { 'Diferencial': 'Memória persistente local', 'Regra': 'Você decide, a máquina faz' },
    };
  }

  if (q.includes('windows') || q.includes('mac') || q.includes('instalar') || q.includes('técnico') || q.includes('tecnico')) {
    return {
      reply:
        'Funciona em Windows e Mac. O portal traz 31 aulas em 5 módulos passo a passo (incluindo instalação guiada, GitHub gratuito e suporte humano em até 24h úteis).',
      intent: 'suporte/instalacao',
      confidence: 0.96,
      agent: agentId || 'arquiteto',
      contextUpdates: { 'Plataforma': 'Windows & Mac', 'Trilha': '31 aulas em 5 módulos' },
    };
  }

  if (q.includes('edit') || q.includes('vídeo') || q.includes('video') || q.includes('reels')) {
    return {
      reply:
        'O Edit Machine inclui ~3.000 ativos de edição, motion, legendas e 13+ templates de páginas. Os agentes de vídeo montam cenas 9:16 com cortes, legendas e trilhas CC0 sem custo extra de B-roll.',
      intent: 'criacao/edit-machine',
      confidence: 0.97,
      agent: agentId || 'video',
      contextUpdates: { 'Ativos': '~3.000 recursos + 13+ templates', 'Formato': '9:16 H.264 universal' },
    };
  }

  if (q.includes('comprar') || q.includes('link') || q.includes('afiliado') || q.includes('acesso')) {
    return {
      reply: `Você pode conferir a página oficial com meu link de afiliado independente aqui: ${AFFILIATE_URL} — lembrando que o sistema exige Claude Pro/Max à parte.`,
      intent: 'conversao/checkout',
      confidence: 0.99,
      agent: agentId || 'copy-oferta',
      contextUpdates: { 'Ação': 'Link oficial Hotmart', 'Divulgação': 'Afiliado independente' },
    };
  }

  return {
    reply:
      'Comando recebido no Cofre! Os 15 especialistas (Arquiteto, Espião, Copy, Criação, Tráfego 114, Oráculo e Revisora) trabalham em esteira sobre sua Ficha-DNA e só liberam a entrega após o seu OK no portão do dono.',
    intent: 'orquestracao/geral',
    confidence: 0.95,
    agent: agentId || 'orquestrador',
    contextUpdates: { 'Fluxo': 'DNA → Espião → COP → Peça → Revisora', 'Portão': 'Aprovação humana' },
  };
}

function legalHtml(title, bodyHtml) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} · ${APP_NAME}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&family=Sora:wght@600;700&display=swap" rel="stylesheet">
  <style>
    :root{--bg:#090E19;--surface:#0F1728;--line:#1F2C47;--fg:#E5ECF8;--muted:#8794B0;--accent:#78A6FF;--ok:#3FD597}
    body{font-family:'Manrope',system-ui,sans-serif;background:var(--bg);color:var(--fg);margin:0;padding:32px 16px;line-height:1.65}
    main{max-width:760px;margin:0 auto;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:28px 32px}
    h1,h2{font-family:'Sora',system-ui,sans-serif;margin-top:0}
    h1{font-size:1.5rem;color:#fff;margin-bottom:8px}
    h2{font-size:1.05rem;color:var(--accent);margin-top:22px;margin-bottom:6px}
    p,li{color:var(--fg);font-size:0.95rem}
    .muted{color:var(--muted);font-size:0.86rem}
    a{color:var(--accent)}
    .btn{display:inline-flex;align-items:center;min-height:42px;padding:10px 18px;border-radius:10px;background:var(--ok);color:#06120d;font-weight:700;text-decoration:none;margin-top:18px}
  </style>
</head>
<body>
  <main>
    <h1>${title}</h1>
    <p class="muted">${APP_NAME} v${APP_VERSION} · Página operada por Luciano (Afiliado Independente)</p>
    ${bodyHtml}
    <p><a class="btn" href="/">Voltar para o Agency Machine Studio</a></p>
  </main>
</body>
</html>`;
}

function createServer() {
  return http.createServer(async (req, res) => {
    setSecurityHeaders(res);
    const reqUrl = (req.url || '/').split('?')[0];
    const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'local';

    if (reqUrl.startsWith('/api/') && isRateLimited(String(clientIp))) {
      res.writeHead(429, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Muitas requisições. Aguarde um momento.' }));
      return;
    }

    if (req.method === 'GET' && reqUrl === '/api/health') {
      const payload = {
        status: 'ok',
        app: APP_NAME,
        version: APP_VERSION,
        node_version: process.version,
        platform: process.platform,
        uptime_seconds: Math.floor(process.uptime()),
        timestamp: new Date().toISOString(),
        security: {
          rate_limiting: 'active',
          owasp_hardened: true,
        },
        features: {
          agents_count: 15,
          interactive_simulator: true,
          savings_calculator: true,
          affiliate_disclosure: true,
          cloud_ready_24_7: true,
        },
      };
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(payload));
      return;
    }

    if (req.method === 'POST' && reqUrl === '/api/chat') {
      try {
        const body = await readJsonBody(req);
        const message = typeof body.message === 'string' ? body.message.slice(0, 500) : '';
        const agentId = typeof body.agentId === 'string' ? body.agentId.slice(0, 40) : 'arquiteto';
        if (!message.trim()) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ error: 'Mensagem vazia.' }));
          return;
        }
        const result = buildDemoReply(message, agentId);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(result));
      } catch (err) {
        const code = err.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400;
        res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Requisição inválida.' }));
      }
      return;
    }

    if (req.method === 'GET' && reqUrl === '/termos') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(
        legalHtml(
          'Termos de Uso e Transparência',
          `<h2>1. Objeto e Divulgação como Afiliado Independente</h2>
           <p>Esta aplicação demonstrativa ("Agency Machine Studio") é operada por <strong>Luciano</strong> na qualidade de <strong>afiliado independente</strong> do produto Agency Machine (Orayon). Os links de contratação direcionam para a página oficial via Hotmart com rastreamento de afiliado.</p>
           <h2>2. Requisitos Técnicos e Custos de Terceiros</h2>
           <p>O funcionamento do Agency Machine exige computador (Windows ou Mac), acesso à internet, conta gratuita no GitHub e assinatura paga do <strong>Claude (Pro ou Max)</strong> contratada separadamente junto à Anthropic. O Agency Machine e a Orayon não são afiliados à Anthropic.</p>
           <h2>3. Classificação Indicativa e Menores de Idade</h2>
           <p>Conteúdo recomendado para maiores de 16 anos. Compras, contratações e assinaturas destinam-se exclusivamente a maiores de 18 anos ou assistidos por seus representantes legais, conforme o Código Civil e o ECA.</p>
           <h2>4. Aviso Ético e Limitação de Responsabilidade</h2>
           <p>Ferramentas de produtividade e inteligência artificial não substituem aconselhamento jurídico, contábil, financeiro, médico ou psicológico profissional. Os resultados dependem da execução e aprovação humana do usuário ("Você decide, a máquina faz, você aprova").</p>`
        )
      );
      return;
    }

    if (req.method === 'GET' && reqUrl === '/privacidade') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(
        legalHtml(
          'Política de Privacidade (LGPD)',
          `<h2>1. Conformidade com a LGPD (Lei nº 13.709/2018)</h2>
           <p>Respeitamos os princípios de finalidade, adequação, necessidade e transparência previstos no Art. 6º da LGPD. Esta página interativa não armazena dados pessoais sensíveis em banco de dados próprio.</p>
           <h2>2. Dados de Simulação e Armazenamento Local</h2>
           <p>As preferências de tema (claro/escuro) e interações no simulador ficam restritas à sessão do navegador do visitante. Nenhuma mensagem enviada no chat demonstrativo é compartilhada com terceiros.</p>
           <h2>3. Proteção de Crianças e Adolescentes (Art. 14 da LGPD)</h2>
           <p>Não coletamos intencionalmente dados de menores de 18 anos. Caso um responsável identifique qualquer envio indevido, poderá solicitar remoção imediata.</p>
           <h2>4. Links Externos e Checkout</h2>
           <p>Ao clicar nos botões de contratação, o usuário é redirecionado ao ambiente oficial da plataforma Hotmart, sujeito às políticas de privacidade e termos próprios daquela plataforma.</p>`
        )
      );
      return;
    }

    if (req.method === 'GET' && reqUrl === '/favicon.ico') {
      res.writeHead(204);
      res.end();
      return;
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Método não permitido.' }));
      return;
    }

    const targetPath = reqUrl === '/' ? 'index.html' : reqUrl;
    let filePath = resolveStaticFile(targetPath);

    // SPA fallback to index.html for unknown non-file routes
    if (!filePath && !path.extname(targetPath)) {
      filePath = resolveStaticFile('index.html');
    }

    if (!filePath) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 - Arquivo não encontrado');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(filePath).pipe(res);
  });
}

if (require.main === module) {
  const server = createServer();
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`${APP_NAME} v${APP_VERSION} rodando em http://0.0.0.0:${PORT}`);
  });
}

module.exports = { createServer, buildDemoReply };

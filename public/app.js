(() => {
  const AFFILIATE_SALES = 'https://go.hotmart.com/M108746757J';
  const AFFILIATE_CHECKOUT = 'https://go.hotmart.com/M108746757J?dp=1';

  const AGENTS = [
    {
      id: 'arquiteto',
      icon: '🏛️',
      name: 'Arquiteto',
      avatar: 'AQ',
      role: 'Arquiteto · Guardião do Cofre',
      caps: ['Ficha-DNA', 'Triagem 2 Vias', 'Isolamento', 'Portões'],
      prompt:
        'Você é o Arquiteto do Cofre. Antes de qualquer entrega, leia Ficha-DNA.md, Metas.md e Erros-Corrigidos.md. Nunca misture projetos nem gaste orçamento sem aprovação explícita no Portão do Dono.',
      tools: ['Ficha-DNA.md', 'fila.py', 'Portão do Dono', 'git-backup'],
      context: {
        'Cofre': 'Luciano-Afiliado',
        'Memória': 'DNA + COP carregados',
        'Regra de Ouro': 'Agente + Entregável',
        'Aprovação': 'Humana obrigatória',
      },
      perf: { tempo: '1.8s', custo: 'R$ 0,00', acoes: '4 tools', nota: '100/100' },
      messages: [
        { from: 'user', text: 'Arquiteto, abre a campanha do novo produto sem misturar com os outros projetos.', time: '18:40' },
        { from: 'agent', text: 'Projeto isolado em 02-Projetos/Oferta-Nova! Ficha-DNA herdada, pasta de mídia separada e Oráculo pronto. Quer começar pelo Espião 80/20?', time: '18:40' },
      ],
      steps: [
        { icon: '📂', title: 'Ler Ficha-DNA & Marca', sub: 'Carrega tom de voz, público e provas reais', tool: 'dna.load' },
        { icon: '🧭', title: 'Triagem de Projeto', sub: 'Isola pasta no Cofre e pasta externa de mídia', tool: 'workspace.init' },
        { icon: '🛡️', title: 'Checar Erros Corrigidos', sub: 'Aplica lições anteriores para não repetir falhas', tool: 'rules.guard' },
        { icon: '🚦', title: 'Portão do Dono', sub: 'Aguarda seu OK antes de publicar ou gastar', tool: 'gate.human' },
      ],
      logs: [
        '[18:40:01] dna.load → Ficha-DNA.md (13 blocos OK)',
        '[18:40:02] workspace.init → pasta isolada criada',
        '[18:40:03] rules.guard → 0 conflitos encontrados',
        '[18:40:04] gate.human → pronto para aprovação',
      ],
    },
    {
      id: 'espiao',
      icon: '🕵️',
      name: 'Espião 80/20',
      avatar: 'ES',
      role: 'Espião · Inteligência de Mercado',
      caps: ['8 Missões', 'Matriz', 'Objeções Reais', 'Hooks'],
      prompt:
        'Execute as 8 missões de inteligência (Público, Concorrentes, Referências, Tendências) aplicando a regra 80/20. Registre apenas evidências verificáveis em 2-Inteligencia/.',
      tools: ['8-Missoes', 'Matriz-Concorrentes', 'Provas-e-Objecoes.md'],
      context: {
        'Alvo': 'Público & Concorrentes',
        'Método': '8 Missões + Matriz',
        'Regra': '80/20 evidências reais',
        'Saída': '2-Inteligencia/',
      },
      perf: { tempo: '3.2s', custo: 'R$ 0,00', acoes: '6 tools', nota: '98/100' },
      messages: [
        { from: 'user', text: 'Espião, mapeia as 4 principais objeções de quem usa ChatGPT solto.', time: '18:41' },
        { from: 'agent', text: 'Mapeado! As top objeções são: 1) Amnésia do chat, 2) Texto com cara de IA, 3) Muitas assinaturas em dólar, 4) Medo de ser técnico. Já salvei em Provas-e-Objecoes.md.', time: '18:41' },
      ],
      steps: [
        { icon: '🔍', title: 'Varredura de Dores & Desejos', sub: 'Extrai linguagem real dos comentários', tool: 'spy.audience' },
        { icon: '📊', title: 'Matriz de Concorrentes', sub: 'Compara promessas, preços e ângulos', tool: 'spy.matrix' },
        { icon: '🎣', title: 'Banco de Hooks Validados', sub: 'Seleciona ganchos 9:16 de alta retenção', tool: '03-Validados' },
        { icon: '📝', title: 'Atualizar Dossiê', sub: 'Abastece Copy e Criação sem achismo', tool: 'cop.feed' },
      ],
      logs: [
        '[18:41:02] spy.audience → 4 objeções centrais extraídas',
        '[18:41:04] spy.matrix → 6 concorrentes comparados',
        '[18:41:05] 03-Validados → referência P-PsPAHfEW0 indexada',
        '[18:41:06] cop.feed → dossiê pronto para Copy-Oferta',
      ],
    },
    {
      id: 'copy-oferta',
      icon: '✍️',
      name: 'Copy Oferta',
      avatar: 'CO',
      role: 'Copywriter · Oferta & Páginas',
      caps: ['Ficha-COP', 'Big Idea', 'One Belief', 'Página de Vendas'],
      prompt:
        'Redija a Ficha-COP herdando 100% da Ficha-DNA e das provas reais. Nunca invente depoimentos ou promessas fora das evidências verificadas.',
      tools: ['COP.md', 'Ficha-DNA.md', 'Provas-e-Objecoes.md'],
      context: {
        'Base': 'Ficha-DNA + Espião',
        'Foco': 'Big Idea & One Belief',
        'Transparência': 'Claude Pro+ declarado',
        'Status': 'Pronto para Revisão',
      },
      perf: { tempo: '2.4s', custo: 'R$ 0,00', acoes: '5 tools', nota: '99/100' },
      messages: [
        { from: 'user', text: 'Copy Oferta, escreve a Big Idea da página sem prometer dinheiro fácil.', time: '18:42' },
        { from: 'agent', text: '"Enquanto todo mundo vende prompt solto, você instala 15 especialistas no seu computador com memória da sua marca e decisão humana em cada entrega."', time: '18:42' },
      ],
      steps: [
        { icon: '🧬', title: 'Herdar Ficha-DNA', sub: 'Garante consistência total com a marca', tool: 'dna.inherit' },
        { icon: '💡', title: 'Definir Big Idea & One Belief', sub: 'Constrói tese única contra o inimigo', tool: 'cop.thesis' },
        { icon: '🛡️', title: 'Quebrar Objeções com Provas', sub: 'Inclui requisitos reais e suporte 24h', tool: 'cop.proofs' },
        { icon: '✅', title: 'Enviar para Revisora', sub: 'Valida ética, clareza e CTA oficial', tool: 'review.queue' },
      ],
      logs: [
        '[18:42:01] dna.inherit → tom humano e direto aplicado',
        '[18:42:02] cop.thesis → Big Idea gerada',
        '[18:42:03] cop.proofs → transparência Claude Pro+ inserida',
        '[18:42:04] review.queue → enviado para Revisora',
      ],
    },
    {
      id: 'copy-conteudo',
      icon: '🎬',
      name: 'Copy Conteúdo',
      avatar: 'CC',
      role: 'Roteirista · Reels, Shorts & TikTok',
      caps: ['Roteiro 9:16', 'Hook 3s', 'Retenção', 'CTA Direct'],
      prompt:
        'Crie roteiros verticais 9:16 respeitando a voz natural do Luciano, gancho nos primeiros 3 segundos e CTA claro para comentário + Direct com UTM.',
      tools: ['Angulos.md', 'Funil.md', 'Roteiro-9x16'],
      context: {
        'Formato': 'Vertical 9:16',
        'Gancho': 'Primeiros 3 segundos',
        'CTA': 'Comenta AGÊNCIA',
        'Duração': '~60–75s',
      },
      perf: { tempo: '2.1s', custo: 'R$ 0,00', acoes: '4 tools', nota: '97/100' },
      messages: [
        { from: 'user', text: 'Gera um roteiro curto mostrando os bastidores reais do Cofre.', time: '18:43' },
        { from: 'agent', text: 'Roteiro pronto! Hook: "Quem faz tudo isso aqui dentro?" -> Mostra as 15 pastas de agentes -> Prova do projeto no ar -> CTA: "Comenta AGÊNCIA".', time: '18:43' },
      ],
      steps: [
        { icon: '🎯', title: 'Selecionar Ângulo Validado', sub: 'Bastidores Reais + Quebra de Crença', tool: 'angles.pick' },
        { icon: '⚡', title: 'Escrever Hook de 3 Segundos', sub: 'Pergunta direta com quebra de padrão', tool: 'hook.build' },
        { icon: '🗣️', title: 'Adaptar para Fala Natural', sub: 'Zero jargão robótico, 100% voz do dono', tool: 'voice.fit' },
        { icon: '📩', title: 'Conectar CTA ao Funil', sub: 'Comentário -> Direct automatizado + UTM', tool: 'funnel.link' },
      ],
      logs: [
        '[18:43:01] angles.pick → Bastidores Reais do Cofre',
        '[18:43:02] hook.build → retenção estimada alta',
        '[18:43:03] voice.fit → 148 palavras (~68s)',
        '[18:43:04] funnel.link → CTA AGÊNCIA acoplado',
      ],
    },
    {
      id: 'video',
      icon: '🎞️',
      name: 'Edit Machine',
      avatar: 'EM',
      role: 'Criação & Vídeo · ~3.000 Ativos',
      caps: ['H.264 9:16', 'Cortes', 'Legendas', 'Trilha CC0'],
      prompt:
        'Edite vídeos no padrão universal de redes sociais (H.264 Main L4.0, yuv420p, AAC 44.1 kHz estéreo, +faststart) usando voz e fotos reais do Luciano.',
      tools: ['Edit-Machine', 'ffmpeg', 'Legendas-SRT', 'Banco-CC0'],
      context: {
        'Codec': 'H.264 + yuv420p',
        'Áudio': 'AAC 44.1kHz estéreo',
        'Ativos': '~3.000 no Edit Machine',
        'Custo B-Roll': 'R$ 0,00 (CC0)',
      },
      perf: { tempo: '4.5s', custo: 'R$ 0,00', acoes: '5 tools', nota: '100/100' },
      messages: [
        { from: 'user', text: 'Monta o vídeo piloto 9:16 com minha voz gravada e telas do sistema.', time: '18:44' },
        { from: 'agent', text: 'Renderizado! Pausas cortadas, legendas dinâmicas aplicadas, trilha CC0 mixada e exportado em H.264 +faststart (76.6s · Nota 100/100).', time: '18:44' },
      ],
      steps: [
        { icon: '🎙️', title: 'Limpar Áudio & Cortar Pausas', sub: 'Mantém 100% a voz real gravada', tool: 'audio.clean' },
        { icon: '🖥️', title: 'Sincronizar Telas & Motion', sub: 'Usa ativos do Edit Machine (~3.000 itens)', tool: 'edit.machine' },
        { icon: '💬', title: 'Gerar Legendas Dinâmicas', sub: 'Contraste alto para Reels, Shorts e TikTok', tool: 'subs.burn' },
        { icon: '📦', title: 'Exportar Padrão Universal', sub: 'H.264 Main L4.0 + faststart verificado', tool: 'ffmpeg.export' },
      ],
      logs: [
        '[18:44:01] audio.clean → 14 pausas removidas',
        '[18:44:03] edit.machine → 9 cenas aplicadas',
        '[18:44:05] subs.burn → legenda sincronizada',
        '[18:44:06] ffmpeg.export → video-v001.mp4 (100/100)',
      ],
    },
    {
      id: 'social',
      icon: '📱',
      name: 'Social Media',
      avatar: 'SM',
      role: 'Distribuição · 3 Canais Orgânicos',
      caps: ['Reels', 'Shorts', 'TikTok', 'Carrossel 4:5'],
      prompt:
        'Prepare legendas, títulos, hashtags e respostas de Direct personalizadas por canal (Instagram, YouTube Shorts, TikTok) com UTM rastreada.',
      tools: ['Links.md', 'UTM-Builder', 'Calendario-Editorial'],
      context: {
        'Canais': 'Reels · Shorts · TikTok',
        'Cadência': '2–3 peças/semana',
        'Rastreio': 'UTM por canal',
        'Meta': '30 comentários AGÊNCIA',
      },
      perf: { tempo: '1.6s', custo: 'R$ 0,00', acoes: '3 tools', nota: '98/100' },
      messages: [
        { from: 'user', text: 'Prepara as legendas e os links UTM para postar o v001 nos 3 canais.', time: '18:45' },
        { from: 'agent', text: 'Pronto! Legenda nativa para Reels (com gatilho AGÊNCIA), título SEO para Shorts e descrição curta para TikTok — cada um com sua UTM exclusiva.', time: '18:45' },
      ],
      steps: [
        { icon: '🔗', title: 'Gerar UTMs por Canal', sub: 'Separa cliques de Reels, Shorts e TikTok', tool: 'utm.build' },
        { icon: '📝', title: 'Adaptar Copy por Plataforma', sub: 'Respeita limites e algoritmo de cada rede', tool: 'social.copy' },
        { icon: '💬', title: 'Script de Direct Automático', sub: 'Entrega link oficial + aviso transparente', tool: 'dm.script' },
        { icon: '📅', title: 'Registrar em 5-Resultados', sub: 'Pronto para medir retenção e cliques', tool: 'results.log' },
      ],
      logs: [
        '[18:45:01] utm.build → 3 links rastreados gerados',
        '[18:45:02] social.copy → Reels + Shorts + TikTok OK',
        '[18:45:03] dm.script → resposta com transparência pronta',
        '[18:45:04] results.log → aguardando publicação',
      ],
    },
    {
      id: 'trafego',
      icon: '📈',
      name: 'Tráfego 114',
      avatar: 'TR',
      role: 'Gestor de Tráfego · Padrão 114',
      caps: ['Meta Ads', 'Estrutura 114', 'Advantage+', 'Pixel & UTM'],
      prompt:
        'Estruture campanhas Meta Ads no padrão 114 Advantage+ respeitando o teto de orçamento aprovado pelo dono. Nunca ative campanha sem aprovação.',
      tools: ['Meta-114', 'Pixel-Events', 'Budget-Guard'],
      context: {
        'Estrutura': '1 Camp · 1 Conj · 4 Anúncios',
        'Otimização': 'Advantage+',
        'Orçamento': 'Teto travado pelo dono',
        'Status': 'Pronto para escala',
      },
      perf: { tempo: '2.0s', custo: 'R$ 0,00', acoes: '4 tools', nota: '97/100' },
      messages: [
        { from: 'user', text: 'Quando eu liberar tráfego pago, como você organiza a campanha?', time: '18:46' },
        { from: 'agent', text: 'Subo no padrão 114 Advantage+: 1 campanha, 1 conjunto aberto, 4 criativos testando ângulos diferentes — só entra no ar após você aprovar o orçamento.', time: '18:46' },
      ],
      steps: [
        { icon: '🧱', title: 'Montar Estrutura 114', sub: '1 Campanha · 1 Conjunto · 4 Criativos', tool: 'meta.114' },
        { icon: '🎯', title: 'Validar Pixel & InitiateCheckout', sub: 'Confirma disparo de eventos na página', tool: 'pixel.check' },
        { icon: '💰', title: 'Travar Teto Diário', sub: 'Bloqueio estrito contra gasto não aprovado', tool: 'budget.lock' },
        { icon: '🚦', title: 'Aguardar OK do Dono', sub: 'Campanha criada em rascunho pausado', tool: 'gate.spend' },
      ],
      logs: [
        '[18:46:01] meta.114 → 4 variações de anúncio alocadas',
        '[18:46:02] pixel.check → evento InitiateCheckout ativo',
        '[18:46:03] budget.lock → teto validado',
        '[18:46:04] gate.spend → pausada aguardando OK',
      ],
    },
    {
      id: 'oraculo',
      icon: '🔮',
      name: 'Oráculo',
      avatar: 'OR',
      role: 'Analista · Métricas & Loop',
      caps: ['Leitura Semanal', 'CTR & CPA', 'Retenção', 'Aprendizados'],
      prompt:
        'Leia os números reais de 5-Resultados/ e transforme em decisões práticas para a próxima rodada do Espião e da Copy.',
      tools: ['5-Resultados/', '03-Validados/', 'Relatorio-Semanal'],
      context: {
        'Frequência': 'Leitura semanal',
        'Métricas': 'Retenção, CTR, Directs',
        'Loop': 'Alimenta 03-Validados/',
        'Foco': 'Decisão baseada em dados',
      },
      perf: { tempo: '1.9s', custo: 'R$ 0,00', acoes: '3 tools', nota: '98/100' },
      messages: [
        { from: 'user', text: 'Oráculo, o que medimos na primeira semana no ar?', time: '18:47' },
        { from: 'agent', text: 'Medimos retenção nos 3s iniciais, comentários com AGÊNCIA, cliques por UTM e taxa de resposta no Direct. O que vencer vira padrão em 03-Validados/.', time: '18:47' },
      ],
      steps: [
        { icon: '📥', title: 'Coletar Métricas por UTM', sub: 'Consolida Reels, Shorts e TikTok', tool: 'metrics.pull' },
        { icon: '🔎', title: 'Identificar Gargalo do Funil', sub: 'Hook vs Retenção vs Clique no Checkout', tool: 'funnel.audit' },
        { icon: '🏆', title: 'Promover Vencedores', sub: 'Salva ângulos campeões em 03-Validados/', tool: 'winners.save' },
        { icon: '🔁', title: 'Gerar Próximo Sprint', sub: 'Recomenda ajustes objetivos para a semana', tool: 'sprint.next' },
      ],
      logs: [
        '[18:47:01] metrics.pull → UTMs consolidadas',
        '[18:47:02] funnel.audit → gargalo mapeado',
        '[18:47:03] winners.save → histórico atualizado',
        '[18:47:04] sprint.next → plano da semana gerado',
      ],
    },
    {
      id: 'revisora',
      icon: '🧐',
      name: 'Revisora',
      avatar: 'RV',
      role: 'Controle de Qualidade · Portão',
      caps: ['Checklist Factual', 'Zero Promessa Falsa', 'LGPD', 'Nota 0–100'],
      prompt:
        'Audite toda peça antes de chegar ao dono. Verifique aderência à Ficha-DNA, provas reais, transparência de afiliado e ausência de erros.',
      tools: ['Checklist-QA', 'nota.json', 'Regra-Transparencia'],
      context: {
        'Critério': 'Factualidade 100%',
        'Compliance': 'Afiliado + Claude Pro+',
        'Nota Mínima': '90/100',
        'Veredito': 'Aprovado para o Dono',
      },
      perf: { tempo: '1.5s', custo: 'R$ 0,00', acoes: '4 tools', nota: '100/100' },
      messages: [
        { from: 'user', text: 'Revisora, confere se a página tem todas as divulgações obrigatórias.', time: '18:48' },
        { from: 'agent', text: 'Conferido! Aviso de afiliado independente, exigência de Claude Pro/Max à parte, /termos, /privacidade LGPD e classificação 16+/18+ presentes. Nota 100/100.', time: '18:48' },
      ],
      steps: [
        { icon: '📋', title: 'Checar Factualidade & Provas', sub: 'Garante que nenhum número foi inventado', tool: 'qa.facts' },
        { icon: '⚖️', title: 'Validar Avisos Legais & LGPD', sub: 'Confere afiliado, Claude Pro+ e faixa etária', tool: 'qa.legal' },
        { icon: '🔗', title: 'Testar Links & UTMs', sub: 'Valida destino Hotmart e /api/health', tool: 'qa.links' },
        { icon: '🏅', title: 'Emitir Nota Final', sub: 'Libera entrega para aprovação do dono', tool: 'qa.score' },
      ],
      logs: [
        '[18:48:01] qa.facts → 100% aderente ao COP',
        '[18:48:02] qa.legal → LGPD + Afiliado OK',
        '[18:48:03] qa.links → Hotmart + /api/health 200 OK',
        '[18:48:04] qa.score → 100/100 APROVADO',
      ],
    },
    {
      id: 'orquestrador',
      icon: '🎼',
      name: 'Orquestrador 2.0',
      avatar: 'OQ',
      role: 'Maestro · Fila & Rodadas',
      caps: ['13+ Templates', 'Fila Única', 'Rodadas Paralelas', 'Portão'],
      prompt:
        'Coordene a fila do Orquestrador 2.0 (fila.py), distribua tarefas entre os 14 especialistas sem colisão e consolide tudo para aprovação única do dono.',
      tools: ['fila.py', 'ponte.py', 'maestro.md', 'Regra-Duas-Vias'],
      context: {
        'Versão': 'Orquestrador 2.0',
        'Modo': 'Rodadas em lote',
        'Fila': 'fila.py (via única)',
        'Controle': 'aguarda-dono',
      },
      perf: { tempo: '2.8s', custo: 'R$ 0,00', acoes: '7 tools', nota: '100/100' },
      messages: [
        { from: 'user', text: 'Orquestrador, organiza a rodada completa de lançamento em paralelo.', time: '18:49' },
        { from: 'agent', text: 'Rodada aberta! Estratégia aprovada -> Copy, Vídeo e Página executados em lote -> Revisora deu 100/100 -> Tudo consolidado em aguarda-dono para seu OK final.', time: '18:49' },
      ],
      steps: [
        { icon: '🗂️', title: 'Abrir Rodada na Fila', sub: 'Registra meta e escopo sem duplicar trabalho', tool: 'fila.py' },
        { icon: '⚙️', title: 'Executar Especialistas em Lote', sub: 'Copy, Criação e Dev trabalham sobre o mesmo mapa', tool: 'batch.run' },
        { icon: '🧐', title: 'Revisão Automática Cruzada', sub: 'Revisora valida todas as entregas do lote', tool: 'revisor.gate' },
        { icon: '👑', title: 'Entregar em aguarda-dono', sub: 'Você aprova em 1 clique antes de ir ao ar', tool: 'aguarda.dono' },
      ],
      logs: [
        '[18:49:01] fila.py → rodada R-04 iniciada',
        '[18:49:03] batch.run → 3 entregáveis produzidos',
        '[18:49:05] revisor.gate → nota média 99/100',
        '[18:49:06] aguarda.dono → pronto para decisão',
      ],
    },
  ];

  const TIERS = [
    { id: 'essencial', name: 'Essencial', pieces: 8, hoursSaved: 28 },
    { id: 'crescimento', name: 'Crescimento', pieces: 16, hoursSaved: 52 },
    { id: 'agencia', name: 'Escala Agência', pieces: 30, hoursSaved: 95 },
  ];

  const ADDONS = [
    { id: 'copy', name: 'Copywriter / Roteirista', cost: 1200 },
    { id: 'editor', name: 'Editor de Vídeo Reels 9:16', cost: 1400 },
    { id: 'design', name: 'Social Media & Carrosséis', cost: 900 },
    { id: 'lp', name: 'Páginas de Vendas / Dev', cost: 1100 },
    { id: 'tools', name: 'Stack de SaaS em Dólar', cost: 450 },
    { id: 'spy', name: 'Pesquisa & Inteligência', cost: 650 },
  ];

  // State
  let selectedAgentIdx = 0;
  let mode = 'cofre'; // 'cofre' | 'orquestrador'
  let playing = true;
  let speed = 1;
  let soundOn = false;
  let activeStep = 0;
  let timerId = null;

  let simProjects = 3;
  let simTier = 'crescimento';
  let selectedAddons = new Set(['copy', 'editor', 'tools']);

  // Elements
  const agentStrip = document.getElementById('agentStrip');
  const phoneAvatar = document.getElementById('phoneAvatar');
  const phoneTitle = document.getElementById('phoneTitle');
  const phoneSubtitle = document.getElementById('phoneSubtitle');
  const phoneModeTag = document.getElementById('phoneModeTag');
  const phoneChat = document.getElementById('phoneChat');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const pipelineStatus = document.getElementById('pipelineStatus');
  const capTags = document.getElementById('capTags');
  const pipelineList = document.getElementById('pipelineList');
  const contextList = document.getElementById('contextList');
  const perfGrid = document.getElementById('perfGrid');
  const logBox = document.getElementById('logBox');
  const logModeTag = document.getElementById('logModeTag');

  // Sound helper (Web Audio API, no external files)
  function beep(freq = 540) {
    if (!soundOn || typeof window.AudioContext === 'undefined') return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.value = 0.03;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.06);
    } catch {}
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2600);
  }

  // UTM Passthrough
  function buildAffiliateUrl(base) {
    const qs = window.location.search;
    if (!qs) return base;
    const sep = base.includes('?') ? '&' : '?';
    return base + sep + qs.replace(/^\?/, '');
  }

  function applyAffiliateLinks() {
    const salesUrl = buildAffiliateUrl(AFFILIATE_SALES);
    const checkoutUrl = buildAffiliateUrl(AFFILIATE_CHECKOUT);
    const simBtn = document.getElementById('simCheckoutBtn');
    const dSales = document.getElementById('drawerSalesLink');
    const dCheckout = document.getElementById('drawerCheckoutLink');
    if (simBtn) simBtn.href = salesUrl;
    if (dSales) dSales.href = salesUrl;
    if (dCheckout) dCheckout.href = checkoutUrl;
  }

  // Render Agent Strip
  function renderAgentStrip() {
    agentStrip.innerHTML = AGENTS.map(
      (a, idx) => `
      <button type="button" class="agent-pill ${idx === selectedAgentIdx ? 'active' : ''}" data-idx="${idx}">
        <span>${a.icon}</span>
        <span>${a.name}</span>
      </button>`
    ).join('');
  }

  function renderStudio() {
    const agent = AGENTS[selectedAgentIdx];
    phoneAvatar.textContent = agent.avatar;
    phoneTitle.textContent = `${agent.name} · Agency Machine`;
    phoneSubtitle.textContent = agent.role;
    phoneModeTag.textContent = mode === 'cofre' ? 'CLAUDE CODE' : 'ORQUESTRADOR';
    logModeTag.textContent = `[${mode}]`;

    // Messages
    phoneChat.innerHTML = agent.messages
      .map(
        (m) => `
      <div class="msg ${m.from}">
        <div>${m.text}</div>
        <span class="msg-time">${m.time}</span>
      </div>`
      )
      .join('');

    // Caps
    capTags.innerHTML = agent.caps.map((c) => `<span class="cap-tag">${c}</span>`).join('');

    // Pipeline
    const allDone = activeStep >= agent.steps.length;
    pipelineStatus.textContent = allDone ? 'Concluído' : 'Executando';
    pipelineStatus.classList.toggle('done', allDone);

    pipelineList.innerHTML = agent.steps
      .map((s, idx) => {
        const cls = idx < activeStep ? 'done' : idx === activeStep ? 'active' : '';
        return `
        <div class="pipe-node ${cls}">
          <div class="pipe-left">
            <div class="pipe-icon">${s.icon}</div>
            <div>
              <div class="pipe-title">${s.title}</div>
              <div class="pipe-sub">${s.sub}</div>
            </div>
          </div>
          <span class="pipe-tool">${s.tool}</span>
        </div>`;
      })
      .join('');

    // Context
    contextList.innerHTML = Object.entries(agent.context)
      .map(([k, v]) => `<div class="kv-row"><dt>${k}</dt><dd>${v}</dd></div>`)
      .join('');

    // Perf
    perfGrid.innerHTML = `
      <div class="kpi-cell"><span>Tempo</span><strong>${agent.perf.tempo}</strong></div>
      <div class="kpi-cell"><span>Custo Extra</span><strong>${agent.perf.custo}</strong></div>
      <div class="kpi-cell"><span>Ferramentas</span><strong>${agent.perf.acoes}</strong></div>
      <div class="kpi-cell"><span>Nota Revisora</span><strong>${agent.perf.nota}</strong></div>
    `;

    // Logs
    const visibleLogs = agent.logs.slice(0, Math.min(agent.logs.length, activeStep + 1));
    logBox.innerHTML = visibleLogs
      .map((line, i) => `<div class="log-line ${i < activeStep ? 'ok' : 'proc'}">${line}</div>`)
      .join('');

    // Prompt drawer content
    document.getElementById('promptDrawerTitle').textContent = `Prompt · ${agent.name}`;
    document.getElementById('promptTextarea').value = agent.prompt;
    document.getElementById('promptToolsList').innerHTML = agent.tools
      .map((t) => `<span class="cap-tag">${t}</span>`)
      .join('');
  }

  function scheduleTick() {
    clearTimeout(timerId);
    if (!playing) return;
    const delay = speed === 1 ? 1400 : 700;
    timerId = setTimeout(() => {
      const agent = AGENTS[selectedAgentIdx];
      if (activeStep < agent.steps.length) {
        activeStep += 1;
        beep(activeStep === agent.steps.length ? 720 : 520);
        renderStudio();
        scheduleTick();
      }
    }, delay);
  }

  function selectAgent(idx) {
    selectedAgentIdx = idx;
    activeStep = 0;
    renderAgentStrip();
    renderStudio();
    scheduleTick();
  }

  // Live Interactive Chat -> /api/chat
  chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    chatInput.value = '';

    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    phoneChat.insertAdjacentHTML(
      'beforeend',
      `<div class="msg user"><div>${escapeHtml(text)}</div><span class="msg-time">${hhmm}</span></div>`
    );
    phoneChat.scrollTop = phoneChat.scrollHeight;

    try {
      const agent = AGENTS[selectedAgentIdx];
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, agentId: agent.id }),
      });
      const data = await res.json();
      const reply = data.reply || 'Comando registrado no Cofre.';
      phoneChat.insertAdjacentHTML(
        'beforeend',
        `<div class="msg agent"><div>${escapeHtml(reply)}</div><span class="msg-time">${hhmm}</span></div>`
      );
      phoneChat.scrollTop = phoneChat.scrollHeight;

      if (data.contextUpdates) {
        Object.entries(data.contextUpdates).forEach(([k, v]) => {
          agent.context[k] = v;
        });
        contextList.innerHTML = Object.entries(agent.context)
          .map(([k, v]) => `<div class="kv-row"><dt>${k}</dt><dd>${escapeHtml(String(v))}</dd></div>`)
          .join('');
      }
      logBox.insertAdjacentHTML(
        'beforeend',
        `<div class="log-line ok">[${hhmm}:00] ${escapeHtml(data.intent || 'chat.reply')} (${data.confidence || 0.96})</div>`
      );
      logBox.scrollTop = logBox.scrollHeight;
      beep(660);
    } catch {
      showToast('Erro de conexão com o servidor.');
    }
  });

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // Simulator Calculations
  function formatBRL(val) {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  }

  function getSimData() {
    const tier = TIERS.find((t) => t.id === simTier) || TIERS[1];
    let addonsMonthly = 0;
    ADDONS.forEach((a) => {
      if (selectedAddons.has(a.id)) addonsMonthly += a.cost;
    });
    const traditionalMonthly = Math.round(addonsMonthly * (0.7 + simProjects * 0.12));
    // Agency Machine (~R$ 39,70/mês) + Claude Pro (~R$ 120/mês referência)
    const amMonthly = 160;
    const monthlySavings = Math.max(0, traditionalMonthly - amMonthly);
    const yearSavings = monthlySavings * 12;
    const yearPieces = tier.pieces * simProjects * 12;
    return { traditionalMonthly, amMonthly, monthlySavings, yearSavings, yearPieces };
  }

  function renderSimulator() {
    document.getElementById('projectsVal').textContent = String(simProjects);

    document.getElementById('tierGrid').innerHTML = TIERS.map(
      (t) => `
      <button type="button" class="tier-card ${t.id === simTier ? 'active' : ''}" data-tier="${t.id}">
        <strong>${t.name}</strong>
        <span>${t.pieces} peças/proj.</span>
      </button>`
    ).join('');

    document.getElementById('addonsGrid').innerHTML = ADDONS.map(
      (a) => `
      <label class="addon-item">
        <input type="checkbox" data-addon="${a.id}" ${selectedAddons.has(a.id) ? 'checked' : ''}>
        <span>${a.name} (${formatBRL(a.cost)}/mês)</span>
      </label>`
    ).join('');

    const { traditionalMonthly, amMonthly, monthlySavings, yearSavings, yearPieces } = getSimData();
    document.getElementById('kpiTraditional').textContent = formatBRL(traditionalMonthly);
    document.getElementById('kpiSavings').textContent = formatBRL(monthlySavings);
    document.getElementById('kpiYear').textContent = formatBRL(yearSavings);
    document.getElementById('kpiPieces').textContent = `${yearPieces.toLocaleString('pt-BR')} peças/ano no padrão`;

    const maxAccum = Math.max(1, traditionalMonthly * 12);
    const barsHtml = Array.from({ length: 12 }, (_, idx) => {
      const m = idx + 1;
      const tradH = Math.max(8, Math.round(((traditionalMonthly * m) / maxAccum) * 100));
      const amH = Math.max(6, Math.round(((amMonthly * m) / maxAccum) * 100));
      return `
        <div class="bar-col" title="M${m}: Tradicional ${formatBRL(traditionalMonthly * m)} vs Agency Machine ${formatBRL(amMonthly * m)}">
          <div class="bar-pair">
            <div class="bar-trad" style="height:${tradH}%"></div>
            <div class="bar-am" style="height:${amH}%"></div>
          </div>
          <span class="bar-label">M${m}</span>
        </div>`;
    }).join('');
    document.getElementById('barChart').innerHTML = barsHtml;
  }

  function buildSummaryText() {
    const { traditionalMonthly, amMonthly, monthlySavings, yearSavings, yearPieces } = getSimData();
    return [
      '=== RESUMO · AGENCY MACHINE STUDIO ===',
      `Projetos/Clientes ativos: ${simProjects}/mês`,
      `Custo tradicional estimado: ${formatBRL(traditionalMonthly)}/mês`,
      `Custo Agency Machine + Claude Pro (ref.): ~${formatBRL(amMonthly)}/mês`,
      `Economia mensal estimada: ${formatBRL(monthlySavings)}`,
      `Economia projetada em 12 meses: ${formatBRL(yearSavings)}`,
      `Capacidade estimada: ${yearPieces} peças/ano com memória persistente`,
      `Link oficial (afiliado Luciano): ${buildAffiliateUrl(AFFILIATE_SALES)}`,
    ].join('\n');
  }

  // Drawers
  const backdrop = document.getElementById('drawerBackdrop');
  function openDrawer(id) {
    document.querySelectorAll('.drawer').forEach((d) => {
      d.classList.remove('open');
      d.setAttribute('aria-hidden', 'true');
    });
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    backdrop.hidden = false;
  }

  function closeDrawers() {
    document.querySelectorAll('.drawer').forEach((d) => {
      d.classList.remove('open');
      d.setAttribute('aria-hidden', 'true');
    });
    backdrop.hidden = true;
  }

  // Event Listeners
  agentStrip.addEventListener('click', (e) => {
    const btn = e.target.closest('.agent-pill');
    if (btn) selectAgent(Number(btn.dataset.idx));
  });

  document.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      mode = btn.dataset.mode;
      renderStudio();
    });
  });

  document.getElementById('btnPlayPause').addEventListener('click', (e) => {
    playing = !playing;
    e.target.textContent = playing ? '⏸ Pausar' : '▶ Retomar';
    if (playing) scheduleTick();
  });

  document.getElementById('btnSpeed').addEventListener('click', (e) => {
    speed = speed === 1 ? 2 : 1;
    e.target.textContent = `${speed}×`;
  });

  document.getElementById('btnSound').addEventListener('click', (e) => {
    soundOn = !soundOn;
    e.target.textContent = soundOn ? '🔊 Som ON' : '🔊 Som';
    if (soundOn) beep(600);
  });

  document.getElementById('btnRestart').addEventListener('click', () => {
    activeStep = 0;
    playing = true;
    document.getElementById('btnPlayPause').textContent = '⏸ Pausar';
    renderStudio();
    scheduleTick();
  });

  document.getElementById('btnTheme').addEventListener('click', () => {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
  });

  document.getElementById('btnOpenOffer').addEventListener('click', () => openDrawer('offerDrawer'));
  document.getElementById('btnOpenPrompt').addEventListener('click', () => openDrawer('promptDrawer'));
  backdrop.addEventListener('click', closeDrawers);
  document.querySelectorAll('.close-drawer').forEach((btn) => btn.addEventListener('click', closeDrawers));

  document.getElementById('projectsSlider').addEventListener('input', (e) => {
    simProjects = Number(e.target.value);
    renderSimulator();
  });

  document.getElementById('tierGrid').addEventListener('click', (e) => {
    const card = e.target.closest('.tier-card');
    if (card) {
      simTier = card.dataset.tier;
      renderSimulator();
    }
  });

  document.getElementById('addonsGrid').addEventListener('change', (e) => {
    const cb = e.target.closest('input[data-addon]');
    if (!cb) return;
    if (cb.checked) selectedAddons.add(cb.dataset.addon);
    else selectedAddons.delete(cb.dataset.addon);
    renderSimulator();
  });

  document.getElementById('btnSelectAllAddons').addEventListener('click', () => {
    if (selectedAddons.size === ADDONS.length) selectedAddons.clear();
    else ADDONS.forEach((a) => selectedAddons.add(a.id));
    renderSimulator();
  });

  document.getElementById('btnCopySummary').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      showToast('Resumo copiado para o WhatsApp!');
    } catch {
      showToast('Não foi possível copiar.');
    }
  });

  document.getElementById('btnDownloadTxt').addEventListener('click', () => {
    const blob = new Blob([buildSummaryText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'resumo-agency-machine.txt';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Arquivo .txt baixado!');
  });

  document.getElementById('btnPrint').addEventListener('click', () => window.print());

  // Init
  applyAffiliateLinks();
  renderAgentStrip();
  renderStudio();
  renderSimulator();
  scheduleTick();
})();

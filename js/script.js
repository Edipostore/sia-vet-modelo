/* =============================================
   SIA - Clínica Vet Modelo | Proposta de Melhoria
   JavaScript Principal
   [DADOS FICTÍCIOS - Apenas para demonstração]
   ============================================= */

'use strict';

// ============================================================
// DADOS FICTÍCIOS (LocalStorage com fallback)
// ============================================================
const DEFAULT_DATA = {
  orcamentos: [
    {
      id: 1, tutor: 'Ana Souza', pet: 'Mel (Golden, 4a)', phone: '(11) 99201-3344',
      servico: 'Castração + exames pré-cirúrgicos', valor: 980.00,
      status: 'sem_resposta', enviadoEm: Date.now() - 1000 * 60 * 60 * 26,
      lembretes: 1, historico: [
        { tipo: 'enviado', msg: 'Orçamento enviado via WhatsApp', ts: Date.now() - 1000 * 60 * 60 * 26 },
        { tipo: 'lembrete1', msg: 'Lembrete 1 enviado (24h sem resposta)', ts: Date.now() - 1000 * 60 * 60 * 2 }
      ]
    },
    {
      id: 2, tutor: 'Carlos Lima', pet: 'Thor (Labrador, 2a)', phone: '(11) 98745-2211',
      servico: 'Ultrassonografia abdominal', valor: 420.00,
      status: 'convertido', enviadoEm: Date.now() - 1000 * 60 * 60 * 72,
      lembretes: 1, historico: [
        { tipo: 'enviado', msg: 'Orçamento enviado via WhatsApp', ts: Date.now() - 1000 * 60 * 60 * 72 },
        { tipo: 'lembrete1', msg: 'Lembrete 1 enviado', ts: Date.now() - 1000 * 60 * 60 * 48 },
        { tipo: 'convertido', msg: 'Tutor agendou consulta ✅', ts: Date.now() - 1000 * 60 * 60 * 20 }
      ]
    },
    {
      id: 3, tutor: 'Fernanda Costa', pet: 'Luna (SRD, 1a)', phone: '(11) 97654-8800',
      servico: 'Vacinação V10 + antirrábica', valor: 310.00,
      status: 'sem_resposta', enviadoEm: Date.now() - 1000 * 60 * 60 * 80,
      lembretes: 2, historico: [
        { tipo: 'enviado', msg: 'Orçamento enviado via WhatsApp', ts: Date.now() - 1000 * 60 * 60 * 80 },
        { tipo: 'lembrete1', msg: 'Lembrete 1 enviado (24h)', ts: Date.now() - 1000 * 60 * 60 * 56 },
        { tipo: 'lembrete2', msg: 'Lembrete 2 enviado (72h)', ts: Date.now() - 1000 * 60 * 60 * 8 }
      ]
    },
    {
      id: 4, tutor: 'Roberto Alves', pet: 'Pipoca (Poodle, 6a)', phone: '(11) 96321-7700',
      servico: 'Limpeza dental + extração', valor: 760.00,
      status: 'perdido', enviadoEm: Date.now() - 1000 * 60 * 60 * 24 * 10,
      lembretes: 3, historico: [
        { tipo: 'enviado', msg: 'Orçamento enviado via WhatsApp', ts: Date.now() - 1000 * 60 * 60 * 24 * 10 },
        { tipo: 'lembrete1', msg: 'Lembrete 1 enviado', ts: Date.now() - 1000 * 60 * 60 * 24 * 9 },
        { tipo: 'lembrete2', msg: 'Lembrete 2 enviado', ts: Date.now() - 1000 * 60 * 60 * 24 * 8 },
        { tipo: 'perdido', msg: 'Sem resposta após 7 dias', ts: Date.now() - 1000 * 60 * 60 * 24 * 3 }
      ]
    },
    {
      id: 5, tutor: 'Mariana Neves', pet: 'Zeus (Pitbull, 3a)', phone: '(11) 95500-4433',
      servico: 'Consulta + hemograma completo', valor: 290.00,
      status: 'aguardando', enviadoEm: Date.now() - 1000 * 60 * 60 * 10,
      lembretes: 0, historico: [
        { tipo: 'enviado', msg: 'Orçamento enviado via WhatsApp', ts: Date.now() - 1000 * 60 * 60 * 10 }
      ]
    },
    {
      id: 6, tutor: 'Paulo Ferreira', pet: 'Mia (Siamês, 5a)', phone: '(11) 94100-6655',
      servico: 'Cirurgia ortopédica (joelho)', valor: 2400.00,
      status: 'sem_resposta', enviadoEm: Date.now() - 1000 * 60 * 60 * 30,
      lembretes: 1, historico: [
        { tipo: 'enviado', msg: 'Orçamento enviado via WhatsApp', ts: Date.now() - 1000 * 60 * 60 * 30 },
        { tipo: 'lembrete1', msg: 'Lembrete 1 enviado (24h sem resposta)', ts: Date.now() - 1000 * 60 * 60 * 6 }
      ]
    }
  ],

  consultas: [
    {
      id: 1, tutor: 'Ana Souza', pet: 'Mel (Golden)', phone: '(11) 99201-3344',
      servico: 'Consulta de rotina', data: new Date(Date.now() + 1000 * 60 * 60 * 46).toISOString(),
      status: 'pendente', lembretes: []
    },
    {
      id: 2, tutor: 'Julia Ramos', pet: 'Bolinha (Beagle)', phone: '(11) 98100-2244',
      servico: 'Vacinação V10', data: new Date(Date.now() + 1000 * 60 * 60 * 23).toISOString(),
      status: 'confirmada', lembretes: ['48h', '24h']
    },
    {
      id: 3, tutor: 'Diego Santos', pet: 'Rex (Pastor Alemão)', phone: '(11) 97899-5511',
      servico: 'Retorno pós-cirúrgico', data: new Date(Date.now() + 1000 * 60 * 60 * 1.5).toISOString(),
      status: 'confirmada', lembretes: ['48h', '24h', '2h']
    },
    {
      id: 4, tutor: 'Camila Torres', pet: 'Fifi (Lhasa, 4a)', phone: '(11) 96677-3322',
      servico: 'Consulta dermatológica', data: new Date(Date.now() + 1000 * 60 * 60 * 72).toISOString(),
      status: 'pendente', lembretes: []
    },
    {
      id: 5, tutor: 'Marcos Lima', pet: 'Bob (Dachshund)', phone: '(11) 95500-9988',
      servico: 'Exame de urina + consulta', data: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      status: 'faltou', lembretes: ['48h', '24h']
    }
  ],

  vacinas: [
    {
      pet: 'Mel', especie: '🐕', tutor: 'Ana Souza', phone: '(11) 99201-3344',
      vacinas: [
        { nome: 'V10', vencimento: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5).toISOString(), status: 'proxima' },
        { nome: 'Antirrábica', vencimento: new Date(Date.now() + 1000 * 60 * 60 * 24 * 60).toISOString(), status: 'ok' }
      ]
    },
    {
      pet: 'Thor', especie: '🐕', tutor: 'Carlos Lima', phone: '(11) 98745-2211',
      vacinas: [
        { nome: 'V10', vencimento: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(), status: 'atrasada' },
        { nome: 'Giárdia', vencimento: new Date(Date.now() + 1000 * 60 * 60 * 24 * 25).toISOString(), status: 'proxima' }
      ]
    },
    {
      pet: 'Luna', especie: '🐱', tutor: 'Fernanda Costa', phone: '(11) 97654-8800',
      vacinas: [
        { nome: 'Tríplice Felina', vencimento: new Date(Date.now() - 1000 * 60 * 60 * 24 * 20).toISOString(), status: 'atrasada' },
        { nome: 'FIV/FeLV', vencimento: new Date(Date.now() + 1000 * 60 * 60 * 24 * 90).toISOString(), status: 'ok' }
      ]
    },
    {
      pet: 'Zeus', especie: '🐕', tutor: 'Mariana Neves', phone: '(11) 95500-4433',
      vacinas: [
        { nome: 'V10', vencimento: new Date(Date.now() + 1000 * 60 * 60 * 24 * 12).toISOString(), status: 'proxima' },
        { nome: 'Antirrábica', vencimento: new Date(Date.now() + 1000 * 60 * 60 * 24 * 180).toISOString(), status: 'ok' }
      ]
    },
    {
      pet: 'Pipoca', especie: '🐕', tutor: 'Roberto Alves', phone: '(11) 96321-7700',
      vacinas: [
        { nome: 'V10', vencimento: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(), status: 'atrasada' }
      ]
    }
  ]
};

// ---- LocalStorage helpers ----
function loadData() {
  try {
    const saved = localStorage.getItem('sia_demo_data');
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function saveData(data) {
  try {
    localStorage.setItem('sia_demo_data', JSON.stringify(data));
  } catch (e) {}
}

let appData = loadData();

// ============================================================
// UTILS
// ============================================================
function formatCurrency(val) {
  return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function formatDate(ts) {
  return new Date(ts).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function formatDateShort(ts) {
  return new Date(ts).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function horasDesde(ts) {
  const diff = (Date.now() - ts) / 1000 / 60 / 60;
  if (diff < 1) return `${Math.round(diff * 60)}min atrás`;
  if (diff < 24) return `${Math.round(diff)}h atrás`;
  return `${Math.round(diff / 24)}d atrás`;
}

function horasAte(isoStr) {
  const diff = (new Date(isoStr).getTime() - Date.now()) / 1000 / 60 / 60;
  if (diff < 0) return `${Math.round(Math.abs(diff))}h atrás`;
  if (diff < 1) return `em ${Math.round(diff * 60)}min`;
  if (diff < 24) return `em ${Math.round(diff)}h`;
  return `em ${Math.round(diff / 24)}d`;
}

function getStatusLabel(status) {
  const map = {
    aguardando: 'Aguardando',
    sem_resposta: 'Sem resposta',
    convertido: 'Convertido',
    perdido: 'Perdido',
    confirmada: 'Confirmada',
    pendente: 'Pendente',
    faltou: 'Faltou',
    atrasada: 'Atrasada',
    proxima: 'Próxima',
    ok: 'Em dia'
  };
  return map[status] || status;
}

function getStatusBadge(status) {
  const cls = {
    aguardando: 'badge-sent',
    sem_resposta: 'badge-reminder1',
    convertido: 'badge-converted',
    perdido: 'badge-lost',
    confirmada: 'badge-confirmed',
    pendente: 'badge-pending',
    faltou: 'badge-missed',
    atrasada: 'badge-overdue',
    proxima: 'badge-due-soon',
    ok: 'badge-ok'
  };
  return `<span class="badge ${cls[status] || ''}">${getStatusLabel(status)}</span>`;
}

function showToast(msg, type = 'success') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.3s'; setTimeout(() => toast.remove(), 300); }, 3500);
}

// ============================================================
// NAVEGAÇÃO
// ============================================================
function navigate(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const page = document.getElementById(pageId);
  if (page) page.classList.add('active');

  const navItem = document.querySelector(`[data-page="${pageId}"]`);
  if (navItem) navItem.classList.add('active');

  const titles = {
    'page-overview': 'Visão Geral',
    'page-orcamentos': 'Recuperação de Orçamentos',
    'page-consultas': 'Confirmação de Consultas',
    'page-vacinas': 'Painel Vacinal',
    'page-hoje': 'Hoje'
  };

  document.getElementById('pageTitle').textContent = titles[pageId] || 'SIA';

  // Close mobile sidebar
  document.getElementById('sidebar').classList.remove('open');

  // Render specific page
  if (pageId === 'page-orcamentos') renderOrcamentos();
  if (pageId === 'page-consultas') renderConsultas();
  if (pageId === 'page-vacinas') renderVacinas();
  if (pageId === 'page-overview') renderOverview();
  if (pageId === 'page-hoje') renderHoje();
}

// ============================================================
// PAGE: OVERVIEW
// ============================================================
function renderOverview() {
  const o = appData.orcamentos;
  const c = appData.consultas;
  const v = appData.vacinas;

  const totalOrc = o.reduce((s, x) => s + x.valor, 0);
  const semResposta = o.filter(x => x.status === 'sem_resposta' || x.status === 'aguardando').length;
  const convertidos = o.filter(x => x.status === 'convertido').length;
  const taxaConv = Math.round(convertidos / o.length * 100);

  const vacAtrasadas = v.reduce((s, p) => s + p.vacinas.filter(va => va.status === 'atrasada').length, 0);
  const vacProximas = v.reduce((s, p) => s + p.vacinas.filter(va => va.status === 'proxima').length, 0);

  const faltou = c.filter(x => x.status === 'faltou').length;

  document.getElementById('ov-total-orc').textContent = formatCurrency(totalOrc);
  document.getElementById('ov-sem-resposta').textContent = semResposta;
  document.getElementById('ov-taxa-conv').textContent = taxaConv + '%';
  document.getElementById('ov-vac-atrasadas').textContent = vacAtrasadas;
  document.getElementById('ov-vac-proximas').textContent = vacProximas;
  document.getElementById('ov-faltas').textContent = faltou;

  // Mini chart
  renderOverviewChart();
}

function renderOverviewChart() {
  const ctx = document.getElementById('overviewChart');
  if (!ctx) return;

  if (window._overviewChart) window._overviewChart.destroy();

  window._overviewChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
      datasets: [
        {
          label: 'Orçamentos enviados',
          data: [18, 22, 19, 25, 28, 24],
          backgroundColor: '#93c5fd',
          borderRadius: 4
        },
        {
          label: 'Convertidos',
          data: [7, 9, 8, 11, 13, 10],
          backgroundColor: '#2563eb',
          borderRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { font: { size: 11 }, boxWidth: 12 } } },
      scales: { x: { grid: { display: false } }, y: { grid: { color: '#f3f4f6' } } }
    }
  });
}

// ============================================================
// PAGE: ORÇAMENTOS
// ============================================================
let orcamentoFilter = 'todos';
let orcamentoSearch = '';

function renderOrcamentos() {
  let items = appData.orcamentos;

  if (orcamentoFilter !== 'todos') {
    items = items.filter(o => o.status === orcamentoFilter);
  }

  if (orcamentoSearch) {
    const q = orcamentoSearch.toLowerCase();
    items = items.filter(o => o.tutor.toLowerCase().includes(q) || o.pet.toLowerCase().includes(q) || o.servico.toLowerCase().includes(q));
  }

  const tbody = document.getElementById('orcamentos-tbody');
  if (!tbody) return;

  if (items.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><div class="empty-icon">📋</div><h3>Nenhum orçamento encontrado</h3><p>Tente ajustar os filtros</p></div></td></tr>`;
    return;
  }

  tbody.innerHTML = items.map(o => {
    const horas = horasDesde(o.enviadoEm);
    const valorFmt = formatCurrency(o.valor);
    const diffH = (Date.now() - o.enviadoEm) / 1000 / 60 / 60;
    const urgDot = diffH > 24 * 7
      ? `<span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:#FF3B30;margin-right:5px;vertical-align:middle"></span>`
      : diffH > 72
      ? `<span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:#FF9500;margin-right:5px;vertical-align:middle"></span>`
      : `<span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:#34C759;margin-right:5px;vertical-align:middle"></span>`;

    return `<tr>
      <td>
        <div class="cell-name">${o.tutor}</div>
        <div class="cell-pet">${o.pet}</div>
      </td>
      <td style="max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${o.servico}</td>
      <td><strong>${valorFmt}</strong></td>
      <td>${urgDot}${horas}</td>
      <td>${getStatusBadge(o.status)}</td>
      <td>${o.lembretes}x</td>
      <td>
        <div class="cell-actions">
          <button class="btn btn-secondary btn-xs" onclick="abrirHistorico(${o.id})">Histórico</button>
          <button class="btn btn-primary btn-xs" onclick="abrirWhatsapp(${o.id})">WhatsApp</button>
          ${o.status !== 'convertido' && o.status !== 'perdido' ?
            `<button class="btn btn-success btn-xs" onclick="marcarConvertido(${o.id})">Convertido</button>` : ''}
        </div>
      </td>
    </tr>`;
  }).join('');

  renderFunnelChart();
  updateOrcamentosStats();
}

function updateOrcamentosStats() {
  const o = appData.orcamentos;
  const semR = o.filter(x => x.status === 'sem_resposta' || x.status === 'aguardando').length;
  const conv = o.filter(x => x.status === 'convertido').length;
  const perd = o.filter(x => x.status === 'perdido').length;
  const valorPend = o.filter(x => x.status !== 'convertido' && x.status !== 'perdido').reduce((s, x) => s + x.valor, 0);

  const el = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  el('stat-sem-resposta', semR);
  el('stat-convertidos', conv);
  el('stat-perdidos', perd);
  el('stat-valor-pendente', formatCurrency(valorPend));
}

function renderFunnelChart() {
  const ctx = document.getElementById('funnelChart');
  if (!ctx) return;

  const o = appData.orcamentos;
  const counts = [o.length, o.filter(x => x.status !== 'aguardando').length, o.filter(x => x.status === 'convertido').length];

  if (window._funnelChart) window._funnelChart.destroy();

  window._funnelChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Sem resposta', 'Convertidos', 'Perdidos'],
      datasets: [{
        data: [
          o.filter(x => x.status === 'sem_resposta' || x.status === 'aguardando').length,
          o.filter(x => x.status === 'convertido').length,
          o.filter(x => x.status === 'perdido').length
        ],
        backgroundColor: ['#fbbf24', '#16a34a', '#dc2626'],
        borderWidth: 2,
        borderColor: '#fff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: { legend: { position: 'bottom', labels: { font: { size: 11 }, boxWidth: 12 } } }
    }
  });
}

function marcarConvertido(id) {
  const o = appData.orcamentos.find(x => x.id === id);
  if (!o) return;
  o.status = 'convertido';
  o.historico.push({ tipo: 'convertido', msg: 'Status atualizado manualmente para Convertido ✅', ts: Date.now() });
  saveData(appData);
  renderOrcamentos();
  showToast(`Orçamento de ${o.tutor} marcado como convertido!`);
}

function enviarLembrete(id) {
  const o = appData.orcamentos.find(x => x.id === id);
  if (!o) return;
  o.lembretes += 1;
  const tipoMsg = o.lembretes === 1 ? 'Primeiro lembrete enviado' : `Lembrete ${o.lembretes} enviado`;
  o.historico.push({ tipo: `lembrete${o.lembretes}`, msg: tipoMsg, ts: Date.now() });
  if (o.status === 'aguardando') o.status = 'sem_resposta';
  saveData(appData);
  showToast(`Lembrete enviado para ${o.tutor} via simulação! 📱`, 'success');
  document.getElementById('modalWa').classList.remove('open');
  renderOrcamentos();
}

function abrirHistorico(id) {
  const o = appData.orcamentos.find(x => x.id === id);
  if (!o) return;

  document.getElementById('hist-title').textContent = `Histórico — ${o.tutor}`;

  const iconMap = { enviado: '→', lembrete1: '·', lembrete2: '·', convertido: '✓', perdido: '×', pendente: '…' };

  document.getElementById('hist-timeline').innerHTML = o.historico.map(h => `
    <div class="timeline-item">
      <div class="timeline-dot ${h.tipo}"><span>${iconMap[h.tipo] || '•'}</span></div>
      <div class="timeline-content">
        <div class="timeline-title">${h.msg}</div>
        <div class="timeline-meta">${formatDate(h.ts)}</div>
      </div>
    </div>
  `).join('');

  document.getElementById('hist-details').innerHTML = `
    <div class="detail-row"><span class="detail-label">Tutor</span><span class="detail-value">${o.tutor}</span></div>
    <div class="detail-row"><span class="detail-label">Pet</span><span class="detail-value">${o.pet}</span></div>
    <div class="detail-row"><span class="detail-label">Serviço</span><span class="detail-value">${o.servico}</span></div>
    <div class="detail-row"><span class="detail-label">Valor</span><span class="detail-value"><strong>${formatCurrency(o.valor)}</strong></span></div>
    <div class="detail-row"><span class="detail-label">Status</span><span class="detail-value">${getStatusBadge(o.status)}</span></div>
    <div class="detail-row"><span class="detail-label">Lembretes enviados</span><span class="detail-value">${o.lembretes}x</span></div>
  `;

  document.getElementById('modalHist').classList.add('open');
}

// ============================================================
// WHATSAPP SIMULATOR
// ============================================================
const WA_TEMPLATES = {
  lembrete1: (o) =>
    `Olá, ${o.tutor.split(' ')[0]}! 👋\n\nPassando para saber se recebeu nosso orçamento de *${formatCurrency(o.valor)}* para *${o.servico}* do(a) ${o.pet.split(' ')[0]}.\n\nTem alguma dúvida? Estamos aqui para ajudar! 🐾\n\n_Clínica Vet Modelo_`,

  lembrete2: (o) =>
    `Oi, ${o.tutor.split(' ')[0]}! 🌟\n\nSabemos que a rotina é corrida, mas queríamos reforçar o orçamento do *${o.servico}* para ${o.pet.split(' ')[0]}.\n\nO cuidado preventivo evita problemas maiores! 💙\n\nPodemos ajudar com pagamento parcelado.\n\n_Clínica Vet Modelo_`,

  lembrete3: (o) =>
    `Olá, ${o.tutor.split(' ')[0]}! 😊\n\nFaz uma semana que enviamos o orçamento. Queremos entender se tem alguma dúvida sobre o *${o.servico}*.\n\nSe preferir, posso te ligar para explicar melhor. É só avisar! 📞\n\n_Clínica Vet Modelo_`
};

let currentWaOrcId = null;

function abrirWhatsapp(id) {
  const o = appData.orcamentos.find(x => x.id === id);
  if (!o) return;
  currentWaOrcId = id;

  document.getElementById('wa-contact-name').textContent = o.tutor;
  document.getElementById('wa-contact-pet').textContent = o.pet;
  document.getElementById('wa-avatar-letter').textContent = o.tutor[0];

  renderWaMessages(o);
  document.getElementById('modalWa').classList.add('open');
}

function renderWaMessages(o) {
  const container = document.getElementById('wa-messages');
  const msgs = [];

  // Initial message
  msgs.push({
    from: 'clinic',
    label: 'Envio do orçamento',
    text: `Olá, ${o.tutor.split(' ')[0]}! 👋\n\nSegue o orçamento para *${o.servico}* do(a) ${o.pet.split(' ')[0]}:\n\n💰 *Valor: ${formatCurrency(o.valor)}*\n\nQualquer dúvida, estamos à disposição! 🐾`,
    ts: o.enviadoEm
  });

  o.historico.filter(h => h.tipo.startsWith('lembrete')).forEach((h, i) => {
    const templateKey = `lembrete${i + 1}`;
    msgs.push({
      from: 'clinic',
      label: `Lembrete ${i + 1} automático`,
      text: WA_TEMPLATES[templateKey] ? WA_TEMPLATES[templateKey](o) : h.msg,
      ts: h.ts
    });
  });

  if (o.status === 'convertido') {
    msgs.push({
      from: 'client',
      text: `Olá! Pode agendar sim. Qual o horário disponível?`,
      ts: o.historico.find(h => h.tipo === 'convertido')?.ts || Date.now()
    });
    msgs.push({
      from: 'clinic',
      label: 'Resposta da equipe',
      text: `Que ótimo! 🎉 Vou verificar os horários disponíveis para você. Um momento!`,
      ts: (o.historico.find(h => h.tipo === 'convertido')?.ts || Date.now()) + 60000
    });
  }

  container.innerHTML = msgs.map(m => `
    <div class="wa-msg from-${m.from === 'clinic' ? 'clinic' : 'client'}">
      ${m.label ? `<div class="wa-msg-label">${m.label}</div>` : ''}
      <div>${m.text.replace(/\n/g, '<br>').replace(/\*(.*?)\*/g, '<strong>$1</strong>')}</div>
      <div class="wa-msg-time">${formatDate(m.ts)}</div>
    </div>
  `).join('');

  container.scrollTop = container.scrollHeight;

  // Update sim buttons
  const simActions = document.getElementById('wa-sim-actions');
  if (o.status === 'convertido' || o.status === 'perdido') {
    simActions.innerHTML = `<p style="color:var(--gray-500);font-size:12px;text-align:center;width:100%;">Orçamento finalizado — sem ações pendentes</p>`;
  } else {
    simActions.innerHTML = `
      <button class="wa-sim-btn" style="background:#25d366;color:white;" onclick="simEnviarLembrete()">
        Simular envio de lembrete
      </button>
      <button class="wa-sim-btn" style="background:#075e54;color:white;" onclick="simClienteRespondeu()">
        Simular: cliente respondeu
      </button>
    `;
  }
}

function simEnviarLembrete() {
  enviarLembrete(currentWaOrcId);
  const o = appData.orcamentos.find(x => x.id === currentWaOrcId);
  if (o) renderWaMessages(o);
  showToast('Lembrete simulado com sucesso! 📱');
}

function simClienteRespondeu() {
  const o = appData.orcamentos.find(x => x.id === currentWaOrcId);
  if (!o) return;
  o.status = 'convertido';
  o.historico.push({ tipo: 'convertido', msg: 'Cliente respondeu e agendou consulta ✅', ts: Date.now() });
  saveData(appData);
  renderWaMessages(o);
  renderOrcamentos();
  showToast(`${o.tutor} respondeu e agendou! Orçamento convertido ✅`);
}

// ============================================================
// PAGE: CONSULTAS
// ============================================================
function renderConsultas() {
  const tbody = document.getElementById('consultas-tbody');
  if (!tbody) return;

  const items = [...appData.consultas].sort((a, b) => new Date(a.data) - new Date(b.data));

  tbody.innerHTML = items.map(c => {
    const quando = horasAte(c.data);
    const dataFmt = formatDate(new Date(c.data).getTime());

    const lembs = [];
    const diff = (new Date(c.data).getTime() - Date.now()) / 1000 / 60 / 60;
    if (diff > 0 && diff <= 48) lembs.push('48h enviado ✅');
    if (diff > 0 && diff <= 24) lembs.push('24h enviado ✅');
    if (diff > 0 && diff <= 2) lembs.push('2h enviado ✅');

    return `<tr>
      <td>
        <div class="cell-name">${c.tutor}</div>
        <div class="cell-pet">${c.pet}</div>
      </td>
      <td>${c.servico}</td>
      <td>${dataFmt}<br><small style="color:var(--gray-500)">${quando}</small></td>
      <td>${getStatusBadge(c.status)}</td>
      <td>
        <div class="cell-actions">
          ${c.status === 'pendente' ? `<button class="btn btn-success btn-xs" onclick="confirmarConsulta(${c.id})">Confirmar</button>` : ''}
          ${c.status !== 'faltou' && c.status !== 'confirmada' ? `<button class="btn btn-warning btn-xs" onclick="reagendarConsulta(${c.id})">Reagendar</button>` : ''}
          ${c.status === 'pendente' ? `<button class="btn btn-danger btn-xs" onclick="cancelarConsulta(${c.id})">Cancelar</button>` : ''}
          ${c.status === 'confirmada' ? `<span style="color:var(--green);font-size:12px;font-weight:600">Confirmada</span>` : ''}
          ${c.status === 'faltou' ? `<button class="btn btn-primary btn-xs" onclick="reagendarConsulta(${c.id})">Reagendar</button>` : ''}
        </div>
      </td>
    </tr>`;
  }).join('');

  renderConsultaStats();
  renderConfirmFlowDemo();
}

function renderConsultaStats() {
  const c = appData.consultas;
  const confirmadas = c.filter(x => x.status === 'confirmada').length;
  const pendentes = c.filter(x => x.status === 'pendente').length;
  const faltas = c.filter(x => x.status === 'faltou').length;
  const taxaConf = Math.round(confirmadas / (c.length - faltas) * 100) || 0;

  const el = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  el('stat-conf-confirmadas', confirmadas);
  el('stat-conf-pendentes', pendentes);
  el('stat-conf-faltas', faltas);
  el('stat-conf-taxa', taxaConf + '%');
}

function renderConfirmFlowDemo() {
  const ctx = document.getElementById('confirmChart');
  if (!ctx) return;
  if (window._confirmChart) window._confirmChart.destroy();

  window._confirmChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Confirmadas', 'Pendentes', 'Faltas'],
      datasets: [{
        data: [
          appData.consultas.filter(x => x.status === 'confirmada').length,
          appData.consultas.filter(x => x.status === 'pendente').length,
          appData.consultas.filter(x => x.status === 'faltou').length
        ],
        backgroundColor: ['#16a34a', '#d97706', '#dc2626'],
        borderWidth: 2,
        borderColor: '#fff'
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false, cutout: '65%',
      plugins: { legend: { position: 'bottom', labels: { font: { size: 11 }, boxWidth: 12 } } }
    }
  });
}

function confirmarConsulta(id) {
  const c = appData.consultas.find(x => x.id === id);
  if (!c) return;
  c.status = 'confirmada';
  saveData(appData);
  renderConsultas();
  showToast(`Consulta de ${c.tutor} confirmada! ✅`);
}

function reagendarConsulta(id) {
  const c = appData.consultas.find(x => x.id === id);
  if (!c) return;
  const novaData = new Date(Date.now() + 1000 * 60 * 60 * 24 * 3);
  c.data = novaData.toISOString();
  c.status = 'pendente';
  saveData(appData);
  renderConsultas();
  showToast(`Consulta de ${c.tutor} reagendada para ${formatDateShort(novaData.getTime())} 📅`, 'warning');
}

function cancelarConsulta(id) {
  const c = appData.consultas.find(x => x.id === id);
  if (!c) return;
  if (!confirm(`Cancelar consulta de ${c.tutor}?`)) return;
  appData.consultas = appData.consultas.filter(x => x.id !== id);
  saveData(appData);
  renderConsultas();
  showToast(`Consulta de ${c.tutor} cancelada`, 'warning');
}

// ============================================================
// PAGE: VACINAS
// ============================================================
function renderVacinas() {
  const grid = document.getElementById('vacinas-grid');
  if (!grid) return;

  const vacData = appData.vacinas;
  const statusFilter = document.getElementById('vac-filter')?.value || 'todos';

  let items = vacData;
  if (statusFilter !== 'todos') {
    items = vacData.filter(p => p.vacinas.some(v => v.status === statusFilter));
  }

  if (items.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">💉</div><h3>Nenhum registro encontrado</h3></div>`;
    return;
  }

  grid.innerHTML = items.map(p => {
    const vacLines = p.vacinas.map(v => `
      <div class="vaccine-item">
        <span class="vaccine-name">${v.nome}</span>
        <span class="vaccine-due">${formatDateShort(new Date(v.vencimento).getTime())}</span>
        ${getStatusBadge(v.status)}
      </div>
    `).join('');

    return `
      <div class="vaccine-pet-card">
        <div class="vaccine-pet-header">
          <div class="pet-emoji"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#007AFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></div>
          <div>
            <div class="pet-name">${p.pet}</div>
            <div class="pet-owner">Tutor: ${p.tutor}</div>
          </div>
        </div>
        <div class="vaccine-list">${vacLines}</div>
        <button class="btn btn-primary btn-sm" onclick="notificarVacina('${p.tutor}', '${p.pet}')">Notificar tutor</button>
      </div>
    `;
  }).join('');

  renderVacinaStats();
  renderVacinaChart();
}

function renderVacinaStats() {
  const v = appData.vacinas;
  const todas = v.flatMap(p => p.vacinas);
  const atrasadas = todas.filter(x => x.status === 'atrasada').length;
  const proximas = todas.filter(x => x.status === 'proxima').length;
  const emDia = todas.filter(x => x.status === 'ok').length;
  const totalPets = v.length;
  const receitaPot = (atrasadas + proximas) * 180;

  const el = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };
  el('vac-atrasadas', atrasadas);
  el('vac-proximas', proximas);
  el('vac-em-dia', emDia);
  el('vac-receita', formatCurrency(receitaPot));
  el('vac-total-pets', totalPets);
}

function renderVacinaChart() {
  const ctx = document.getElementById('vacinaChart');
  if (!ctx) return;
  if (window._vacinaChart) window._vacinaChart.destroy();

  const todas = appData.vacinas.flatMap(p => p.vacinas);

  window._vacinaChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Atrasadas', 'Próximas (30d)', 'Em dia'],
      datasets: [{
        label: 'Vacinas',
        data: [
          todas.filter(x => x.status === 'atrasada').length,
          todas.filter(x => x.status === 'proxima').length,
          todas.filter(x => x.status === 'ok').length
        ],
        backgroundColor: ['#dc2626', '#d97706', '#16a34a'],
        borderRadius: 6
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { x: { grid: { display: false } }, y: { grid: { color: '#f3f4f6' }, ticks: { stepSize: 1 } } }
    }
  });
}

function notificarVacina(tutor, pet) {
  showToast(`Notificação enviada para ${tutor} sobre ${pet}! 📱`);
}

// ============================================================
// PAGE: HOJE
// ============================================================
function renderHoje() {
  const consultasHoje = appData.consultas.filter(c => {
    const d = new Date(c.data);
    const hoje = new Date();
    return d.toDateString() === hoje.toDateString() ||
           (d.getTime() - Date.now() < 1000 * 60 * 60 * 24 && d.getTime() > Date.now() - 1000 * 60 * 60 * 8);
  });

  const container = document.getElementById('hoje-list');
  if (!container) return;

  const semResposta = appData.orcamentos.filter(o => o.status === 'sem_resposta');

  container.innerHTML = `
    <div class="card">
      <div class="card-header">
        <div class="card-title">📅 Agenda do Dia</div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Tutor / Pet</th><th>Serviço</th><th>Horário</th><th>Status</th></tr></thead>
          <tbody>
            ${consultasHoje.length ? consultasHoje.map(c => `
              <tr>
                <td><div class="cell-name">${c.tutor}</div><div class="cell-pet">${c.pet}</div></td>
                <td>${c.servico}</td>
                <td>${horasAte(c.data)}</td>
                <td>${getStatusBadge(c.status)}</td>
              </tr>
            `).join('') : '<tr><td colspan="4" style="text-align:center;color:var(--gray-400);padding:24px">Nenhuma consulta para hoje</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>
    <div class="card" style="margin-top:16px">
      <div class="card-header">
        <div class="card-title">🔔 Orçamentos aguardando resposta</div>
        <span class="badge badge-reminder1">${semResposta.length} pendentes</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Tutor</th><th>Serviço</th><th>Valor</th><th>Aguardando</th></tr></thead>
          <tbody>
            ${semResposta.map(o => `
              <tr>
                <td><div class="cell-name">${o.tutor}</div><div class="cell-pet">${o.pet}</div></td>
                <td>${o.servico}</td>
                <td>${formatCurrency(o.valor)}</td>
                <td>${horasDesde(o.enviadoEm)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ============================================================
// BOTÕES GLOBAIS
// ============================================================
function novoOrcamento() {
  const tutor = prompt('Nome do tutor:');
  if (!tutor) return;
  const pet = prompt('Nome e espécie do pet (ex: Max, Golden 3a):');
  if (!pet) return;
  const servico = prompt('Serviço / procedimento:');
  if (!servico) return;
  const valorStr = prompt('Valor do orçamento (R$):');
  const valor = parseFloat(valorStr?.replace(',', '.') || '0');
  if (!valor) return;

  const id = Math.max(...appData.orcamentos.map(o => o.id)) + 1;
  appData.orcamentos.push({
    id, tutor, pet, phone: '(11) 99999-0000', servico, valor,
    status: 'aguardando', enviadoEm: Date.now(), lembretes: 0,
    historico: [{ tipo: 'enviado', msg: 'Orçamento cadastrado e enviado via WhatsApp', ts: Date.now() }]
  });
  saveData(appData);
  renderOrcamentos();
  showToast(`Orçamento de ${tutor} cadastrado e acompanhamento iniciado! 🚀`);
}

function resetarDados() {
  if (!confirm('Resetar todos os dados para o estado inicial de demonstração?')) return;
  localStorage.removeItem('sia_demo_data');
  appData = loadData();
  navigate('page-overview');
  showToast('Dados resetados com sucesso! 🔄', 'warning');
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Nav clicks
  document.querySelectorAll('.nav-item[data-page]').forEach(item => {
    item.addEventListener('click', () => navigate(item.dataset.page));
  });

  // Mobile menu
  document.getElementById('menuToggle')?.addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });

  // Overlay close sidebar on mobile
  document.getElementById('sidebarOverlay')?.addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
  });

  // Filter chips for orcamentos
  document.querySelectorAll('[data-filter]').forEach(chip => {
    chip.addEventListener('click', function() {
      document.querySelectorAll('[data-filter]').forEach(c => c.classList.remove('active'));
      this.classList.add('active');
      orcamentoFilter = this.dataset.filter;
      renderOrcamentos();
    });
  });

  // Search
  document.getElementById('orc-search')?.addEventListener('input', function() {
    orcamentoSearch = this.value;
    renderOrcamentos();
  });

  // Vaccine filter
  document.getElementById('vac-filter')?.addEventListener('change', renderVacinas);

  // Modal closes
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', function() {
      document.getElementById(this.dataset.closeModal).classList.remove('open');
    });
  });

  // Click outside modal to close
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', function(e) {
      if (e.target === this) this.classList.remove('open');
    });
  });

  // Start on overview
  navigate('page-overview');
});

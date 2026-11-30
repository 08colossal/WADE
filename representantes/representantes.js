const CONFIG = {
  usarMock: true,
  apiUrl: '/api/representantes/proximos',
  limiteBusca: 30,
  limiteInicial: 5,
  incremento: 5,
  distanciaLongaKm: 300,
  whatsappWade: '555436015330',
  emailWade: 'grupo.wade@gmail.com'
};

const REPRESENTANTES_MOCK = [
  { id: 1, nome: 'Marina Albuquerque', telefone: '(54) 99000-0001', email: 'marina@example.com', cidade: 'Caxias do Sul', uf: 'RS', latitude: -29.1681, longitude: -51.1794 },
  { id: 2, nome: 'Rafael Tonial', telefone: '(51) 99000-0002', email: 'rafael@example.com', cidade: 'Porto Alegre', uf: 'RS', latitude: -30.0346, longitude: -51.2177 },
  { id: 3, nome: 'Camila Bortolini', telefone: '(48) 99000-0003', email: 'camila@example.com', cidade: 'Florianópolis', uf: 'SC', latitude: -27.5954, longitude: -48.548 },
  { id: 4, nome: 'Henrique Zanella', telefone: '(41) 99000-0004', email: 'henrique@example.com', cidade: 'Curitiba', uf: 'PR', latitude: -25.4284, longitude: -49.2733 },
  { id: 5, nome: 'Letícia Moura', telefone: '(43) 99000-0005', email: 'leticia@example.com', cidade: 'Londrina', uf: 'PR', latitude: -23.3045, longitude: -51.1696 },
  { id: 6, nome: 'Diego Fontana', telefone: '(44) 99000-0006', email: 'diego@example.com', cidade: 'Maringá', uf: 'PR', latitude: -23.4205, longitude: -51.9331 },
  { id: 7, nome: 'Patrícia Lemos', telefone: '(45) 99000-0007', email: 'patricia@example.com', cidade: 'Cascavel', uf: 'PR', latitude: -24.9573, longitude: -53.459 },
  { id: 8, nome: 'Gustavo Pereira', telefone: '(45) 99000-0008', email: 'gustavo@example.com', cidade: 'Toledo', uf: 'PR', latitude: -24.7136, longitude: -53.743 },
  { id: 9, nome: 'Aline Kramer', telefone: '(11) 99000-0009', email: 'aline@example.com', cidade: 'São Paulo', uf: 'SP', latitude: -23.5505, longitude: -46.6333 },
  { id: 10, nome: 'Bruno Carvalho', telefone: '(19) 99000-0010', email: 'bruno@example.com', cidade: 'Campinas', uf: 'SP', latitude: -22.9099, longitude: -47.0626 },
  { id: 11, nome: 'Fernanda Rocha', telefone: '(21) 99000-0011', email: 'fernanda@example.com', cidade: 'Rio de Janeiro', uf: 'RJ', latitude: -22.9068, longitude: -43.1729 },
  { id: 12, nome: 'Thiago Nogueira', telefone: '(31) 99000-0012', email: 'thiago@example.com', cidade: 'Belo Horizonte', uf: 'MG', latitude: -19.9167, longitude: -43.9345 },
  { id: 13, nome: 'Juliana Prado', telefone: '(62) 99000-0013', email: 'juliana@example.com', cidade: 'Goiânia', uf: 'GO', latitude: -16.6869, longitude: -49.2648 },
  { id: 14, nome: 'Ricardo Vasconcelos', telefone: '(67) 99000-0014', email: 'ricardo@example.com', cidade: 'Campo Grande', uf: 'MS', latitude: -20.4697, longitude: -54.6201 }
];

const MENSAGENS = {
  cepInvalido: 'Digite um CEP com 8 números.',
  cepNaoEncontrado: 'Não encontramos esse CEP. Confira os números e tente de novo.',
  rede: 'Não foi possível consultar o CEP agora. Verifique sua conexão e tente de novo.',
  semCoordenadas: 'Não conseguimos localizar esse CEP no mapa. Tente usar sua localização.',
  geoNegada: 'A permissão de localização foi negada. Informe seu CEP para continuar.',
  geoIndisponivel: 'Não foi possível obter sua localização. Informe seu CEP para continuar.',
  geoTempo: 'A localização demorou para responder. Tente de novo ou informe seu CEP.',
  geoSemSuporte: 'Este navegador não permite localização. Informe seu CEP para continuar.',
  api: 'Não foi possível buscar os representantes agora. Tente de novo em instantes.'
};

const svg = (corpo, tamanho = 18) =>
  `<svg viewBox="0 0 24 24" width="${tamanho}" height="${tamanho}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${corpo}</svg>`;

const ICONES = {
  whatsapp: svg('<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>'),
  telefone: svg('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>'),
  email: svg('<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>'),
  pin: svg('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'),
  pinGrande: svg('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>', 22)
};

const el = {
  form: document.getElementById('formBusca'),
  cep: document.getElementById('cep'),
  campo: document.querySelector('.rep-field'),
  btnBuscar: document.getElementById('btnBuscar'),
  btnLocalizacao: document.getElementById('btnLocalizacao'),
  status: document.getElementById('statusBusca'),
  resultados: document.getElementById('resultados'),
  mapaWrap: document.querySelector('.rep-map-wrap'),
  dica: document.getElementById('dicaMapa'),
  dicaTexto: document.getElementById('dicaMapaTexto')
};

const estado = {
  origem: null,
  resultados: [],
  visiveis: 0,
  selecionado: null,
  buscaId: 0
};

const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const animacoes = typeof gsap !== 'undefined' && !reduzirMovimento;
const rotuloBotaoBuscar = el.btnBuscar.textContent;

let mapa = null;
let camadas = null;
const marcadores = new Map();

class ErroBusca extends Error {
  constructor(codigo) {
    super(codigo);
    this.codigo = codigo;
  }
}

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function esc(valor) {
  return String(valor ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function apenasDigitos(texto) {
  return String(texto ?? '').replace(/\D/g, '');
}

function formatarCep(texto) {
  const d = apenasDigitos(texto).slice(0, 8);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
}

function formatarKm(km) {
  if (km < 1) return 'menos de 1 km';
  if (km < 10) return `${km.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} km`;
  return `${Math.round(km).toLocaleString('pt-BR')} km`;
}

function iniciais(nome) {
  const partes = String(nome).trim().split(/\s+/).filter(Boolean);
  if (!partes.length) return '?';
  const primeira = partes[0][0];
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : '';
  return (primeira + ultima).toUpperCase();
}

function tomDoAvatar(id) {
  const soma = [...String(id)].reduce((total, letra) => total + letra.charCodeAt(0), 0);
  return soma % 3;
}

function telefoneInternacional(telefone) {
  const d = apenasDigitos(telefone);
  return d.length <= 11 ? `55${d}` : d;
}

function linkWhatsapp(telefone, texto = 'Olá! Encontrei seu contato no site da Wade e gostaria de conversar sobre os produtos.') {
  return `https://wa.me/${telefoneInternacional(telefone)}?text=${encodeURIComponent(texto)}`;
}

function distanciaKm(a, b) {
  const R = 6371.0088;
  const rad = (graus) => (graus * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

async function requisitar(url, tempoMs = 8000) {
  const controle = new AbortController();
  const timer = setTimeout(() => controle.abort(), tempoMs);
  try {
    return await fetch(url, { signal: controle.signal, headers: { Accept: 'application/json' } });
  } finally {
    clearTimeout(timer);
  }
}

async function geocodificar({ rua, bairro, cidade, uf }) {
  const tentativas = [];
  if (rua) {
    tentativas.push({ q: [rua, bairro, cidade, uf, 'Brasil'].filter(Boolean).join(', '), aproximada: false });
  }
  tentativas.push({ q: [cidade, uf, 'Brasil'].filter(Boolean).join(', '), aproximada: true });

  for (const tentativa of tentativas) {
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=br&q=${encodeURIComponent(tentativa.q)}`;
      const resposta = await requisitar(url);
      if (!resposta.ok) continue;
      const lista = await resposta.json();
      if (!lista.length) continue;
      const lat = parseFloat(lista[0].lat);
      const lng = parseFloat(lista[0].lon);
      if (Number.isFinite(lat) && Number.isFinite(lng)) {
        return { lat, lng, aproximada: tentativa.aproximada };
      }
    } catch {
      continue;
    }
  }
  return null;
}

async function resolverCep(cep) {
  let endereco = null;
  let naoEncontrado = false;
  let falhaRede = false;

  try {
    const resposta = await requisitar(`https://brasilapi.com.br/api/cep/v2/${cep}`);
    if (resposta.ok) {
      const dados = await resposta.json();
      endereco = { cidade: dados.city, uf: dados.state, bairro: dados.neighborhood, rua: dados.street };
      const coordenadas = dados.location && dados.location.coordinates;
      const lat = coordenadas ? parseFloat(coordenadas.latitude) : NaN;
      const lng = coordenadas ? parseFloat(coordenadas.longitude) : NaN;
      if (Number.isFinite(lat) && Number.isFinite(lng) && !(lat === 0 && lng === 0)) {
        return { lat, lng, rotulo: `${endereco.cidade}, ${endereco.uf}`, cep: formatarCep(cep), aproximada: false };
      }
    } else if (resposta.status !== 404) {
      falhaRede = true;
    }
  } catch {
    falhaRede = true;
  }

  if (!endereco) {
    try {
      const resposta = await requisitar(`https://viacep.com.br/ws/${cep}/json/`);
      if (resposta.ok) {
        const dados = await resposta.json();
        if (dados.erro) {
          naoEncontrado = true;
        } else {
          endereco = { cidade: dados.localidade, uf: dados.uf, bairro: dados.bairro, rua: dados.logradouro };
        }
      } else {
        falhaRede = true;
      }
    } catch {
      falhaRede = true;
    }
  }

  if (!endereco) {
    throw new ErroBusca(naoEncontrado || !falhaRede ? 'cepNaoEncontrado' : 'rede');
  }

  const coordenadas = await geocodificar(endereco);
  if (!coordenadas) {
    throw new ErroBusca('semCoordenadas');
  }

  return {
    lat: coordenadas.lat,
    lng: coordenadas.lng,
    rotulo: `${endereco.cidade}, ${endereco.uf}`,
    cep: formatarCep(cep),
    aproximada: coordenadas.aproximada
  };
}

function obterLocalizacao() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new ErroBusca('geoSemSuporte'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (posicao) => resolve({
        lat: posicao.coords.latitude,
        lng: posicao.coords.longitude,
        rotulo: 'sua localização atual',
        cep: null,
        aproximada: false
      }),
      (falha) => {
        const codigo = falha.code === 1 ? 'geoNegada' : falha.code === 3 ? 'geoTempo' : 'geoIndisponivel';
        reject(new ErroBusca(codigo));
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
    );
  });
}

function normalizarRepresentante(bruto, origem) {
  const latitude = Number(bruto.latitude);
  const longitude = Number(bruto.longitude);
  const informada = bruto.distancia_km != null ? Number(bruto.distancia_km) : NaN;
  return {
    id: bruto.id,
    nome: bruto.nome || '',
    telefone: bruto.telefone || '',
    email: bruto.email || '',
    cidade: bruto.cidade || '',
    uf: bruto.uf || '',
    latitude,
    longitude,
    distancia_km: Number.isFinite(informada) ? informada : distanciaKm(origem, { lat: latitude, lng: longitude })
  };
}

async function consultarRepresentantes(origem, limite) {
  let lista;

  if (CONFIG.usarMock) {
    await esperar(550);
    lista = REPRESENTANTES_MOCK;
  } else {
    try {
      const url = `${CONFIG.apiUrl}?lat=${encodeURIComponent(origem.lat)}&lng=${encodeURIComponent(origem.lng)}&limite=${limite}`;
      const resposta = await requisitar(url, 10000);
      if (!resposta.ok) throw new Error('api');
      lista = await resposta.json();
    } catch {
      throw new ErroBusca('api');
    }
  }

  return lista
    .map((item) => normalizarRepresentante(item, origem))
    .filter((item) => Number.isFinite(item.latitude) && Number.isFinite(item.longitude))
    .sort((a, b) => a.distancia_km - b.distancia_km)
    .slice(0, limite);
}

function ehSelecionado(representante) {
  return String(representante.id) === estado.selecionado ? ' is-selected' : '';
}

function htmlAvatar(representante) {
  return `<span class="rep-avatar" data-tom="${tomDoAvatar(representante.id)}" aria-hidden="true">${esc(iniciais(representante.nome))}</span>`;
}

function htmlDestaque(r) {
  const telefone = r.telefone
    ? `<div>${ICONES.telefone}<dt>Telefone</dt><dd>${esc(r.telefone)}</dd></div>`
    : '';
  const email = r.email
    ? `<div>${ICONES.email}<dt>E-mail</dt><dd>${esc(r.email)}</dd></div>`
    : '';
  const contatos = telefone || email ? `<dl class="rep-contatos">${telefone}${email}</dl>` : '';
  const whatsapp = r.telefone
    ? `<a class="btn-primary glow-btn magnetic" href="${esc(linkWhatsapp(r.telefone))}" target="_blank" rel="noopener">${ICONES.whatsapp}WhatsApp</a>`
    : '';
  const ligar = r.telefone
    ? `<a class="btn-ghost" href="tel:+${telefoneInternacional(r.telefone)}">${ICONES.telefone}Ligar</a>`
    : '';
  const escrever = r.email
    ? `<a class="btn-ghost" href="mailto:${esc(r.email)}">${ICONES.email}E-mail</a>`
    : '';

  return `<article class="rep-card rep-card--destaque${ehSelecionado(r)}" data-id="${esc(r.id)}" data-i="0">
    <div class="rep-card-top">
      ${htmlAvatar(r)}
      <div class="rep-id">
        <h3 class="rep-nome">${esc(r.nome)}</h3>
        <p class="rep-local">${ICONES.pin}${esc(r.cidade)}, ${esc(r.uf)}</p>
      </div>
      <p class="rep-dist"><strong data-km="${r.distancia_km}">${formatarKm(r.distancia_km)}</strong>de distância</p>
    </div>
    ${contatos}
    <div class="rep-acoes">${whatsapp}${ligar}${escrever}</div>
  </article>`;
}

function htmlLinha(r, indice) {
  const whatsapp = r.telefone
    ? `<a class="icon-btn" href="${esc(linkWhatsapp(r.telefone))}" target="_blank" rel="noopener" aria-label="WhatsApp de ${esc(r.nome)}" title="WhatsApp">${ICONES.whatsapp}</a>`
    : '';
  const ligar = r.telefone
    ? `<a class="icon-btn" href="tel:+${telefoneInternacional(r.telefone)}" aria-label="Ligar para ${esc(r.nome)}" title="Ligar">${ICONES.telefone}</a>`
    : '';
  const escrever = r.email
    ? `<a class="icon-btn" href="mailto:${esc(r.email)}" aria-label="E-mail de ${esc(r.nome)}" title="E-mail">${ICONES.email}</a>`
    : '';

  return `<li class="rep-row${ehSelecionado(r)}" data-id="${esc(r.id)}" data-i="${indice}">
    <button class="rep-row-main" type="button" data-acao="selecionar" title="Ver no mapa">
      ${htmlAvatar(r)}
      <span class="rep-row-texto">
        <span class="rep-row-nome">${esc(r.nome)}</span>
        <span class="rep-row-local">${esc(r.cidade)}, ${esc(r.uf)}</span>
      </span>
      <span class="rep-row-km">${formatarKm(r.distancia_km)}</span>
    </button>
    <div class="rep-row-acoes">${whatsapp}${ligar}${escrever}</div>
  </li>`;
}

function htmlOrigem() {
  const o = estado.origem;
  const cep = o.cep ? ` (CEP ${esc(o.cep)})` : '';
  const aproximada = o.aproximada ? ' Localização aproximada pelo centro da cidade.' : '';
  return `<div class="rep-origem">${ICONES.pin}<span>Resultados para <strong>${esc(o.rotulo)}</strong>${cep}.${aproximada}</span></div>`;
}

function htmlContatoWade() {
  const texto = 'Olá! Gostaria de falar com a equipe Wade.';
  return `<div class="rep-aviso-acoes">
    <a class="btn-ghost" href="${esc(linkWhatsapp(CONFIG.whatsappWade, texto))}" target="_blank" rel="noopener">${ICONES.whatsapp}WhatsApp da Wade</a>
    <a class="btn-ghost" href="mailto:${esc(CONFIG.emailWade)}">${ICONES.email}E-mail da Wade</a>
  </div>`;
}

function renderVazio() {
  el.resultados.innerHTML = `<div class="rep-vazio">
    <span class="rep-vazio-icone">${ICONES.pinGrande}</span>
    <h2>Seu representante aparece aqui</h2>
    <p>Digite seu CEP ou use sua localização para ver quem atende a sua região.</p>
  </div>`;
}

function renderCarregando() {
  el.resultados.innerHTML = `<div class="rep-skeleton rep-skeleton--destaque"></div>
    <div class="rep-skeleton"></div>
    <div class="rep-skeleton"></div>`;
}

function renderSemResultado() {
  el.resultados.innerHTML = `${htmlOrigem()}
    <div class="rep-aviso">
      <p>Ainda não temos um representante cadastrado perto de você. A equipe da Wade pode te atender direto.</p>
      ${htmlContatoWade()}
    </div>`;
}

function renderResultados(animarDesde = 0) {
  const todos = estado.resultados;
  if (!todos.length) {
    renderSemResultado();
    return;
  }

  const visiveis = todos.slice(0, estado.visiveis);
  const [primeiro, ...outros] = visiveis;
  const longe = primeiro.distancia_km > CONFIG.distanciaLongaKm;

  const aviso = longe
    ? `<div class="rep-aviso">
        <p>O representante mais próximo fica a ${formatarKm(primeiro.distancia_km)}. Se preferir, fale com a equipe da Wade.</p>
        ${htmlContatoWade()}
      </div>`
    : '';

  const lista = outros.length
    ? `<h2 class="rep-titulo">Outros representantes</h2>
       <ul class="rep-lista">${outros.map((r, i) => htmlLinha(r, i + 1)).join('')}</ul>`
    : '';

  const mais = estado.visiveis < todos.length
    ? '<button class="btn-ghost rep-mais magnetic" type="button" id="btnMais">Ver mais representantes</button>'
    : '';

  el.resultados.innerHTML = `${htmlOrigem()}
    <h2 class="rep-titulo">Mais próximo de você</h2>
    ${htmlDestaque(primeiro)}
    ${aviso}
    ${lista}
    ${mais}`;

  ligarEfeitos(el.resultados);

  const novos = [...el.resultados.querySelectorAll('[data-i]')].filter((no) => Number(no.dataset.i) >= animarDesde);
  if (animarDesde === 0) {
    novos.unshift(...el.resultados.querySelectorAll('.rep-origem'));
  }
  animarEntrada(novos);
  if (animarDesde === 0) {
    animarDistancia();
  }
}

function animarEntrada(nos) {
  if (!animacoes || !nos.length) return;
  gsap.from(nos, {
    y: 22,
    opacity: 0,
    duration: 0.55,
    ease: 'power3.out',
    stagger: 0.08,
    clearProps: 'transform,opacity'
  });
}

function animarDistancia() {
  if (!animacoes) return;
  el.resultados.querySelectorAll('[data-km]').forEach((no) => {
    const alvo = parseFloat(no.dataset.km);
    if (!(alvo >= 10)) return;
    const contador = { valor: 0 };
    gsap.to(contador, {
      valor: alvo,
      duration: 1.1,
      ease: 'power2.out',
      onUpdate: () => {
        no.textContent = formatarKm(contador.valor);
      },
      onComplete: () => {
        no.textContent = formatarKm(alvo);
      }
    });
  });
}

function ligarEfeitos(escopo = document) {
  escopo.querySelectorAll('.magnetic:not([data-magnetico])').forEach((no) => {
    no.dataset.magnetico = '1';
    if (!animacoes) return;
    no.addEventListener('mousemove', (evento) => {
      const caixa = no.getBoundingClientRect();
      const x = evento.clientX - caixa.left - caixa.width / 2;
      const y = evento.clientY - caixa.top - caixa.height / 2;
      gsap.to(no, {
        x: Math.max(-14, Math.min(14, x * 0.3)),
        y: Math.max(-10, Math.min(10, y * 0.4)),
        duration: 0.4,
        ease: 'power2.out'
      });
    });
    no.addEventListener('mouseleave', () => {
      gsap.to(no, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.4)' });
    });
  });

  escopo.querySelectorAll('.glow-btn:not([data-brilho])').forEach((no) => {
    no.dataset.brilho = '1';
    no.addEventListener('mousemove', (evento) => {
      const caixa = no.getBoundingClientRect();
      no.style.setProperty('--mx', `${evento.clientX - caixa.left}px`);
      no.style.setProperty('--my', `${evento.clientY - caixa.top}px`);
    });
  });
}

function iniciarMapa() {
  if (typeof L === 'undefined') {
    el.dicaTexto.textContent = 'Não foi possível carregar o mapa agora.';
    return;
  }

  mapa = L.map('mapa', {
    zoomControl: false,
    scrollWheelZoom: false,
    dragging: !L.Browser.mobile,
    minZoom: 3
  }).setView([-15.8, -52], 4);

  L.control.zoom({ position: 'bottomright', zoomInTitle: 'Aproximar', zoomOutTitle: 'Afastar' }).addTo(mapa);

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; Colaboradores do <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
  }).addTo(mapa);

  mapa.once('click', () => mapa.scrollWheelZoom.enable());
  camadas = L.layerGroup().addTo(mapa);
}

function htmlPopup(r) {
  const whatsapp = r.telefone
    ? `<a href="${esc(linkWhatsapp(r.telefone))}" target="_blank" rel="noopener">Chamar no WhatsApp</a>`
    : '';
  return `<strong>${esc(r.nome)}</strong>${esc(r.cidade)}, ${esc(r.uf)}<br>${formatarKm(r.distancia_km)} de você<br>${whatsapp}`;
}

function desenharMapa(reenquadrar) {
  if (!mapa) return;

  camadas.clearLayers();
  marcadores.clear();

  const origem = estado.origem;
  const visiveis = estado.resultados.slice(0, estado.visiveis);

  L.marker([origem.lat, origem.lng], {
    icon: L.divIcon({ className: 'user-wrap', html: '<span class="user-dot"></span>', iconSize: [20, 20], iconAnchor: [10, 10] }),
    interactive: false,
    keyboard: false,
    zIndexOffset: -200
  }).addTo(camadas);

  if (visiveis.length) {
    L.polyline([[origem.lat, origem.lng], [visiveis[0].latitude, visiveis[0].longitude]], {
      className: 'rota-linha',
      color: '#2FCFC0',
      weight: 3,
      opacity: 0.9,
      lineCap: 'round',
      interactive: false
    }).addTo(camadas);
  }

  visiveis.forEach((r, indice) => {
    const destaque = indice === 0;
    const lado = destaque ? 46 : 38;
    const ancora = Math.round(lado / 2 + lado * 0.707);
    const marcador = L.marker([r.latitude, r.longitude], {
      alt: r.nome,
      title: r.nome,
      riseOnHover: true,
      icon: L.divIcon({
        className: `pin-wrap${destaque ? ' is-destaque' : ''}`,
        html: `<span class="pin"><span class="pin-txt">${esc(iniciais(r.nome))}</span></span>`,
        iconSize: [lado, lado],
        iconAnchor: [lado / 2, ancora],
        popupAnchor: [0, -Math.round(lado * 1.414) + 6]
      })
    });
    marcador.bindPopup(htmlPopup(r), { closeButton: false });
    marcador.on('click', () => selecionar(r.id, { deMapa: true }));
    marcador.addTo(camadas);
    marcadores.set(String(r.id), marcador);
  });

  marcarSelecionado();

  if (reenquadrar) {
    enquadrarMapa();
  }
}

function enquadrarMapa() {
  if (!mapa || !estado.origem) return;
  const origem = estado.origem;
  const pontos = [[origem.lat, origem.lng]];
  estado.resultados.slice(0, Math.min(3, estado.visiveis)).forEach((r) => pontos.push([r.latitude, r.longitude]));
  const margem = window.innerWidth < 760 ? 40 : 70;
  mapa.invalidateSize();
  mapa.fitBounds(L.latLngBounds(pontos), { padding: [margem, margem], maxZoom: 12, animate: !reduzirMovimento, duration: 0.9 });
  el.dica.classList.add('is-hidden');
}

function marcarSelecionado() {
  el.resultados.querySelectorAll('[data-id]').forEach((no) => {
    no.classList.toggle('is-selected', no.dataset.id === estado.selecionado);
  });
  marcadores.forEach((marcador, id) => {
    const no = marcador.getElement();
    if (no) no.classList.toggle('is-selected', id === estado.selecionado);
    marcador.setZIndexOffset(id === estado.selecionado ? 1000 : 0);
  });
}

function selecionar(id, opcoes = {}) {
  estado.selecionado = String(id);
  marcarSelecionado();

  const marcador = marcadores.get(estado.selecionado);

  if (opcoes.deMapa) {
    const linha = el.resultados.querySelector(`[data-id="${CSS.escape(estado.selecionado)}"]`);
    if (linha) linha.scrollIntoView({ block: 'nearest', behavior: reduzirMovimento ? 'auto' : 'smooth' });
    return;
  }

  if (marcador && mapa) {
    mapa.panTo(marcador.getLatLng(), { animate: !reduzirMovimento });
    marcador.openPopup();
  }

  if (window.matchMedia('(max-width: 900px)').matches) {
    el.mapaWrap.scrollIntoView({ block: 'center', behavior: reduzirMovimento ? 'auto' : 'smooth' });
  }
}

function limparStatus() {
  el.status.textContent = '';
  el.status.classList.remove('is-erro');
  el.campo.classList.remove('is-invalid');
  el.cep.removeAttribute('aria-invalid');
}

function mostrarErro(mensagem, campoInvalido = false) {
  el.status.textContent = mensagem;
  el.status.classList.add('is-erro');
  if (campoInvalido) {
    el.campo.classList.add('is-invalid');
    el.cep.setAttribute('aria-invalid', 'true');
  }
}

function definirCarregando(carregando) {
  el.btnBuscar.disabled = carregando;
  el.btnLocalizacao.disabled = carregando;
  el.btnBuscar.textContent = carregando ? 'Buscando…' : rotuloBotaoBuscar;
  el.resultados.setAttribute('aria-busy', String(carregando));
}

function restaurarVisao() {
  if (estado.origem && estado.resultados.length) {
    renderResultados(Number.MAX_SAFE_INTEGER);
  } else {
    renderVazio();
  }
}

function rolarParaResultados() {
  const topo = el.resultados.getBoundingClientRect().top;
  if (topo > window.innerHeight * 0.6) {
    el.resultados.scrollIntoView({ block: 'start', behavior: reduzirMovimento ? 'auto' : 'smooth' });
  }
}

async function executarBusca(obterOrigem) {
  const id = ++estado.buscaId;
  limparStatus();
  definirCarregando(true);
  renderCarregando();

  try {
    const origem = await obterOrigem();
    if (id !== estado.buscaId) return;

    const lista = await consultarRepresentantes(origem, CONFIG.limiteBusca);
    if (id !== estado.buscaId) return;

    estado.origem = origem;
    estado.resultados = lista;
    estado.visiveis = Math.min(CONFIG.limiteInicial, lista.length);
    estado.selecionado = lista.length ? String(lista[0].id) : null;

    renderResultados(0);
    desenharMapa(true);
    rolarParaResultados();
  } catch (erro) {
    if (id !== estado.buscaId) return;
    const codigo = erro instanceof ErroBusca ? erro.codigo : 'api';
    mostrarErro(MENSAGENS[codigo] || MENSAGENS.api, codigo === 'cepNaoEncontrado');
    restaurarVisao();
  } finally {
    if (id === estado.buscaId) definirCarregando(false);
  }
}

el.cep.addEventListener('input', () => {
  el.cep.value = formatarCep(el.cep.value);
  if (el.campo.classList.contains('is-invalid')) limparStatus();
});

el.form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const cep = apenasDigitos(el.cep.value);
  if (cep.length !== 8) {
    mostrarErro(MENSAGENS.cepInvalido, true);
    el.cep.focus();
    return;
  }
  executarBusca(() => resolverCep(cep));
});

el.btnLocalizacao.addEventListener('click', () => {
  executarBusca(obterLocalizacao);
});

el.resultados.addEventListener('click', (evento) => {
  const alvoMais = evento.target.closest('#btnMais');
  if (alvoMais) {
    const anterior = estado.visiveis;
    estado.visiveis = Math.min(estado.visiveis + CONFIG.incremento, estado.resultados.length);
    renderResultados(anterior);
    desenharMapa(false);
    return;
  }

  const alvoLinha = evento.target.closest('[data-acao="selecionar"]');
  if (alvoLinha) {
    const linha = alvoLinha.closest('[data-id]');
    if (linha) selecionar(linha.dataset.id);
  }
});

iniciarMapa();
renderVazio();
ligarEfeitos();

if (animacoes) {
  gsap.set('[data-reveal]', { opacity: 0, y: 26 });
  gsap.to('[data-reveal]', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.08,
    ease: 'power3.out',
    delay: 0.1,
    clearProps: 'transform,opacity'
  });
  animarEntrada([...el.resultados.querySelectorAll('.rep-vazio')]);
}

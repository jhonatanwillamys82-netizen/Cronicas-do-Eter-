
const $ = s => document.querySelector(s);
const THEME_COLORS = {
  default: '#171923',
  blue: '#0a172e',
  light: '#ffffff',
  black: '#000000',
  purple: '#1a0f28',
  green: '#0c1c14',
  gold: '#221a0e',
  crimson: '#220e14',
  ruby: '#260d16', cyan: '#092329', orange: '#281609',
  pink: '#24102b', emerald: '#092318', navy: '#0c1730', wine: '#260e16',
  galaxy: '#0a0618', ocean: '#021824', infernal: '#0c0404', nature: '#0a1408',
  electric: '#050508', arcane: '#12081c', frost: '#0c141c',
  'verde-dourado': '#0a1408', 'azul-roxo-preto': '#06050c',
  'azul-marinho-profundo': '#050b16', 'azul-celeste': '#0a1624', 'azul-claro': '#e8f4fc',
  'azul-escuro': '#030712', 'azul-eletrico': '#050816', 'azul-gelo': '#0b141c',
  'azul-royal': '#0a0e28', 'azul-turquesa': '#061816',
  'vermelho-escuro': '#120808', 'vermelho-vivo': '#1a0505', 'vermelho-vinho': '#140a10',
  'vermelho-rubi': '#16060c', 'vermelho-escarlate': '#1a0800', 'vermelho-carmesim': '#12040c',
  'vermelho-neon': '#0a0004',
  'vermelho-branco': '#fff5f5', 'vermelho-preto': '#0a0000', 'vermelho-dourado': '#1a0800', 'vermelho-cinza': '#141414',
  'azul-branco': '#f0f9ff', 'azul-preto': '#00040a', 'azul-dourado': '#0a1220', 'azul-prata': '#0f1419', 'azul-neon': '#000014'
};

const BUILTIN_THEMES = ['default', 'blue', 'light', 'black', 'purple', 'green', 'gold', 'crimson', 'ruby', 'cyan', 'orange', 'pink', 'emerald', 'navy', 'wine', 'galaxy', 'ocean', 'infernal', 'nature', 'electric', 'arcane', 'frost', 'verde-dourado', 'azul-roxo-preto', 'azul-marinho-profundo', 'azul-celeste', 'azul-claro', 'azul-escuro', 'azul-eletrico', 'azul-gelo', 'azul-royal', 'azul-turquesa', 'vermelho-escuro', 'vermelho-vivo', 'vermelho-vinho', 'vermelho-rubi', 'vermelho-escarlate', 'vermelho-carmesim', 'vermelho-neon', 'vermelho-branco', 'vermelho-preto', 'vermelho-dourado', 'vermelho-cinza', 'azul-branco', 'azul-preto', 'azul-dourado', 'azul-prata', 'azul-neon', 'spider', 'gwen', 'm-aranha-gwen', 'arco-iris', 'sonic', 'ravena', 'shadow'];

// ==========================================
// ATUALIZAÇÃO 15 — NOVOS TEMAS DE COR (registro extensível, sem imagens)
// Para criar um tema no futuro, adicione UMA linha em NEW_THEMES. O CSS, o item do seletor, a persistência
// e a lista de cores dos participantes são gerados a partir deste registro.
// ==========================================
const NEW_THEMES = [
  // id, rótulo, modo, fundo geral, base dos painéis, destaque, botão, borda do botão, texto do botão, texto, texto secundário
  { id: 'carmesim-vermelho', label: 'Vermelho Carmesim', mode: 'dark',  bg: '#14050a', base: '#2a0a12', accent: '#ff5566', btn: '#a3122a', btnBorder: '#ff5566', btnText: '#fff0f2', text: '#fbe9ec', muted: '#d6a4ac' },
  { id: 'dourado-real',      label: 'Dourado Real',      mode: 'dark',  bg: '#0a0904', base: '#1a1608', accent: '#ffd426', btn: '#8a6a0a', btnBorder: '#ffd426', btnText: '#fff8d0', text: '#fbf3d0', muted: '#cdbf8a' },
  { id: 'rubi-intenso',      label: 'Rubi',              mode: 'dark',  bg: '#1c050e', base: '#3a0a1c', accent: '#ff3d70', btn: '#c2123f', btnBorder: '#ff7a9c', btnText: '#fff0f4', text: '#ffe9ef', muted: '#dca4b4' },
  { id: 'esmeralda-clara',   label: 'Esmeralda',         mode: 'dark',  bg: '#051610', base: '#0a2a22', accent: '#b8ffe4', btn: '#0b7455', btnBorder: '#7dffd0', btnText: '#f0fff9', text: '#eafff7', muted: '#a0d4c4' },
  { id: 'safira',            label: 'Safira',            mode: 'dark',  bg: '#060f26', base: '#0c1f4a', accent: '#d0dbee', btn: '#1c4fd0', btnBorder: '#6c9cff', btnText: '#f2f6ff', text: '#eaf0ff', muted: '#a8b8dc' },
  { id: 'prata',             label: 'Prata',             mode: 'light', bg: '#d5dae1', base: '#eef1f5', accent: '#3d4757', btn: '#556070', btnBorder: '#2f3844', btnText: '#ffffff', text: '#1f2630', muted: '#525d6e' },
  { id: 'rosa-mistico',      label: 'Rosa Místico',      mode: 'dark',  bg: '#150720', base: '#2a0f3a', accent: '#ff8ad0', btn: '#b0207e', btnBorder: '#ff8ad0', btnText: '#fff2fb', text: '#fdeaf7', muted: '#d8a8cc' },
  { id: 'ambar',             label: 'Âmbar',             mode: 'dark',  bg: '#160b03', base: '#2e1a08', accent: '#ffb02e', btn: '#a45506', btnBorder: '#ffb02e', btnText: '#fff6e8', text: '#fff1de', muted: '#d8b88a' },
  { id: 'turquesa',          label: 'Turquesa',          mode: 'dark',  bg: '#03171a', base: '#06282c', accent: '#4de6d8', btn: '#0d7f86', btnBorder: '#4de6d8', btnText: '#e6fffd', text: '#e6fffd', muted: '#9acfcc' },
  { id: 'obsidiana',         label: 'Obsidiana',         mode: 'dark',  bg: '#08080b', base: '#17171c', accent: '#b894ff', btn: '#4a2a8a', btnBorder: '#8a5cd8', btnText: '#f4efff', text: '#ececf2', muted: '#a4a4b8' },
  { id: 'roxo-mistico',      label: 'Roxo Místico',      mode: 'dark',  bg: '#10052a', base: '#251050', accent: '#c58bff', btn: '#6a2bc4', btnBorder: '#c58bff', btnText: '#f6eeff', text: '#f3eaff', muted: '#c2a8e6' },
  { id: 'roxo-prata',        label: 'Roxo e Prata',      mode: 'dark',  bg: '#0d0a16', base: '#1f1a33', accent: '#d3d7e4', btn: '#463a78', btnBorder: '#c4c9d8', btnText: '#f4f5fa', text: '#f0f0f6', muted: '#aeabc4' },
  { id: 'roxo-dourado',      label: 'Roxo e Dourado',    mode: 'dark',  bg: '#150826', base: '#2a1550', accent: '#ffcf4d', btn: '#5a28a0', btnBorder: '#ffcf4d', btnText: '#fff6d6', text: '#f8f0dc', muted: '#cdb6e2' },
  { id: 'lavanda',           label: 'Lavanda',           mode: 'light', bg: '#e4dcf4', base: '#f6f1fd', accent: '#6b46b8', btn: '#7a58c2', btnBorder: '#4f3590', btnText: '#ffffff', text: '#2a1f40', muted: '#584a76' },
  { id: 'roxo-galactico',    label: 'Roxo Galáctico',    mode: 'dark',  bg: '#060414', base: '#15103a', accent: '#7fd8ff', btn: '#4a2db4', btnBorder: '#8fa8ff', btnText: '#eef0ff', text: '#e9eaff', muted: '#a6a8d8' },
  { id: 'roxo-azul',         label: 'Roxo e Azul',       mode: 'dark',  bg: '#0a0e2c', base: '#1c2062', accent: '#a596ff', btn: '#3a44c8', btnBorder: '#8aa0ff', btnText: '#f0f2ff', text: '#ecefff', muted: '#a9b0e2' },
  { id: 'roxo-preto',        label: 'Roxo e Preto',      mode: 'dark',  bg: '#040406', base: '#130c1c', accent: '#a35bff', btn: '#3d1a6e', btnBorder: '#7a3fc8', btnText: '#f2eaff', text: '#eee8f6', muted: '#a398ba' },
  { id: 'violeta-magico',    label: 'Violeta Mágico',    mode: 'dark',  bg: '#1a0833', base: '#32105e', accent: '#e8bcff', btn: '#8a35e8', btnBorder: '#e8bcff', btnText: '#ffffff', text: '#fbf0ff', muted: '#d2aaf2' },
  { id: 'roxo-real',         label: 'Roxo Real',         mode: 'dark',  bg: '#1b0630', base: '#3c0f5e', accent: '#f0d0ff', btn: '#7e1fae', btnBorder: '#d9a0ff', btnText: '#fdf2ff', text: '#f7e8ff', muted: '#cfa6e4' },
  { id: 'roxo-neon',         label: 'Roxo Neon',         mode: 'dark',  bg: '#09001a', base: '#1a0636', accent: '#ff3dff', btn: '#a010e0', btnBorder: '#ff5cff', btnText: '#ffffff', text: '#fff0ff', muted: '#e0a2f4' },

  // Atualização 46 — Brancos, pretos, cinzas, amarelos, dourados e Éter Prismático
  { id: 'branco-puro',        label: 'Branco puro',         mode: 'light', bg: '#fafafa', base: '#ffffff', accent: '#2563eb', btn: '#e5e7eb', btnBorder: '#9ca3af', btnText: '#111827', text: '#111827', muted: '#6b7280' },
  { id: 'branco-gelo',        label: 'Branco gelo',         mode: 'light', bg: '#f0f9ff', base: '#f8fafc', accent: '#0ea5e9', btn: '#e0f2fe', btnBorder: '#38bdf8', btnText: '#0c4a6e', text: '#0f172a', muted: '#64748b' },
  { id: 'branco-pergaminho',  label: 'Branco pergaminho',   mode: 'light', bg: '#faf6ef', base: '#fffdf8', accent: '#b45309', btn: '#f5e6c8', btnBorder: '#d4a017', btnText: '#3b2a0a', text: '#1c1408', muted: '#8a7355' },
  { id: 'preto-absoluto',     label: 'Preto absoluto',      mode: 'dark',  bg: '#000000', base: '#0a0a0a', accent: '#e5e5e5', btn: '#1a1a1a', btnBorder: '#525252', btnText: '#fafafa', text: '#f5f5f5', muted: '#a3a3a3' },
  { id: 'preto-veludo',       label: 'Preto veludo',        mode: 'dark',  bg: '#0c0a0f', base: '#16121c', accent: '#c4b5fd', btn: '#2e1065', btnBorder: '#8b5cf6', btnText: '#ede9fe', text: '#f5f3ff', muted: '#a78bfa' },
  { id: 'preto-carvao',       label: 'Preto carvão',        mode: 'dark',  bg: '#121212', base: '#1e1e1e', accent: '#fbbf24', btn: '#292524', btnBorder: '#78716c', btnText: '#fafaf9', text: '#fafaf9', muted: '#a8a29e' },
  { id: 'cinza-claro',        label: 'Cinza claro',         mode: 'light', bg: '#e5e7eb', base: '#f3f4f6', accent: '#374151', btn: '#d1d5db', btnBorder: '#6b7280', btnText: '#111827', text: '#1f2937', muted: '#6b7280' },
  { id: 'cinza-medio',        label: 'Cinza médio',         mode: 'dark',  bg: '#374151', base: '#4b5563', accent: '#e5e7eb', btn: '#6b7280', btnBorder: '#9ca3af', btnText: '#f9fafb', text: '#f9fafb', muted: '#d1d5db' },
  { id: 'cinza-ardosia',      label: 'Cinza ardósia',       mode: 'dark',  bg: '#0f172a', base: '#1e293b', accent: '#94a3b8', btn: '#334155', btnBorder: '#64748b', btnText: '#f1f5f9', text: '#f1f5f9', muted: '#94a3b8' },
  { id: 'cinza-prata',        label: 'Cinza prata',         mode: 'light', bg: '#c0c5ce', base: '#e8eaef', accent: '#1e293b', btn: '#94a3b8', btnBorder: '#475569', btnText: '#0f172a', text: '#0f172a', muted: '#475569' },
  { id: 'amarelo-claro',      label: 'Amarelo claro',       mode: 'light', bg: '#fefce8', base: '#fef9c3', accent: '#ca8a04', btn: '#fde047', btnBorder: '#eab308', btnText: '#422006', text: '#422006', muted: '#a16207' },
  { id: 'amarelo-vibrante',   label: 'Amarelo vibrante',    mode: 'light', bg: '#fef08a', base: '#fde047', accent: '#a16207', btn: '#eab308', btnBorder: '#ca8a04', btnText: '#422006', text: '#1c1906', muted: '#854d0e' },
  { id: 'amarelo-queimado',   label: 'Amarelo queimado',    mode: 'dark',  bg: '#1c1408', base: '#3d2a0a', accent: '#f59e0b', btn: '#92400e', btnBorder: '#d97706', btnText: '#fffbeb', text: '#fef3c7', muted: '#d4a574' },
  { id: 'dourado-classico',   label: 'Dourado clássico',    mode: 'dark',  bg: '#1a1408', base: '#2c2110', accent: '#d4af37', btn: '#8b6914', btnBorder: '#d4af37', btnText: '#fff8dc', text: '#faf0d0', muted: '#c4a85a' },
  { id: 'dourado-metalico',   label: 'Dourado metálico',    mode: 'dark',  bg: '#12100c', base: '#2a2418', accent: '#f5d76e', btn: '#6b5420', btnBorder: '#c9a227', btnText: '#fff8e7', text: '#f5ecd0', muted: '#b8a878' },
  { id: 'dourado-escuro',     label: 'Dourado escuro',      mode: 'dark',  bg: '#0f0c06', base: '#1f180a', accent: '#b8860b', btn: '#5c4a12', btnBorder: '#9a7b0a', btnText: '#f5e6b8', text: '#e8d9a0', muted: '#a89050' },
  { id: 'dourado-luminoso',   label: 'Dourado luminoso',    mode: 'dark',  bg: '#1a1505', base: '#3a2e0c', accent: '#ffe566', btn: '#c9a000', btnBorder: '#ffe566', btnText: '#1a1500', text: '#fff8d0', muted: '#e0c860' },
  { id: 'eter-prismatico',    label: 'Éter Prismático',     mode: 'dark',  bg: '#0a0618', base: '#1a1040', accent: '#f0abfc', btn: '#5b21b6', btnBorder: '#22d3ee', btnText: '#faf5ff', text: '#f5f3ff', muted: '#c4b5fd' },
];
(function registerNewThemes() {
  const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => '#' + hx(a).map((v, i) => Math.round(v * (1 - t) + hx(b)[i] * t).toString(16).padStart(2, '0')).join('');
  let css = '';
  NEW_THEMES.forEach(t => {
    const dark = t.mode !== 'light';
    const hi = dark ? mix(t.base, '#ffffff', .07) : mix(t.base, '#ffffff', .6);
    const lo = dark ? mix(t.bg, t.base, .5) : mix(t.base, '#ffffff', .75);
    const line = dark ? mix(t.base, t.accent, .38) : mix(t.base, t.accent, .4);
    css += `:root[data-theme="${t.id}"], [data-pcolor="${t.id}"], [data-bcolor="${t.id}"] {
  color-scheme: ${dark ? 'dark' : 'light'};
  --bg: ${t.bg}; --bg-grad: ${dark ? `radial-gradient(ellipse at top, ${mix(t.bg, t.accent, .16)} 0, ${t.bg} 58%)` : `linear-gradient(180deg, ${mix(t.bg, '#ffffff', .45)} 0, ${t.bg} 100%)`};
  --header-bg: ${t.base}ee; --panel: ${t.base}; --panel-grad: linear-gradient(145deg, ${hi}, ${t.base});
  --panel2: ${mix(t.base, dark ? '#ffffff' : '#000000', dark ? .13 : .07)}; --unit-bg: ${lo}; --input-bg: ${dark ? mix(t.bg, '#000000', .25) : '#ffffff'};
  --line: ${line}; --gold: ${t.accent}; --gold-shadow: ${t.accent}40;
  --btn-bg: ${t.btn}; --btn-border: ${t.btnBorder}; --btn-text: ${t.btnText};
  --danger-bg: ${dark ? '#4a2428' : '#fde8e8'}; --danger-border: ${dark ? '#8a4048' : '#c43b3b'}; --danger-text: ${dark ? '#ffdce0' : '#7a1414'};
  --notice-bg: ${mix(t.base, t.accent, dark ? .14 : .1)}; --notice-border: ${mix(t.base, t.accent, .5)}; --notice-text: ${t.text};
  --text: ${t.text}; --muted: ${t.muted}; --bar-bg: ${mix(t.base, dark ? '#ffffff' : '#000000', dark ? .2 : .16)};
  --green: ${dark ? '#6ee7a8' : '#0f7a4a'}; --red: ${dark ? '#ff8080' : '#c42b2b'}; --blue: ${dark ? '#8cc8ff' : '#1d4ed8'};
  --shadow: ${dark ? '0 8px 24px rgba(0,0,0,.45)' : '0 6px 18px rgba(0,0,0,.18)'}; --modal-backdrop: ${dark ? 'rgba(0,0,0,.7)' : 'rgba(20,30,50,.5)'};
}
`;
    THEME_COLORS[t.id] = t.bg;
    BUILTIN_THEMES.push(t.id);
  });
  const st = document.createElement('style'); st.id = 'newThemeStyle'; st.textContent = css; document.head.appendChild(st);
  const sel = document.getElementById('themeSelect');
  if (sel) {
    NEW_THEMES.forEach(t => { const o = document.createElement('option'); o.value = t.id; o.textContent = t.label; sel.appendChild(o); });
  }
})();


function applyTheme(theme) {
  if (theme === 'm-aranha-gwen') theme = 'gwen';
  const valid = BUILTIN_THEMES.includes(theme) ? theme : 'default';
  document.documentElement.setAttribute('data-theme', valid);
  // Clear any leftover custom style from previous version
  const styleEl = document.getElementById('customThemeStyle');
  if (styleEl) styleEl.textContent = '';
  const meta = $('#metaThemeColor');
  if (meta) meta.setAttribute('content', THEME_COLORS[valid] || THEME_COLORS.default);
  const sel = $('#themeSelect');
  if (sel && sel.value !== valid) sel.value = valid;
  try { localStorage.setItem('m7theme', valid); } catch (e) {}
}

// Migrate: if old custom theme id was saved, fall back to default
(function initTheme() {
  let saved = 'default';
  try { saved = localStorage.getItem('m7theme') || 'default'; } catch (e) {}
  if (!BUILTIN_THEMES.includes(saved)) {
    saved = 'default';
    try { localStorage.setItem('m7theme', saved); } catch (e) {}
  }
  applyTheme(saved);
})();

$('#themeSelect').onchange = e => applyTheme(e.target.value);

// ========== ATUALIZAÇÃO 14 — SONS DE TECLA + TOPO RECOLHÍVEL ==========
const SFX_KEY = 'm7sfx';
let sfxCfg = { enabled: true, volume: 0.85, style: 'ether' };
try {
  const raw = JSON.parse(localStorage.getItem(SFX_KEY) || 'null');
  if (raw && typeof raw === 'object') {
    sfxCfg.enabled = raw.enabled !== false;
    sfxCfg.volume = Math.max(0, Math.min(1, Number.isFinite(Number(raw.volume)) ? Number(raw.volume) : 0.85));
    if (raw.style === 'crystal' || raw.style === 'soft' || raw.style === 'classic' || raw.style === 'ether') sfxCfg.style = raw.style;
  }
} catch (e) {}
function saveSfxCfg() {
  try { localStorage.setItem(SFX_KEY, JSON.stringify({ enabled: sfxCfg.enabled, volume: sfxCfg.volume, style: sfxCfg.style || 'ether' })); } catch (e) {}
}

// Atualização 61: eleva uma única vez o volume salvo anteriormente, sem sobrescrever ajustes futuros do usuário.
try {
  const boostKey = 'ce_sfx_volume_boost_v61';
  if (localStorage.getItem(boostKey) !== '1') {
    if (sfxCfg.volume > 0) sfxCfg.volume = Math.min(1, sfxCfg.volume * 1.25);
    localStorage.setItem(boostKey, '1');
    saveSfxCfg();
  }
} catch (e) {}
let audioCtx = null;
function ensureAudio() {
  if (!audioCtx) {
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
  }
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

function _noiseBurst(dur, gainMul, delay, filterFreq) {
  const ctx = ensureAudio();
  if (!ctx || !sfxCfg.enabled) return;
  const t0 = ctx.currentTime + (delay || 0);
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const g = ctx.createGain();
  const vol = sfxCfg.volume * (gainMul == null ? 0.18 : gainMul) * 1.35;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  let node = src;
  if (filterFreq) {
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = filterFreq;
    f.Q.value = 0.8;
    src.connect(f); node = f;
  }
  node.connect(g); g.connect(ctx.destination);
  src.start(t0); src.stop(t0 + dur + 0.02);
}
function playDiceRollSound() {
  if (!sfxCfg.enabled) return;
  // Dados quicando na mesa — vários cliques de ruído filtrado
  for (let i = 0; i < 8; i++) {
    const d = 0.05 + i * 0.07;
    const vol = 0.07 * (1 - i * 0.08);
    _noiseBurst(0.045 + Math.random() * 0.02, vol, d, 800 + Math.random() * 1200);
    _tone(180 + Math.random() * 80, 0.03, 'triangle', vol * 0.5, d);
  }
  _noiseBurst(0.08, 0.05, 0.58, 600);
}
function _tone(freq, dur, type, gainMul, delay, slideTo) {
  const ctx = ensureAudio();
  if (!ctx || !sfxCfg.enabled) return;
  const t0 = ctx.currentTime + (delay || 0);
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type || 'sine';
  o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.linearRampToValueAtTime(slideTo, t0 + dur * 0.9);
  g.gain.setValueAtTime(0.0001, t0);
  const vol = sfxCfg.volume * (gainMul == null ? 0.22 : gainMul) * 1.35;
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(ctx.destination);
  o.start(t0); o.stop(t0 + dur + 0.02);
}
/** Clique curto de teclado — um pouco mais alto que a v13, sem exagero. */
function playKeyClick(variant) {
  if (!sfxCfg.enabled) return;
  const st = sfxCfg.style || 'ether';
  if (st === 'crystal') {
    _tone(880 + (variant||1)*40, 0.05, 'sine', 0.05);
    _tone(1320, 0.06, 'triangle', 0.03, 0.02);
  } else if (st === 'classic') {
    _tone(700, 0.03, 'square', 0.08);
  } else if (st === 'soft') {
    _tone(420, 0.05, 'sine', 0.05);
  } else {
    // ether — mágico suave
    if (variant === 2) {
      _tone(540, 0.045, 'sine', 0.06);
      _tone(810, 0.05, 'triangle', 0.035, 0.025);
    } else if (variant === 3) {
      _tone(480, 0.05, 'sine', 0.055);
    } else {
      _tone(500, 0.04, 'sine', 0.06);
      _tone(360, 0.035, 'triangle', 0.03, 0.018);
    }
  }
}
function playSfx(kind) {
  if (!sfxCfg.enabled) return;
  try {
    // Dados: rolagem realista + resultados mínimo / normal / máximo
    if (kind === 'dice') {
      playDiceRollSound();
      return;
    }
    if (kind === 'diceDone') {
      // Resultado normal — toque suave e natural
      _tone(420, 0.09, 'sine', 0.06);
      _tone(630, 0.1, 'triangle', 0.04, 0.05);
      return;
    }
    if (kind === 'diceFail') {
      // Resultado mínimo — tom baixo e seco
      _noiseBurst(0.1, 0.06, 0, 200);
      _tone(140, 0.16, 'triangle', 0.08, 0, 70);
      return;
    }
    if (kind === 'diceCrit') {
      // Resultado máximo — brilho mágico sutil (Éter)
      _tone(520, 0.1, 'sine', 0.07);
      _tone(780, 0.12, 'sine', 0.06, 0.06);
      _tone(1170, 0.16, 'triangle', 0.05, 0.12);
      _tone(1560, 0.1, 'sine', 0.03, 0.2);
      return;
    }
    // Todo o restante: som de tecla
    if (kind === 'confirm' || kind === 'turn') playKeyClick(2);
    else if (kind === 'cancel') playKeyClick(3);
    else playKeyClick(1);
  } catch (e) {}
}
function syncSfxUi() {
  const btn = document.getElementById('sfxToggleBtn');
  const vol = document.getElementById('sfxVolume');
  if (btn) {
    btn.textContent = sfxCfg.enabled ? '🔊' : '🔇';
    btn.title = sfxCfg.enabled ? 'Silenciar sons' : 'Ativar sons';
  }
  if (vol) vol.value = String(Math.round(sfxCfg.volume * 100));
}
(function bindSfxControls() {
  const btn = document.getElementById('sfxToggleBtn');
  const vol = document.getElementById('sfxVolume');
  if (btn) btn.onclick = () => {
    ensureAudio();
    sfxCfg.enabled = !sfxCfg.enabled;
    saveSfxCfg();
    syncSfxUi();
    if (sfxCfg.enabled) playSfx('confirm');
  };
  if (vol) {
    vol.value = String(Math.round(sfxCfg.volume * 100));
    vol.oninput = () => {
      sfxCfg.volume = Math.max(0, Math.min(1, (Number(vol.value) || 0) / 100));
      saveSfxCfg();
    };
  }
  syncSfxUi();
  document.addEventListener('click', (e) => {
    const t = e.target.closest('button, .check-label, .dice-choice');
    if (!t) return;
    if (t.id === 'sfxToggleBtn' || t.id === 'sfxVolume' || t.id === 'headerToggleBtn') return;
    if (t.closest('#dicePanel') && (t.id === 'diceFace' || t.id === 'rollDiceBtn')) return;
    const id = t.id || '';
    if (id === 'nextBtn' || id === 'prevBtn') playSfx('turn');
    else if (id === 'confirmSkillFx' || id === 'confirmPassiveUse' || id === 'confirmHeals' || id === 'applyManual' || id === 'useAuto') playSfx('confirm');
    else if (id === 'cancelSkillFx' || id === 'cancelPassiveUse' || id === 'skipHeals' || (t.classList && t.classList.contains('secondary') && /cancel|fechar|voltar/i.test(t.textContent || ''))) playSfx('cancel');
    else if (t.tagName === 'BUTTON') playSfx('ui');
  }, true);
})();

// Topo recolhível (preferência m7headerCollapsed)
(function bindHeaderToggle() {
  const KEY = 'm7headerCollapsed';
  const header = document.querySelector('header');
  const btn = document.getElementById('headerToggleBtn');
  if (!header || !btn) return;
  const apply = (collapsed) => {
    header.classList.toggle('header-collapsed', !!collapsed);
    btn.textContent = collapsed ? '▼ Expandir topo' : '▲ Recolher topo';
    btn.title = collapsed ? 'Mostrar área superior' : 'Ocultar área superior';
    try { localStorage.setItem(KEY, collapsed ? '1' : '0'); } catch (e) {}
  };
  let collapsed = false;
  try { collapsed = localStorage.getItem(KEY) === '1'; } catch (e) {}
  apply(collapsed);
  btn.onclick = () => {
    apply(!header.classList.contains('header-collapsed'));
    try { playSfx('ui'); } catch (e) {}
  };
})();




// ==========================================
// ATUALIZAÇÃO 50 — ARMAZENAMENTO SEGURO (CEStore)
// Backups automáticos antes de qualquer alteração, cópia anterior (um passo atrás) de cada
// gravação, proteção contra gravar lista vazia/ilegível sobre dados válidos e varredura de
// dados antigos para recuperação. Nada aqui apaga dados do usuário sem ele pedir.
// ==========================================
const CEStore = (function () {
  const BK_PREFIX = 'ce_backup_v50_';
  const PREV_PREFIX = 'ce_prev_';
  const CORRUPT_PREFIX = 'ce_corrupt_';
  const CRIT = ['m7state', 'm7charlib', 'm7bestiary'];
  const MAX_RECENT = 3;
  const api = { loadErrors: {}, allowEmpty: {}, startupInfo: {} };

  const rawGet = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const rawSet = (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } };
  const rawDel = (k) => { try { localStorage.removeItem(k); } catch (e) {} };
  const keys = () => { const out = []; try { for (let i = 0; i < localStorage.length; i++) out.push(localStorage.key(i)); } catch (e) {} return out; };
  api.rawGet = rawGet; api.keys = keys;

  // Lê e valida uma lista JSON. ok=false quando o texto existe mas não é uma lista legível.
  function parseList(raw) {
    if (raw === null || raw === undefined || raw === '') return { ok: true, list: [], empty: true };
    try {
      const v = JSON.parse(raw);
      if (Array.isArray(v)) return { ok: true, list: v, empty: v.length === 0 };
      return { ok: false, list: [], empty: true };
    } catch (e) { return { ok: false, list: [], empty: true }; }
  }
  api.parseList = parseList;

  function parseObj(raw) {
    try { const v = JSON.parse(raw); return (v && typeof v === 'object') ? v : null; } catch (e) { return null; }
  }
  api.parseObj = parseObj;

  function countChars(data) {
    const cl = parseList(data && data.m7charlib);
    return cl.ok ? cl.list.length : 0;
  }

  function listBackups() {
    const out = [];
    keys().filter(k => k && k.indexOf(BK_PREFIX) === 0).forEach(k => {
      const o = parseObj(rawGet(k));
      if (o && o.data && typeof o.data === 'object') out.push({ key: k, ts: Number(o.ts) || 0, reason: o.reason || '', data: o.data, chars: countChars(o.data) });
    });
    return out.sort((a, b) => b.ts - a.ts);
  }
  api.listBackups = listBackups;

  function rotate() {
    const all = listBackups();
    const keep = new Set(all.slice(0, MAX_RECENT).map(b => b.key));
    // protege o backup com mais personagens (nunca é descartado por rodízio)
    const best = all.slice().sort((a, b) => b.chars - a.chars || b.ts - a.ts)[0];
    if (best && best.chars > 0) keep.add(best.key);
    all.forEach(b => { if (!keep.has(b.key)) rawDel(b.key); });
  }

  // Cria um backup se os dados críticos mudaram desde o último. Devolve a chave ou null.
  api.makeBackup = function (reason) {
    const data = {};
    let any = false;
    CRIT.forEach(k => { const r = rawGet(k); if (r !== null && r !== '' && r !== '[]') { data[k] = r; any = true; } });
    if (!any) return null;
    const last = listBackups()[0];
    if (last && CRIT.every(k => (last.data[k] || null) === (data[k] || null))) return last.key;
    const key = BK_PREFIX + Date.now();
    const payload = JSON.stringify({ ts: Date.now(), reason: reason || 'automático', app: 'Crônicas do Éter 50', data });
    if (!rawSet(key, payload)) {
      // sem espaço: libera backups mais antigos (preservando o melhor) e tenta uma vez
      const all = listBackups();
      const best = all.slice().sort((a, b) => b.chars - a.chars)[0];
      all.slice().reverse().forEach(b => { if (!(best && b.key === best.key) && !rawGet(key)) { rawDel(b.key); rawSet(key, payload); } });
      if (!rawGet(key)) return null;
    }
    rotate();
    return key;
  };

  // Inicialização: executa ANTES de carregar os dados. Só lê e copia.
  api.startup = function () {
    const info = api.startupInfo;
    ['m7charlib', 'm7bestiary'].forEach(k => {
      const raw = rawGet(k);
      const p = parseList(raw);
      if (!p.ok) {
        api.loadErrors[k] = true;
        // guarda o conteúdo ilegível para análise/recuperação e BLOQUEIA gravações por cima dele
        rawSet(CORRUPT_PREFIX + k + '_' + Date.now(), raw);
        info[k] = 'ilegível';
      } else info[k] = p.list.length;
    });
    const st = rawGet('m7state');
    if (st && !parseObj(st)) { api.loadErrors.m7state = true; rawSet(CORRUPT_PREFIX + 'm7state_' + Date.now(), st); }
    try { info.backup = api.makeBackup('ao abrir o aplicativo'); } catch (e) { info.backup = null; }
  };

  // Gravação protegida. Devolve true se gravou.
  api.write = function (key, value) {
    const isList = (key === 'm7charlib' || key === 'm7bestiary');
    if (isList && api.loadErrors[key]) { console.warn('CEStore: gravação bloqueada (dados anteriores ilegíveis):', key); return false; }
    const cur = rawGet(key);
    if (isList) {
      const curP = parseList(cur), newP = parseList(value);
      if (newP.empty && curP.ok && !curP.empty && !api.allowEmpty[key]) {
        console.warn('CEStore: recusou gravar lista vazia sobre lista com dados:', key);
        try { api.makeBackup('lista vazia recusada'); } catch (e) {}
        return false;
      }
    }
    api.allowEmpty[key] = false;
    // cópia do valor anterior (um passo atrás), só quando mudou e era válido
    if (cur && cur !== value && cur !== '[]') { if (!rawSet(PREV_PREFIX + key, cur)) rawDel(PREV_PREFIX + key); }
    try { localStorage.setItem(key, value); return true; }
    catch (e) {
      // sem espaço: remove somente a cópia anterior e tenta de novo
      rawDel(PREV_PREFIX + key);
      try { localStorage.setItem(key, value); return true; } catch (e2) { console.warn('CEStore: falha ao gravar', key, e2); return false; }
    }
  };
  return api;
})();
try { CEStore.startup(); } catch (e) { console.warn('CEStore.startup', e); }

const fresh = () => ({ units: [], active: 0, round: 1, heal: 10, mana: 10, chest: [] });
let state;
try {
  state = JSON.parse(localStorage.getItem('m7state') || 'null') || fresh();
} catch (e) {
  state = fresh();
}

state.units = Array.isArray(state.units) ? state.units : [];
delete state.log; // Atualização 28: o Registro da Batalha foi removido; descarta o campo antigo dos dados salvos
state.chest = Array.isArray(state.chest) ? state.chest : [];
state.round = state.round || 1;
state.active = Math.max(0, Math.min(state.active || 0, Math.max(0, state.units.length - 1)));

// ==========================================
// ATUALIZAÇÃO 12 — CONSTANTES E AUXILIARES
// ==========================================
const EQUIP_SLOTS = [
  ['weapon', 'Arma principal'], ['weapon2', 'Arma secundária'], ['weapon3', 'Arma terciária'],
  ['armor', 'Armadura'],
  ['accessory1', 'Acessório 1'], ['accessory2', 'Acessório 2'], ['accessory3', 'Acessório 3']
];
const SLOT_GROUPS = {
  weapon: ['weapon', 'weapon2', 'weapon3'],
  armor: ['armor'],
  accessory: ['accessory1', 'accessory2', 'accessory3']
};
function slotGroupOf(slot) {
  if (/^accessory/.test(slot || '')) return 'accessory';
  if (slot === 'armor') return 'armor';
  return 'weapon';
}
function emptyEquipment() {
  const o = {};
  EQUIP_SLOTS.forEach(([k]) => { o[k] = null; });
  return o;
}
const TURN_FX_DEFS = [
  ['regenHp', 'Regenerar HP por turno'],
  ['regenMana', 'Regenerar Mana por turno'],
  ['drainHp', 'Diminuir HP por turno'],
  ['drainMana', 'Diminuir Mana por turno']
];
function itemTurnFx(it) {
  const out = {};
  TURN_FX_DEFS.forEach(([k]) => {
    const f = it && it.turnFx && it.turnFx[k];
    out[k] = { on: !!(f && f.on), val: Math.max(0, Math.floor(Number(f && f.val) || 0)) };
  });
  return out;
}
function newId(prefix) {
  return prefix + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
}
function hasSkillEffect(d) {
  return !!(d && String(d.effectName || '').trim());
}
const signed = n => (n >= 0 ? '+' : '−') + Math.abs(n);

function ensureBaseStats(u) {
  if (!u.baseStats || typeof u.baseStats !== 'object') {
    u.baseStats = {
      maxHp: Number(u.maxHp) || 60,
      maxMana: Number(u.maxMana) || 100,
      str: Number(u.str) || 0,
      magic: Number(u.magic) || 0,
      intelligence: Number(u.intelligence) || 0,
      def: Number(u.def) || 0
    };
  }
  if (u.subRace === undefined || u.subRace === null) u.subRace = '';
  if (u.subClass === undefined || u.subClass === null) u.subClass = '';
  u.identityMods = normalizeIdentityMods(u.identityMods);
  u.skills = (u.skills || []).map(s => {
    const hasHybrid = typeof s.useStr === 'boolean' || typeof s.useMagic === 'boolean';
    const useStr = hasHybrid ? !!s.useStr : (s.bonus !== false && s.type !== 'magic');
    const useMagic = hasHybrid ? !!s.useMagic : (s.bonus !== false && s.type === 'magic');
    return {
      ...s,
      useStr,
      useMagic,
      aoeEnemies: !!s.aoeEnemies,
      recoverHp: !!s.recoverHp,
      recoverMana: !!s.recoverMana,
      ignoreDefense: !!s.ignoreDefense,
      ignoreDefenseMode: (s.ignoreDefenseMode === 'fixed') ? 'fixed' : 'all',
      ignoreDefenseValue: Math.max(0, Math.floor(Number(s.ignoreDefenseValue) || 0)),
      cooldownLeft: Number(s.cooldownLeft) || 0,
      effectName: String(s.effectName || '').trim(),
      effectDesc: String(s.effectDesc || ''),
      effectTurns: Math.max(0, Math.floor(Number(s.effectTurns) || 0))
    };
  }).map(normalizeSkillEffects);
  u.effects = Array.isArray(u.effects) ? u.effects : [];
  u.xp = Math.max(0, Number(u.xp) || 0);
  u.xpNext = Math.max(1, Number(u.xpNext) || 100);
  u.coins = Math.max(0, Number(u.coins) || 0);
  if (u.points === undefined || u.points === null) u.points = 0;
  u.points = Math.max(0, Math.floor(Number(u.points) || 0));
  u.inventory = Array.isArray(u.inventory) ? u.inventory : [];
  u.equipment = u.equipment && typeof u.equipment === 'object' ? u.equipment : {};
  // Migração: garante todos os espaços novos sem perder o que já estava equipado
  EQUIP_SLOTS.forEach(([k]) => { if (!(k in u.equipment)) u.equipment[k] = null; });
  u.passives = (Array.isArray(u.passives) ? u.passives : []).map(p => normalizePassive(p));
  if (!Array.isArray(u.lorePassives)) u.lorePassives = [];
  if (u.critFailAttr !== 'magic' && u.critFailAttr !== 'both') u.critFailAttr = 'str';
  u.lorePassives = u.lorePassives.map(p => ({
    id: p && p.id ? p.id : newId('lp'),
    name: String((p && p.name) || '').slice(0, 80),
    desc: String((p && p.desc) || '').slice(0, 500)
  })).filter(p => p.name);
  if (u.team === undefined || u.team === null) u.team = '';
  if (u.fromCharLib === undefined) u.fromCharLib = null;
  if (u.fromBestiary === undefined) u.fromBestiary = null;
  if (u.syncToLib === undefined) u.syncToLib = !!(u.fromCharLib || u.fromBestiary);
  if (u.defeated === undefined) u.defeated = (Number(u.hp) || 0) <= 0;
  if (u.regenHp === undefined || u.regenHp === null) u.regenHp = 0;
  if (u.regenMana === undefined || u.regenMana === null) u.regenMana = 0;
  u.regenHp = Number(u.regenHp) || 0;
  u.regenMana = Number(u.regenMana) || 0;
  // Turnos extras: turnSlots = total de ações por ciclo (mín. 1); turnsLeft = restantes no ciclo atual
  if (u.turnSlots === undefined || u.turnSlots === null) u.turnSlots = 1;
  u.turnSlots = Math.max(1, Math.floor(Number(u.turnSlots) || 1));
  if (u.turnsLeft === undefined || u.turnsLeft === null) u.turnsLeft = u.turnSlots;
  u.turnsLeft = Math.max(0, Math.floor(Number(u.turnsLeft) || 0));
  if (u.turnsLeft > u.turnSlots) u.turnsLeft = u.turnSlots;
}

state.units.forEach(ensureBaseStats);

// Atualização 60: cada batalha mantém um snapshot independente.
if (!Array.isArray(state.battles) || !state.battles.length) {
  state.battles = [{ id: 'battle-' + Date.now(), name: 'Batalha 1', units: deepClone(state.units), active: state.active || 0, round: state.round || 1, chest: deepClone(state.chest || []), heal: state.heal ?? 10, mana: state.mana ?? 10 }];
  state.currentBattleId = state.battles[0].id;
}
state.battles.forEach((b, i) => {
  if (!b.id) b.id = 'battle-' + Date.now() + '-' + i;
  if (!b.name) b.name = 'Batalha ' + (i + 1);
  b.units = Array.isArray(b.units) ? b.units : [];
  b.units.forEach(ensureBaseStats);
  b.active = Math.max(0, Math.min(Number(b.active) || 0, Math.max(0, b.units.length - 1)));
  b.round = Number(b.round) || 1;
  b.chest = Array.isArray(b.chest) ? b.chest : [];
});
if (!state.battles.some(b => b.id === state.currentBattleId)) state.currentBattleId = state.battles[0].id;
let currentBattleId = state.currentBattleId;
function captureCurrentBattle() {
  const b = state.battles.find(x => x.id === currentBattleId);
  if (!b) return;
  b.units = deepClone(state.units); b.active = state.active; b.round = state.round; b.chest = deepClone(state.chest || []);
  b.heal = state.heal; b.mana = state.mana;
}
function switchBattle(id) {
  captureCurrentBattle();
  const b = state.battles.find(x => x.id === id); if (!b) return;
  currentBattleId = id; state.currentBattleId = id;
  state.units = deepClone(b.units); state.active = b.active || 0; state.round = b.round || 1;
  state.chest = deepClone(b.chest || []); state.heal = b.heal ?? 10; state.mana = b.mana ?? 10;
  undoStack = []; try { localStorage.removeItem('m7undo'); } catch(e) {}
  save(); renderBattleSwitcher();
}
function renderBattleSwitcher() {
  const host = document.getElementById('battleSwitcher'); if (!host) return;
  host.innerHTML = `<div class="row between" style="flex-wrap:wrap"><b>Batalhas abertas</b><button type="button" id="createBattle60" class="small-btn">+ Nova batalha</button></div><div class="row" style="flex-wrap:wrap;margin-top:8px">${state.battles.map(b => `<button type="button" class="${b.id===currentBattleId?'':'secondary'} small-btn" data-battle60="${esc(b.id)}">${esc(b.name)}</button>`).join('')}</div><button type="button" id="endBattle60" class="danger small-btn" style="margin-top:9px">Encerrar batalha</button>`;
  host.querySelectorAll('[data-battle60]').forEach(btn => btn.onclick = () => switchBattle(btn.dataset.battle60));
  document.getElementById('createBattle60').onclick = () => {
    captureCurrentBattle(); const n = state.battles.length + 1;
    const b = {id:'battle-'+Date.now(), name:'Batalha '+n, units:[], active:0, round:1, chest:[], heal:state.heal??10, mana:state.mana??10};
    state.battles.push(b); switchBattle(b.id);
  };
  document.getElementById('endBattle60').onclick = endCurrentBattle60;
}
function endCurrentBattle60() {
  const b = state.battles.find(x => x.id === currentBattleId); if (!b) return;
  modal('Encerrar ' + esc(b.name), `<div class="formstack"><div class="notice">O que deseja fazer com os ${b.units.length} participante(s) desta batalha?</div><button id="endDelete60" class="danger">Apagar participantes e encerrar</button><button id="endStore60">Enviar participantes às respectivas Bibliotecas e encerrar</button><button id="endCancel60" class="secondary">Cancelar</button></div>`);
  document.getElementById('endCancel60').onclick = close;
  document.getElementById('endDelete60').onclick = () => { if (!confirm('Confirma apagar os participantes desta batalha?')) return; finishEnd60(false); };
  document.getElementById('endStore60').onclick = () => { if (!confirm('Confirma enviar todos os participantes às suas Bibliotecas e encerrar esta batalha?')) return; finishEnd60(true); };
  function finishEnd60(store) {
    if (store) b.units.forEach(u => {
      const snap = snapshotUnitForStorage(deepClone(u));
      if (u.kind === 'Personagem') { const id=u.fromCharLib || newId('char'); const i=charLib.findIndex(x=>x.id===id); const rec={...snap,id}; if(i>=0) charLib[i]=rec; else charLib.push(rec); }
      else { const id=u.fromBestiary || newId('creature'); const i=bestiary.findIndex(x=>x.id===id); const rec={...snap,id,category:snap.category||'Monstros'}; if(i>=0) bestiary[i]=rec; else bestiary.push(rec); }
    });
    if (store) { saveCharLib(); saveBestiary(); }
    const idx=state.battles.findIndex(x=>x.id===currentBattleId); state.battles.splice(idx,1);
    if (!state.battles.length) state.battles.push({id:'battle-'+Date.now(),name:'Batalha 1',units:[],active:0,round:1,chest:[],heal:10,mana:10});
    const next=state.battles[Math.max(0,Math.min(idx,state.battles.length-1))]; close(); switchBattle(next.id); renderBattleSwitcher();
  }
}


// UI only: which unit cards are collapsed (index -> true). Does not affect battle data.
let collapsedUnits = {};
try {
  const savedCollapse = JSON.parse(localStorage.getItem('m7collapsed') || '{}');
  if (savedCollapse && typeof savedCollapse === 'object') collapsedUnits = savedCollapse;
} catch (e) { collapsedUnits = {}; }
function saveCollapsed() {
  try { localStorage.setItem('m7collapsed', JSON.stringify(collapsedUnits)); } catch (e) {}
}
function isUnitCollapsed(i) { return !!collapsedUnits[String(i)]; }
function toggleUnitCollapse(i) {
  const k = String(i);
  if (collapsedUnits[k]) delete collapsedUnits[k];
  else collapsedUnits[k] = true;
  saveCollapsed();
  render();
}


// Pilha de desfazer ações (mantida em memória e persistida com limite seguro)
let undoStack = [];
try {
  const savedUndo = JSON.parse(localStorage.getItem('m7undo') || '[]');
  if (Array.isArray(savedUndo)) undoStack = savedUndo;
} catch (e) {
  undoStack = [];
}

function pushUndoSnapshot(label = 'Ação') {
  const snapshot = {
    label,
    units: JSON.parse(JSON.stringify(state.units)),
    active: state.active,
    round: state.round,
    chest: JSON.parse(JSON.stringify(state.chest || []))
  };
  undoStack.push(snapshot);
  if (undoStack.length > 25) undoStack.shift();
  try { localStorage.setItem('m7undo', JSON.stringify(undoStack)); } catch (e) {}
}

function performUndo() {
  if (!undoStack.length) {
    alert('Não há nenhuma ação recente para desfazer.');
    return;
  }
  try {
    const snap = undoStack.pop();
    state.units = Array.isArray(snap.units) ? snap.units : [];
    state.units.forEach(ensureBaseStats);
    state.active = Math.max(0, Math.min(snap.active || 0, Math.max(0, state.units.length - 1)));
    state.round = snap.round || 1;
    state.chest = Array.isArray(snap.chest) ? snap.chest : (state.chest || []);
    try { localStorage.setItem('m7undo', JSON.stringify(undoStack)); } catch (e) {}
    
    save();
  } catch (err) {
    console.error('Erro ao desfazer:', err);
    alert('Não foi possível desfazer a ação. Tente novamente.');
    try { save(); } catch (e2) { render(); }
  }
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

/** Snapshot completo do participante para Biblioteca/Biblioteca de Inimigos */
function snapshotUnitForStorage(u) {
  ensureBaseStats(u);
  return {
    name: u.name,
    kind: u.kind,
    race: u.race || '',
    subRace: u.subRace || '',
    className: u.className || '',
    subClass: u.subClass || '',
    identityMods: normalizeIdentityMods(u.identityMods),
    evoProgression: deepClone(u.evoProgression || { skills: {}, mods: {} }),
    basicAttack: u.basicAttack && typeof u.basicAttack === 'object' ? {
      name: String(u.basicAttack.name || 'Ataque básico').slice(0, 60),
      power: Math.max(0, Math.floor(Number(u.basicAttack.power) || 0)),
      useStr: !!u.basicAttack.useStr,
      useMagic: !!u.basicAttack.useMagic
    } : { name: 'Ataque básico', power: 5, useStr: true, useMagic: false },
    critFailAttr: (u.critFailAttr === 'magic' || u.critFailAttr === 'both') ? u.critFailAttr : 'str',
    level: u.level || 1,
    xp: Math.max(0, Number(u.xp)||0), xpNext: Math.max(1, Number(u.xpNext)||100), coins: Math.max(0, Number(u.coins)||0),
    points: Math.max(0, Number(u.points)||0), evoPoints: Math.max(0, Number(u.evoPoints)||0),
    rewardXp: Math.max(0, Number(u.rewardXp)||0), rewardCoins: Math.max(0, Number(u.rewardCoins)||0), rewardsGranted: false,
    category: u.category || (u.kind === 'Monstro' ? 'Monstros' : ''),
    isBoss: !!u.isBoss,
    description: u.description || '',
    lore: u.lore || '',
    resistances: u.resistances || '',
    weaknesses: u.weaknesses || '',
    rewards: u.rewards || '',
    notes: u.notes || '',
    image: u.image || '',
    panelColor: u.panelColor || '',
    badgeColor: u.badgeColor || '',
    hp: Number(u.hp) || 0,
    maxHp: Number(u.maxHp) || 60,
    mana: Number(u.mana) || 0,
    maxMana: Number(u.maxMana) || 0,
    lastHp: Number(u.hp) || 0,
    lastMana: Number(u.mana) || 0,
    str: Number(u.str) || 0,
    magic: Number(u.magic) || 0,
    intelligence: Number(u.intelligence) || 0,
    def: Number(u.def) || 0,
    regenHp: Number(u.regenHp) || 0,
    regenMana: Number(u.regenMana) || 0,
    baseStats: { ...(deepClone(u.baseStats || {})), intelligence: Number(u.intelligence) || 0 },
    skills: (u.skills || []).map(s => {
      try { return JSON.parse(JSON.stringify(s)); } catch (e) { return deepClone(s); }
    }),
    passives: deepClone(u.passives || []),
    lorePassives: deepClone(u.lorePassives || []),
    effects: deepClone(u.effects || []),
    inventory: deepClone(u.inventory || []),
    equipment: deepClone(u.equipment || emptyEquipment()),
    team: u.team || '',
    turnSlots: Math.max(1, Math.floor(Number(u.turnSlots) || 1)),
    turnsLeft: Math.max(0, Math.floor(Number(u.turnsLeft) ?? Math.max(1, Number(u.turnSlots) || 1))),
    defeated: !!u.defeated || (Number(u.hp) || 0) <= 0,
    // skill effects preserved via deepClone(u.skills)
  };
}

function unitFromStoredRecord(rec, opts) {
  // opts: { restoreAll: boolean, linkField: 'fromCharLib'|'fromBestiary', linkId }
  const restoreAll = !!(opts && opts.restoreAll);
  const snap = deepClone(rec);
  const maxHp = Number(snap.maxHp) || 60;
  const maxMana = Number(snap.maxMana) || 0;
  const unit = {
    name: snap.name,
    kind: snap.kind || (opts && opts.linkField === 'fromBestiary' ? 'Monstro' : 'Personagem'),
    race: snap.race || snap.category || '',
    subRace: snap.subRace || '',
    className: snap.className || (snap.isBoss ? 'Chefe' : ''),
    subClass: snap.subClass || '',
    identityMods: normalizeIdentityMods(snap.identityMods),
    basicAttack: snap.basicAttack && typeof snap.basicAttack === 'object' ? {
      name: String(snap.basicAttack.name || 'Ataque básico').slice(0, 60),
      power: Math.max(0, Math.floor(Number(snap.basicAttack.power) || 0)),
      useStr: !!snap.basicAttack.useStr,
      useMagic: !!snap.basicAttack.useMagic
    } : { name: 'Ataque básico', power: 5, useStr: true, useMagic: false },
    critFailAttr: (snap.critFailAttr === 'magic' || snap.critFailAttr === 'both') ? snap.critFailAttr : 'str',
    level: snap.level || 1,
    xp: Math.max(0, Number(snap.xp)||0), xpNext: Math.max(1, Number(snap.xpNext)||100), coins: Math.max(0, Number(snap.coins)||0),
    points: Math.max(0, Number(snap.points)||0), evoPoints: Math.max(0, Number(snap.evoPoints)||0),
    rewardXp: Math.max(0, Number(snap.rewardXp)||0), rewardCoins: Math.max(0, Number(snap.rewardCoins)||0), rewardsGranted: false,
    category: snap.category || '',
    isBoss: !!snap.isBoss,
    description: snap.description || '',
    lore: snap.lore || '',
    image: snap.image || '',
    panelColor: snap.panelColor || '',
    badgeColor: snap.badgeColor || '',
    maxHp,
    maxMana,
    hp: restoreAll ? maxHp : Math.min(maxHp, Number(snap.hp != null ? snap.hp : snap.lastHp != null ? snap.lastHp : maxHp) || maxHp),
    mana: restoreAll ? maxMana : Math.min(maxMana, Number(snap.mana != null ? snap.mana : snap.lastMana != null ? snap.lastMana : maxMana) || 0),
    str: Number(snap.str) || 0,
    magic: Number(snap.magic) || 0,
    intelligence: Number(snap.intelligence) || 0,
    def: Number(snap.def) || 0,
    regenHp: Number(snap.regenHp) || 0,
    regenMana: Number(snap.regenMana) || 0,
    turnSlots: Math.max(1, Math.floor(Number(snap.turnSlots) || 1)),
    turnsLeft: restoreAll
      ? Math.max(1, Math.floor(Number(snap.turnSlots) || 1))
      : Math.max(0, Math.floor(Number(snap.turnsLeft) ?? Math.max(1, Number(snap.turnSlots) || 1))),
    defeated: restoreAll ? false : (!!snap.defeated || (Number(snap.hp) || 0) <= 0),
    baseStats: snap.baseStats && typeof snap.baseStats === 'object'
      ? deepClone(snap.baseStats)
      : { maxHp, maxMana, str: Number(snap.str) || 0, magic: Number(snap.magic) || 0, intelligence: Number(snap.intelligence) || 0, def: Number(snap.def) || 0 },
    skills: (snap.skills || []).map(s => {
      let full;
      try { full = JSON.parse(JSON.stringify(s)); } catch (e) { full = deepClone(s); }
      full.cooldownLeft = restoreAll ? 0 : (Number(full.cooldownLeft) || 0);
      // Garantir campos de efeito e configuração
      if (full.effectName === undefined && s.effectName) full.effectName = s.effectName;
      if (full.effectTurns === undefined && s.effectTurns != null) full.effectTurns = s.effectTurns;
      if (full.effectDesc === undefined && s.effectDesc) full.effectDesc = s.effectDesc;
      if (full.attrMods === undefined && s.attrMods) full.attrMods = deepClone(s.attrMods);
      if (full.effects === undefined && s.effects) full.effects = deepClone(s.effects);
      return full;
    }),
    lorePassives: Array.isArray(snap.lorePassives) ? snap.lorePassives.map(p => ({
      id: p.id || newId('lp'),
      name: String(p.name || '').slice(0, 80),
      desc: String(p.desc || '').slice(0, 500)
    })).filter(p => p.name) : [],
    // Atualização 54: mantém a configuração COMPLETA da habilidade ativa (flags de efeito, atributos
    // permitidos, modo de alvo etc.). Antes só id/nome/desc/max/used sobreviviam ao voltar à batalha.
    passives: (snap.passives || []).filter(p => p && typeof p === 'object').map(p => ({
      ...p,
      id: p.id || newId('pas'),
      name: p.name,
      desc: p.desc || '',
      max: Math.max(1, Math.floor(Number(p.max) || 1)),
      used: restoreAll ? 0 : Math.max(0, Math.floor(Number(p.used) || 0))
    })),
    effects: restoreAll ? [] : deepClone(snap.effects || []),
    inventory: deepClone(snap.inventory || []),
    equipment: snap.equipment && typeof snap.equipment === 'object' ? deepClone(snap.equipment) : emptyEquipment(),
    team: '',
    fromCharLib: null,
    fromBestiary: null,
    syncToLib: true
  };
  if (opts && opts.linkField === 'fromCharLib') unit.fromCharLib = opts.linkId;
  if (opts && opts.linkField === 'fromBestiary') unit.fromBestiary = opts.linkId;
  ensureBaseStats(unit);
  return unit;
}

function syncUnitToLibrary(u) {
  if (!u || !u.syncToLib) return;
  const snap = snapshotUnitForStorage(u);
  if (u.fromCharLib && typeof charLib !== 'undefined') {
    const idx = charLib.findIndex(x => x.id === u.fromCharLib);
    if (idx >= 0) {
      const id = charLib[idx].id;
      const name = charLib[idx].name;
      // Preserve library id; update all combat state fields
      charLib[idx] = { ...charLib[idx], ...snap, id, name: snap.name || name };
      saveCharLib();
    }
  }
  if (u.fromBestiary && typeof bestiary !== 'undefined') {
    const idx = bestiary.findIndex(x => x.id === u.fromBestiary);
    if (idx >= 0) {
      const id = bestiary[idx].id;
      const prevCat = bestiary[idx].category;
      bestiary[idx] = { ...bestiary[idx], ...snap, id, category: snap.category || prevCat || 'Monstros' };
      saveBestiary();
    }
  }
}

function syncAllLinkedUnits() {
  if (!state || !Array.isArray(state.units)) return;
  state.units.forEach(u => {
    if (u && u.syncToLib) syncUnitToLibrary(u);
  });
}

function storeParticipant(index) {
  const u = state.units[index];
  if (!u) return;
  const isChar = (u.kind || '') === 'Personagem';
  const dest = isChar ? 'Biblioteca de Personagens' : 'Biblioteca de Inimigos';

  modal('Armazenar — ' + esc(u.name), `
    <div class="formstack">
      <div class="notice">Destino: <b>${esc(dest)}</b>. Todas as informações atuais do participante serão salvas.</div>
      <button id="storeCopyBtn">Copiar para ${esc(dest)}</button>
      <div class="tiny muted">O participante continua na batalha. Alterações futuras serão sincronizadas automaticamente com o registro armazenado.</div>
      <button class="secondary" id="storeRemoveBtn">Armazenar e retirar da batalha</button>
      <div class="tiny muted">Salva tudo e remove o participante desta batalha.</div>
      <button class="secondary" id="storeCancelBtn">Cancelar</button>
    </div>
  `);

  const doStore = (removeFromBattle) => {
    const snap = snapshotUnitForStorage(u);
    let libId = isChar ? u.fromCharLib : u.fromBestiary;

    if (isChar) {
      if (libId) {
        const idx = charLib.findIndex(x => x.id === libId);
        if (idx >= 0) {
          charLib[idx] = { ...charLib[idx], ...snap, id: libId };
        } else {
          libId = newId('char');
          charLib.push({ id: libId, ...snap });
        }
      } else {
        // Avoid duplicates by same name if already in lib — update that entry
        const existing = charLib.find(x => x.name === u.name);
        if (existing) {
          libId = existing.id;
          const idx = charLib.findIndex(x => x.id === libId);
          charLib[idx] = { ...charLib[idx], ...snap, id: libId };
        } else {
          libId = newId('char');
          charLib.push({ id: libId, ...snap });
        }
      }
      saveCharLib();
      u.fromCharLib = libId;
      u.syncToLib = true;
    } else {
      if (libId) {
        const idx = bestiary.findIndex(x => x.id === libId);
        if (idx >= 0) {
          bestiary[idx] = { ...bestiary[idx], ...snap, id: libId, category: snap.category || bestiary[idx].category || 'Monstros' };
        } else {
          libId = newId('creature');
          bestiary.push({ id: libId, ...snap, category: snap.category || 'Monstros' });
        }
      } else {
        const existing = bestiary.find(x => x.name === u.name);
        if (existing) {
          libId = existing.id;
          const idx = bestiary.findIndex(x => x.id === libId);
          bestiary[idx] = { ...bestiary[idx], ...snap, id: libId, category: snap.category || existing.category || 'Monstros' };
        } else {
          libId = newId('creature');
          bestiary.push({ id: libId, ...snap, category: snap.category || 'Monstros' });
        }
      }
      saveBestiary();
      u.fromBestiary = libId;
      u.syncToLib = true;
    }

    if (removeFromBattle) {
      pushUndoSnapshot('Armazenar e retirar participante');
      // final sync before remove
      syncUnitToLibrary(u);
      state.units.splice(index, 1);
      state.active = Math.max(0, Math.min(state.active, Math.max(0, state.units.length - 1)));
      
    } else {
      
    }
    close();
    save();
    if (typeof renderCharLib === 'function') renderCharLib();
    if (typeof renderBestiary === 'function') renderBestiary();
  };

  $('#storeCopyBtn').onclick = () => doStore(false);
  $('#storeRemoveBtn').onclick = () => {
    if (!confirm(`Armazenar "${u.name}" e retirar da batalha?`)) return;
    doStore(true);
  };
  $('#storeCancelBtn').onclick = close;
}

const save = () => {
  try {
    const healEl = document.querySelector('#healAmount');
    const manaEl = document.querySelector('#manaAmount');
    if (healEl) state.heal = +healEl.value || 0;
    if (manaEl) state.mana = +manaEl.value || 0;
  } catch (e) {}
  // Sincroniza participantes vinculados à Biblioteca/Biblioteca de Inimigos
  try { syncAllLinkedUnits(); } catch (e) { console.warn('syncAllLinkedUnits', e); }
  try { captureCurrentBattle(); state.currentBattleId = currentBattleId; } catch (e) {}
  try {
    // Se o estado salvo estava ilegível, não sobrescreve (cópia fica em ce_corrupt_*)
    if (CEStore.loadErrors.m7state) { CEStore.loadErrors.m7state = false; }
    if (!CEStore.write('m7state', JSON.stringify(state))) throw new Error('gravação recusada');
  } catch (e) {
    console.warn('Falha ao salvar estado (quota?)', e);
    try { alert('Aviso: não foi possível salvar automaticamente (armazenamento cheio).'); } catch (e2) {}
  }
  try {
    render();
  } catch (e) {
    console.error('Erro ao atualizar a tela:', e);
    try { wireTurnControls(); } catch (e2) {}
  }
};

function wireTurnControls() {
  const next = document.querySelector('#nextBtn');
  const prev = document.querySelector('#prevBtn');
  const undo = document.querySelector('#undoBtn');
  if (next) next.onclick = () => { try { advance(1); } catch (e) { console.error(e); alert('Erro ao avançar turno.'); } };
  if (prev) prev.onclick = () => { try { advance(-1); } catch (e) { console.error(e); alert('Erro ao voltar turno.'); } };
  if (undo) undo.onclick = () => { try { performUndo(); } catch (e) { console.error(e); alert('Erro ao desfazer.'); } };
  if (next) next.disabled = !state.units.length;
  if (prev) prev.disabled = !state.units.length;
  if (undo) undo.disabled = !undoStack.length;
}

const active = () => state.units[state.active];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

function clamp(u) {
  u.hp = Math.max(0, Math.min(u.maxHp, u.hp));
  u.mana = Math.max(0, Math.min(u.maxMana, u.mana));

  // Atualização 38: se o inimigo voltar a ter HP > 0, pode conceder recompensas de novo
  if (u && u.kind === 'Monstro' && Number(u.hp) > 0 && u.rewardsGranted) {
    u.rewardsGranted = false;
  }
}

function skillAttrBadge(s) {
  if (s.useStr && s.useMagic) return 'Força + Magia';
  if (s.useStr) return 'Força';
  if (s.useMagic) return 'Magia';
  return 'Base';
}

function render() {
  try { renderBattleSwitcher(); } catch(e) {}
  $('#healAmount').value = state.heal ?? 10;
  $('#manaAmount').value = state.mana ?? 10;
  $('#roundTag').textContent = 'Rodada ' + state.round;

  const a = active();
  $('#turnName').textContent = a ? a.name : 'Nenhum participante';
  $('#turnInfo').textContent = a
    ? `${a.kind} • ${a.race || 'Sem raça'}${a.subRace ? ' ('+a.subRace+')' : ''} • ${a.className || 'Sem classe'}${a.subClass ? ' ('+a.subClass+')' : ''} • Nível ${a.level || 1}`
    : 'Adicione personagens ou monstros para começar.';

  $('#units').innerHTML = state.units.map((u, i) => {
    const collapsed = isUnitCollapsed(i);
    const skillsHtml = (u.skills || []).map(s => `<span class="tag">${esc(s.name)} [${skillAttrBadge(s)}]${s.cooldownLeft ? ` • Recarga ${s.cooldownLeft}` : ''}</span>`).join('');
    const lorePasHtml = (u.lorePassives || []).length
      ? `<div style="margin-top:5px"><span class="tiny">PASSIVAS (descrição)</span>${u.lorePassives.map(p =>
          `<div class="tiny muted">• <b>${esc(p.name)}</b>${p.desc ? ' — ' + esc(p.desc) : ''}</div>`
        ).join('')}</div>`
      : '';
    const passivesHtml = (u.passives || []).length
      ? `<div style="margin-top:5px"><span class="tiny">ATIVAS</span>${u.passives.map(p => `<span class="tag passive-tag ${p.used >= p.max ? 'exhausted' : ''}" title="${esc(p.desc || '')}">✦ ${esc(p.name)} ${p.used}/${p.max}${p.used >= p.max ? ' · Esgotada' : ''}</span>`).join('')}</div>`
      : '';
    const fxDetailsHtml = (u.effects || []).filter(e => e.desc).map(e => `<div class="fx-detail"><b>${esc(e.name)}</b> — ${esc(e.desc)} · ${e.turns} turno${e.turns === 1 ? '' : 's'} restante${e.turns === 1 ? '' : 's'}${e.source ? ` · aplicado por ${esc(e.source)}` : ''}</div>`).join('');
    return `
    <div class="unit ${i === state.active ? 'active' : ''} ${collapsed ? 'unit-collapsed' : ''} ${(u.kind==='Monstro'||u.kind==='Inimigo')?'unit-enemy-side':'unit-ally-side'} ${(u.defeated||(Number(u.hp)||0)<=0)?'unit-defeated-visual':''}" data-unit-index="${i}"${validColor(u.panelColor) ? ` data-pcolor="${esc(u.panelColor)}"` : ''}>
      <div class="row between" style="margin-bottom:4px">
        <div class="row" style="gap:6px;flex-wrap:wrap">
          <span class="drag-handle" data-drag-index="${i}" title="Arraste para reordenar">☰</span>
          ${u.image ? `<img class="unit-avatar" src="${esc(u.image)}" alt="${esc(u.name)}">` : ''}
          <h3 style="margin:0">${esc(u.name)} <span class="tag">Nv ${u.level||1}</span></h3>
          ${u.kind === 'Personagem' ? `<div class="tiny">XP ${Math.max(0,+u.xp||0)}/${Math.max(1,+u.xpNext||100)} · Moedas ${Math.max(0,+u.coins||0)} · Pontos ${Math.max(0,+u.points||0)}</div><div class="xp-track"><span style="width:${Math.min(100,Math.max(0,(+u.xp||0)/Math.max(1,+u.xpNext||100)*100))}%"></span></div>` : ''}
          ${(() => { const bc = validColor(u.badgeColor) ? ` data-bcolor="${esc(u.badgeColor)}"` : ''; return u.team ? `<span class="team-badge team-${esc(String(u.team))}"${bc}>Equipe ${esc(String(u.team))}</span>` : `<span class="team-badge team-none"${bc}>Sem equipe</span>`; })()}
        </div>
        <div class="row" style="gap:4px">
          <button type="button" class="secondary small-btn collapse-btn" data-collapse="${i}" title="${collapsed ? 'Expandir habilidades' : 'Recolher habilidades'}">${collapsed ? '▼ Expandir' : '▲ Recolher'}</button>
          <span class="tag">${esc(u.kind)}</span>
        </div>
      </div>
      <div class="stat">HP <b>${u.hp}/${u.maxHp}</b></div>
      <div class="bar"><i style="width:${u.maxHp ? Math.max(0, Math.min(100, u.hp / u.maxHp * 100)) : 0}%"></i></div>
      <div class="stat">Mana <b>${u.mana}/${u.maxMana}</b></div>
      <div class="bar mana"><i style="width:${u.maxMana ? Math.max(0, Math.min(100, u.mana / u.maxMana * 100)) : 0}%"></i></div>
      <div class="grid3">
        <div class="stat">Força<br><b>${effectiveStats(u).str}</b></div>
        <div class="stat">Magia<br><b>${effectiveStats(u).magic}</b></div>
        <div class="stat">Inteligência<br><b>${Number(u.intelligence) || 0}</b></div>
        <div class="stat">Defesa<br><b>${effectiveStats(u).def}</b></div>
      </div>
      ${turnLineHtml(u)}
      ${(Number(u.turnSlots) || 1) > 1 ? `<div class="tiny muted" style="margin-top:3px">Turnos: ${Number(u.turnsLeft) || 0}/${Number(u.turnSlots) || 1} neste ciclo</div>` : ''}
      ${u.defeated || (Number(u.hp)||0)<=0 ? `<div class="tiny" style="margin-top:3px;color:var(--red);font-weight:700">💀 Derrotado — regeneração de HP e Mana suspensa</div>` : ''}
      <div style="margin-top:5px">${(u.effects || []).map(e => {
        const mod = e.attrMod ? (() => { const m = normalizeAttrMod(e.attrMod); return m ? ` ${m.stat} ${attrOpLabel(m.op)}${m.value}` : ''; })() : '';
        const dur = e.permanent ? '∞' : `${e.turns}t`;
        return `<span class="tag effect-tag" title="${esc(e.desc || '')}">${esc(e.name)}${mod} (${dur})</span>`;
      }).join('')}</div>
      ${collapsed ? '' : `
      <div class="unit-details-extra">
        ${fxDetailsHtml}
        ${passivesHtml}${lorePasHtml}
        <div>${skillsHtml}</div>
      </div>`}
      <div class="row" style="margin-top:8px">
        <button class="secondary small-btn" data-select="${i}">${i === state.active ? 'Ativo' : 'Selecionar'}</button>
        <button class="secondary small-btn" data-edit="${i}">Editar</button>
        ${u.kind === 'Personagem' ? `<button class="secondary small-btn" data-sheet-view="${i}">Ver ficha</button>` : ''}
        <button class="secondary small-btn" data-set-team="${i}">Equipe / Cores</button>
        <button class="secondary small-btn" data-fx="${i}">Efeitos (${(u.effects || []).length})</button>
        <button class="secondary small-btn" data-inventory="${i}">Inventário (${(u.inventory || []).reduce((n,it)=>n+(Number(it.qty)||0),0)})</button>
        <button class="secondary small-btn" data-passives="${i}">Ativas (${(u.passives || []).length})</button>
        <button class="secondary small-btn" data-lore-passives="${i}">Passivas (${(u.lorePassives || []).length})</button>
        <button class="secondary small-btn" data-sheet-export="${i}" title="Baixar ficha">⬇ Baixar ficha</button>
        <button class="secondary small-btn" data-store="${i}" title="Armazenar na Biblioteca ou Biblioteca de Inimigos">💾 Armazenar</button>
      </div>
    </div>
  `;
  }).join('') || '<p class="muted small">Adicione o primeiro participante.</p>';

  $('#summary').innerHTML = state.units.length
    ? state.units.map((u, idx) => `${idx + 1}. <b>${esc(u.name)}</b>: ${u.hp}/${u.maxHp} HP • ${u.mana}/${u.maxMana} Mana`).join('<br>')
    : 'Nenhum participante cadastrado.';

  renderInventoryOverview();
  if (typeof renderBestiary === 'function') renderBestiary();
  if (typeof renderCharLib === 'function') renderCharLib();

  wireTurnControls();

  document.querySelectorAll('[data-select]').forEach(b => b.onclick = () => {
    state.active = +b.dataset.select;
    save();
  });
  document.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => openUnit(+b.dataset.edit));
  document.querySelectorAll('[data-set-team]').forEach(b => b.onclick = () => setUnitTeam(+b.dataset.setTeam));
  document.querySelectorAll('[data-fx]').forEach(b => b.onclick = () => openEffectsManager(+b.dataset.fx));
  document.querySelectorAll('[data-inventory]').forEach(b => b.onclick = () => openInventory(+b.dataset.inventory));
  document.querySelectorAll('[data-passives]').forEach(b => b.onclick = () => openPassivesManager(+b.dataset.passives));
  document.querySelectorAll('[data-lore-passives]').forEach(b => b.onclick = () => openLorePassivesManager(+b.dataset.lorePassives));
  
  // v64: distribuir cartões em Aliados / Inimigos e aplicar classes visuais
  try {
    const allies = document.getElementById('unitsAllies64');
    const enemies = document.getElementById('unitsEnemies64');
    const host = document.getElementById('units');
    if (allies && enemies && host) {
      allies.innerHTML = '';
      enemies.innerHTML = '';
      [...host.children].forEach((card, i) => {
        const u = state.units[i];
        const isEnemy = u && (u.kind === 'Monstro' || u.kind === 'Inimigo');
        card.classList.add(isEnemy ? 'unit-enemy-side' : 'unit-ally-side');
        if (u && (u.defeated || (Number(u.hp)||0) <= 0)) card.classList.add('unit-defeated-visual');
        (isEnemy ? enemies : allies).appendChild(card);
      });
      // manter #units sincronizado como cópia leve para seletores legados (vazio após mover)
      // eventos já foram ligados nos nós movidos
    }
  } catch (e64) { console.warn('battle lanes', e64); }

  document.querySelectorAll('[data-collapse]').forEach(b => b.onclick = (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    toggleUnitCollapse(+b.dataset.collapse);
  });
  document.querySelectorAll('[data-store]').forEach(b => b.onclick = () => storeParticipant(+b.dataset.store));
  document.querySelectorAll('[data-sheet-export]').forEach(b => b.onclick = () => {
    const u = state.units[+b.dataset.sheetExport];
    if (u) exportCharSheet(u);
  });
  document.querySelectorAll('[data-sheet-view]').forEach(b => b.onclick = () => {
    const u = state.units[+b.dataset.sheetView];
    if (!u) return;
    openCharSheetOverlay(buildCharSheetHtml(u, { fromBattle: true }));
    document.getElementById('charSheetClose').onclick = closeCharSheetOverlay;
    document.getElementById('charSheetDownload').onclick = () => exportCharSheet(u);
  });

  setupUnitDragAndDrop();
}

// ==========================================
// INVENTÁRIO, EQUIPAMENTOS E BAÚ COMPARTILHADO
// ==========================================
function applyAttrOperation(current, op, value) {
  let n = Number(current);
  if (!Number.isFinite(n)) n = 0;
  const v = Number(value);
  if (!Number.isFinite(v)) return n;
  const o = String(op || 'add');
  if (o === 'mul' || o === 'multiply' || o === '×') return n * v;
  if (o === 'div' || o === 'divide' || o === '÷') {
    if (v === 0) return n; // bloqueia divisão por zero
    return n / v;
  }
  if (o === 'sub' || o === 'subtract' || o === '-' || o === '−') return n - v;
  // add / + / legado
  return n + v;
}

function normalizeAttrMod(mod) {
  if (!mod || typeof mod !== 'object') return null;
  const stat = ['str','magic','def'].includes(mod.stat) ? mod.stat : null;
  if (!stat) return null;
  // Legado: sign + amount → add/sub
  if (mod.op === undefined && (mod.sign !== undefined || mod.amount !== undefined)) {
    const sign = Number(mod.sign) < 0 ? -1 : 1;
    const amount = Math.abs(Number(mod.amount) || 0);
    return { stat, op: sign < 0 ? 'sub' : 'add', value: amount };
  }
  let op = String(mod.op || 'add');
  if (op === '+' || op === 'add' || op === '1') op = 'add';
  else if (op === '-' || op === '−' || op === 'sub' || op === 'subtract' || op === '-1') op = 'sub';
  else if (op === '×' || op === '*' || op === 'mul' || op === 'multiply' || op === 'x') op = 'mul';
  else if (op === '÷' || op === '/' || op === 'div' || op === 'divide') op = 'div';
  else op = 'add';
  const value = Number(mod.value);
  if (!Number.isFinite(value)) return null;
  if (op === 'div' && value === 0) return null;
  return { stat, op, value };
}

function attrOpLabel(op) {
  if (op === 'sub') return '−';
  if (op === 'mul') return '×';
  if (op === 'div') return '÷';
  return '+';
}

function effectiveStats(u) {
  if (!u) return { str: 0, magic: 0, def: 0 };
  // Base: prefer baseStats quando existir (evita acumular modificadores de identidade)
  const base = (u.baseStats && typeof u.baseStats === 'object') ? u.baseStats : null;
  const out = {
    str: Number(base ? base.str : u.str) || 0,
    magic: Number(base ? base.magic : u.magic) || 0,
    def: Number(base ? base.def : u.def) || 0
  };
  try {
    // 1) Modificadores de Raça → Sub-raça → Classe → Sub-classe (ordem fixa)
    const idm = normalizeIdentityMods(u.identityMods);
    ['race','subRace','class','subClass'].forEach(k => {
      const list = Array.isArray(idm[k]) ? idm[k] : (idm[k] ? [idm[k]] : []);
      list.forEach(m => {
        if (!m || !m.stat) return;
        out[m.stat] = applyAttrOperation(out[m.stat], m.op, m.value);
        if (!Number.isFinite(out[m.stat])) out[m.stat] = 0;
        out[m.stat] = Math.trunc(out[m.stat]);
      });
    });
    // 2) Equipamentos (bônus aditivos)
    (u.equipment ? Object.values(u.equipment) : []).forEach(id => {
      if (!id) return;
      const item = (u.inventory || []).find(x => x.id === id);
      if (item && item.bonus) ['str','magic','def'].forEach(k => out[k] += Number(item.bonus[k])||0);
    });
    // 3) Efeitos temporários/permanentes em sequência
    (u.effects || []).forEach(e => {
      if (!e || !e.attrMod) return;
      const mod = normalizeAttrMod(e.attrMod);
      if (!mod) return;
      out[mod.stat] = applyAttrOperation(out[mod.stat], mod.op, mod.value);
      if (!Number.isFinite(out[mod.stat])) out[mod.stat] = 0;
      out[mod.stat] = Math.trunc(out[mod.stat]);
    });
  } catch (e) {}
  return out;
}
function renderInventoryOverview() {
  const box = $('#inventoryOverview');
  if (!box) return;
  if (!state.units.length) { box.textContent = 'Adicione um personagem para criar seu inventário.'; return; }
  box.innerHTML = `<div class="row" style="gap:6px">${state.units.map((u,i)=>`<button class="secondary small-btn" data-inv-open="${i}">${esc(u.name)} · ${(u.inventory||[]).reduce((n,it)=>n+(+it.qty||0),0)} itens</button>`).join('')}</div><p class="tiny" style="margin-top:8px">Baú compartilhado: ${(state.chest||[]).reduce((n,it)=>n+(+it.qty||0),0)} itens.</p>`;
  box.querySelectorAll('[data-inv-open]').forEach(b=>b.onclick=()=>openInventory(+b.dataset.invOpen));
}
const ITEM_RARITIES = ['Comum','Incomum','Raro','Épico','Lendário','Mítico'];
function itemRarityLabel(value) { return ITEM_RARITIES.includes(value) ? value : 'Comum'; }

function inventoryItemForm(unitIndex, itemIndex=null, location='unit') {
  const owner = location === 'chest' ? null : state.units[unitIndex];
  const list = location === 'chest' ? state.chest : owner.inventory;
  const old = itemIndex === null ? {name:'',desc:'',category:'Outros',qty:1,kind:'normal',slot:'weapon',rarity:'Comum',hp:0,mana:0,str:0,magic:0,def:0} : list[itemIndex];
  if (!old) return;
  const fx = itemTurnFx(old);
  modal(itemIndex===null?'Adicionar item':'Editar item', `
    <div class="formstack" id="itemForm">
      <label>Nome do item<input id="itName" maxlength="70" value="${esc(old.name)}" placeholder="Ex.: Espada Flamejante"></label>
      <label>Descrição<textarea id="itDesc" maxlength="500" placeholder="Descrição do item">${esc(old.desc||'')}</textarea></label>
      <div class="grid2"><label>Categoria<select id="itCategory">${['Armas','Armaduras','Acessórios','Poções','Materiais','Itens de missão','Objetos especiais','Outros'].map(x=>`<option ${old.category===x?'selected':''}>${x}</option>`).join('')}</select></label><label>Quantidade<input id="itQty" type="number" min="1" max="9999" value="${Math.max(1,+old.qty||1)}"></label></div>
      <label>Raridade<select id="itRarity">${ITEM_RARITIES.map(x=>`<option value="${x}" ${itemRarityLabel(old.rarity)===x?'selected':''}>${x}</option>`).join('')}</select></label>
      <label>Tipo de uso<select id="itKind"><option value="normal" ${old.kind!=='consumable'?'selected':''}>Item comum / equipamento</option><option value="consumable" ${old.kind==='consumable'?'selected':''}>Consumível</option></select></label>
      <div class="notice">Bônus de equipamento (somente quando equipado). Deixe zero se não houver bônus.</div>
      <div class="grid3"><label>+ Força<input id="itStr" type="number" value="${+old.bonus?.str||0}"></label><label>+ Magia<input id="itMagic" type="number" value="${+old.bonus?.magic||0}"></label><label>+ Defesa<input id="itDef" type="number" value="${+old.bonus?.def||0}"></label></div>
      <label>Espaço de equipamento<select id="itSlot">${[['weapon','Arma (principal, secundária ou terciária)'],['armor','Armadura'],['accessory1','Acessório (espaço 1, 2 ou 3)']].map(([v,n])=>`<option value="${v}" ${slotGroupOf(old.slot)===slotGroupOf(v)?'selected':''}>${n}</option>`).join('')}</select></label>
      <div class="notice">Penetração de defesa (somente enquanto equipado).</div>
      <label class="check-label"><input type="checkbox" id="itIgnoreDefOn" ${old.ignoreDefOn?'checked':''}> Este equipamento ignora Defesa</label>
      <div class="grid2"><label>Modo<select id="itIgnoreDefMode"><option value="all" ${old.ignoreDefMode!=='fixed'?'selected':''}>Ignorar toda a Defesa</option><option value="fixed" ${old.ignoreDefMode==='fixed'?'selected':''}>Ignorar valor fixo</option></select></label><label>Valor fixo<input id="itIgnoreDefValue" type="number" min="0" value="${Math.max(0,+old.ignoreDefValue||0)}"></label></div>
      <div id="itFxBox">
        <div class="notice">Efeitos por turno: aplicados automaticamente no início do turno do personagem, somente enquanto o item estiver equipado. Marque a opção para ativá-la; desativada, o valor é ignorado. Podem ser combinados.</div>
        ${TURN_FX_DEFS.map(([k,n])=>`<div class="fx-row"><label class="check-label"><input type="checkbox" id="itFx_${k}_on" ${fx[k].on?'checked':''}> ${n}</label><input id="itFx_${k}_val" type="number" min="0" step="1" value="${fx[k].val}" aria-label="${n} — quantidade"></div>`).join('')}
      </div>
      <div class="notice">Efeito do consumível: valores positivos recuperam HP ou Mana. Limites máximos do personagem serão respeitados.</div>
      <div class="grid2"><label>Recuperar HP<input id="itHp" type="number" min="0" value="${+old.hp||0}"></label><label>Recuperar Mana<input id="itMana" type="number" min="0" value="${+old.mana||0}"></label></div>
      <div id="itDmgBox">
        <div class="notice">Dano do consumível (opcional): ao usar, você escolhe quais participantes recebem o dano (aliados, adversários e você). Pode ser combinado com recuperação.</div>
        <div class="fx-row"><label class="check-label"><input type="checkbox" id="itDmgOn" ${old.dmgOn?'checked':''}> Este item causa dano</label><input id="itDmg" type="number" min="1" step="1" value="${Math.max(0,Math.floor(+old.dmg||0))}" aria-label="Quantidade de dano"></div>
      </div>
      <button id="saveItemBtn">Salvar item</button>
      <button class="secondary" id="cancelItemBtn" type="button">Cancelar</button>
    </div>`);
  $('#cancelItemBtn').onclick=()=>location==='chest'?openChest():openInventory(unitIndex);
  const syncFxBox=()=>{ const c=$('#itKind').value==='consumable'; $('#itFxBox').style.display = c ? 'none' : ''; $('#itDmgBox').style.display = c ? '' : 'none'; };
  $('#itKind').onchange=syncFxBox; syncFxBox();
  $('#saveItemBtn').onclick=()=>{
    const name=$('#itName').value.trim(), qty=Math.floor(Number($('#itQty').value));
    if(!name||!Number.isFinite(qty)||qty<1){alert('Informe um nome e uma quantidade válida.');return;}
    pushUndoSnapshot('Editar inventário');
    const item={id:old.id||('item-'+Date.now()+'-'+Math.random().toString(36).slice(2,7)),name,desc:$('#itDesc').value.trim(),category:$('#itCategory').value,rarity:itemRarityLabel($('#itRarity').value),qty,kind:$('#itKind').value,slot:$('#itSlot').value,bonus:{str:+$('#itStr').value||0,magic:+$('#itMagic').value||0,def:+$('#itDef').value||0},ignoreDefOn:$('#itIgnoreDefOn').checked,ignoreDefMode:$('#itIgnoreDefMode').value,ignoreDefValue:Math.max(0,Math.floor(+$('#itIgnoreDefValue').value||0)),hp:Math.max(0,+$('#itHp').value||0),mana:Math.max(0,+$('#itMana').value||0),turnFx:Object.fromEntries(TURN_FX_DEFS.map(([k])=>[k,{on:$('#itFx_'+k+'_on').checked,val:Math.max(0,Math.floor(+$('#itFx_'+k+'_val').value||0))}])),dmgOn:$('#itKind').value==='consumable'&&$('#itDmgOn').checked,dmg:Math.max(0,Math.floor(+$('#itDmg').value||0))};
    if(item.dmgOn&&item.dmg<1){alert('Informe uma quantidade de dano maior que zero ou desmarque "Este item causa dano".');return;}
    if(item.kind==='consumable' && item.hp===0 && item.mana===0 && !item.dmgOn){alert('Configure uma recuperação de HP ou Mana, ou dano, para este consumível.');return;}
    if(itemIndex===null) list.push(item); else list[itemIndex]=item;
    save(); location==='chest'?openChest():openInventory(unitIndex);
  };
}
function openInventory(unitIndex=state.active) {
  const u=state.units[unitIndex]; if(!u)return;
  ensureBaseStats(u);
  const inv=u.inventory;
  const equipped=Object.entries(u.equipment||{}).filter(([,id])=>id);
  const slots=EQUIP_SLOTS.map(([key,label])=>{const id=u.equipment[key],it=inv.find(x=>x.id===id);return `<div class="effect-item"><span><b>${label}:</b> ${it?esc(it.name):'<span class="muted">Vazio</span>'}</span>${it?`<button class="secondary small-btn" data-unequip="${key}">Retirar</button>`:''}</div>`}).join('');
  const items=inv.map((it,i)=>`<div class="skill"><div class="row between"><b>${esc(it.name)} <span class="tag">x${+it.qty||0}</span></b><span class="tag">${esc(it.category)} · ${esc(itemRarityLabel(it.rarity))}</span></div><div class="small muted">${esc(it.desc||'Sem descrição')}</div><div class="tiny">${it.kind==='consumable'?`Consumível: ${((+it.hp||0)||(+it.mana||0)||!itemDmg(it))?`+${+it.hp||0} HP / +${+it.mana||0} Mana`:''}${itemDmg(it)?`${((+it.hp||0)||(+it.mana||0))?' · ':''}Dano: ${itemDmg(it)}`:''}`:`Bônus: Força +${+it.bonus?.str||0}, Magia +${+it.bonus?.magic||0}, Defesa +${+it.bonus?.def||0}`}</div>${it.kind!=='consumable'?fxSummaryHtml(it):''}<div class="row" style="margin-top:7px"><button class="secondary small-btn" data-edit-item="${i}">Editar</button>${it.kind==='consumable'?`<button class="small-btn" data-use-item="${i}">Usar</button>`:`<button class="small-btn" data-equip-item="${i}">Equipar</button>`}<button class="secondary small-btn" data-send-item="${i}">Enviar ao baú</button><button class="danger small-btn" data-remove-item="${i}">Excluir</button></div></div>`).join('')||'<p class="small muted">Este inventário está vazio.</p>';
  const st=effectiveStats(u);
  modal(`Inventário — ${u.name}`,`<div class="formstack"><div class="notice">Atributos totais: Força <b>${st.str}</b> · Magia <b>${st.magic}</b> · Defesa <b>${st.def}</b></div>${turnSummaryNotice(u)}<h3>Equipamentos</h3>${slots}<div class="row"><button id="addInvItem">+ Adicionar item</button><button class="secondary" id="openChestFromInv">Baú do grupo</button></div><h3>Itens (${inv.length})</h3>${items}</div>`);
  $('#addInvItem').onclick=()=>inventoryItemForm(unitIndex);
  $('#openChestFromInv').onclick=openChest;
  document.querySelectorAll('[data-edit-item]').forEach(b=>b.onclick=()=>inventoryItemForm(unitIndex,+b.dataset.editItem));
  document.querySelectorAll('[data-remove-item]').forEach(b=>b.onclick=()=>{const i=+b.dataset.removeItem,it=inv[i];if(!it)return;if(!confirm(`Excluir ${it.name}?`))return;pushUndoSnapshot('Excluir item');Object.keys(u.equipment).forEach(k=>{if(u.equipment[k]===it.id)u.equipment[k]=null});inv.splice(i,1);save();openInventory(unitIndex)});
  document.querySelectorAll('[data-equip-item]').forEach(b=>b.onclick=()=>{const i=+b.dataset.equipItem,it=inv[i];if(!it)return;if(it.kind==='consumable')return;equipItemFlow(u,it,unitIndex)});
  document.querySelectorAll('[data-unequip]').forEach(b=>b.onclick=()=>{const key=b.dataset.unequip,old=inv.find(x=>x.id===u.equipment[key]);pushUndoSnapshot('Desequipar item');u.equipment[key]=null;save();openInventory(unitIndex)});
  document.querySelectorAll('[data-use-item]').forEach(b=>b.onclick=()=>{const it=inv[+b.dataset.useItem];if(!it||it.qty<1)return;if(itemDmg(it)>0){useOffensiveItem(unitIndex,+b.dataset.useItem);return;}if(!confirm(`Usar ${it.name}?`))return;pushUndoSnapshot('Usar item');const oldHp=u.hp,oldMana=u.mana;u.hp=Math.min(u.maxHp,u.hp+(+it.hp||0));u.mana=Math.min(u.maxMana,u.mana+(+it.mana||0));it.qty--;if(it.qty<=0)inv.splice(inv.indexOf(it),1);save();openInventory(unitIndex)});
  document.querySelectorAll('[data-send-item]').forEach(b=>b.onclick=()=>{const it=inv[+b.dataset.sendItem];if(!it)return;pushUndoSnapshot('Transferir item ao baú');const existing=state.chest.find(x=>x.name===it.name&&x.category===it.category&&x.kind===it.kind&&itemDmg(x)===itemDmg(it));if(existing)existing.qty+=it.qty;else state.chest.push({...it,id:'chest-'+Date.now()});Object.keys(u.equipment).forEach(k=>{if(u.equipment[k]===it.id)u.equipment[k]=null});inv.splice(inv.indexOf(it),1);save();openInventory(unitIndex)});
}
function itemDmg(it) {
  return it && it.dmgOn && Number(it.dmg) > 0 ? Math.floor(Number(it.dmg)) : 0;
}

// Uso de consumível ofensivo: escolher participantes, confirmar, aplicar dano e consumir 1 unidade.
function useOffensiveItem(unitIndex, itemIndex) {
  const u = state.units[unitIndex];
  const it = u && (u.inventory || [])[itemIndex];
  if (!u || !it || it.qty < 1) return;
  const dmg = itemDmg(it);
  const rec = [(+it.hp || 0) ? `+${+it.hp} HP` : '', (+it.mana || 0) ? `+${+it.mana} Mana` : ''].filter(Boolean).join(' / ');
  modal(`Usar item ofensivo — ${it.name}`, `<div class="formstack">
    <div class="notice">Dano configurado: <b>${dmg}</b> por participante atingido.<br>
      Consome <b>1 unidade</b> (restam ${it.qty}) por utilização, não importa quantos sejam atingidos.${rec ? `<br>Este item também recupera <b>${rec}</b> de quem o usa (${esc(u.name)}).` : ''}</div>
    <label class="check-label"><input type="checkbox" id="itemUseDef"> Descontar a Defesa de cada alvo (por padrão o dano do item é fixo)</label>
    <div class="notice">Escolha quem recebe o dano: adversários, aliados e você, em qualquer combinação. Nenhum vem marcado. O dano só é aplicado ao confirmar.</div>
    ${targetChecklistHtml(unitIndex, 'item-hit')}
    <button id="confirmItemUse">Confirmar uso</button>
    <button class="secondary" id="cancelItemUse">Cancelar</button>
  </div>`, { floating: true });
  wireTargetChecklist('item-hit');
  $('#cancelItemUse').onclick = () => openInventory(unitIndex);
  $('#confirmItemUse').onclick = () => {
    const hits = selectedTargets('item-hit').filter(i => state.units[i]);
    if (!hits.length) { alert('Selecione ao menos um participante para receber o dano.'); return; }
    const useDef = $('#itemUseDef').checked;
    pushUndoSnapshot('Usar item ofensivo');
    const details = hits.map(i => {
      const t = state.units[i];
      const amount = useDef ? Math.max(0, dmg - (Number(effectiveStats(t).def) || 0)) : dmg;
      t.hp = Math.max(0, t.hp - amount); markDefeatedIfNeeded(t);
      return `${t.name}${i === unitIndex ? ' (si mesmo)' : ''}: ${amount} dano → HP ${t.hp}/${t.maxHp}`;
    });
    let recLog = '';
    if ((+it.hp || 0) || (+it.mana || 0)) {
      const oh = u.hp, om = u.mana;
      applyHpRecovery(u, (+it.hp || 0), {});
      u.mana = Math.min(u.maxMana, u.mana + (+it.mana || 0));
      recLog = ` Recuperação do usuário: +${u.hp - oh} HP e +${u.mana - om} Mana.`;
    }
    it.qty--;
    if (it.qty <= 0) u.inventory.splice(u.inventory.indexOf(it), 1);
    
    save();
    openInventory(unitIndex);
  };
}

function equipItemFlow(u, it, unitIndex) {
  const keys = SLOT_GROUPS[slotGroupOf(it.slot)];
  const labelOf = k => (EQUIP_SLOTS.find(x => x[0] === k) || [k, k])[1];
  const place = key => {
    const prevId = u.equipment[key];
    const prev = prevId ? u.inventory.find(x => x.id === prevId) : null;
    pushUndoSnapshot('Equipar item');
    // um mesmo item nunca ocupa dois espaços
    Object.keys(u.equipment).forEach(k => { if (u.equipment[k] === it.id) u.equipment[k] = null; });
    u.equipment[key] = it.id;
    
    save();
    openInventory(unitIndex);
  };
  if (keys.length === 1) { place(keys[0]); return; }
  const rows = keys.map(k => {
    const oid = u.equipment[k];
    const o = oid ? u.inventory.find(x => x.id === oid) : null;
    return `<div class="effect-item"><span><b>${labelOf(k)}:</b> ${o ? esc(o.name) + (o.id === it.id ? ' (este item)' : '') : '<span class="muted">Vazio</span>'}</span><button class="small-btn" data-slot-pick="${k}">${o && o.id !== it.id ? 'Substituir' : o ? 'Manter aqui' : 'Equipar aqui'}</button></div>`;
  }).join('');
  modal(`Equipar — ${it.name}`, `<div class="formstack"><div class="notice">Escolha em qual espaço equipar <b>${esc(it.name)}</b>. Escolher um espaço ocupado substitui o item atual (que volta ao inventário, sem ser perdido).</div>${rows}<button class="secondary" id="cancelSlotPick">Cancelar</button></div>`);
  document.querySelectorAll('[data-slot-pick]').forEach(b => b.onclick = () => place(b.dataset.slotPick));
  $('#cancelSlotPick').onclick = () => openInventory(unitIndex);
}

function openChest(){
  state.chest=Array.isArray(state.chest)?state.chest:[];
  const items=state.chest.map((it,i)=>`<div class="skill"><div class="row between"><b>${esc(it.name)} <span class="tag">x${+it.qty||0}</span></b><span class="tag">${esc(it.category)} · ${esc(itemRarityLabel(it.rarity))}</span></div><div class="small muted">${esc(it.desc||'Sem descrição')}</div><div class="row" style="margin-top:7px"><label>Enviar para<select data-chest-target="${i}">${state.units.map((u,j)=>`<option value="${j}">${esc(u.name)}</option>`).join('')}</select></label><button class="small-btn" data-chest-take="${i}">Transferir</button><button class="secondary small-btn" data-chest-edit="${i}">Editar</button><button class="danger small-btn" data-chest-del="${i}">Excluir</button></div></div>`).join('')||'<p class="small muted">O baú está vazio.</p>';
  modal('Baú compartilhado',`<div class="formstack"><div class="notice">Itens guardados aqui podem ser transferidos para qualquer personagem.</div><button id="addChestItem">+ Adicionar item ao baú</button>${items}</div>`);
  $('#addChestItem').onclick=()=>inventoryItemForm(null,null,'chest');
  document.querySelectorAll('[data-chest-edit]').forEach(b=>b.onclick=()=>inventoryItemForm(null,+b.dataset.chestEdit,'chest'));
  document.querySelectorAll('[data-chest-del]').forEach(b=>b.onclick=()=>{const i=+b.dataset.chestDel;if(!confirm('Excluir este item do baú?'))return;pushUndoSnapshot('Excluir item do baú');state.chest.splice(i,1);save();openChest()});
  document.querySelectorAll('[data-chest-take]').forEach(b=>b.onclick=()=>{const i=+b.dataset.chestTake,it=state.chest[i],target=state.units[+document.querySelector(`[data-chest-target="${i}"]`).value];if(!it||!target)return;pushUndoSnapshot('Retirar item do baú');target.inventory=target.inventory||[];const ex=target.inventory.find(x=>x.name===it.name&&x.category===it.category&&x.kind===it.kind&&itemDmg(x)===itemDmg(it));if(ex)ex.qty+=it.qty;else target.inventory.push({...it,id:'item-'+Date.now()});state.chest.splice(i,1);save();openChest()});
}
$('#openChestBtn').onclick=openChest;

// ==========================================
// 7. REORGANIZAR PARTICIPANTES (MOUSE E TOQUE)
// ==========================================
function reorderUnits(fromIndex, toIndex) {
  if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0 || fromIndex >= state.units.length || toIndex >= state.units.length) return;
  const activeUnitRef = state.units[state.active];
  const [moved] = state.units.splice(fromIndex, 1);
  state.units.splice(toIndex, 0, moved);
  if (activeUnitRef) {
    const newActiveIdx = state.units.indexOf(activeUnitRef);
    if (newActiveIdx !== -1) state.active = newActiveIdx;
  }
  save();
}

function setupUnitDragAndDrop() {
  const handles = document.querySelectorAll('.drag-handle');
  handles.forEach(handle => {
    handle.onpointerdown = e => {
      e.preventDefault();
      const fromIndex = +handle.dataset.dragIndex;
      const cards = [...document.querySelectorAll('.unit')];
      const sourceCard = cards[fromIndex];
      if (!sourceCard) return;

      sourceCard.classList.add('dragging');
      let currentTargetIndex = fromIndex;

      const onMove = ev => {
        const elBelow = document.elementFromPoint(ev.clientX, ev.clientY);
        const targetCard = elBelow ? elBelow.closest('.unit') : null;
        cards.forEach(c => c.classList.remove('drag-over'));
        if (targetCard && targetCard !== sourceCard) {
          targetCard.classList.add('drag-over');
          currentTargetIndex = +targetCard.dataset.unitIndex;
        } else if (targetCard === sourceCard) {
          currentTargetIndex = fromIndex;
        }
      };

      const onUp = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        cards.forEach(c => c.classList.remove('dragging', 'drag-over'));
        if (currentTargetIndex !== fromIndex) {
          reorderUnits(fromIndex, currentTargetIndex);
        }
      };

      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    };
  });
}

// ==========================================
// 2. JANELA DE ATAQUE: ARRASTAR E REDIMENSIONAR
// ==========================================
const winState = {
  floating: false,
  x: null,
  y: null,
  width: 440,
  height: null,
  scale: 1
};

function clampWindowPosition() {
  const dlg = $('#dialogBox');
  if (!winState.floating || !dlg) return;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const rect = dlg.getBoundingClientRect();
  const w = rect.width || Math.min(winState.width, vw - 20);
  const h = rect.height || 300;

  // Garante que pelo menos 80px da janela e o cabeçalho fiquem visíveis dentro da tela
  const minX = Math.min(10, vw - w);
  const maxX = Math.max(10, vw - Math.max(120, Math.min(w, vw * 0.4)));
  const minY = 6;
  const maxY = Math.max(6, vh - 56);

  if (winState.x === null || winState.y === null) {
    winState.x = Math.max(10, Math.round((vw - w) / 2));
    winState.y = Math.max(12, Math.round((vh - h) / 2));
  }

  winState.x = Math.max(minX, Math.min(maxX, winState.x));
  winState.y = Math.max(minY, Math.min(maxY, winState.y));

  dlg.style.left = winState.x + 'px';
  dlg.style.top = winState.y + 'px';
}

function applyWindowDimensions() {
  const dlg = $('#dialogBox');
  if (!winState.floating) {
    dlg.classList.remove('floating');
    $('#modal').classList.remove('floating-mode');
    dlg.style.left = '';
    dlg.style.top = '';
    dlg.style.width = '';
    dlg.style.height = '';
    dlg.style.transform = '';
    return;
  }
  dlg.classList.add('floating');
  $('#modal').classList.add('floating-mode');

  const maxW = Math.max(260, window.innerWidth - 16);
  const maxH = Math.max(200, window.innerHeight - 16);
  winState.width = Math.max(260, Math.min(maxW, winState.width));
  dlg.style.width = winState.width + 'px';

  if (winState.height) {
    winState.height = Math.max(200, Math.min(maxH, winState.height));
    dlg.style.height = winState.height + 'px';
  } else {
    dlg.style.height = 'auto';
  }

  clampWindowPosition();
}

function resetFloatingWindow() {
  winState.width = Math.min(460, window.innerWidth - 24);
  winState.height = null;
  winState.x = null;
  winState.y = null;
  applyWindowDimensions();
}

// Arrastar cabeçalho da janela flutuante (mouse e toque)
(() => {
  const header = $('#dialogHeader');
  const dlg = $('#dialogBox');

  header.addEventListener('pointerdown', e => {
    if (!winState.floating) return;
    if (e.target.closest('button')) return;
    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    const origX = winState.x ?? dlg.getBoundingClientRect().left;
    const origY = winState.y ?? dlg.getBoundingClientRect().top;

    const onMove = ev => {
      winState.x = origX + (ev.clientX - startX);
      winState.y = origY + (ev.clientY - startY);
      clampWindowPosition();
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  });

  // Redimensionar pelo canto inferior direito
  const resizer = $('#resizeHandle');
  resizer.addEventListener('pointerdown', e => {
    if (!winState.floating) return;
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const startY = e.clientY;
    const rect = dlg.getBoundingClientRect();
    const origW = rect.width;
    const origH = rect.height;

    const onMove = ev => {
      winState.width = origW + (ev.clientX - startX);
      winState.height = origH + (ev.clientY - startY);
      applyWindowDimensions();
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  });

  // Botões de aumentar/diminuir/centralizar janela
  $('#winShrink').onclick = () => {
    winState.width = Math.max(260, winState.width - 45);
    if (winState.height) winState.height = Math.max(200, winState.height - 40);
    applyWindowDimensions();
  };
  $('#winGrow').onclick = () => {
    winState.width = Math.min(window.innerWidth - 16, winState.width + 45);
    if (winState.height) winState.height = Math.min(window.innerHeight - 16, winState.height + 40);
    applyWindowDimensions();
  };
  $('#winReset').onclick = resetFloatingWindow;

  // Gesto de pinça com dois dedos no celular para ampliar/reduzir a janela
  let pinchStartDist = 0;
  let pinchStartWidth = 0;
  let pinchStartHeight = null;

  dlg.addEventListener('touchstart', e => {
    if (!winState.floating || e.touches.length !== 2) return;
    const dx = e.touches[0].clientX - e.touches[1].clientX;
    const dy = e.touches[0].clientY - e.touches[1].clientY;
    pinchStartDist = Math.hypot(dx, dy);
    const rect = dlg.getBoundingClientRect();
    pinchStartWidth = rect.width;
    pinchStartHeight = winState.height ? rect.height : null;
  }, { passive: true });

  dlg.addEventListener('touchmove', e => {
    if (!winState.floating || e.touches.length !== 2 || !pinchStartDist) return;
    e.preventDefault();
    const dx = e.touches[0].clientX - e.touches[1].clientX;
    const dy = e.touches[0].clientY - e.touches[1].clientY;
    const dist = Math.hypot(dx, dy);
    const ratio = dist / pinchStartDist;
    winState.width = Math.round(pinchStartWidth * ratio);
    if (pinchStartHeight) {
      winState.height = Math.round(pinchStartHeight * ratio);
    }
    applyWindowDimensions();
  }, { passive: false });

  window.addEventListener('resize', () => {
    if (winState.floating) applyWindowDimensions();
  });
})();

let panelZCounter = 12000;
function bringPanelToFront(el) {
  if (!el) return;
  panelZCounter += 1;
  el.style.zIndex = String(panelZCounter);
}
function modal(title, content, options = {}) {
  $('#modalTitle').textContent = title;
  $('#modalBody').innerHTML = content;
  $('#modal').classList.add('open');
  try { bringPanelToFront(document.getElementById('modal')); } catch (e) {}
  winState.floating = !!options.floating;
  if (winState.floating) {
    if (winState.x === null || winState.y === null) {
      winState.width = Math.min(460, window.innerWidth - 24);
      winState.height = null;
    }
    applyWindowDimensions();
  } else {
    applyWindowDimensions();
  }
  if (winState.floating) fitFloatingIntoView();
}

// Atualização 12: se o novo conteúdo for mais alto que o anterior, reposiciona a janela
// flutuante para que o rodapé (botões) não fique fora da tela.
function fitFloatingIntoView() {
  const dlg = $('#dialogBox');
  if (!winState.floating || !dlg) return;
  const rect = dlg.getBoundingClientRect();
  const vh = window.innerHeight;
  if (rect.bottom > vh - 8) {
    winState.y = Math.max(6, vh - rect.height - 8);
    clampWindowPosition();
  }
}

function close() {
  $('#modal').classList.remove('open');
  winState.floating = false;
  applyWindowDimensions();
}

$('#closeModal').onclick = close;
$('#modal').onclick = e => {
  if (e.target.id === 'modal' && !winState.floating) close();
};

// ==========================================
// 5. EDIÇÃO DE PERSONAGENS E PRESERVAÇÃO DE RECARGAS/ESTADOS
// ==========================================
function normalizeOneIdentityMod(m) {
  if (!m || typeof m !== 'object') return null;
  const stat = ['str','magic','def'].includes(m.stat) ? m.stat : null;
  if (!stat) return null;
  let op = ['add','sub','mul','div'].includes(m.op) ? m.op : 'add';
  let value = Number(m.value);
  if (!Number.isFinite(value)) value = 0;
  if (op === 'div' && value === 0) value = 1;
  return { stat, op, value, enabled: true };
}
function normalizeIdentityMods(src) {
  const empty = { race: [], subRace: [], class: [], subClass: [] };
  if (!src || typeof src !== 'object') return empty;
  const out = { race: [], subRace: [], class: [], subClass: [] };
  ['race','subRace','class','subClass'].forEach(k => {
    const raw = src[k];
    if (Array.isArray(raw)) {
      out[k] = raw.map(normalizeOneIdentityMod).filter(Boolean);
    } else if (raw && typeof raw === 'object') {
      // compat: formato antigo (um único modificador)
      const one = normalizeOneIdentityMod(raw);
      out[k] = one ? [one] : [];
    } else {
      out[k] = [];
    }
  });
  return out;
}
function identityModItemHtml(key, idx, mod) {
  mod = mod && typeof mod === 'object' ? mod : {};
  const stat = mod.stat || 'str';
  const op = mod.op || 'add';
  const val = mod.value != null ? mod.value : 0;
  return `<div class="identity-mod-item" data-idmod-key="${key}" data-idmod-idx="${idx}" style="border:1px solid var(--line);border-radius:8px;padding:6px;margin:4px 0">
    <div class="grid3">
      <label>Atributo
        <select class="idm-stat">
          <option value="str" ${stat==='str'?'selected':''}>Força</option>
          <option value="magic" ${stat==='magic'?'selected':''}>Magia</option>
          <option value="def" ${stat==='def'?'selected':''}>Defesa</option>
        </select>
      </label>
      <label>Operação
        <select class="idm-op">
          <option value="add" ${op==='add'?'selected':''}>Adicionar (+)</option>
          <option value="sub" ${op==='sub'?'selected':''}>Subtrair (−)</option>
          <option value="mul" ${op==='mul'?'selected':''}>Multiplicar (×)</option>
          <option value="div" ${op==='div'?'selected':''}>Dividir (÷)</option>
        </select>
      </label>
      <label>Valor<input class="idm-val" type="number" step="any" value="${val}"></label>
    </div>
    <button type="button" class="danger small-btn idm-remove" style="margin-top:4px">Remover</button>
  </div>`;
}
function identityModSection(key, label, list) {
  list = Array.isArray(list) ? list : [];
  return `<div class="identity-mod-section" data-idmod-section="${key}" style="margin-top:8px">
    <div class="row between" style="align-items:center">
      <div class="tiny"><b>Modificadores — ${label}</b> <span class="muted">(opcional, vários permitidos)</span></div>
      <button type="button" class="secondary small-btn idm-add" data-idm-add="${key}">+ Modificador</button>
    </div>
    <div class="idm-list">${list.map((m,i) => identityModItemHtml(key, i, m)).join('') || '<p class="tiny muted idm-empty">Nenhum modificador</p>'}</div>
  </div>`;
}
function wireIdentityModSections(root) {
  if (!root) return;
  root.querySelectorAll('.idm-add').forEach(btn => {
    btn.onclick = () => {
      const key = btn.getAttribute('data-idm-add');
      const sec = root.querySelector('[data-idmod-section="'+key+'"]');
      if (!sec) return;
      const list = sec.querySelector('.idm-list');
      const empty = list.querySelector('.idm-empty');
      if (empty) empty.remove();
      list.insertAdjacentHTML('beforeend', identityModItemHtml(key, list.children.length, { stat: 'str', op: 'add', value: 0 }));
      wireIdentityModSections(root);
    };
  });
  root.querySelectorAll('.idm-remove').forEach(btn => {
    btn.onclick = () => {
      const item = btn.closest('.identity-mod-item');
      const list = item && item.parentElement;
      if (item) item.remove();
      if (list && !list.querySelector('.identity-mod-item')) {
        list.innerHTML = '<p class="tiny muted idm-empty">Nenhum modificador</p>';
      }
    };
  });
}
function readIdentityModsFromDom(root) {
  const out = { race: [], subRace: [], class: [], subClass: [] };
  if (!root) return out;
  ['race','subRace','class','subClass'].forEach(key => {
    const sec = root.querySelector('[data-idmod-section="'+key+'"]');
    if (!sec) return;
    sec.querySelectorAll('.identity-mod-item').forEach(item => {
      const stat = item.querySelector('.idm-stat')?.value;
      const op = item.querySelector('.idm-op')?.value || 'add';
      let value = Number(item.querySelector('.idm-val')?.value);
      if (!Number.isFinite(value)) value = 0;
      const one = normalizeOneIdentityMod({ stat, op, value });
      if (one) out[key].push(one);
    });
  });
  return out;
}
// compat legado
function readIdentityMod(d, key) {
  const stat = String(d[key + 'ModStat'] || '').trim();
  if (!stat || !['str','magic','def'].includes(stat)) return null;
  let op = String(d[key + 'ModOp'] || 'add');
  if (!['add','sub','mul','div'].includes(op)) op = 'add';
  let value = Number(d[key + 'ModVal']);
  if (!Number.isFinite(value)) value = 0;
  if (op === 'div' && value === 0) value = 1;
  return { stat, op, value, enabled: true };
}
function identityModRow(key, label, mod) {
  // legado: um único mod → seção com lista
  const list = Array.isArray(mod) ? mod : (mod ? [mod] : []);
  return identityModSection(key, label, list);
}

function openUnit(index = null, opts = {}) {
  const isNew = index === null;
  const forceKind = opts && opts.forceKind;
  const u = isNew
    ? {
        name: '',
        kind: forceKind === 'Monstro' ? 'Monstro' : 'Personagem',
        race: '',
        subRace: '',
        className: '',
        subClass: '',
        level: 1, xp: 0, xpNext: 100, coins: 0, rewardXp: 0, rewardCoins: 0,
        points: 0,
        hp: 60,
        maxHp: 60,
        mana: forceKind === 'Monstro' ? 50 : 100,
        maxMana: forceKind === 'Monstro' ? 50 : 100,
        str: 0,
        magic: 0,
        intelligence: 0,
        def: 0,
        effects: [],
        skills: [],
        identityMods: { race: [], subRace: [], class: [], subClass: [] },
        basicAttack: { name: 'Ataque básico', power: 5, useStr: true, useMagic: false },
        critFailAttr: 'str',
        baseStats: { maxHp: 60, maxMana: forceKind === 'Monstro' ? 50 : 100, str: 0, magic: 0, intelligence: 0, def: 0 }
      }
    : state.units[index];

  ensureBaseStats(u);
  if (!u.identityMods) u.identityMods = normalizeIdentityMods(u.identityMods);
  else u.identityMods = normalizeIdentityMods(u.identityMods);
  if (u.subRace === undefined) u.subRace = '';
  if (u.subClass === undefined) u.subClass = '';
  const skills = u.skills || [];
  const isMon = u.kind === 'Monstro';
  const idMods = u.identityMods || {};

  modal(isNew ? (isMon ? 'Adicionar inimigo' : 'Adicionar personagem') : 'Editar participante', `
    <form id="unitForm" class="formstack">
      <label>Nome<input name="name" required value="${esc(u.name)}" placeholder="Ex.: Frosten"></label>
      <div class="grid2">
        <label>Tipo
          <select name="kind" id="unitKindSelect">
            <option value="Personagem" ${u.kind === 'Personagem' ? 'selected' : ''}>Personagem</option>
            <option value="Monstro" ${u.kind === 'Monstro' ? 'selected' : ''}>Monstro</option>
          </select>
        </label>
        <label>Nível<input name="level" type="number" min="1" value="${u.level || 1}"></label>
      </div>
      <div id="unitHeroFields" style="${isMon ? 'display:none' : ''}">
        <div class="grid3"><label>XP atual<input name="xp" type="number" min="0" value="${u.xp||0}"></label><label>XP próximo nível<input name="xpNext" type="number" min="1" value="${u.xpNext||100}"></label><label>Moedas<input name="coins" type="number" min="0" value="${u.coins||0}"></label></div>
        <label>Pontos (contador manual)<input name="points" type="number" min="0" step="1" value="${Math.max(0, Number(u.points)||0)}"></label>
      </div>
      <div id="unitMonsterFields" style="${isMon ? '' : 'display:none'}">
        <div class="grid2">
          <label>XP ao derrotar<input name="rewardXp" type="number" min="0" step="1" value="${Math.max(0, Number(u.rewardXp)||0)}"></label>
          <label>Moedas ao derrotar<input name="rewardCoins" type="number" min="0" step="1" value="${Math.max(0, Number(u.rewardCoins)||0)}"></label>
        </div>
        <p class="tiny muted">Recompensas usadas ao derrotar este inimigo. Podem ser alteradas depois durante a batalha.</p>
      </div>
      <label>Raça<input name="race" value="${esc(u.race || '')}"></label>
      <label>Sub-raça<input name="subRace" value="${esc(u.subRace || '')}" placeholder="Opcional"></label>
      ${identityModRow('race', 'Raça', idMods.race)}
      ${identityModRow('subRace', 'Sub-raça', idMods.subRace)}
      <label>Classe<input name="className" value="${esc(u.className || '')}"></label>
      <label>Sub-classe<input name="subClass" value="${esc(u.subClass || '')}" placeholder="Opcional"></label>
      ${identityModRow('class', 'Classe', idMods.class)}
      ${identityModRow('subClass', 'Sub-classe', idMods.subClass)}
      <p class="tiny muted">Os atributos abaixo são a <b>base</b>. Os modificadores de raça/classe são aplicados em cima dela (sem duplicar ao salvar).</p>
      <div class="identity-mod-section" style="margin:10px 0;padding:8px;border:1px solid var(--line);border-radius:10px">
        <div class="tiny" style="margin-bottom:6px"><b>Ataque Básico</b> (salvo na ficha)</div>
        <label>Nome do ataque<input name="basicName" value="${esc((u.basicAttack&&u.basicAttack.name)||'Ataque básico')}"></label>
        <div class="grid2">
          <label>Poder<input name="basicPower" type="number" min="0" step="1" value="${Math.max(0, Number((u.basicAttack&&u.basicAttack.power)!=null?u.basicAttack.power:5)||0)}"></label>
          <label>Atributo
            <select name="basicAttr">
              <option value="str" ${!(u.basicAttack&&u.basicAttack.useMagic)||(u.basicAttack&&u.basicAttack.useStr)?'selected':''}>Força</option>
              <option value="magic" ${(u.basicAttack&&u.basicAttack.useMagic&&!u.basicAttack.useStr)?'selected':''}>Magia</option>
              <option value="both" ${(u.basicAttack&&u.basicAttack.useStr&&u.basicAttack.useMagic)?'selected':''}>Força + Magia</option>
            </select>
          </label>
        </div>

        <label>Atributo do erro crítico
          <select name="critFailAttr">
            <option value="str" ${(u.critFailAttr||'str')==='str'?'selected':''}>Força</option>
            <option value="magic" ${u.critFailAttr==='magic'?'selected':''}>Magia</option>
            <option value="both" ${u.critFailAttr==='both'?'selected':''}>Ambos (Força + Magia)</option>
          </select>
        </label>
        <div class="tiny muted">Quando alguém cometer erro crítico <b>contra este participante</b>, o dano refletido usará o atributo escolhido aqui.</div>

      </div>
      ${imagePickerHtml('unit', u.image || '')}
      <div class="grid2">
        <label>HP atual<input name="hp" type="number" min="0" value="${u.hp}"></label>
        <label>HP máximo<input name="maxHp" type="number" min="1" value="${u.maxHp}"></label>
      </div>
      <div class="grid2">
        <label>Mana atual<input name="mana" type="number" min="0" value="${u.mana}"></label>
        <label>Mana máxima<input name="maxMana" type="number" min="0" value="${u.maxMana}"></label>
      </div>
      <div class="grid3">
        <label>Força<input name="str" type="number" value="${u.str}"></label>
        <label>Magia<input name="magic" type="number" value="${u.magic}"></label>
        <label>Defesa<input name="def" type="number" value="${u.def}"></label>
      </div>
      <label>Inteligência<input name="intelligence" type="number" value="${Number(u.intelligence) || 0}"></label>
      <div class="grid2" style="margin-top:6px">
        <label>HP regenerado por turno<input name="regenHp" type="number" min="0" value="${u.regenHp ?? 0}"></label>
        <label>Mana regenerada por turno<input name="regenMana" type="number" min="0" value="${u.regenMana ?? 0}"></label>
      </div>
      <div class="tiny muted">A regeneração é aplicada automaticamente no início do turno deste participante.</div>
      <div class="grid2" style="margin-top:6px">
        <label>Turnos por ciclo<input name="turnSlots" type="number" min="1" step="1" value="${Math.max(1, Number(u.turnSlots) || 1)}"></label>
        <label>Turnos restantes agora<input name="turnsLeft" type="number" min="0" step="1" value="${Math.max(0, Number(u.turnsLeft) ?? Math.max(1, Number(u.turnSlots) || 1))}"></label>
      </div>
      <div class="tiny muted">Turnos por ciclo: quantas vezes este participante age antes de passar ao próximo (ex.: 2 = age duas vezes seguidas). Pode alterar durante a batalha.</div>

      ${!isNew ? `
        <div class="notice">
          <strong>Estado das habilidades e combate:</strong>
          <div style="margin-top:6px;display:grid;gap:6px">
            <label class="check-label">
              <input type="radio" name="cooldownMode" value="keep" checked>
              Manter o estado atual das habilidades, recargas e efeitos (padrão)
            </label>
            <label class="check-label">
              <input type="radio" name="cooldownMode" value="reset">
              Reiniciar todas as recargas das habilidades para 0
            </label>
          </div>
          <label class="check-label" style="margin-top:6px">
            <input type="checkbox" name="updateBaseStats" checked>
            Salvar atributos máximos (HP, Mana, Força, Magia, Defesa) como originais para futuras batalhas
          </label>
        </div>
      ` : ''}

      <div class="row between">
        <h3>Habilidades cadastradas</h3>
        <button type="button" class="secondary small-btn" id="addSkill">+ Habilidade</button>
      </div>
      <div id="skillList">${skills.map((s, i) => skillEditor(s, i)).join('')}</div>

      <button type="submit">Salvar participante</button>
      ${!isNew ? '<button type="button" class="danger" id="deleteUnit">Excluir participante</button>' : ''}
    </form>
  `);

  $('#addSkill').onclick = () => {
    $('#skillList').insertAdjacentHTML(
      'beforeend',
      skillEditor({
        name: '',
        description: '',
        type: 'physical',
        power: 5,
        cost: 0,
        cooldown: 0,
        useStr: true,
        useMagic: false,
        cooldownLeft: 0
      }, $('#skillList').children.length)
    );
  };

  try { wireIdentityModSections(document.getElementById('unitForm')); } catch (e) {}
  const kindSel = document.getElementById('unitKindSelect');
  if (kindSel) {
    const syncKindFields = () => {
      const mon = kindSel.value === 'Monstro';
      const hf = document.getElementById('unitHeroFields');
      const mf = document.getElementById('unitMonsterFields');
      if (hf) hf.style.display = mon ? 'none' : '';
      if (mf) mf.style.display = mon ? '' : 'none';
    };
    kindSel.addEventListener('change', syncKindFields);
    syncKindFields();
  }
  const getUnitImage = wireImagePicker('unit', u.image || '');
  $('#unitForm').onsubmit = e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const d = Object.fromEntries(fd);
    const resetCooldowns = d.cooldownMode === 'reset';
    const updateBase = isNew ? true : fd.has('updateBaseStats');

    const skillData = [...$('#skillList').querySelectorAll('.skill')].map(el => {
      const prevCooldownLeft = Math.max(0, Number(el.dataset.cooldownLeft) || 0);
      const maxCd = Math.max(0, +el.querySelector('[data-s=cooldown]').value || 0);
      const keptCooldown = resetCooldowns ? 0 : Math.min(prevCooldownLeft, maxCd > 0 ? maxCd : prevCooldownLeft);
      const useStr = el.querySelector('[data-s=useStr]').checked;
      const useMagic = el.querySelector('[data-s=useMagic]').checked;

      const origSk = (el.dataset.sorig !== undefined && u.skills && u.skills[+el.dataset.sorig]) || {};
      return {
        ...deepClone(origSk), // Atualização 54: campos que o formulário não edita são preservados
        name: el.querySelector('[data-s=name]').value.trim(),
        description: el.querySelector('[data-s=description]').value.trim(),
        type: useMagic && !useStr ? 'magic' : 'physical',
        power: +el.querySelector('[data-s=power]').value || 0,
        cost: +el.querySelector('[data-s=cost]').value || 0,
        cooldown: maxCd,
        useStr,
        useMagic,
        aoeEnemies: !!(el.querySelector('[data-s=aoeEnemies]') && el.querySelector('[data-s=aoeEnemies]').checked),
        recoverHp: !!(el.querySelector('[data-s=recoverHp]') && el.querySelector('[data-s=recoverHp]').checked),
        recoverMana: !!(el.querySelector('[data-s=recoverMana]') && el.querySelector('[data-s=recoverMana]').checked),
        ignoreDefense: !!el.querySelector('[data-s=ignoreDefense]')?.checked,
        ignoreDefenseMode: el.querySelector('[data-s=ignoreDefenseMode]')?.value || 'all',
        ignoreDefenseValue: Math.max(0, Math.floor(Number(el.querySelector('[data-s=ignoreDefenseValue]')?.value) || 0)),
        canAttr: !!el.querySelector('[data-s=canAttr]')?.checked,
        allowedAttrs: [
          el.querySelector('[data-s=allowStr]')?.checked ? 'str' : null,
          el.querySelector('[data-s=allowMagic]')?.checked ? 'magic' : null,
          el.querySelector('[data-s=allowDef]')?.checked ? 'def' : null
        ].filter(Boolean),
        effectTargetMode: el.querySelector('[data-s=effectTargetMode]')?.value === 'individual' ? 'individual' : 'single',
        drainMana: !!el.querySelector('[data-s=drainMana]')?.checked,
        canDrainMana: !!el.querySelector('[data-s=drainMana]')?.checked,
        effectName: (el.querySelector('[data-s=effectName]')?.value || '').trim(),
        effectDesc: (el.querySelector('[data-s=effectDesc]')?.value || '').trim(),
        effectTurns: Math.max(1, Math.floor(+(el.querySelector('[data-s=effectTurns]')?.value) || 1)),
        bonus: useStr || useMagic,
        cooldownLeft: keptCooldown
      };
    }).filter(s => s.name);

    const newMaxHp = Math.max(1, +d.maxHp || 1);
    const newMaxMana = Math.max(0, +d.maxMana || 0);
    const newStr = +d.str || 0;
    const newMagic = +d.magic || 0;
    const newIntelligence = +d.intelligence || 0;
    const newDef = +d.def || 0;

    const baseStats = updateBase
      ? { maxHp: newMaxHp, maxMana: newMaxMana, str: newStr, magic: newMagic, intelligence: newIntelligence, def: newDef }
      : { ...u.baseStats };

    const obj = {
      ...u,
      name: d.name.trim(),
      kind: d.kind,
      level: Math.max(1, +d.level || 1),
      xp: Math.max(0, Number(d.xp ?? u.xp)||0), xpNext: Math.max(1, Number(d.xpNext ?? u.xpNext)||100), coins: Math.max(0, Number(d.coins ?? u.coins)||0),
      points: Math.max(0, Math.floor(Number(d.points !== undefined && d.points !== '' ? d.points : (u.points || 0)) || 0)),
      rewardXp: Math.max(0, Number(d.rewardXp ?? u.rewardXp)||0), rewardCoins: Math.max(0, Number(d.rewardCoins ?? u.rewardCoins)||0),
      race: d.race.trim(),
      subRace: (d.subRace || '').trim(),
      className: d.className.trim(),
      subClass: (d.subClass || '').trim(),
      identityMods: readIdentityModsFromDom(document.getElementById('unitForm') || e.target),
      basicAttack: {
        name: (d.basicName || 'Ataque básico').trim() || 'Ataque básico',
        power: Math.max(0, Math.floor(Number(d.basicPower) || 0)),
        useStr: (d.basicAttr === 'str' || d.basicAttr === 'both'),
        useMagic: (d.basicAttr === 'magic' || d.basicAttr === 'both')
      },
      critFailAttr: (d.critFailAttr === 'magic' || d.critFailAttr === 'both') ? d.critFailAttr : 'str',
      hp: +d.hp || 0,
      maxHp: newMaxHp,
      mana: +d.mana || 0,
      maxMana: newMaxMana,
      str: newStr,
      magic: newMagic,
      intelligence: newIntelligence,
      def: newDef,
      regenHp: Math.max(0, +d.regenHp || 0),
      regenMana: Math.max(0, +d.regenMana || 0),
      turnSlots: Math.max(1, Math.floor(+d.turnSlots || 1)),
      turnsLeft: Math.max(0, Math.floor(d.turnsLeft !== undefined && d.turnsLeft !== '' ? +d.turnsLeft : (+d.turnSlots || 1))),
      baseStats,
      image: getUnitImage(),
      effects: Array.isArray(u.effects) ? u.effects : [],
      skills: skillData
    };

    clamp(obj);

    if (obj.kind === 'Monstro') obj.rewardsGranted = false;
    if (isNew) {
      // Participantes novos entram no final da lista sem alterar a ordem existente
      state.units.push(obj);
      if (state.units.length === 1) state.active = 0;
      
    } else {
      state.units[index] = obj;
      
    }
    close();
    save();
  };

  if (!isNew) {
    $('#deleteUnit').onclick = () => {
      if (!confirm('Remover este participante da batalha?\n\nO cadastro permanente (Biblioteca/Biblioteca de Inimigos) NÃO será apagado.')) return;
      // Sincroniza estado completo para Biblioteca/Biblioteca de Inimigos antes de remover
      if (u.syncToLib || u.fromCharLib || u.fromBestiary) {
        u.syncToLib = true;
        try { syncUnitToLibrary(u); } catch (e) {}
      }
      state.units.splice(index, 1);
      state.active = Math.max(0, Math.min(state.active, state.units.length - 1));
      close();
      
      save();
    };
  }
}

function skillEditor(s, i) {
  const useStr = typeof s.useStr === 'boolean' ? s.useStr : (s.bonus !== false && s.type !== 'magic');
  const useMagic = typeof s.useMagic === 'boolean' ? s.useMagic : (s.bonus !== false && s.type === 'magic');
  const cdLeft = Number(s.cooldownLeft) || 0;

  return `
    <div class="skill" data-cooldown-left="${cdLeft}"${Number.isInteger(i) ? ` data-sorig="${i}"` : ''}>
      <div class="row between">
        <b>Habilidade ${i + 1} ${cdLeft > 0 ? `<span class="tag">Recarga atual: ${cdLeft}</span>` : ''}</b>
        <button type="button" class="danger small-btn" onclick="this.closest('.skill').remove()">Remover</button>
      </div>
      <label style="margin-top:6px">Nome<input data-s="name" value="${esc(s.name)}" required></label>
      <label style="margin-top:6px">Descrição<textarea data-s="description">${esc(s.description || '')}</textarea></label>
      <div class="grid3" style="margin-top:6px">
        <label>Potência base<input data-s="power" type="number" value="${s.power ?? 5}"></label>
        <label>Custo Mana<input data-s="cost" type="number" min="0" value="${s.cost ?? 0}"></label>
        <label>Recarga (turnos)<input data-s="cooldown" type="number" min="0" value="${s.cooldown ?? 0}"></label>
      </div>
      <div style="margin-top:8px">
        <div class="tiny" style="margin-bottom:4px">ATRIBUTOS SOMADOS AO DANO (PODE MARCAR AMBOS):</div>
        <div class="grid2">
          <label class="check-label"><input data-s="useStr" type="checkbox" ${useStr ? 'checked' : ''}> Adicionar Força</label>
          <label class="check-label"><input data-s="useMagic" type="checkbox" ${useMagic ? 'checked' : ''}> Adicionar Magia</label>
        </div>
      </div>
      <div style="margin-top:8px">
        <label class="check-label"><input data-s="aoeEnemies" type="checkbox" ${s.aoeEnemies ? 'checked' : ''}> Acerta mais de um participante</label>
        <div class="tiny muted">Quando marcado, ao usar a habilidade você escolhe quantos participantes quiser (adversários, aliados e você). O dano é calculado individualmente para cada alvo.</div>
      </div>
      <div style="margin-top:8px">
        <div class="tiny" style="margin-bottom:4px">IGNORAR DEFESA DO ALVO (OPCIONAL):</div>
        <label class="check-label"><input data-s="ignoreDefense" type="checkbox" ${s.ignoreDefense ? 'checked' : ''}> Ignorar Defesa do alvo</label>
        <div class="grid2" style="margin-top:6px">
          <label>Quantidade ignorada
            <select data-s="ignoreDefenseMode">
              <option value="all" ${(s.ignoreDefenseMode || 'all') === 'all' ? 'selected' : ''}>Toda a Defesa</option>
              <option value="fixed" ${s.ignoreDefenseMode === 'fixed' ? 'selected' : ''}>Valor fixo</option>
            </select>
          </label>
          <label>Valor fixo<input data-s="ignoreDefenseValue" type="number" min="0" step="1" value="${Math.max(0, Number(s.ignoreDefenseValue) || 0)}"></label>
        </div>
        <div class="tiny muted">O valor fixo é ignorado separadamente na Defesa de cada alvo. A Defesa considerada nunca fica abaixo de zero.</div>
      </div>
      <div style="margin-top:8px">
        <div class="tiny" style="margin-bottom:4px">EFEITOS DIRETOS — MODIFICAR ATRIBUTOS (OPCIONAL):</div>
        <label class="check-label"><input data-s="canAttr" type="checkbox" ${s.canAttr || s.attrModOn ? 'checked' : ''}> Modificar atributos</label>
        <div data-s="allowedAttrsBox" style="margin:4px 0 6px 12px;${(s.canAttr||s.attrModOn)?'':'display:none'}">
          <label class="check-label"><input type="checkbox" data-s="allowStr" ${(!(s.allowedAttrs&&s.allowedAttrs.length)|| (s.allowedAttrs||[]).includes('str') || s.attrModStat==='str')?'checked':''}> Força</label>
          <label class="check-label"><input type="checkbox" data-s="allowMagic" ${(!(s.allowedAttrs&&s.allowedAttrs.length)|| (s.allowedAttrs||[]).includes('magic') || s.attrModStat==='magic')?'checked':''}> Magia</label>
          <label class="check-label"><input type="checkbox" data-s="allowDef" ${(!(s.allowedAttrs&&s.allowedAttrs.length)|| (s.allowedAttrs||[]).includes('def') || s.attrModStat==='def')?'checked':''}> Defesa</label>
          <div class="tiny muted">Os valores e operações (+ − × ÷) são definidos na utilização, como nas Passivas.</div>
        </div>
        <label style="margin-top:6px">Modo de alvo das modificações
          <select data-s="effectTargetMode">
            <option value="single" ${s.effectTargetMode!=='individual'?'selected':''}>Alvo único</option>
            <option value="individual" ${s.effectTargetMode==='individual'?'selected':''}>Alvos individuais</option>
          </select>
        </label>
      </div>
      <div style="margin-top:8px">
        <div class="tiny" style="margin-bottom:4px">RECUPERAÇÃO / MANA (OPCIONAL — PODE COMBINAR COM DANO):</div>
        <label class="check-label"><input data-s="recoverHp" type="checkbox" ${s.recoverHp || s.canHealHp ? 'checked' : ''}> Recupera HP</label>
        <label class="check-label" style="margin-top:6px"><input data-s="recoverMana" type="checkbox" ${s.recoverMana || s.canHealMana ? 'checked' : ''}> Recupera Mana</label>
        <label class="check-label" style="margin-top:6px"><input data-s="drainMana" type="checkbox" ${s.drainMana || s.canDrainMana ? 'checked' : ''}> Diminui Mana</label>
        <div class="tiny muted" style="margin-top:4px">As quantidades são definidas na hora de usar a habilidade.</div>
      </div>
      <div style="margin-top:8px">
        <div class="tiny" style="margin-bottom:4px">EFEITO (OPCIONAL — APLICADO AO ALVO QUANDO A HABILIDADE ACERTAR):</div>
        <label>Nome do efeito<input data-s="effectName" maxlength="40" value="${esc(s.effectName || '')}" placeholder="Ex.: Congelamento, Envenenamento, Lentidão"></label>
        <label style="margin-top:4px">Descrição do efeito<textarea data-s="effectDesc" maxlength="300" placeholder="Ex.: O alvo fica congelado e não consegue realizar ações.">${esc(s.effectDesc || '')}</textarea></label>
        <label style="margin-top:4px">Duração em turnos<input data-s="effectTurns" type="number" min="1" value="${Number(s.effectTurns) > 0 ? Number(s.effectTurns) : 2}"></label>
        <div class="tiny muted" style="margin-top:4px">Sem nome do efeito, nada é aplicado. A duração é contada nos turnos do alvo atingido. Não é aplicado em falha ou erro crítico.</div>
      </div>
    </div>
  `;
}

$('#addHero').onclick = () => openUnit(null, { forceKind: 'Personagem' });
$('#addMonster').onclick = () => openUnit(null, { forceKind: 'Monstro' });

// ==========================================
// 3 & 10. ATAQUE BÁSICO, HABILIDADES HÍBRIDAS E REGRAS DE COMBATE
// ==========================================
function skillHasAttrMods(sk) {
  if (!sk) return false;
  normalizeSkillEffects(sk);
  return !!sk.canAttr;
}

/** Configuração de modificações de atributos (igual às Passivas). Pode ser chamada sozinha ou após o dano. */
function openSkillAttrMods(actor, sk, skillRef, options = {}) {
  normalizeSkillEffects(sk);
  if (!sk.canAttr) {
    if (typeof options.after === 'function') options.after();
    return;
  }
  const skipMana = !!options.skipMana; // mana já descontada no fluxo de dano
  const individual = sk.effectTargetMode === 'individual';
  const defaultIdx = options.defaultTargetIndex != null ? options.defaultTargetIndex : state.units.indexOf(actor);
  const opts = unitOptionsHtml(defaultIdx >= 0 ? defaultIdx : 0);
  const attrs = (sk.allowedAttrs && sk.allowedAttrs.length) ? sk.allowedAttrs : ['str','magic','def'];
  let body = `<div class="formstack">
    <div class="notice"><b>${esc(sk.name)}</b> — configure as modificações de atributos (+ − × ÷). Aplicação direta, sem rolagem de acerto.</div>
    ${individual ? '' : `<label>Alvo<select id="skFxTarget">${opts}</select></label>`}
    <h4 style="margin:8px 0 4px">Modificar atributos</h4>
    ${individual ? `<label>Alvo<select id="skAttrTarget">${opts}</select></label>` : ''}
    <div id="skRuntimeAttrList">${attrs.map(st => passiveAttrRow({stat:st,op:'add',value:0})).join('')}</div>
    <button type="button" class="secondary small-btn" id="skRuntimeAddAttr">+ Atributo</button>
    <label>Duração<select id="skRuntimeDuration"><option value="temp">Temporária</option><option value="perm">Permanente</option></select></label>
    <label>Turnos<input id="skRuntimeTurns" type="number" min="1" value="3"></label>
    <button id="confirmSkillFx">Aplicar modificações</button>
    <button class="secondary" id="cancelSkillFx">${options.allowSkip ? 'Pular' : 'Cancelar'}</button>
  </div>`;
  modal('Modificar atributos — ' + esc(sk.name), body);
  $('#skRuntimeAddAttr').onclick = () => $('#skRuntimeAttrList').insertAdjacentHTML('beforeend', passiveAttrRow({stat:'str',op:'add',value:0}));
  $('#skRuntimeAttrList').addEventListener('click', e => {
    if (e.target.classList.contains('pasAttrRemove')) {
      const rows = $('#skRuntimeAttrList').querySelectorAll('.passive-attr-row');
      if (rows.length > 1) e.target.closest('.passive-attr-row').remove();
    }
  });
  $('#skRuntimeDuration').onchange = () => { $('#skRuntimeTurns').disabled = $('#skRuntimeDuration').value === 'perm'; };
  const pick = (id) => {
    if (!individual) return state.units[Number($('#skFxTarget').value)];
    const el = document.getElementById(id);
    return el ? state.units[Number(el.value)] : null;
  };
  const finish = (applied) => {
    close();
    try { save(); } catch (e) {}
    if (typeof options.after === 'function') options.after(applied);
    else try { render(); } catch (e) {}
  };
  $('#cancelSkillFx').onclick = () => {
    if (options.allowSkip) finish(false);
    else close();
  };
  $('#confirmSkillFx').onclick = () => {
    const cost = skipMana ? 0 : Math.max(0, Number(sk.cost) || 0);
    if (!skipMana && actor.mana < cost) { alert('Mana insuficiente.'); return; }
    if (!skipMana) {
      pushUndoSnapshot(`${actor.name} — ${sk.name} (atributos)`);
      actor.mana = Math.max(0, actor.mana - cost);
      if (skillRef && Number(sk.cooldown) > 0) skillRef.cooldownLeft = Number(sk.cooldown) || 0;
    }
    const target = pick('skAttrTarget');
    if (!target) { alert('Selecione um alvo.'); return; }
    const changes = [...document.querySelectorAll('#skRuntimeAttrList .passive-attr-row')].map(row => ({
      stat: row.querySelector('.pasAttrStat').value,
      op: row.querySelector('.pasAttrOp')?.value || 'add',
      value: Number(row.querySelector('.pasAttrAmount').value)
    })).filter(x => {
      if (!['str','magic','def'].includes(x.stat) || !Number.isFinite(x.value)) return false;
      if (x.op === 'div' && x.value === 0) return false;
      if ((x.op === 'add' || x.op === 'sub') && x.value === 0) return false;
      return true;
    });
    if (!changes.length) { alert('Informe ao menos uma modificação válida.'); return; }
    const permanent = $('#skRuntimeDuration').value === 'perm';
    const turns = Math.max(1, Math.floor(Number($('#skRuntimeTurns').value) || 1));
    const logs = applyAttrModsToTarget(actor, target, changes, permanent, turns, sk.name);
    try { playSfx('effect'); } catch (e) {}
    
    finish(true);
  };
}

function openSkillDirectEffects(actor, sk, skillRef, after) {
  openSkillAttrMods(actor, sk, skillRef, { after, skipMana: false, allowSkip: false });
}

function startAttack(isSkill) {
  const actor = active();
  if (!actor) return;
  const options = isSkill ? (actor.skills || []) : [];

  if (isSkill && !options.length) {
    alert('Cadastre habilidades no participante antes de usar esta opção.');
    openUnit(state.active);
    return;
  }

  const skillOptions = options.map((s, i) => `
    <option value="${i}" ${s.cooldownLeft > 0 ? 'disabled' : ''}>
      ${esc(s.name)} (Pot: ${s.power} | ${skillAttrBadge(s)} | Mana: ${s.cost})${s.aoeEnemies ? ' [ÁREA]' : ''}${s.ignoreDefense ? (s.ignoreDefenseMode === 'fixed' ? ' [IGNORA DEF]' : ' [IGNORA TODA DEF]') : ''}${s.recoverHp || s.recoverMana ? ' [CURA]' : ''}${hasSkillEffect(s) ? ' [EFEITO]' : ''}${s.cooldownLeft > 0 ? ` — recarga ${s.cooldownLeft}` : ''}
    </option>
  `).join('');

  // Build target lists: enemies first (preferred for offensive), then allies, all selectable
  const enemyIdx = getEnemyIndices(state.active);
  const allyIdx = getAllyIndices(state.active);
  const otherIdx = state.units.map((_, i) => i).filter(i => i !== state.active && !enemyIdx.includes(i) && !allyIdx.includes(i));

  const makeOpt = (i, label) => {
    const u = state.units[i];
    const teamTag = u.team ? ` [Eq.${u.team}]` : '';
    return `<option value="${i}">${esc(u.name)}${teamTag} — ${u.hp}/${u.maxHp} HP (Def: ${effectiveStats(u).def}) ${label}</option>`;
  };
  let targetOptions = '';
  if (enemyIdx.length) {
    targetOptions += `<optgroup label="Adversários">${enemyIdx.map(i => makeOpt(i, '')).join('')}</optgroup>`;
  }
  if (allyIdx.length) {
    targetOptions += `<optgroup label="Aliados">${allyIdx.map(i => makeOpt(i, '(aliado)')).join('')}</optgroup>`;
  }
  targetOptions += `<optgroup label="Você (próprio usuário)">${makeOpt(state.active, '(você)')}</optgroup>`;
  if (otherIdx.length) {
    targetOptions += `<optgroup label="Outros">${otherIdx.map(i => makeOpt(i, '')).join('')}</optgroup>`;
  }
  // Fallback if no grouping worked
  if (!targetOptions) {
    targetOptions = state.units.map((u, i) =>
      i !== state.active ? makeOpt(i, '') : ''
    ).join('');
  }

  const _ba = actor.basicAttack || { name: 'Ataque básico', power: 5, useStr: true, useMagic: false };
  modal(isSkill ? 'Usar habilidade' : 'Ataque básico', `
    <div class="formstack">
      <div class="tiny">Atacante: <b>${esc(actor.name)}</b>${actor.team ? ` <span class="team-badge team-${esc(String(actor.team))}">Eq. ${esc(String(actor.team))}</span>` : ''} (Força: ${effectiveStats(actor).str} | Magia: ${effectiveStats(actor).magic} | Mana: ${actor.mana})</div>
      ${isSkill ? `
        <label>Habilidade<select id="skillPick">${skillOptions}</select></label>
        <div class="notice" id="skillPreview"></div>
        <div>
          <div class="tiny" style="margin-bottom:4px">ATRIBUTOS APLICADOS NESTE USO (CONFIGURÁVEL SEM ALTERAR ATRIBUTOS PERMANENTES):</div>
          <div class="grid2">
            <label class="check-label"><input id="useStrPick" type="checkbox"> Adicionar Força (+${effectiveStats(actor).str})</label>
            <label class="check-label"><input id="useMagicPick" type="checkbox"> Adicionar Magia (+${effectiveStats(actor).magic})</label>
          </div>
        </div>
      ` : `
        <div class="notice" style="margin-bottom:8px">
          <b>${esc((actor.basicAttack&&actor.basicAttack.name)||'Ataque básico')}</b>
          · Poder base: <b>${Math.max(0, Number((actor.basicAttack&&actor.basicAttack.power)!=null?actor.basicAttack.power:5)||0)}</b>
        </div>
        <label>Nome da ação<input id="actName" value="${esc((actor.basicAttack&&actor.basicAttack.name)||'Ataque básico')}"></label>
        <label>Poder<input id="actPower" type="number" min="0" value="${Math.max(0, Number((actor.basicAttack&&actor.basicAttack.power)!=null?actor.basicAttack.power:5)||0)}"></label>
        <div style="margin-top:8px">
          <div class="tiny" style="margin-bottom:6px">ATRIBUTOS UTILIZADOS NESTE ATAQUE:</div>
          <div class="grid2">
            <label class="check-label"><input type="checkbox" id="basicUseStr" ${!(actor.basicAttack)||actor.basicAttack.useStr!==false?'checked':''}> Força (+${effectiveStats(actor).str})</label>
            <label class="check-label"><input type="checkbox" id="basicUseMagic" ${actor.basicAttack&&actor.basicAttack.useMagic?'checked':''}> Magia (+${effectiveStats(actor).magic})</label>
          </div>
          <p class="tiny muted" style="margin-top:4px">Marque Força, Magia, ambas ou nenhuma. Somente os atributos marcados entram no cálculo.</p>
        </div>
      `}
      <div id="aoeNotice" class="notice" style="display:none">Esta habilidade <b>acerta mais de um participante</b>. O alvo individual abaixo é ignorado; na próxima etapa você escolhe quais participantes (inimigos, aliados e você) são atingidos, com cálculo individual de Defesa.</div>
      <label id="targetLabel">Alvo<select id="target">${targetOptions}</select></label>
      <button id="continueAttack">Continuar</button>
    </div>
  `, { floating: true });

  if (isSkill) {
    const syncSkillUI = () => {
      const idx = +$('#skillPick').value;
      const sk = options[idx];
      if (!sk) return;
      $('#useStrPick').checked = !!sk.useStr;
      $('#useMagicPick').checked = !!sk.useMagic;
      const updatePreview = () => {
        const sBonus = $('#useStrPick').checked ? (Number(effectiveStats(actor).str) || 0) : 0;
        const mBonus = $('#useMagicPick').checked ? (Number(effectiveStats(actor).magic) || 0) : 0;
        const raw = (Number(sk.power) || 0) + sBonus + mBonus;
        const ignDef = sk.ignoreDefense
          ? (sk.ignoreDefenseMode === 'fixed'
              ? ` | <b>Ignora ${Math.max(0, Math.floor(Number(sk.ignoreDefenseValue) || 0))} Defesa</b>`
              : ' | <b>Ignora toda a Defesa</b>')
          : '';
        $('#skillPreview').innerHTML = `${sk.description ? esc(sk.description) + '<br>' : ''}Potência base: <b>${sk.power}</b> + Bônus: <b>${sBonus + mBonus}</b> = <b>${raw}</b> antes da Defesa | Custo: <b>${sk.cost} Mana</b>${ignDef}${sk.aoeEnemies ? ' | <b>ACERTA MAIS DE UM PARTICIPANTE</b> (você escolhe quais)' : ''}${sk.recoverHp ? ' | Recupera HP (valor definido no uso)' : ''}${sk.recoverMana ? ' | Recupera Mana (valor definido no uso)' : ''}${hasSkillEffect(sk) ? ` | Efeito: <b>${esc(sk.effectName)}</b> (${Math.max(1, Number(sk.effectTurns) || 1)} turno(s))${sk.effectDesc ? ' — ' + esc(sk.effectDesc) : ''}` : ''}`;
      };
      updatePreview();
      $('#useStrPick').onchange = updatePreview;
      $('#useMagicPick').onchange = updatePreview;
    };
    syncSkillUI();
    $('#skillPick').onchange = syncSkillUI;
  }

  // Update AoE notice when skill changes
  const updateAoeUI = () => {
    if (!isSkill) return;
    const sk = options[+$('#skillPick').value];
    const isAoe = sk && sk.aoeEnemies;
    const notice = $('#aoeNotice');
    const tLabel = $('#targetLabel');
    if (notice) notice.style.display = isAoe ? '' : 'none';
    if (tLabel) tLabel.style.display = isAoe ? 'none' : '';
  };
  if (isSkill) {
    const prevSync = $('#skillPick').onchange;
    $('#skillPick').onchange = function() {
      if (typeof prevSync === 'function') prevSync();
      // re-run skill UI sync
      const idx = +$('#skillPick').value;
      const sk = options[idx];
      if (sk) {
        $('#useStrPick').checked = !!sk.useStr;
        $('#useMagicPick').checked = !!sk.useMagic;
      }
      updateAoeUI();
    };
    updateAoeUI();
  }

  $('#continueAttack').onclick = () => {
    let sk = isSkill ? options[+$('#skillPick').value] : null;
    if (isSkill && !sk) return;
    if (isSkill && sk.cooldownLeft > 0) {
      alert('Esta habilidade ainda está em recarga.');
      return;
    }
    // Não sobrescrever a escolha do jogador nos checkboxes de Força/Magia
    try { playSfx(isSkill ? ((sk && sk.useMagic && !sk.useStr) ? 'skill_magic' : (sk && sk.useStr && !sk.useMagic) ? 'skill_physical' : 'skill') : 'attack'); } catch (e) {}

    let data;
    if (isSkill) {
      data = {
        name: sk.name,
        power: Number(sk.power) || 0,
        cost: Math.max(0, Number(sk.cost) || 0),
        cooldown: Math.max(0, Number(sk.cooldown) || 0),
        useStr: $('#useStrPick').checked,
        useMagic: $('#useMagicPick').checked,
        aoeEnemies: !!sk.aoeEnemies,
        recoverHp: !!sk.recoverHp,
        recoverMana: !!sk.recoverMana,
        drainMana: !!(sk.drainMana || sk.canDrainMana),
        canAttr: !!sk.canAttr,
        effectName: String(sk.effectName || '').trim(),
        effectDesc: String(sk.effectDesc || ''),
        effectTurns: Math.max(1, Math.floor(Number(sk.effectTurns) || 1)),
        ignoreDefense: !!sk.ignoreDefense,
        ignoreDefenseMode: (sk.ignoreDefenseMode === 'fixed') ? 'fixed' : 'all',
        ignoreDefenseValue: Math.max(0, Math.floor(Number(sk.ignoreDefenseValue) || 0)),
        attrModOn: !!sk.attrModOn,
        attrModSign: Number(sk.attrModSign) < 0 ? -1 : 1,
        attrModStat: ['str','magic','def'].includes(sk.attrModStat) ? sk.attrModStat : 'str',
        attrModAmount: Math.max(0, Math.floor(Number(sk.attrModAmount) || 0)),
        attrModTarget: sk.attrModTarget === 'self' ? 'self' : 'target',
        attrModDurationType: sk.attrModDurationType === 'perm' ? 'perm' : 'temp',
        attrModTurns: Math.max(1, Math.floor(Number(sk.attrModTurns) || 1))
      };
    } else {
      data = {
        name: $('#actName').value.trim() || 'Ataque básico',
        // poder/attrs: prefer campos do ataque básico personalizado
        power: (function(){ const el = document.getElementById('actPower') || document.getElementById('power'); return Math.max(0, Number(el && el.value) || 0); })(),
        cost: 0,
        cooldown: 0,
        useStr: $('#basicUseStr').checked,
        useMagic: $('#basicUseMagic').checked,
        aoeEnemies: false,
        recoverHp: false,
        recoverMana: false,
        ignoreDefense: false,
        ignoreDefenseMode: 'all',
        ignoreDefenseValue: 0
      };
    }

    if (actor.mana < data.cost) {
      alert('Mana insuficiente.');
      return;
    }

    // Apenas modificar atributos (sem dano/área): fluxo direto como Passivas
    if (isSkill && sk && skillHasAttrMods(sk) && !(Number(sk.power) > 0) && !sk.aoeEnemies && !data.recoverHp && !data.recoverMana && !data.drainMana) {
      openSkillAttrMods(actor, sk, sk, { skipMana: false, allowSkip: false });
      return;
    }

    // Propagar flags para o fluxo de combate
    data.canAttr = !!(sk && sk.canAttr);
    data.drainMana = !!(sk && (sk.drainMana || sk.canDrainMana));
    data.allowedAttrs = sk && Array.isArray(sk.allowedAttrs) ? sk.allowedAttrs.slice() : [];
    data.effectTargetMode = sk && sk.effectTargetMode === 'individual' ? 'individual' : 'single';

    const hasDamage = (data.power > 0) || data.aoeEnemies || hasSkillEffect(data);
    const hasHeal = data.recoverHp || data.recoverMana || data.drainMana;

    // Pure support / heal / drain: skip attack roll
    if (!hasDamage && hasHeal && !(sk && skillHasAttrMods(sk))) {
      pickHealTargets(actor, data, sk, null);
      return;
    }
    // Atributos + cura sem dano
    if (!hasDamage && hasHeal && sk && skillHasAttrMods(sk)) {
      pickHealTargets(actor, data, sk, null);
      return;
    }

    // Acerta mais de um participante: o jogador escolhe quais (inimigos, aliados e o próprio usuário)
    if (data.aoeEnemies) {
      chooseOutcomeAoE(actor, data, sk);
      return;
    }

    const targetVal = $('#target').value;
    if (targetVal === '' || targetVal === null) {
      alert('Adicione outro participante para ser o alvo.');
      return;
    }
    const targetIndex = +targetVal;
    const t = state.units[targetIndex];
    if (!t) {
      alert('Adicione outro participante para ser o alvo.');
      return;
    }

    // Friendly fire warning
    if (t !== actor && sameTeam(actor, t)) {
      if (!confirm(`"${t.name}" pertence à mesma equipe de "${actor.name}". Deseja realmente continuar o ataque contra um aliado?`)) {
        return;
      }
    }

    chooseOutcome(actor, t, targetIndex, data, sk);
  };
}

function getHealCandidateIndices(actorIndex) {
  const actor = state.units[actorIndex];
  const idxs = [actorIndex]; // self always allowed
  state.units.forEach((u, i) => {
    if (i === actorIndex) return;
    if (sameTeam(actor, u) || !actor.team) idxs.push(i);
  });
  // If actor has team, only same team + self; if no team, allow all as potential supports
  if (actor.team) {
    return [actorIndex, ...getAllyIndices(actorIndex)];
  }
  return state.units.map((_, i) => i);
}

function pickHealTargets(actor, data, skill, afterDamageInfo) {
  const actorIndex = state.units.indexOf(actor);
  const candidates = getHealCandidateIndices(actorIndex >= 0 ? actorIndex : state.active);
  if (!candidates.length) {
    finalizeSkillUse(actor, data, skill, afterDamageInfo, {}, {});
    return;
  }

  const actorIdx = actorIndex >= 0 ? actorIndex : state.active;
  const makeChecks = (prefix) => candidates.map(i => {
    const u = state.units[i];
    const team = u.team ? ` [Eq.${u.team}]` : '';
    const isSelf = i === actorIdx;
    return `<label class="check-label"><input type="checkbox" class="${prefix}" value="${i}" ${isSelf ? 'checked' : ''}> ${esc(u.name)}${isSelf ? ' (você)' : ''}${team} — HP ${u.hp}/${u.maxHp} · Mana ${u.mana}/${u.maxMana}</label>`;
  }).join('');

  let body = `<div class="formstack"><div class="notice"><b>${esc(data.name)}</b>`;
  if (afterDamageInfo) body += `<br>${afterDamageInfo.replace('__dmg_done__','')}`;
  body += `</div><div class="notice">Defina os valores de recuperação agora. A recuperação só será aplicada aos alvos que acertaram a habilidade. Valores acima do máximo serão limitados ao máximo de cada participante.</div>`;

  const addRecoveryBlock = (kind, title, prefix, enabled) => {
    if (!enabled) return '';
    return `<section class="panel" style="padding:10px;margin:8px 0">
      <h3 style="margin:0 0 6px">${title}</h3>
      <label>Modo de recuperação<select id="${kind}Mode"><option value="same">Mesmo valor para todos</option><option value="individual">Valor individual por alvo</option></select></label>
      <label style="margin-top:6px" id="${kind}SameWrap">Quantidade para todos<input id="${kind}Same" type="number" min="0" step="1" value="0"></label>
      <div class="tiny muted" style="margin:6px 0 3px">Selecione quem receberá ${title.toLowerCase()}:</div>
      <div style="display:grid;gap:4px;margin:6px 0">${makeChecks(prefix)}</div>
      <button type="button" class="secondary small-btn" id="${kind}All">Selecionar todos</button>
      <button type="button" class="secondary small-btn" id="${kind}None">Limpar</button>
      <div id="${kind}IndividualWrap" style="display:none;margin-top:8px"></div>
    </section>`;
  };
  body += addRecoveryBlock('hp','Recuperação de HP','heal-hp-target',data.recoverHp);
  body += addRecoveryBlock('mana','Recuperação de Mana','heal-mana-target',data.recoverMana);
  body += addRecoveryBlock('drain','Diminuir Mana','drain-mana-target',data.drainMana);
  body += `<div class="row" style="margin-top:12px"><button id="confirmHeals">Confirmar recuperação</button><button class="secondary" id="skipHeals">Pular recuperação</button></div></div>`;
  modal('Valores e alvos da recuperação', body, { floating: true });

  const setup = (kind, prefix) => {
    if (!$('#'+kind+'Mode')) return;
    const boxes = () => [...document.querySelectorAll('.'+prefix)];
    const mode = $('#'+kind+'Mode');
    const wrap = $('#'+kind+'IndividualWrap');
    const renderIndividual = () => {
      const selected = boxes().filter(c => c.checked);
      wrap.innerHTML = selected.map(c => {
        const i = +c.value, u = state.units[i];
        return `<label>${esc(u.name)} — quantidade<input type="number" min="0" step="1" data-${kind}-value="${i}" value="0"></label>`;
      }).join('') || '<div class="tiny muted">Selecione pelo menos um alvo.</div>';
    };
    const syncMode = () => {
      const individual = mode.value === 'individual';
      $('#'+kind+'SameWrap').style.display = individual ? 'none' : '';
      wrap.style.display = individual ? 'grid' : 'none';
      if (individual) renderIndividual();
    };
    boxes().forEach(c => c.onchange = () => { if (mode.value === 'individual') renderIndividual(); });
    mode.onchange = syncMode;
    $('#'+kind+'All').onclick = () => { boxes().forEach(c => c.checked = true); if (mode.value === 'individual') renderIndividual(); };
    $('#'+kind+'None').onclick = () => { boxes().forEach(c => c.checked = false); if (mode.value === 'individual') renderIndividual(); };
    syncMode();
  };
  setup('hp','heal-hp-target');
  setup('mana','heal-mana-target');
  setup('drain','drain-mana-target');

  const collectValues = (kind, prefix, enabled) => {
    if (!enabled) return {};
    const selected = [...document.querySelectorAll('.'+prefix+':checked')].map(c => +c.value);
    const mode = $('#'+kind+'Mode').value;
    const values = {};
    selected.forEach(i => {
      const raw = mode === 'same' ? $('#'+kind+'Same').value : document.querySelector(`[data-${kind}-value="${i}"]`)?.value;
      values[i] = Math.max(0, Math.floor(Number(raw) || 0));
    });
    return values;
  };
  $('#confirmHeals').onclick = () => {
    const hpValues = collectValues('hp','heal-hp-target',data.recoverHp);
    const manaValues = collectValues('mana','heal-mana-target',data.recoverMana);
    const drainValues = collectValues('drain','drain-mana-target',data.drainMana);
    finalizeSkillUse(actor, data, skill, afterDamageInfo, hpValues, manaValues, drainValues);
  };
  $('#skipHeals').onclick = () => finalizeSkillUse(actor, data, skill, afterDamageInfo, {}, {}, {});
}

function finalizeSkillUse(actor, data, skill, afterDamageInfo, hpValues, manaValues, drainValues) {
  const damageAlreadyDone = !!afterDamageInfo && afterDamageInfo.includes('__dmg_done__');
  if (!damageAlreadyDone) {
    pushUndoSnapshot(`${actor.name} — ${data.name}`);
    actor.mana = Math.max(0, actor.mana - data.cost);
    if (skill && data.cooldown > 0) skill.cooldownLeft = data.cooldown;
  }
  const logs = [];
  Object.entries(hpValues || {}).forEach(([key, amount]) => {
    const u = state.units[Number(key)]; if (!u) return;
    const before = u.hp; applyHpRecovery(u, amount, {});
    const gained = u.hp - before; if (gained > 0) { logs.push(`${esc(u.name)} +${gained} HP`); try{playSfx('heal');}catch(e){} }
  });
  Object.entries(manaValues || {}).forEach(([key, amount]) => {
    const u = state.units[Number(key)]; if (!u) return;
    const before = u.mana; u.mana = Math.min(u.maxMana, u.mana + amount);
    const gained = u.mana - before; if (gained > 0) { logs.push(`${esc(u.name)} +${gained} Mana`); try{playSfx('mana');}catch(e){} }
  });
  Object.entries(drainValues || {}).forEach(([key, amount]) => {
    const u = state.units[Number(key)]; if (!u) return;
    const before = u.mana;
    u.mana = Math.max(0, u.mana - Math.max(0, Math.floor(Number(amount) || 0)));
    const lost = before - u.mana;
    if (lost > 0) { logs.push(`${esc(u.name)} −${lost} Mana`); try{playSfx('drain');}catch(e){} }
  });
  
  close();
  // Após cura/dreno: se a habilidade também modifica atributos, abrir configuração
  if (data.canAttr || (skill && skill.canAttr)) {
    openSkillAttrMods(actor, skill || data, skill, {
      skipMana: true,
      allowSkip: true,
      after: () => { try { save(); render(); } catch (e) {} }
    });
  } else {
    save();
    render();
  }
}

// ---- Atualização 13: seleção de participantes (compartilhada por habilidades e itens ofensivos) ----
function targetChecklistHtml(actorIdx, cls) {
  const enemies = getEnemyIndices(actorIdx);
  const allies = getAllyIndices(actorIdx);
  const others = state.units.map((_, i) => i).filter(i => i !== actorIdx && !enemies.includes(i) && !allies.includes(i));
  const row = (i, tag, isEnemy) => {
    const u = state.units[i];
    const team = u.team ? ` [Eq.${esc(String(u.team))}]` : '';
    return `<label class="check-label"><input type="checkbox" class="${cls}" value="${i}" data-enemy="${isEnemy ? 1 : 0}"> ${esc(u.name)}${tag}${team} — HP ${u.hp}/${u.maxHp} (Def ${effectiveStats(u).def})</label>`;
  };
  const section = (title, html) => html ? `<div class="tiny" style="margin:8px 0 2px">${title}</div>${html}` : '';
  return `<div class="row" style="margin-bottom:4px">
      <button type="button" class="secondary small-btn" id="${cls}-all">Selecionar todos</button>
      <button type="button" class="secondary small-btn" id="${cls}-none">Desmarcar todos</button>
      <button type="button" class="secondary small-btn" id="${cls}-enemies">Só adversários</button>
    </div>
    <div style="display:grid;gap:4px">
      ${section('ADVERSÁRIOS', enemies.map(i => row(i, '', true)).join(''))}
      ${section('ALIADOS', allies.map(i => row(i, ' (aliado)', false)).join(''))}
      ${section('VOCÊ (PRÓPRIO USUÁRIO)', row(actorIdx, ' (você)', false))}
      ${section('OUTROS', others.map(i => row(i, '', false)).join(''))}
    </div>
    <div class="small" id="${cls}-sum" style="margin-top:8px"></div>`;
}

function wireTargetChecklist(cls) {
  const boxes = () => [...document.querySelectorAll('.' + cls)];
  const sync = () => {
    const sel = boxes().filter(c => c.checked);
    $('#' + cls + '-sum').innerHTML = `<b>Selecionados (${sel.length} de ${boxes().length}):</b> ` +
      (sel.length ? sel.map(c => esc(state.units[+c.value].name)).join(', ') : '<span class="muted">nenhum</span>');
  };
  boxes().forEach(c => { c.onchange = sync; });
  $('#' + cls + '-all').onclick = () => { boxes().forEach(c => { c.checked = true; }); sync(); };
  $('#' + cls + '-none').onclick = () => { boxes().forEach(c => { c.checked = false; }); sync(); };
  $('#' + cls + '-enemies').onclick = () => { boxes().forEach(c => { c.checked = c.dataset.enemy === '1'; }); sync(); };
  sync();
}
const selectedTargets = cls => [...new Set([...document.querySelectorAll('.' + cls + ':checked')].map(c => +c.value))];

function chooseOutcomeAoE(actor, data, skill) {
  const actorIdx = state.units.indexOf(actor);
  const strBonus = data.useStr ? (Number(effectiveStats(actor).str) || 0) : 0;
  const magBonus = data.useMagic ? (Number(effectiveStats(actor).magic) || 0) : 0;
  const totalBeforeDef = data.power + strBonus + magBonus;

  modal('Resultado da rolagem (acerta mais de um participante)', `
    <div class="formstack">
      <div class="notice">
        <b>${esc(actor.name)}</b> usa <b>${esc(data.name)}</b>.<br>
        Potência base: <b>${data.power}</b>${data.useStr ? ` + Força (${strBonus})` : ''}${data.useMagic ? ` + Magia (${magBonus})` : ''} = <b>${totalBeforeDef}</b> antes da Defesa de cada alvo.<br>
        Custo: <b>${data.cost} Mana</b> (descontado uma única vez).
      </div>
      ${hasSkillEffect(data) ? `<div class="notice">Efeito: <b>${esc(data.effectName)}</b> (${Math.max(1, Number(data.effectTurns) || 1)} turno(s), contado separadamente em cada alvo atingido).</div>` : ''}
      <div class="notice">Marque os participantes <b>atingidos</b>, quantos quiser: adversários, aliados e você. Somente eles sofrem dano${hasSkillEffect(data) ? ' e recebem o efeito' : ''} (acerto normal ou crítico). Nenhum vem marcado.</div>
      ${targetChecklistHtml(actorIdx, 'aoe-hit')}
      <button id="normal">1. Acerto normal (nos selecionados)</button>
      <button id="critical">2. Acerto crítico ×2 (nos selecionados)</button>
      <button class="secondary" id="fail">3. Falha normal (0 de dano em todos)</button>
      <button class="danger" id="criticalFail">4. Erro crítico (atributo do erro crítico do alvo)</button>
      <button class="secondary" id="cancel">Cancelar</button>
    </div>
  `, { floating: true });

  wireTargetChecklist('aoe-hit');
  $('#cancel').onclick = close;
  const go = (result) => {
    const hits = selectedTargets('aoe-hit');
    if ((result === 'normal' || result === 'critical') && !hits.length) {
      alert('Selecione ao menos um participante atingido ou use "Falha normal".');
      return;
    }
    if (result === 'normal' || result === 'critical') {
      openAoEDamageReview(result, actor, hits, data, skill);
      return;
    }
    resolveAttackAoE(result, actor, hits, data, skill, null);
  };
  $('#normal').onclick = () => go('normal');
  $('#critical').onclick = () => go('critical');
  $('#fail').onclick = () => go('fail');
  $('#criticalFail').onclick = () => go('criticalFail');
}

function openAoEDamageReview(result, actor, hitIdx, data, skill) {
  const strBonus = data.useStr ? (Number(effectiveStats(actor).str) || 0) : 0;
  const magBonus = data.useMagic ? (Number(effectiveStats(actor).magic) || 0) : 0;
  const utilityOnly = typeof hasSkillEffect === 'function' && hasSkillEffect(data) && data.power <= 0 && !data.useStr && !data.useMagic;
  const rows = hitIdx.map(i => {
    const t = state.units[i];
    if (!t) return '';
    const usedDef = skillEffectiveDefense(t, data, actor);
    let base = utilityOnly ? 0 : Math.max(0, (Number(data.power)||0) + strBonus + magBonus - usedDef);
    const auto = result === 'critical' ? base * 2 : base;
    return `<div class="aoe-dmg-row" data-aoe-idx="${i}" style="border:1px solid var(--line);border-radius:10px;padding:8px;margin:6px 0">
      <div class="row between"><b>${esc(t.name)}</b><span class="tag">Def. ${usedDef}</span></div>
      <div class="tiny muted">Automático: <b class="aoe-auto-val">${auto}</b>${result==='critical'?' (crítico ×2)':''}</div>
      <label>Dano manual<input type="number" min="0" class="aoe-manual-val" value="${auto}"></label>
    </div>`;
  }).join('');

  modal('Confirmar dano — ' + esc(data.name), `
    <div class="formstack">
      <div class="notice">
        <b>${esc(actor.name)}</b> usa <b>${esc(data.name)}</b><br>
        Resultado: <b>${result==='critical'?'Acerto crítico (×2 após Defesa)':'Acerto normal'}</b><br>
        Potência base: <b>${data.power}</b>${data.useStr ? ` + Força (${strBonus})` : ''}${data.useMagic ? ` + Magia (${magBonus})` : ''}<br>
        Custo: <b>${data.cost} Mana</b> (descontado uma única vez).<br>
        O HP dos alvos só será alterado após confirmar abaixo.
      </div>
      <div class="grid2">
        <button type="button" id="aoeUseAuto">Aplicar dano automático</button>
        <button type="button" class="secondary" id="aoeManualMode">Ajustar manualmente</button>
      </div>
      <div id="aoeAdjustArea" style="display:none" class="formstack">
        <div class="tiny muted" style="margin-bottom:4px">Defina o dano de cada alvo e confirme:</div>
        <div id="aoeDmgList">${rows}</div>
        <button type="button" id="aoeDmgConfirm">Confirmar dano ajustado</button>
      </div>
      <button type="button" class="secondary" id="aoeDmgBack">Voltar</button>
      <button type="button" class="secondary" id="aoeDmgCancel">Cancelar</button>
    </div>
  `, { floating: true });

  document.getElementById('aoeDmgCancel').onclick = close;
  document.getElementById('aoeDmgBack').onclick = () => chooseOutcomeAoE(actor, data, skill);

  const buildMap = (manual) => {
    const map = {};
    document.querySelectorAll('.aoe-dmg-row').forEach(row => {
      const idx = +row.getAttribute('data-aoe-idx');
      const auto = Math.max(0, Math.floor(Number(row.querySelector('.aoe-auto-val')?.textContent) || 0));
      const man = Math.max(0, Math.floor(Number(row.querySelector('.aoe-manual-val')?.value) || 0));
      map[idx] = manual ? man : auto;
    });
    return map;
  };

  document.getElementById('aoeUseAuto').onclick = () => {
    const map = buildMap(false);
    const summary = hitIdx.map(i => {
      const t = state.units[i];
      return t ? (t.name + ': ' + (map[i] ?? 0)) : '';
    }).filter(Boolean).join('\n');
    if (!confirm('Aplicar dano automático?\n\n' + summary)) return;
    resolveAttackAoE(result, actor, hitIdx, data, skill, map);
  };

  document.getElementById('aoeManualMode').onclick = () => {
    const area = document.getElementById('aoeAdjustArea');
    if (area) area.style.display = '';
    document.querySelectorAll('.aoe-manual-val').forEach(inp => {
      inp.disabled = false;
      inp.style.opacity = '1';
    });
  };

  document.getElementById('aoeDmgConfirm').onclick = () => {
    const map = buildMap(true);
    const summary = hitIdx.map(i => {
      const t = state.units[i];
      return t ? (t.name + ': ' + (map[i] ?? 0)) : '';
    }).filter(Boolean).join('\n');
    if (!confirm('Aplicar os danos ajustados?\n\n' + summary)) return;
    resolveAttackAoE(result, actor, hitIdx, data, skill, map);
  };
}

function grantEnemyRewardsIfDefeated(enemy) {
  // Se estava vivo, garante que o flag pode ser usado nesta derrota
  // Recompensas no momento da derrota: valores ATUAIS do inimigo + HP atual dos personagens
  if (!enemy || enemy.kind !== 'Monstro') return;
  if (Number(enemy.hp) > 0) return;
  if (enemy.rewardsGranted) return;
  enemy.rewardsGranted = true;
  const xp = Math.max(0, Math.floor(Number(enemy.rewardXp) || 0));
  const coins = Math.max(0, Math.floor(Number(enemy.rewardCoins) || 0));
  const recipients = (state.units || []).filter(u =>
    u && u.kind === 'Personagem' && Number(u.hp) > 0
  );
  const skipped = (state.units || []).filter(u =>
    u && u.kind === 'Personagem' && !(Number(u.hp) > 0)
  );
  if (!recipients.length) {
    try { addLog(esc(enemy.name) + ' derrotado — ninguém com HP > 0 para receber recompensas.'); } catch (e) {}
    return;
  }
  if (!xp && !coins) {
    try { addLog(esc(enemy.name) + ' derrotado sem XP/moedas configurados.'); } catch (e) {}
    return;
  }
  recipients.forEach(u => {
    u.xp = Math.max(0, Number(u.xp) || 0) + xp;
    u.coins = Math.max(0, Number(u.coins) || 0) + coins;
    if (typeof processXpLevelUps === 'function') {
      try { processXpLevelUps(u); } catch (e) {}
    }
  });
  // Sincroniza recompensas na Biblioteca de Personagens quando houver vínculo
  recipients.forEach(u => {
    if (u.fromCharLib && typeof charLib !== 'undefined') {
      const c = charLib.find(x => x.id === u.fromCharLib);
      if (c) {
        c.xp = Math.max(0, Number(c.xp) || 0) + xp;
        c.coins = Math.max(0, Number(c.coins) || 0) + coins;
      }
    }
  });
  try { if (typeof saveCharLib === 'function') saveCharLib(); } catch (e) {}
  let msg = 'Recompensas de ' + esc(enemy.name) + ': ' + recipients.map(u => esc(u.name)).join(', ') +
    ' receberam ' + xp + ' XP e ' + coins + ' moedas cada.';
  if (skipped.length) msg += ' Sem recompensa (HP 0): ' + skipped.map(u => esc(u.name)).join(', ') + '.';
  try { addLog(msg); } catch (e) {}
}


/** Atributo do erro crítico do alvo: 'str' | 'magic' | 'both'. Padrão 'str' (compatível com versões antigas). */
function getCritFailAttrMode(unit) {
  if (!unit) return 'str';
  const m = unit.critFailAttr;
  if (m === 'magic' || m === 'both' || m === 'str') return m;
  return 'str';
}

/**
 * Dano de erro crítico que o ATACANTE recebe, baseado na ficha do ALVO (quem sofreu a tentativa).
 * - Força: valor de Força efetiva do alvo
 * - Magia: valor de Magia efetiva do alvo
 * - Ambos: soma Força + Magia (mesma lógica já usada quando ataque básico/habilidade usa os dois atributos)
 * Sem desconto de Defesa (regra atual preservada).
 */
function criticalFailDamageFrom(target) {
  if (!target) return 0;
  const st = effectiveStats(target);
  const mode = getCritFailAttrMode(target);
  const str = Math.max(0, Number(st.str) || 0);
  const mag = Math.max(0, Number(st.magic) || 0);
  if (mode === 'magic') return mag;
  if (mode === 'both') return str + mag;
  return str;
}

function criticalFailAttrLabel(target) {
  const mode = getCritFailAttrMode(target);
  if (mode === 'magic') return 'Magia';
  if (mode === 'both') return 'Força + Magia';
  return 'Força';
}

function skillEffectiveDefense(target, data, actor) {
  try {
    if (!target) return 0;
    const defense = Math.max(0, Number(effectiveStats(target).def) || 0);
    let ignore = 0, ignoreAll = false;
    // 1) Habilidade / ação
    if (data && data.ignoreDefense) {
      if (data.ignoreDefenseMode === 'fixed') ignore += Math.max(0, Math.floor(Number(data.ignoreDefenseValue)||0));
      else ignoreAll = true;
    }
    // 2) Equipamentos do ATACANTE (armas, acessórios, armadura)
    const source = actor || null;
    if (source) {
      const seen = new Set();
      (Object.values(source.equipment || {})).forEach(id => {
        if (!id || seen.has(id)) return;
        seen.add(id);
        const item = (source.inventory || []).find(x => x.id === id);
        if (!item || !item.ignoreDefOn) return;
        if (item.ignoreDefMode === 'all') ignoreAll = true;
        else ignore += Math.max(0, Math.floor(Number(item.ignoreDefValue) || 0));
      });
    }
    if (ignoreAll) return 0;
    return Math.max(0, defense - Math.min(defense, ignore));
  } catch (e) {
    console.warn('skillEffectiveDefense', e);
    return Math.max(0, Number(effectiveStats(target).def) || 0);
  }
}

function resolveAttackAoE(result, actor, hitIdx, data, skill, damageMap) {
  const strBonus = data.useStr ? (Number(effectiveStats(actor).str) || 0) : 0;
  const magBonus = data.useMagic ? (Number(effectiveStats(actor).magic) || 0) : 0;
  const raw = data.power + strBonus + magBonus;
  const actorIdx = state.units.indexOf(actor);

  pushUndoSnapshot(`${actor.name} — ${data.name} (vários alvos)`);

  // Mana uma única vez
  actor.mana = Math.max(0, actor.mana - data.cost);
  if (skill && data.cooldown > 0) skill.cooldownLeft = data.cooldown;

  if (result === 'fail') {
    const msg = `${esc(actor.name)} usou ${esc(data.name)} em vários alvos e falhou. Nenhum dano. Mana gasta: ${data.cost}.`;
    
    close(); save(); render();
    return;
  }

  if (result === 'criticalFail') {
    // Atributo do erro crítico vem da ficha do primeiro alvo selecionado (não o usuário); senão do primeiro adversário
    const firstIdx = hitIdx.find(i => i !== actorIdx && state.units[i]) ?? getEnemyIndices(actorIdx)[0];
    const first = state.units[firstIdx];
    const dmg = first ? criticalFailDamageFrom(first) : 0;
    const attrLab = first ? criticalFailAttrLabel(first) : 'Força';
    actor.hp = Math.max(0, actor.hp - dmg); markDefeatedIfNeeded(actor);
    const msg = `${esc(actor.name)} errou criticamente ${esc(data.name)} em vários alvos e recebeu ${dmg} de dano${first ? ` (${attrLab} de ${esc(first.name)})` : ' (sem outro participante para fornecer atributo)'}. Mana gasta: ${data.cost}. HP: ${actor.hp}/${actor.maxHp}.`;
    
    close(); save(); render();
    return;
  }

  const details = [];
  const targets = [...new Set(hitIdx)].filter(i => state.units[i]);
  targets.forEach(idx => {
    const target = state.units[idx];
    const usedDefense = skillEffectiveDefense(target, data, actor);
    let amount;
    if (damageMap && Object.prototype.hasOwnProperty.call(damageMap, idx)) {
      amount = Math.max(0, Math.floor(Number(damageMap[idx]) || 0));
    } else {
      amount = Math.max(0, raw - usedDefense);
      if (result === 'critical') amount = amount * 2;
      amount = Math.max(0, Math.floor(amount));
    }
    target.hp = Math.max(0, target.hp - amount);
    grantEnemyRewardsIfDefeated(target);
    details.push(`${esc(target.name)}${idx === actorIdx ? ' (si mesmo)' : ''}: ${amount} dano (Def ${effectiveStats(target).def}, considerada ${usedDefense}) → HP ${target.hp}/${target.maxHp}`);
  });

  const dmgLog = `${esc(actor.name)} usou ${esc(data.name)} em vários alvos (${result === 'critical' ? 'crítico' : 'normal'}) contra ${targets.length} participante(s). Mana gasta: ${data.cost}. ${details.join(' | ')}`;
  
  if (hasSkillEffect(data)) {
    const got = [];
    targets.forEach(idx => {
      const t = state.units[idx];
      applySkillEffect(actor, t, data);
      got.push(`${t.name} (${Math.max(1, Math.floor(Number(data.effectTurns) || 1))}t)`);
    });
    
  }
  if (data.attrModOn && Number(data.attrModAmount) > 0) {
    const mods = [];
    targets.forEach(idx => {
      const t = state.units[idx];
      const m = applyAttrModFromSkill(actor, t, data);
      if (m) mods.push(m);
    });
    
  }
  const afterAoe = () => {
    if (data.canAttr || (skill && skill.canAttr)) {
      openSkillAttrMods(actor, skill || data, skill, {
        skipMana: true,
        allowSkip: true,
        after: () => { try { save(); render(); } catch (e) {} }
      });
    } else {
      try { save(); render(); } catch (e) {}
    }
  };
  if (data.recoverHp || data.recoverMana || data.drainMana) {
    try {
      pickHealTargets(actor, data, skill, dmgLog + ' __dmg_done__');
    } catch (e) {
      console.error(e);
      close();
      afterAoe();
    }
  } else {
    close();
    afterAoe();
  }
}

function chooseOutcome(actor, target, targetIndex, data, skill) {
  const strBonus = data.useStr ? (Number(effectiveStats(actor).str) || 0) : 0;
  const magBonus = data.useMagic ? (Number(effectiveStats(actor).magic) || 0) : 0;
  const totalBeforeDef = data.power + strBonus + magBonus;

  modal('Resultado da rolagem física', `
    <div class="formstack">
      <div class="notice">
        <b>${esc(actor.name)}</b> → <b>${esc(target.name)}</b> (${esc(data.name)})<br>
        Potência base: <b>${data.power}</b>${data.useStr ? ` + Força (${strBonus})` : ''}${data.useMagic ? ` + Magia (${magBonus})` : ''} = <b>${totalBeforeDef}</b> antes da Defesa.<br>
        Defesa do alvo: <b>${effectiveStats(target).def}</b>${data.ignoreDefense ? (data.ignoreDefenseMode === 'fixed' ? ` · ignorando <b>${Math.max(0, Math.floor(Number(data.ignoreDefenseValue) || 0))}</b> → considerada <b>${skillEffectiveDefense(target, data, actor)}</b>` : ' · <b>ignorando toda a Defesa</b> (considerada 0)') : ` · considerada <b>${skillEffectiveDefense(target, data, actor)}</b>`}.<br>
        Custo: <b>${data.cost} Mana</b> (descontado mesmo em falha ou erro crítico).${hasSkillEffect(data) ? `<br>Efeito ao acertar: <b>${esc(data.effectName)}</b> (${Math.max(1, Number(data.effectTurns) || 1)} turno(s)). Não é aplicado em falha nem em erro crítico; no acerto crítico é aplicado uma única vez.` : ''}
      </div>
      <button id="normal">1. Acerto normal</button>
      <button id="critical">2. Acerto crítico (×2 após Defesa)</button>
      <button class="secondary" id="fail">3. Falha normal (0 de dano)</button>
      <button class="danger" id="criticalFail">4. Erro crítico (recebe ${criticalFailAttrLabel(target)} do alvo: ${criticalFailDamageFrom(target)})</button>
      <button class="secondary" id="cancel">Cancelar</button>
    </div>
  `, { floating: true });

  $('#cancel').onclick = close;
  $('#normal').onclick = () => resolveAttack('normal', actor, target, targetIndex, data, skill);
  $('#critical').onclick = () => resolveAttack('critical', actor, target, targetIndex, data, skill);
  $('#fail').onclick = () => resolveAttack('fail', actor, target, targetIndex, data, skill);
  $('#criticalFail').onclick = () => resolveAttack('criticalFail', actor, target, targetIndex, data, skill);
}

function resolveAttack(result, actor, target, targetIndex, data, skill) {
  const strBonus = data.useStr ? (Number(effectiveStats(actor).str) || 0) : 0;
  const magBonus = data.useMagic ? (Number(effectiveStats(actor).magic) || 0) : 0;
  const bonus = strBonus + magBonus;

  if (result === 'normal' || result === 'critical') {
    // Habilidade só de efeito (potência 0, sem atributos somados): não causa dano
    const utilityOnly = hasSkillEffect(data) && data.power <= 0 && !data.useStr && !data.useMagic;
    const usedDefense = skillEffectiveDefense(target, data, actor);
    const base = utilityOnly ? 0 : Math.max(1, data.power + bonus - usedDefense);
    const damage = result === 'critical' ? base * 2 : base;
    manualDamage(actor, target, targetIndex, data, result, base, strBonus, magBonus, damage, skill);
    return;
  }

  // Falha / erro crítico
  try {
    pushUndoSnapshot(`${actor.name} — ${data.name}`);
    const cost = Math.max(0, Number(data.cost) || 0);
    actor.mana = Math.max(0, (Number(actor.mana) || 0) - cost);

    let failMsg = '';
    if (result === 'criticalFail') {
      const damage = criticalFailDamageFrom(target);
      const attrLab = criticalFailAttrLabel(target);
      actor.hp = Math.max(0, (Number(actor.hp) || 0) - damage); markDefeatedIfNeeded(actor);
      failMsg = `${esc(actor.name)} teve erro crítico ao usar ${esc(data.name)} contra ${esc(target.name)} e recebeu ${damage} de dano (${attrLab} de ${esc(target.name)}, sem descontar Defesa). Mana gasta: ${cost}.`;
      
    } else {
      failMsg = `${esc(actor.name)} teve falha normal ao usar ${esc(data.name)} contra ${esc(target.name)}. Não causou dano. Mana gasta: ${cost}.`;
      
    }

    if (skill && Number(data.cooldown) > 0) skill.cooldownLeft = Number(data.cooldown) || 0;
    close();
    save();
  } catch (err) {
    console.error('Erro em falha/erro crítico:', err);
    try { close(); save(); } catch (e2) { try { render(); } catch (e3) {} }
    alert('Ocorreu um erro ao processar a falha. Use Desfazer se o estado parecer inconsistente.');
  }
}

function manualDamage(actor, target, targetIndex, data, result, base, strBonus, magBonus, autoDamage, skill) {
  const bonusParts = [];
  if (data.useStr) bonusParts.push(`Força ${strBonus}`);
  if (data.useMagic) bonusParts.push(`Magia ${magBonus}`);
  const bonusDesc = bonusParts.length ? bonusParts.join(' + ') : 'sem atributo';

  modal('Confirmar dano', `
    <div class="formstack">
      <div class="notice">
        Dano automático: <b>${base}</b> ${result === 'critical' ? `× 2 = <b>${autoDamage}</b>` : ''}.<br>
        Cálculo: potência ${data.power} (${bonusDesc}) − Defesa considerada ${skillEffectiveDefense(target, data, actor)} (original ${effectiveStats(target).def})${result === 'critical' ? ' e ×2' : ''}.<br>
        O HP do alvo só será alterado após confirmar abaixo.
      </div>
      <div class="grid2">
        <button id="useAuto">Aplicar dano automático (${autoDamage})</button>
        <button class="secondary" id="manualMode">Ajustar manualmente</button>
      </div>
      <div id="adjustArea" style="display:none" class="formstack">
        <label>Dano inicial<input id="startDamage" type="number" value="${autoDamage}"></label>
        <div class="row">
          <label>Operação
            <select id="opType">
              <option value="multiply">Multiplicar (×)</option>
              <option value="add">Adicionar (+)</option>
              <option value="subtract">Subtrair (−)</option>
              <option value="divide">Dividir (÷)</option>
            </select>
          </label>
          <label>Valor<input id="opValue" type="number" value="2"></label>
          <button type="button" id="addOp" style="align-self:end">Adicionar</button>
        </div>
        <div id="opList" class="small muted">Nenhuma operação adicionada.</div>
        <div class="row">
          <button id="applyManual">Confirmar dano ajustado</button>
        </div>
      </div>
    </div>
  `, { floating: true });

  const apply = (amount, detail) => {
    try {
      if (!actor || !target) {
        alert('Participante inválido. A ação foi cancelada.');
        close();
        return;
      }
      // Snapshot ANTES de qualquer alteração
      pushUndoSnapshot(`${actor.name} — ${data.name}`);

      const cost = Math.max(0, Number(data.cost) || 0);
      actor.mana = Math.max(0, (Number(actor.mana) || 0) - cost);
      amount = Math.max(0, Math.floor(Number(amount) || 0));
      target.hp = Math.max(0, (Number(target.hp) || 0) - amount); markDefeatedIfNeeded(target);
      grantEnemyRewardsIfDefeated(target);
      if (skill && Number(data.cooldown) > 0) skill.cooldownLeft = Number(data.cooldown) || 0;

      const msg = `${esc(actor.name)} usou ${esc(data.name)} contra ${esc(target.name)}: ${result === 'critical' ? 'acerto crítico' : 'acerto normal'}. Dano final ${amount}. ${detail} Mana gasta: ${cost}. HP do alvo: ${target.hp}/${target.maxHp}.`;
      
      try { playSfx(result === 'critical' ? 'critical' : result === 'fail' || result === 'criticalFail' ? 'fail' : 'damage'); } catch(e){}
      try {
        const fxMsg = applySkillEffect(actor, target, data);
        
        const modMsg = applyAttrModFromSkill(actor, target, data);
        
      } catch (fxErr) {
        console.warn('Efeito da habilidade:', fxErr);
      }
      const afterCombat = () => {
        if (data.canAttr || (skill && skill.canAttr)) {
          openSkillAttrMods(actor, skill || data, skill, {
            skipMana: true,
            allowSkip: true,
            defaultTargetIndex: targetIndex,
            after: () => { try { save(); render(); } catch (e) {} }
          });
        } else {
          try { save(); render(); } catch (e) {}
        }
      };
      if (data.recoverHp || data.recoverMana || data.drainMana) {
        try {
          pickHealTargets(actor, data, skill, msg + ' __dmg_done__');
        } catch (healErr) {
          console.error(healErr);
          close();
          afterCombat();
          alert('Dano aplicado, mas houve erro na seleção de recuperação.');
        }
      } else {
        close();
        afterCombat();
      }
    } catch (err) {
      console.error('Erro ao aplicar dano:', err);
      alert('Erro ao aplicar a ação. Tente novamente. Se o problema continuar, use Desfazer.');
      try { close(); save(); } catch (e2) { try { render(); } catch (e3) {} }
    }
  };

  $('#useAuto').onclick = () => apply(
    autoDamage,
    `Cálculo automático: potência ${data.power} + ${bonusDesc} − Defesa considerada ${skillEffectiveDefense(target, data, actor)} (original ${effectiveStats(target).def})${data.ignoreDefense ? (data.ignoreDefenseMode === 'fixed' ? ` · ignora ${Math.max(0, Math.floor(Number(data.ignoreDefenseValue) || 0))}` : ' · ignora toda') : ''}${result === 'critical' ? ' e ×2' : ''}.`
  );

  $('#manualMode').onclick = () => {
    $('#adjustArea').style.display = 'grid';
  };

  let ops = [];
  const showOps = () => {
    $('#opList').innerHTML = ops.length
      ? ops.map((o, i) => `
          <div class="row between" style="padding:4px 0;border-bottom:1px solid var(--line)">
            <span>${i + 1}. ${o.label} <b>${o.value}</b></span>
            <button class="danger small-btn" data-remove="${i}" type="button">Remover</button>
          </div>
        `).join('')
      : 'Nenhuma operação adicionada.';
    document.querySelectorAll('[data-remove]').forEach(b => b.onclick = () => {
      ops.splice(+b.dataset.remove, 1);
      showOps();
    });
  };

  $('#addOp').onclick = () => {
    const type = $('#opType').value;
    const value = Number($('#opValue').value);
    if (!Number.isFinite(value) || value < 0) {
      alert('Digite um valor válido.');
      return;
    }
    if (type === 'divide' && value === 0) {
      alert('Não é possível dividir por zero.');
      return;
    }
    ops.push({
      type,
      value,
      label: type === 'multiply' ? 'Multiplicar por' : type === 'add' ? 'Adicionar' : type === 'divide' ? 'Dividir por' : 'Subtrair'
    });
    showOps();
  };

  $('#applyManual').onclick = () => {
    let n = Number($('#startDamage').value);
    if (!Number.isFinite(n) || n < 0) {
      alert('Digite um dano inicial válido.');
      return;
    }
    let detail = `Ajuste manual: início ${n}`;
    ops.forEach(o => {
      if (o.type === 'multiply') n *= o.value;
      else if (o.type === 'add') n += o.value;
      else if (o.type === 'divide') {
        if (o.value === 0) { alert('Divisão por zero ignorada.'); return; }
        n = n / o.value;
      } else n -= o.value;
      if (!Number.isFinite(n)) n = 0;
      detail += `; ${o.label} ${o.value} (= ${n})`;
    });
    apply(Math.max(0, n), detail + '.');
  };
}

// ==========================================
// RECUPERAÇÃO DE RECURSOS
// ==========================================
function resource(which) {
  const u = active();
  if (!u) return;
  const amount = which === 'hp' ? +$('#healAmount').value : +$('#manaAmount').value;
  const key = which === 'hp' ? 'hp' : 'mana';
  const max = which === 'hp' ? 'maxHp' : 'maxMana';
  const before = u[key];
  if (u[key] >= u[max]) {
    alert(`${u.name} já está com ${which === 'hp' ? 'HP' : 'Mana'} no máximo.`);
    return;
  }
  pushUndoSnapshot(`Recuperar ${which.toUpperCase()} (${u.name})`);
  u[key] = Math.min(u[max], u[key] + amount);
  
  save();
}

$('#healBtn').onclick = () => resource('hp');
$('#manaBtn').onclick = () => resource('mana');

// ==========================================
// 6. GERENCIAMENTO AVANÇADO DE EFEITOS
// ==========================================
function openEffectsManager(unitIndex = state.active) {
  const u = state.units[unitIndex];
  if (!u) return;
  u.effects = Array.isArray(u.effects) ? u.effects : [];
  u.xp = Math.max(0, Number(u.xp) || 0);
  u.xpNext = Math.max(1, Number(u.xpNext) || 100);
  u.coins = Math.max(0, Number(u.coins) || 0);
  if (u.points === undefined || u.points === null) u.points = 0;
  u.points = Math.max(0, Math.floor(Number(u.points) || 0));
  u.inventory = Array.isArray(u.inventory) ? u.inventory : [];
  ensureBaseStats(u);

  const renderEffectsModal = () => {
    const listHtml = u.effects.length
      ? u.effects.map((ef, idx) => `
          <div class="effect-item">
            <label style="display:flex;flex-direction:row;align-items:center;gap:8px;color:var(--text);cursor:pointer;margin:0">
              <input type="checkbox" class="fx-check" value="${idx}">
              <span><b>${esc(ef.name)}</b> <span class="muted">(${ef.turns} turno${ef.turns === 1 ? '' : 's'} restante${ef.turns === 1 ? '' : 's'})</span>${ef.desc ? `<div class="fx-detail">${esc(ef.desc)}</div>` : ''}${ef.source ? `<div class="fx-detail">Aplicado por ${esc(ef.source)}${ef.skill ? ` — ${esc(ef.skill)}` : ''}</div>` : ''}</span>
            </label>
            <button type="button" class="danger small-btn" data-del-one="${idx}">Remover</button>
          </div>
        `).join('')
      : '<p class="small muted">Nenhum efeito ativo neste participante.</p>';

    modal(`Efeitos — ${u.name}`, `
      <div class="formstack">
        <div>
          <div class="tiny" style="margin-bottom:6px">ADICIONAR NOVO EFEITO</div>
          <div class="grid2">
            <label>Nome do efeito<input id="effectName" placeholder="Ex.: Congelado, Bênção"></label>
            <label>Duração (turnos)<input id="effectTurns" type="number" min="1" value="2"></label>
          </div>
          <label style="margin-top:6px">Descrição (opcional)<input id="effectDesc" maxlength="300" placeholder="Ex.: não consegue realizar ações"></label>
          <button type="button" id="saveEffect" style="margin-top:8px;width:100%">+ Adicionar efeito</button>
        </div>

        <hr style="border:0;border-top:1px solid var(--line);width:100%">

        <div>
          <div class="row between" style="margin-bottom:6px">
            <div class="tiny">EFEITOS ATIVOS (${u.effects.length})</div>
            ${u.effects.length ? '<label style="flex:0;min-width:auto;display:flex;flex-direction:row;align-items:center;gap:5px;cursor:pointer"><input type="checkbox" id="selectAllFx"> Selecionar todos</label>' : ''}
          </div>
          <div class="formstack" id="fxListBox">${listHtml}</div>
        </div>

        ${u.effects.length ? `
          <div class="grid2" style="margin-top:4px">
            <button type="button" class="secondary" id="removeSelectedFx">Remover selecionados</button>
            <button type="button" class="danger" id="removeAllFx">Remover todos</button>
          </div>
        ` : ''}
      </div>
    `);

    $('#saveEffect').onclick = () => {
      const n = $('#effectName').value.trim();
      const t = Math.max(1, +$('#effectTurns').value || 1);
      if (!n) {
        alert('Informe o nome do efeito.');
        return;
      }
      pushUndoSnapshot(`Adicionar efeito (${u.name})`);
      u.effects.push({ name: n, turns: t, desc: ($('#effectDesc').value || '').trim() });
      
      save();
      renderEffectsModal();
    };

    document.querySelectorAll('[data-del-one]').forEach(btn => {
      btn.onclick = () => {
        const idx = +btn.dataset.delOne;
        const removed = u.effects[idx];
        if (!removed) return;
        pushUndoSnapshot(`Remover efeito (${u.name})`);
        u.effects.splice(idx, 1);
        
        save();
        renderEffectsModal();
      };
    });

    const selAll = $('#selectAllFx');
    if (selAll) {
      selAll.onchange = () => {
        document.querySelectorAll('.fx-check').forEach(cb => cb.checked = selAll.checked);
      };
    }

    const remSelBtn = $('#removeSelectedFx');
    if (remSelBtn) {
      remSelBtn.onclick = () => {
        const checkedIndices = [...document.querySelectorAll('.fx-check:checked')]
          .map(cb => +cb.value)
          .sort((a, b) => b - a);
        if (!checkedIndices.length) {
          alert('Selecione pelo menos um efeito para remover.');
          return;
        }
        pushUndoSnapshot(`Remover efeitos selecionados (${u.name})`);
        const removedNames = [];
        checkedIndices.forEach(idx => {
          if (u.effects[idx]) {
            removedNames.unshift(u.effects[idx].name);
            u.effects.splice(idx, 1);
          }
        });
        
        save();
        renderEffectsModal();
      };
    }

    const remAllBtn = $('#removeAllFx');
    if (remAllBtn) {
      remAllBtn.onclick = () => {
        if (!u.effects.length) return;
        pushUndoSnapshot(`Remover todos os efeitos (${u.name})`);
        const count = u.effects.length;
        u.effects = [];
        
        save();
        renderEffectsModal();
      };
    }
  };

  renderEffectsModal();
}

$('#effectBtn').onclick = () => openEffectsManager(state.active);
$('#battleInventoryBtn').onclick = () => { if (active()) openInventory(state.active); else alert('Selecione um participante primeiro.'); };
$('#editBtn').onclick = () => { if (active()) openUnit(state.active); };

// ==========================================
// 8. TURNOS E DESFAZER AÇÃO COMPLETA
// ==========================================
// Soma todas as origens de regeneração (+) e redução (−) de HP e Mana no início do turno:
// regeneração própria do personagem + cada equipamento equipado e ativo.
function turnBreakdown(u) {
  const res = { hp: { parts: [], net: 0 }, mana: { parts: [], net: 0 } };
  const add = (key, label, v, src) => {
    if (!v) return;
    res[key].parts.push({ label, v, src });
    res[key].net += v;
  };
  add('hp', 'regeneração própria', Math.max(0, Number(u.regenHp) || 0), 'self');
  add('mana', 'regeneração própria', Math.max(0, Number(u.regenMana) || 0), 'self');
  const seen = new Set();
  Object.values(u.equipment || {}).forEach(id => {
    if (!id || seen.has(id)) return;
    seen.add(id);
    const it = (u.inventory || []).find(x => x.id === id);
    if (!it || it.kind === 'consumable') return;
    const fx = itemTurnFx(it);
    if (fx.regenHp.on) add('hp', it.name, fx.regenHp.val, 'item');
    if (fx.drainHp.on) add('hp', it.name, -fx.drainHp.val, 'item');
    if (fx.regenMana.on) add('mana', it.name, fx.regenMana.val, 'item');
    if (fx.drainMana.on) add('mana', it.name, -fx.drainMana.val, 'item');
  });
  return res;
}


/** Marca derrota quando HP chega a 0. */
function markDefeatedIfNeeded(u) {
  if (!u) return;
  if ((Number(u.hp) || 0) <= 0) {
    u.hp = 0;
    u.defeated = true;
  }
}
/**
 * Aplica cura de HP respeitando derrota.
 * Qualquer recuperação positiva de HP traz de volta um participante derrotado.
 */
function applyHpRecovery(u, amount, opts) {
  if (!u) return 0;
  amount = Math.max(0, Math.floor(Number(amount) || 0));
  if (amount <= 0) return 0;
  const before = Math.max(0, Number(u.hp) || 0);
  // Atualização 60: toda recuperação positiva de HP também ressuscita.
  u.hp = Math.min(Number(u.maxHp) || 0, before + amount);
  u.defeated = !(u.hp > 0);
  return u.hp - before;
}

function applyTurnRegen(u) {
  if (!u) return;
  ensureBaseStats(u);
  // Derrotado: suspende regeneração automática de HP (regen comum / itens / passivas de turno)
  if (u.defeated || (Number(u.hp) || 0) <= 0) {
    u.defeated = true;
    u.hp = 0;
    // Atualização 60: participantes derrotados não regeneram HP nem Mana.
    return;
  }
  const b = turnBreakdown(u);
  [['hp', 'hp', 'maxHp', 'HP'], ['mana', 'mana', 'maxMana', 'Mana']].forEach(([k, field, maxField, label]) => {
    const r = b[k];
    if (!r.parts.length) return;
    const before = u[field];
    u[field] = Math.max(0, Math.min(u[maxField], before + r.net));
    const applied = u[field] - before;
    if (applied === 0) return;
    const detail = r.parts.map(p => `${p.label} ${signed(p.v)}`).join(', ');
    const limited = applied !== r.net ? `; saldo ${signed(r.net)} limitado ao ${r.net > 0 ? 'máximo' : 'mínimo'}` : '';
    
  });
}

function turnLineHtml(u) {
  const b = turnBreakdown(u);
  if (!b.hp.parts.length && !b.mana.parts.length) return '';
  const hasItem = [...b.hp.parts, ...b.mana.parts].some(p => p.src === 'item');
  if (!hasItem) {
    return `<div class="tiny muted" style="margin-top:4px">Regen: +${b.hp.net} HP / +${b.mana.net} Mana por turno</div>`;
  }
  const tip = ['hp', 'mana'].map(k => (k === 'hp' ? 'HP: ' : 'Mana: ') + (b[k].parts.map(p => `${p.label} ${signed(p.v)}`).join(', ') || '—')).join(' | ');
  return `<div class="tiny muted" style="margin-top:4px" title="${esc(tip)}">Por turno (com equipamentos): HP ${signed(b.hp.net)} / Mana ${signed(b.mana.net)}</div>`;
}

function turnSummaryNotice(u) {
  const b = turnBreakdown(u);
  if (!b.hp.parts.length && !b.mana.parts.length) return '';
  const det = k => b[k].parts.length ? b[k].parts.map(p => `${esc(p.label)} ${signed(p.v)}`).join(', ') : '—';
  return `<div class="notice">Efeitos por turno (soma): HP <b>${signed(b.hp.net)}</b> · Mana <b>${signed(b.mana.net)}</b><div class="fx-detail">HP: ${det('hp')}<br>Mana: ${det('mana')}</div></div>`;
}

function fxSummaryText(it) {
  const fx = itemTurnFx(it);
  const parts = [];
  if (fx.regenHp.on && fx.regenHp.val) parts.push(`+${fx.regenHp.val} HP`);
  if (fx.regenMana.on && fx.regenMana.val) parts.push(`+${fx.regenMana.val} Mana`);
  if (fx.drainHp.on && fx.drainHp.val) parts.push(`−${fx.drainHp.val} HP`);
  if (fx.drainMana.on && fx.drainMana.val) parts.push(`−${fx.drainMana.val} Mana`);
  return parts.join(', ');
}
function fxSummaryHtml(it) {
  const t = fxSummaryText(it);
  return t ? `<div class="tiny">Por turno (enquanto equipado): ${t}</div>` : '';
}

// Aplica o efeito personalizado da habilidade a um alvo ATINGIDO. Cada alvo tem seu próprio contador.
function applySkillEffect(actor, target, data) {
  if (!hasSkillEffect(data) || !target) return null;
  const name = String(data.effectName).trim();
  const turns = Math.max(1, Math.floor(Number(data.effectTurns) || 1));
  target.effects = Array.isArray(target.effects) ? target.effects : [];
  const ex = target.effects.find(e => e.name === name && e.skill === data.name && !e.attrMod);
  const fresh = target === active();
  if (ex) {
    if (fresh) ex.fresh = true;
    ex.turns = turns;
    ex.desc = String(data.effectDesc || '').trim();
    ex.source = actor.name;
    return `${target.name} teve o efeito "${name}" renovado para ${turns} turno(s) (${data.name}, por ${actor.name}); a duração não é acumulada.`;
  }
  const eff = { name, turns, desc: String(data.effectDesc || '').trim(), source: actor.name, skill: data.name };
  if (fresh) eff.fresh = true;
  target.effects.push(eff);
  return `${target.name} recebeu o efeito "${name}" por ${turns} turno(s) (${data.name}, por ${actor.name}).`;
}

function applyAttrModFromSkill(actor, hitTarget, data) {
  if (!data || !data.attrModOn || !(Number(data.attrModAmount) > 0)) return null;
  const recipient = data.attrModTarget === 'self' ? actor : hitTarget;
  if (!recipient) return null;
  const stat = ['str','magic','def'].includes(data.attrModStat) ? data.attrModStat : 'str';
  const sign = Number(data.attrModSign) < 0 ? -1 : 1;
  const amount = Math.max(0, Math.floor(Number(data.attrModAmount) || 0));
  const permanent = data.attrModDurationType === 'perm';
  const turns = permanent ? 9999 : Math.max(1, Math.floor(Number(data.attrModTurns) || 1));
  const statLabel = { str: 'Força', magic: 'Magia', def: 'Defesa' }[stat] || stat;
  const name = `${sign > 0 ? '+' : '−'}${amount} ${statLabel}`;
  recipient.effects = Array.isArray(recipient.effects) ? recipient.effects : [];
  const fresh = recipient === active();
  const eff = {
    name,
    turns,
    permanent: !!permanent,
    desc: `Modificação de atributo (${data.name})`,
    source: actor.name,
    skill: data.name,
    attrMod: { stat, sign, amount }
  };
  if (fresh) eff.fresh = true;
  recipient.effects.push(eff);
  return `${recipient.name}: ${name}${permanent ? ' (permanente)' : ` por ${turns} turno(s)`} via ${data.name}.`;
}

// Fim do turno do participante afetado: reduz a duração dos seus efeitos e remove os que acabaram.
function tickEffects(u) {
  if (!u || !Array.isArray(u.effects) || !u.effects.length) return;
  const keep = [];
  u.effects.forEach(e => {
    if (e.fresh) { delete e.fresh; keep.push(e); return; }
    if (e.permanent) { keep.push(e); return; }
    e.turns = (Number(e.turns) || 0) - 1;
    if (e.turns > 0) keep.push(e);
  });
  u.effects = keep;
}

function advance(dir) {
  if (!state.units.length) return;
  pushUndoSnapshot(dir > 0 ? 'Próximo turno' : 'Turno anterior');

  if (dir > 0) {
    const cur = active();
    if (cur) {
      ensureBaseStats(cur);
      // Termina o turno atual: efeitos e contagem de turnos extras
      tickEffects(cur);
      // Cooldowns avançam a cada turno individual
      (cur.skills || []).forEach(s => {
        if (s.cooldownLeft > 0) s.cooldownLeft--;
      });
      cur.turnsLeft = Math.max(0, (Number(cur.turnsLeft) || 1) - 1);
      if (cur.turnsLeft > 0) {
        // Ainda tem turnos extras — permanece ativo
        applyTurnRegen(cur);
        
        try { save(); } catch (e) { console.error(e); try { render(); } catch (e2) {} }
        return;
      }
      // Esgotou os turnos deste ciclo — reinicia para o próximo ciclo e passa adiante
      cur.turnsLeft = cur.turnSlots;
    }
    state.active = (state.active + 1) % state.units.length;
    if (state.active === 0) {
      state.round++;
    }
    const u = active();
    if (u) {
      ensureBaseStats(u);
      // Garante turnsLeft no início do ciclo do participante
      if (u.turnsLeft <= 0) u.turnsLeft = u.turnSlots;
      applyTurnRegen(u);
      if (state.active === 0 && state.round > 1) {
        
      } else {
        
      }
    }
  } else {
    state.active = (state.active - 1 + state.units.length) % state.units.length;
    const u = active();
    
  }
  try { save(); } catch (e) { console.error(e); try { render(); } catch (e2) {} }
}

wireTurnControls();

// ==========================================
// 9. NOVA BATALHA — RESTAURAR ATRIBUTOS ORIGINAIS
// ==========================================
$('#resetBtn').onclick = () => {
  if (!confirm('Iniciar nova batalha? Atributos originais, HP máximo, Mana máxima e recargas serão restaurados, efeitos temporários removidos, contadores das habilidades passivas zerados.')) {
    return;
  }

  state.active = 0;
  state.round = 1;
  undoStack = [];
  try { localStorage.removeItem('m7undo'); } catch (e) {}

  state.units.forEach(u => {
    ensureBaseStats(u);
    u.maxHp = Number(u.baseStats.maxHp) || u.maxHp;
    u.maxMana = Number(u.baseStats.maxMana) ?? u.maxMana;
    u.str = Number(u.baseStats.str) ?? u.str;
    u.magic = Number(u.baseStats.magic) ?? u.magic;
    u.intelligence = Number(u.baseStats.intelligence ?? u.intelligence) || 0;
    u.def = Number(u.baseStats.def) ?? u.def;
    u.hp = u.maxHp;
    u.mana = u.maxMana;
    u.effects = [];
    (u.skills || []).forEach(s => {
      s.cooldownLeft = 0;
    });
    // Somente os contadores de utilizações voltam a zero; cadastro, descrição e máximo são preservados
    (u.passives || []).forEach(p => { p.used = 0; });
    // Nova batalha: inimigos podem conceder recompensas novamente
    if (u.kind === 'Monstro') u.rewardsGranted = false;
  });

  
  
  save();
};


['healAmount', 'manaAmount'].forEach(id => $('#' + id).onchange = save);
$('#basicBtn').onclick = () => startAttack(false);
$('#skillBtn').onclick = () => startAttack(true);


// ========== BESTIÁRIO v5 ==========

// ========== HABILIDADES PASSIVAS (ATUALIZAÇÃO 12) ==========

// ========== ATUALIZAÇÃO 10 — PASSIVAS E HABILIDADES MULTI-EFEITO ==========
function normalizePassive(p) {
  if (!p || typeof p !== 'object') p = {};
  const max = Math.max(1, Math.floor(Number(p.max) || 1));
  // Compatibilidade: effectType antigo → flags
  let canAttr = !!p.canAttr, canHealHp = !!p.canHealHp, canDmgHp = !!p.canDmgHp;
  let canHealMana = !!p.canHealMana, canDrainMana = !!p.canDrainMana, canStatus = !!p.canStatus;
  if (p.effectType && p.effectType !== 'none') {
    if (p.effectType === 'attr') canAttr = true;
    if (p.effectType === 'hp') canHealHp = true;
    if (p.effectType === 'damage') canDmgHp = true;
    if (p.effectType === 'mana') canHealMana = true;
  }
  const allowedAttrs = Array.isArray(p.allowedAttrs) && p.allowedAttrs.length
    ? p.allowedAttrs.filter(s => ['str','magic','def'].includes(s))
    : (canAttr ? ['str','magic','def'] : []);
  if (canAttr && !allowedAttrs.length) allowedAttrs.push('str','magic','def');
  return {
    ...p, // Atualização 54: nunca descartar propriedades que a normalização não conhece
    id: p.id || newId('pas'),
    name: String(p.name || 'Habilidade passiva'),
    desc: String(p.desc || ''),
    max,
    used: Math.max(0, Math.min(max, Math.floor(Number(p.used) || 0))),
    canAttr, canHealHp, canDmgHp, canHealMana, canDrainMana, canStatus,
    allowedAttrs,
    targetMode: p.targetMode === 'individual' ? 'individual' : 'single',
    // legado (mantido para leitura antiga)
    effectType: p.effectType || 'none',
    effectAmount: Math.max(0, Math.floor(Number(p.effectAmount) || 0)),
    effectSign: Number(p.effectSign) < 0 ? -1 : 1,
    effectStat: ['str','magic','def'].includes(p.effectStat) ? p.effectStat : 'str',
    effectStats: Array.isArray(p.effectStats) ? p.effectStats : [],
    effectDurationType: p.effectDurationType === 'perm' ? 'perm' : 'temp',
    effectTurns: Math.max(1, Math.floor(Number(p.effectTurns) || 1))
  };
}

function normalizeSkillEffects(s) {
  if (!s || typeof s !== 'object') return s;
  let canAttr = !!s.canAttr, canHealHp = !!s.canHealHp || !!s.recoverHp;
  let canDmgHp = !!s.canDmgHp, canHealMana = !!s.canHealMana || !!s.recoverMana;
  let canDrainMana = !!s.canDrainMana || !!s.drainMana, canStatus = !!s.canStatus || !!(s.effectName && String(s.effectName).trim());
  s.drainMana = canDrainMana;
  // Compat: attrModOn antigo
  if (s.attrModOn) {
    canAttr = true;
  }
  const allowedAttrs = Array.isArray(s.allowedAttrs) && s.allowedAttrs.length
    ? s.allowedAttrs.filter(x => ['str','magic','def'].includes(x))
    : (canAttr ? (s.attrModStat ? [s.attrModStat] : ['str','magic','def']) : []);
  s.canAttr = canAttr;
  s.canHealHp = canHealHp;
  s.canDmgHp = canDmgHp;
  s.canHealMana = canHealMana;
  s.canDrainMana = canDrainMana;
  s.canStatus = canStatus;
  s.allowedAttrs = allowedAttrs;
  s.effectTargetMode = s.effectTargetMode === 'individual' ? 'individual' : 'single';
  s.directEffects = !!(canAttr || canHealHp || canDmgHp || canHealMana || canDrainMana || canStatus);
  return s;
}

function unitOptionsHtml(selectedIdx) {
  return state.units.map((u, i) =>
    `<option value="${i}" ${i === selectedIdx ? 'selected' : ''}>${esc(u.name)}${u.team ? ' — Eq.' + esc(String(u.team)) : ''}</option>`
  ).join('');
}

function applyAttrModsToTarget(actor, target, changes, permanent, turns, sourceName) {
  if (!target || !changes || !changes.length) return [];
  target.effects = Array.isArray(target.effects) ? target.effects : [];
  const labels = { str: 'Força', magic: 'Magia', def: 'Defesa' };
  const applied = [];
  const t = permanent ? 9999 : Math.max(1, Math.floor(Number(turns) || 1));
  // Snapshot dos atributos efetivos atuais antes desta leva de mods (para log)
  let running = { ...effectiveStats(target) };
  changes.forEach(x => {
    let op = x.op;
    let value = Number(x.value !== undefined ? x.value : x.amount);
    // Legado sign/amount
    if (op === undefined && x.sign !== undefined) {
      op = Number(x.sign) < 0 ? 'sub' : 'add';
      value = Math.abs(Number(x.amount) || 0);
    }
    const mod = normalizeAttrMod({ stat: x.stat, op, value });
    if (!mod) return;
    if (mod.op === 'div' && mod.value === 0) return;
    const before = running[mod.stat];
    const after = applyAttrOperation(before, mod.op, mod.value);
    if (!Number.isFinite(after)) return;
    running[mod.stat] = after;
    const name = `${labels[mod.stat]} ${attrOpLabel(mod.op)} ${mod.value}`;
    const eff = {
      name,
      turns: t,
      permanent: !!permanent,
      desc: `Modificação via ${sourceName}: ${before} → ${after}`,
      source: actor ? actor.name : '',
      skill: sourceName,
      attrMod: { stat: mod.stat, op: mod.op, value: mod.value }
    };
    if (target === active()) eff.fresh = true;
    target.effects.push(eff);
    applied.push(`${target.name}: ${labels[mod.stat]} ${before} ${attrOpLabel(mod.op)} ${mod.value} = ${after}${permanent ? ' (perm.)' : ' (' + t + 't)'}`);
  });
  return applied;
}

function applyDirectResource(target, field, delta) {
  if (!target || !delta) return 0;
  const before = Number(target[field]) || 0;
  if (field === 'hp') {
    target.hp = Math.max(0, Math.min(target.maxHp, before + delta));
    return target.hp - before;
  }
  if (field === 'mana') {
    target.mana = Math.max(0, Math.min(target.maxMana, before + delta));
    return target.mana - before;
  }
  return 0;
}

function applyStatusEffect(actor, target, name, desc, turns, sourceName) {
  if (!target || !name) return null;
  target.effects = Array.isArray(target.effects) ? target.effects : [];
  const t = Math.max(1, Math.floor(Number(turns) || 1));
  const eff = {
    name: String(name).trim(),
    turns: t,
    desc: String(desc || '').trim(),
    source: actor.name,
    skill: sourceName
  };
  if (target === active()) eff.fresh = true;
  const ex = target.effects.find(e => e.name === eff.name && e.skill === sourceName && !e.attrMod);
  if (ex) {
    ex.turns = t;
    ex.desc = eff.desc;
    if (target === active()) ex.fresh = true;
    return `${target.name}: efeito "${eff.name}" renovado (${t}t)`;
  }
  target.effects.push(eff);
  return `${target.name}: efeito "${eff.name}" (${t}t)`;
}


function openCharLibLorePassives(id) {
  const c = charLib.find(x => x.id === id);
  if (!c) { alert('Personagem não encontrado na Biblioteca.'); return; }
  if (!Array.isArray(c.lorePassives)) c.lorePassives = [];

  const renderList = () => (c.lorePassives || []).map((p, i) => `
    <div class="passive-card" style="margin-bottom:8px">
      <div class="row between"><b>${esc(p.name)}</b>
        <div class="row" style="gap:4px">
          <button type="button" class="secondary small-btn" data-clp-edit="${i}">Editar</button>
          <button type="button" class="danger small-btn" data-clp-del="${i}">Excluir</button>
        </div>
      </div>
      <div class="small muted">${esc(p.desc || 'Sem descrição')}</div>
    </div>
  `).join('') || '<p class="small muted">Nenhuma habilidade passiva cadastrada.</p>';

  const openMain = () => {
    modal(`Passivas (Biblioteca) — ${esc(c.name)}`, `
      <div class="formstack">
        <p class="tiny muted">Somente nome e descrição. Cópias já em batalha não são alteradas automaticamente.</p>
        <div id="clpList">${renderList()}</div>
        <div class="row" style="margin-top:10px;flex-wrap:wrap;gap:6px">
          <button type="button" id="clpAdd">+ Nova passiva</button>
          <button type="button" class="secondary" id="clpClose">Fechar</button>
        </div>
      </div>
    `);
    document.getElementById('clpClose').onclick = close;
    document.getElementById('clpAdd').onclick = () => openForm(null);
    document.querySelectorAll('[data-clp-edit]').forEach(b => b.onclick = () => openForm(+b.dataset.clpEdit));
    document.querySelectorAll('[data-clp-del]').forEach(b => b.onclick = () => {
      const i = +b.dataset.clpDel;
      const p = c.lorePassives[i];
      if (!p || !confirm('Excluir passiva "' + p.name + '" da biblioteca?')) return;
      c.lorePassives.splice(i, 1);
      saveCharLib();
      openMain();
      renderCharLib();
    });
  };

  const openForm = (idx) => {
    const isNew = idx === null || idx === undefined;
    const p = isNew ? { name: '', desc: '' } : (c.lorePassives[idx] || { name: '', desc: '' });
    modal(isNew ? 'Nova passiva (Biblioteca)' : 'Editar passiva (Biblioteca)', `
      <div class="formstack">
        <label>Nome<input id="clpName" maxlength="80" value="${esc(p.name || '')}"></label>
        <label>Descrição<textarea id="clpDesc" rows="4" maxlength="500">${esc(p.desc || '')}</textarea></label>
        <div class="row" style="margin-top:10px">
          <button type="button" id="clpSave">Salvar</button>
          <button type="button" class="secondary" id="clpCancel">Cancelar</button>
        </div>
      </div>
    `);
    document.getElementById('clpCancel').onclick = () => openMain();
    document.getElementById('clpSave').onclick = () => {
      const name = (document.getElementById('clpName').value || '').trim();
      const desc = (document.getElementById('clpDesc').value || '').trim();
      if (!name) { alert('Informe o nome.'); return; }
      const entry = { id: p.id || ('lp-' + Date.now()), name: name.slice(0, 80), desc: desc.slice(0, 500) };
      if (isNew) c.lorePassives.push(entry);
      else c.lorePassives[idx] = entry;
      saveCharLib();
      openMain();
      renderCharLib();
    };
  };

  openMain();
}

function openLorePassivesManager(unitIndex = state.active) {
  const u = state.units[unitIndex];
  if (!u) return;
  ensureBaseStats(u);
  if (!Array.isArray(u.lorePassives)) u.lorePassives = [];
  if (u.critFailAttr !== 'magic' && u.critFailAttr !== 'both') u.critFailAttr = 'str';

  const renderList = () => {
    const list = u.lorePassives || [];
    return list.map((p, i) => `
      <div class="passive-card" style="margin-bottom:8px">
        <div class="row between"><b>${esc(p.name)}</b>
          <div class="row" style="gap:4px">
            <button type="button" class="secondary small-btn" data-lp-edit="${i}">Editar</button>
            <button type="button" class="danger small-btn" data-lp-del="${i}">Excluir</button>
          </div>
        </div>
        <div class="small muted">${esc(p.desc || 'Sem descrição')}</div>
      </div>
    `).join('') || '<p class="small muted">Nenhuma habilidade passiva cadastrada.</p>';
  };

  const openMain = () => {
    modal(`Passivas — ${esc(u.name)}`, `
      <div class="formstack">
        <p class="tiny muted">Somente nome e descrição. Não executam ações, não causam dano e não alteram atributos.</p>
        <div id="lorePasList">${renderList()}</div>
        <div class="row" style="margin-top:10px;flex-wrap:wrap;gap:6px">
          <button type="button" id="lorePasAdd">+ Nova passiva</button>
          <button type="button" class="secondary" id="lorePasClose">Fechar</button>
        </div>
      </div>
    `);
    document.getElementById('lorePasClose').onclick = close;
    document.getElementById('lorePasAdd').onclick = () => openForm(null);
    document.querySelectorAll('[data-lp-edit]').forEach(b => b.onclick = () => openForm(+b.dataset.lpEdit));
    document.querySelectorAll('[data-lp-del]').forEach(b => b.onclick = () => {
      const i = +b.dataset.lpDel;
      const p = u.lorePassives[i];
      if (!p || !confirm('Excluir passiva "' + p.name + '"?')) return;
      pushUndoSnapshot && pushUndoSnapshot('Excluir passiva descritiva');
      u.lorePassives.splice(i, 1);
      save();
      openMain();
      try { render(); } catch (e) {}
    });
  };

  const openForm = (idx) => {
    const isNew = idx === null || idx === undefined;
    const p = isNew ? { name: '', desc: '' } : (u.lorePassives[idx] || { name: '', desc: '' });
    modal(isNew ? 'Nova passiva' : 'Editar passiva', `
      <div class="formstack">
        <label>Nome da habilidade<input id="lpName" maxlength="80" value="${esc(p.name || '')}" placeholder="Ex.: Idiomas antigos"></label>
        <label>Descrição<textarea id="lpDesc" rows="4" maxlength="500" placeholder="Descrição sem efeito mecânico">${esc(p.desc || '')}</textarea></label>
        <div class="row" style="margin-top:10px">
          <button type="button" id="lpSave">Salvar</button>
          <button type="button" class="secondary" id="lpCancel">Cancelar</button>
        </div>
      </div>
    `);
    document.getElementById('lpCancel').onclick = () => openMain();
    document.getElementById('lpSave').onclick = () => {
      const name = (document.getElementById('lpName').value || '').trim();
      const desc = (document.getElementById('lpDesc').value || '').trim();
      if (!name) { alert('Informe o nome da habilidade.'); return; }
      pushUndoSnapshot && pushUndoSnapshot('Salvar passiva descritiva');
      const entry = { id: (p.id || ('lp-' + Date.now())), name: name.slice(0, 80), desc: desc.slice(0, 500) };
      if (isNew) u.lorePassives.push(entry);
      else u.lorePassives[idx] = entry;
      save();
      openMain();
      try { render(); } catch (e) {}
    };
  };

  openMain();
}

function openPassivesManager(unitIndex = state.active) {
  const u = state.units[unitIndex];
  if (!u) return;
  ensureBaseStats(u);
  const list = u.passives.map((p, i) => {
    const rem = p.max - p.used;
    const ex = rem <= 0;
    return `<div class="passive-card ${ex ? 'exhausted' : ''}">
      <div class="row between"><b>${esc(p.name)}</b><span class="tag ${ex ? 'effect-tag' : ''}">${ex ? 'ESGOTADA' : 'Disponível'}</span></div>
      <div class="small muted">${esc(p.desc || 'Sem descrição')}</div>
      <div class="passive-meter"><i style="width:${Math.round(p.used / p.max * 100)}%"></i></div>
      <div class="small">Máximo: <b>${p.max}</b> · Utilizadas: <b>${p.used}</b> · Restantes: <b>${rem}</b></div>
      <div class="row" style="margin-top:7px">
        <button class="small-btn" data-pas-use="${i}" ${ex ? 'disabled' : ''}>Usar habilidade ativa</button>
        <button class="secondary small-btn" data-pas-dec="${i}" ${p.used <= 0 ? 'disabled' : ''} title="Corrigir uso registrado por engano">Corrigir −1 uso</button>
      </div>
      <div class="row" style="margin-top:7px;align-items:flex-end">
        <label style="flex:1;min-width:110px">Definir utilizações realizadas<input type="number" min="0" max="${p.max}" step="1" value="${p.used}" data-pas-val="${i}"></label>
        <button class="secondary small-btn" data-pas-set="${i}">Aplicar</button>
      </div>
      <div class="row" style="margin-top:7px">
        <button class="secondary small-btn" data-pas-edit="${i}">Editar</button>
        <button class="danger small-btn" data-pas-del="${i}">Excluir</button>
      </div>
    </div>`;
  }).join('') || '<p class="small muted">Nenhuma habilidade passiva cadastrada para este participante.</p>';

  modal(`Habilidades ativas — ${u.name}`, `<div class="formstack">
    <div class="notice">Cada habilidade tem um limite de utilizações. Ao iniciar uma <b>nova batalha</b>, todos os contadores voltam a zero (cadastros permanecem).</div>
    <button id="addPassiveBtn">+ Nova habilidade ativa</button>
    ${list}
    <button class="secondary" id="closePassives">Fechar</button>
  </div>`);

  $('#closePassives').onclick = close;
  $('#addPassiveBtn').onclick = () => passiveForm(unitIndex, null);
  const reopen = () => openPassivesManager(unitIndex);

  document.querySelectorAll('[data-pas-use]').forEach(b => b.onclick = () => {
    const p = u.passives[+b.dataset.pasUse];
    if (!p) return;
    if (p.used >= p.max) { alert('Esta habilidade está esgotada.'); return; }
    passiveTargetForm(unitIndex, +b.dataset.pasUse);
  });
  document.querySelectorAll('[data-pas-dec]').forEach(b => b.onclick = () => {
    const p = u.passives[+b.dataset.pasDec];
    if (!p || p.used <= 0) return;
    pushUndoSnapshot(`Corrigir passiva (${u.name})`);
    p.used--;
    
    save(); reopen();
  });
  document.querySelectorAll('[data-pas-set]').forEach(b => b.onclick = () => {
    const i = +b.dataset.pasSet, p = u.passives[i];
    if (!p) return;
    const raw = document.querySelector(`[data-pas-val="${i}"]`).value;
    const v = Number(raw);
    if (raw === '' || !Number.isInteger(v) || v < 0 || v > p.max) {
      alert(`Informe um número inteiro entre 0 e ${p.max}.`);
      return;
    }
    if (v === p.used) return;
    pushUndoSnapshot(`Corrigir passiva (${u.name})`);
    const old = p.used;
    p.used = v;
    
    save(); reopen();
  });
  document.querySelectorAll('[data-pas-edit]').forEach(b => b.onclick = () => passiveForm(unitIndex, +b.dataset.pasEdit));
  document.querySelectorAll('[data-pas-del]').forEach(b => b.onclick = () => {
    const i = +b.dataset.pasDel, p = u.passives[i];
    if (!p || !confirm(`Excluir a habilidade passiva "${p.name}" de ${u.name}?`)) return;
    pushUndoSnapshot(`Excluir passiva (${u.name})`);
    u.passives.splice(i, 1);
    
    save(); reopen();
  });
}


function passiveTargetForm(unitIndex, passiveIndex) {
  const actor = state.units[unitIndex], p = actor && actor.passives[passiveIndex];
  if (!actor || !p) return;
  ensureBaseStats(actor);
  const np = normalizePassive(p);
  Object.assign(p, np);
  const hasAny = p.canAttr || p.canHealHp || p.canDmgHp || p.canHealMana || p.canDrainMana || p.canStatus;
  const individual = p.targetMode === 'individual';
  const opts = unitOptionsHtml(unitIndex);

  const targetBlock = (idPref, label) => individual
    ? `<label>${label}<select id="${idPref}">${opts}</select></label>`
    : '';

  let body = `<div class="formstack">
    <div class="notice"><b>${esc(p.name)}</b>${p.desc ? ' — ' + esc(p.desc) : ''}<br>
    Modo de alvo: <b>${individual ? 'Alvos individuais por efeito' : 'Alvo único para todos os efeitos'}</b>. Sem rolagem de acerto — aplicação direta.</div>`;

  if (!individual) {
    body += `<label>Alvo<select id="pasTarget">${opts}</select></label>`;
  }

  if (p.canAttr) {
    const attrs = (p.allowedAttrs && p.allowedAttrs.length) ? p.allowedAttrs : ['str','magic','def'];
    body += `<h4 style="margin:8px 0 4px">Modificar atributos</h4>
      ${targetBlock('pasAttrTarget', 'Alvo dos atributos')}
      <div id="pasRuntimeAttrList">${attrs.map(st => passiveAttrRow({stat:st,sign:1,amount:0})).join('')}</div>
      <button type="button" class="secondary small-btn" id="pasRuntimeAddAttr">+ Atributo</button>
      <label>Duração<select id="pasRuntimeDuration"><option value="temp">Temporária</option><option value="perm">Permanente</option></select></label>
      <label>Turnos<input id="pasRuntimeTurns" type="number" min="1" step="1" value="3"></label>`;
  }
  if (p.canHealHp) {
    body += `<h4 style="margin:8px 0 4px">Recuperar HP</h4>
      ${targetBlock('pasHealHpTarget', 'Alvo')}
      <label>Quantidade<input id="pasHealHpAmt" type="number" min="0" step="1" value="0"></label>`;
  }
  if (p.canDmgHp) {
    body += `<h4 style="margin:8px 0 4px">Diminuir HP / Dano</h4>
      ${targetBlock('pasDmgHpTarget', 'Alvo')}
      <label>Quantidade<input id="pasDmgHpAmt" type="number" min="0" step="1" value="0"></label>`;
  }
  if (p.canHealMana) {
    body += `<h4 style="margin:8px 0 4px">Recuperar Mana</h4>
      ${targetBlock('pasHealManaTarget', 'Alvo')}
      <label>Quantidade<input id="pasHealManaAmt" type="number" min="0" step="1" value="0"></label>`;
  }
  if (p.canDrainMana) {
    body += `<h4 style="margin:8px 0 4px">Diminuir Mana</h4>
      ${targetBlock('pasDrainManaTarget', 'Alvo')}
      <label>Quantidade<input id="pasDrainManaAmt" type="number" min="0" step="1" value="0"></label>`;
  }
  if (p.canStatus) {
    body += `<h4 style="margin:8px 0 4px">Efeito com duração</h4>
      ${targetBlock('pasStatusTarget', 'Alvo')}
      <label>Nome do efeito<input id="pasStatusName" maxlength="40" placeholder="Ex.: Enfraquecido"></label>
      <label>Descrição<textarea id="pasStatusDesc" maxlength="300"></textarea></label>
      <label>Turnos<input id="pasStatusTurns" type="number" min="1" step="1" value="3"></label>`;
  }
  if (!hasAny) {
    body += `<div class="notice">Esta passiva não tem efeitos configurados — apenas registra o uso.</div>`;
  }
  body += `<button id="confirmPassiveUse">Registrar e aplicar</button>
    <button class="secondary" id="cancelPassiveUse">Cancelar</button></div>`;

  modal(`Usar habilidade ativa — ${esc(p.name)}`, body);

  $('#cancelPassiveUse').onclick = () => openPassivesManager(unitIndex);
  if (p.canAttr) {
    $('#pasRuntimeAddAttr').onclick = () => $('#pasRuntimeAttrList').insertAdjacentHTML('beforeend', passiveAttrRow({stat:'str',sign:1,amount:0}));
    $('#pasRuntimeAttrList').addEventListener('click', e => {
      if (e.target.classList.contains('pasAttrRemove')) {
        const rows = $('#pasRuntimeAttrList').querySelectorAll('.passive-attr-row');
        if (rows.length > 1) e.target.closest('.passive-attr-row').remove();
      }
    });
    $('#pasRuntimeDuration').onchange = () => { $('#pasRuntimeTurns').disabled = $('#pasRuntimeDuration').value === 'perm'; };
  }

  const pickTarget = (id) => {
    if (!individual) return state.units[Number($('#pasTarget').value)];
    const el = document.getElementById(id);
    return el ? state.units[Number(el.value)] : null;
  };

  $('#confirmPassiveUse').onclick = () => {
    if (p.used >= p.max) { alert('Esta habilidade está esgotada.'); return; }
    pushUndoSnapshot(`${actor.name} — passiva ${p.name}`);
    const logs = [];
    if (p.canAttr) {
      const target = pickTarget('pasAttrTarget');
      const changes = [...document.querySelectorAll('#pasRuntimeAttrList .passive-attr-row')].map(row => ({
        stat: row.querySelector('.pasAttrStat').value,
        op: row.querySelector('.pasAttrOp')?.value || 'add',
        value: Number(row.querySelector('.pasAttrAmount').value)
      })).filter(x => {
        if (!['str','magic','def'].includes(x.stat) || !Number.isFinite(x.value)) return false;
        if (x.op === 'div' && x.value === 0) return false;
        if ((x.op === 'add' || x.op === 'sub') && x.value === 0) return false;
        return true;
      });
      const permanent = $('#pasRuntimeDuration').value === 'perm';
      const turns = Math.max(1, Math.floor(Number($('#pasRuntimeTurns').value) || 1));
      logs.push(...applyAttrModsToTarget(actor, target, changes, permanent, turns, p.name));
    }
    if (p.canHealHp) {
      const target = pickTarget('pasHealHpTarget');
      const amt = Math.max(0, Math.floor(Number($('#pasHealHpAmt').value) || 0));
      const g = applyDirectResource(target, 'hp', amt);
      if (g) logs.push(`${target.name}: +${g} HP`);
    }
    if (p.canDmgHp) {
      const target = pickTarget('pasDmgHpTarget');
      const amt = Math.max(0, Math.floor(Number($('#pasDmgHpAmt').value) || 0));
      const g = applyDirectResource(target, 'hp', -amt);
      if (g) logs.push(`${target.name}: ${g} HP`);
    }
    if (p.canHealMana) {
      const target = pickTarget('pasHealManaTarget');
      const amt = Math.max(0, Math.floor(Number($('#pasHealManaAmt').value) || 0));
      const g = applyDirectResource(target, 'mana', amt);
      if (g) logs.push(`${target.name}: +${g} Mana`);
    }
    if (p.canDrainMana) {
      const target = pickTarget('pasDrainManaTarget');
      const amt = Math.max(0, Math.floor(Number($('#pasDrainManaAmt').value) || 0));
      const g = applyDirectResource(target, 'mana', -amt);
      if (g) logs.push(`${target.name}: ${g} Mana`);
    }
    if (p.canStatus) {
      const target = pickTarget('pasStatusTarget');
      const nm = ($('#pasStatusName').value || '').trim();
      const ds = ($('#pasStatusDesc').value || '').trim();
      const tr = Math.max(1, Math.floor(Number($('#pasStatusTurns').value) || 1));
      if (nm) {
        const m = applyStatusEffect(actor, target, nm, ds, tr, p.name);
        if (m) logs.push(m);
      }
    }
    p.used = Math.min(p.max, p.used + 1);
    try { playSfx('effect'); } catch (e) {}
    
    close();
    save();
    openPassivesManager(unitIndex);
  };
}

function passiveAttrRow(value = {}) {
  const stat = ['str','magic','def'].includes(value.stat) ? value.stat : 'str';
  let op = value.op;
  if (op === undefined && value.sign !== undefined) op = Number(value.sign) < 0 ? 'sub' : 'add';
  op = ['add','sub','mul','div'].includes(op) ? op : 'add';
  const amount = Number(value.value !== undefined ? value.value : value.amount);
  const val = Number.isFinite(amount) ? amount : 0;
  return `<div class="row passive-attr-row" style="gap:6px;align-items:end;flex-wrap:wrap">
    <label style="flex:1;min-width:100px">Atributo<select class="pasAttrStat"><option value="str" ${stat==='str'?'selected':''}>Força</option><option value="magic" ${stat==='magic'?'selected':''}>Magia</option><option value="def" ${stat==='def'?'selected':''}>Defesa</option></select></label>
    <label style="flex:1;min-width:120px">Operação<select class="pasAttrOp">
      <option value="add" ${op==='add'?'selected':''}>Adição (+)</option>
      <option value="sub" ${op==='sub'?'selected':''}>Subtração (−)</option>
      <option value="mul" ${op==='mul'?'selected':''}>Multiplicação (×)</option>
      <option value="div" ${op==='div'?'selected':''}>Divisão (÷)</option>
    </select></label>
    <label style="width:95px">Valor<input class="pasAttrAmount" type="number" step="any" value="${val}"></label>
    <button type="button" class="danger small-btn pasAttrRemove">×</button>
  </div>`;
}

function passiveForm(unitIndex, idx) {
  const u = state.units[unitIndex];
  if (!u) return;
  ensureBaseStats(u);
  const p = idx === null ? normalizePassive({}) : normalizePassive(u.passives[idx] || {});
  const aa = p.allowedAttrs || [];
  modal(idx === null ? 'Nova habilidade ativa' : 'Editar habilidade ativa', `<div class="formstack">
    <label>Nome<input id="pasName" maxlength="60" value="${esc(p.name === 'Habilidade passiva' ? '' : p.name)}" required></label>
    <label>Descrição<textarea id="pasDesc" maxlength="400">${esc(p.desc || '')}</textarea></label>
    <label>Máximo de utilizações<input id="pasMax" type="number" min="1" step="1" value="${p.max || 1}"></label>
    <div class="tiny" style="margin-top:8px">EFEITOS PERMITIDOS (valores definidos na ativação):</div>
    <label class="check-label"><input type="checkbox" id="pasCanAttr" ${p.canAttr?'checked':''}> Modificar atributos</label>
    <div id="pasAllowedAttrs" style="margin:4px 0 8px 12px;${p.canAttr?'':'display:none'}">
      <label class="check-label"><input type="checkbox" class="pasAllowStat" value="str" ${!aa.length||aa.includes('str')?'checked':''}> Força</label>
      <label class="check-label"><input type="checkbox" class="pasAllowStat" value="magic" ${!aa.length||aa.includes('magic')?'checked':''}> Magia</label>
      <label class="check-label"><input type="checkbox" class="pasAllowStat" value="def" ${!aa.length||aa.includes('def')?'checked':''}> Defesa</label>
    </div>
    <label class="check-label"><input type="checkbox" id="pasCanHealHp" ${p.canHealHp?'checked':''}> Recuperar HP</label>
    <label class="check-label"><input type="checkbox" id="pasCanDmgHp" ${p.canDmgHp?'checked':''}> Diminuir HP / causar dano</label>
    <label class="check-label"><input type="checkbox" id="pasCanHealMana" ${p.canHealMana?'checked':''}> Recuperar Mana</label>
    <label class="check-label"><input type="checkbox" id="pasCanDrainMana" ${p.canDrainMana?'checked':''}> Diminuir Mana</label>
    <label class="check-label"><input type="checkbox" id="pasCanStatus" ${p.canStatus?'checked':''}> Adicionar efeito com duração em turnos</label>
    <label style="margin-top:8px">Modo de alvos
      <select id="pasTargetMode">
        <option value="single" ${p.targetMode!=='individual'?'selected':''}>Alvo único (todos os efeitos no mesmo alvo)</option>
        <option value="individual" ${p.targetMode==='individual'?'selected':''}>Alvos individuais (cada efeito pode ter seu alvo)</option>
      </select>
    </label>
    <div class="tiny muted">Na ativação você define valores e alvos. Não há rolagem de acerto.</div>
    <button id="savePassive">Salvar</button>
    <button class="secondary" id="cancelPassive">Cancelar</button>
  </div>`);

  $('#pasCanAttr').onchange = () => { $('#pasAllowedAttrs').style.display = $('#pasCanAttr').checked ? '' : 'none'; };
  $('#cancelPassive').onclick = () => openPassivesManager(unitIndex);
  $('#savePassive').onclick = () => {
    const name = $('#pasName').value.trim();
    const max = Math.floor(Number($('#pasMax').value));
    if (!name || !Number.isFinite(max) || max < 1) { alert('Informe um nome e um limite de utilizações maior que zero.'); return; }
    const canAttr = $('#pasCanAttr').checked;
    const allowedAttrs = canAttr
      ? [...document.querySelectorAll('.pasAllowStat:checked')].map(c => c.value).filter(v => ['str','magic','def'].includes(v))
      : [];
    if (canAttr && !allowedAttrs.length) { alert('Selecione ao menos um atributo permitido.'); return; }
    const obj = normalizePassive({
      id: p.id || newId('pas'),
      name,
      desc: $('#pasDesc').value.trim(),
      max,
      used: idx === null ? 0 : Math.min(u.passives[idx].used, max),
      canAttr,
      canHealHp: $('#pasCanHealHp').checked,
      canDmgHp: $('#pasCanDmgHp').checked,
      canHealMana: $('#pasCanHealMana').checked,
      canDrainMana: $('#pasCanDrainMana').checked,
      canStatus: $('#pasCanStatus').checked,
      allowedAttrs,
      targetMode: $('#pasTargetMode').value === 'individual' ? 'individual' : 'single'
    });
    pushUndoSnapshot(idx === null ? `Nova habilidade ativa (${u.name})` : `Editar habilidade ativa (${u.name})`);
    if (idx === null) {
      u.passives.push(obj);
      
    } else {
      u.passives[idx] = obj;
      
    }
    save();
    openPassivesManager(unitIndex);
  };
}

$('#passiveBtn').onclick = () => { if (active()) openPassivesManager(state.active); else alert('Selecione um participante primeiro.'); };

// ========== EQUIPES ==========
function setUnitTeam(index) {
  const u = state.units[index];
  if (!u) return;
  modal('Equipe e cores — ' + esc(u.name), `
    <div class="formstack">
      <div class="notice">Equipes são por batalha. Integrantes da mesma equipe são aliados. Equipes diferentes são adversários.</div>
      <label>Equipe
        <select id="teamPick">
          <option value="" ${!u.team ? 'selected' : ''}>Sem equipe</option>
          <option value="1" ${u.team == '1' || u.team == 1 ? 'selected' : ''}>Equipe 1</option>
          <option value="2" ${u.team == '2' || u.team == 2 ? 'selected' : ''}>Equipe 2</option>
          <option value="3" ${u.team == '3' || u.team == 3 ? 'selected' : ''}>Equipe 3</option>
          <option value="4" ${u.team == '4' || u.team == 4 ? 'selected' : ''}>Equipe 4</option>
          <option value="5" ${u.team == '5' || u.team == 5 ? 'selected' : ''}>Equipe 5</option>
        </select>
      </label>
      <label>Cor do painel deste participante ${'<span class="color-swatch" id="teamPanelColorSw"></span>'}
        ${colorSelectHtml('teamPanelColor', u.panelColor || '', 'panel')}
      </label>
      <label>Cor do balão / nome da equipe ${'<span class="color-swatch badge" id="teamBadgeColorSw"></span>'}
        ${colorSelectHtml('teamBadgeColor', u.badgeColor || '', 'badge')}
      </label>
      <div class="tiny muted">As duas cores são independentes entre si. "Seguir tema atual" acompanha o tema global.</div>
      <button id="saveTeamBtn">Salvar</button>
      <button class="secondary" id="cancelTeamBtn">Cancelar</button>
    </div>
  `);
  $('#cancelTeamBtn').onclick = close;
  wireColorSwatch('teamPanelColor', 'panel');
  wireColorSwatch('teamBadgeColor', 'badge');
  $('#saveTeamBtn').onclick = () => {
    u.team = $('#teamPick').value || '';
    u.panelColor = $('#teamPanelColor').value || '';
    u.badgeColor = $('#teamBadgeColor').value || '';
    close();
    save();
    render();
  };
}

function sameTeam(a, b) {
  if (!a || !b) return false;
  const ta = String(a.team || '');
  const tb = String(b.team || '');
  if (!ta || !tb) return false;
  return ta === tb;
}

function isEnemy(actor, target) {
  if (!actor || !target) return true;
  // If either has no team, treat as enemy (open targeting)
  if (!actor.team || !target.team) return true;
  return String(actor.team) !== String(target.team);
}

function getEnemyIndices(actorIndex) {
  const actor = state.units[actorIndex];
  return state.units.map((u, i) => i).filter(i => i !== actorIndex && isEnemy(actor, state.units[i]));
}

function getAllyIndices(actorIndex) {
  const actor = state.units[actorIndex];
  return state.units.map((u, i) => i).filter(i => i !== actorIndex && sameTeam(actor, state.units[i]));
}

// ========== BIBLIOTECA DE PERSONAGENS ==========
let charLib = [];
try {
  charLib = JSON.parse(localStorage.getItem('m7charlib') || '[]') || [];
  if (!Array.isArray(charLib)) charLib = [];
} catch (e) { charLib = []; }
// Atualização 50: entradas inválidas vão para quarentena (não somem) e registros sem id recebem um
(function sanitizeLoadedLib50(listName) {
  const L = charLib;
  const bad = L.filter(c => !c || typeof c !== 'object' || Array.isArray(c));
  if (bad.length) { try { localStorage.setItem('ce_quarantine_' + listName + '_' + Date.now(), JSON.stringify(bad)); } catch (e) {} }
  charLib = L.filter(c => c && typeof c === 'object' && !Array.isArray(c));
  charLib.forEach(c => { if (!c.id) c.id = newId('char'); });
})('charlib');

function saveCharLib() {
  try { return CEStore.write('m7charlib', JSON.stringify(charLib)); } catch (e) { return false; }
}


// ==========================================
// ATUALIZAÇÃO 50 — RECUPERAÇÃO DE PERSONAGENS
// Procura personagens em backups automáticos, cópias anteriores, batalha atual, histórico de
// desfazer, chaves antigas do navegador e arquivos. Nunca restaura sozinho: o usuário confirma.
// ==========================================
const CE_KNOWN_KEYS = new Set(['m7state','m7charlib','m7bestiary','m7undo','m7theme','m7sfx','m7collapsed','m7quests','ce_panel_collapse_v50','ce_panel_collapse_v48']);
function ceDupKey(c) {
  const n = (v) => String(v || '').trim().toLowerCase();
  return n(c.name) + '|' + n(c.race) + '|' + n(c.className);
}
function ceLooksLikeChar(c) {
  return c && typeof c === 'object' && !Array.isArray(c) && typeof c.name === 'string' && c.name.trim() &&
    (c.kind === undefined || c.kind === 'Personagem') &&
    ['hp', 'maxHp', 'str', 'magic', 'level', 'className', 'race'].some(k => c[k] !== undefined);
}
function ceFmtDate(ts) { try { return new Date(ts).toLocaleString('pt-BR'); } catch (e) { return ''; } }

// Procura candidatos. Devolve { cands:[{rec,source,fromUnit}], report:[{source,found,note}] }
function scanRecoverableCharacters(extra) {
  const cands = [], report = [];
  const seen = new Set();
  // já existentes na biblioteca atual (por id e por nome+raça+classe)
  const haveIds = new Set(charLib.map(c => c.id));
  const haveKeys = new Set(charLib.map(ceDupKey));
  // Fontes de Biblioteca têm prioridade sobre fichas vindas de batalhas (que podem estar mais incompletas)
  const queue = [];
  const addList = (list, source, opts) => queue.push({ list, source, opts });
  const processList = ({ list, source, opts }) => {
    let found = 0, already = 0;
    (Array.isArray(list) ? list : []).forEach(item => {
      if (!ceLooksLikeChar(item)) return;
      found++;
      const k = ceDupKey(item);
      if ((item.id && haveIds.has(item.id)) || haveKeys.has(k)) { already++; return; }
      if (seen.has(k)) return;
      seen.add(k);
      cands.push({ rec: item, source, fromUnit: !!(opts && opts.fromUnit) });
    });
    report.push({ source, found, note: already ? `${already} já na Biblioteca` : '' });
  };
  // 1) backups automáticos
  CEStore.listBackups().forEach(b => {
    const src = `Backup automático de ${ceFmtDate(b.ts)}`;
    const cl = CEStore.parseList(b.data.m7charlib);
    if (b.data.m7charlib) { if (cl.ok) addList(cl.list, src + ' (Biblioteca)'); else report.push({ source: src + ' (Biblioteca)', found: 0, note: 'ilegível' }); }
    const st = b.data.m7state ? CEStore.parseObj(b.data.m7state) : null;
    if (st && Array.isArray(st.units)) addList(st.units, src + ' (batalha)', { fromUnit: true });
  });
  // 2) cópia anterior (um passo atrás)
  const prev = CEStore.parseList(CEStore.rawGet('ce_prev_m7charlib'));
  if (CEStore.rawGet('ce_prev_m7charlib')) { if (prev.ok) addList(prev.list, 'Cópia anterior da Biblioteca'); else report.push({ source: 'Cópia anterior da Biblioteca', found: 0, note: 'ilegível' }); }
  // 3) batalha atual
  addList(state.units, 'Participantes da batalha atual', { fromUnit: true });
  // 4) histórico de desfazer
  try {
    const undo = JSON.parse(localStorage.getItem('m7undo') || '[]');
    if (Array.isArray(undo)) { const all = []; undo.forEach(sn => { if (sn && Array.isArray(sn.units)) all.push(...sn.units); }); addList(all, 'Histórico de desfazer', { fromUnit: true }); }
  } catch (e) {}
  // 5) conteúdo ilegível guardado na abertura / quarentena
  CEStore.keys().filter(k => k && (k.indexOf('ce_corrupt_') === 0 || k.indexOf('ce_quarantine_') === 0)).forEach(k => {
    const raw = CEStore.rawGet(k);
    const p = CEStore.parseList(raw);
    if (p.ok) addList(p.list, `Quarentena (${k})`);
    else {
      // tentativa tolerante: extrai objetos {...} completos de um texto parcialmente corrompido
      const salv = ceSalvageObjects(raw);
      if (salv.length) addList(salv, `Texto danificado (${k}) — trechos legíveis`);
      else report.push({ source: `Texto danificado (${k})`, found: 0, note: (raw || '').length + ' caracteres, sem fichas legíveis' });
    }
  });
  // 6) outras chaves antigas do navegador que pareçam conter personagens
  CEStore.keys().forEach(k => {
    if (!k || CE_KNOWN_KEYS.has(k) || /^ce_(backup|prev|corrupt|quarantine)/.test(k)) return;
    if (!/m7|cron|char|person|biblio|ether|eter|mundo|rpg/i.test(k)) return;
    const o = CEStore.parseObj(CEStore.rawGet(k));
    if (!o) return;
    if (Array.isArray(o)) addList(o, `Chave antiga "${k}"`, { fromUnit: false });
    else ['units', 'charLib', 'characters', 'personagens', 'library'].forEach(f => { if (Array.isArray(o[f])) addList(o[f], `Chave antiga "${k}" › ${f}`, { fromUnit: f === 'units' }); });
  });
  // 7) fontes adicionais (arquivo importado)
  (extra || []).forEach(e => addList(e.list, e.source, { fromUnit: !!e.fromUnit }));
  queue.filter(q => !(q.opts && q.opts.fromUnit)).concat(queue.filter(q => q.opts && q.opts.fromUnit)).forEach(processList);
  return { cands, report };
}
// Recupera objetos JSON completos de um texto cortado/corrompido (somente leitura)
function ceSalvageObjects(raw) {
  const out = [];
  if (typeof raw !== 'string') return out;
  let depth = 0, start = -1, inStr = false, esc = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (inStr) { if (esc) esc = false; else if (ch === '\\') esc = true; else if (ch === '"') inStr = false; continue; }
    if (ch === '"') { inStr = true; continue; }
    if (ch === '{') { if (depth === 0) start = i; depth++; }
    else if (ch === '}') { depth--; if (depth === 0 && start >= 0) { try { const o = JSON.parse(raw.slice(start, i + 1)); if (ceLooksLikeChar(o)) out.push(o); } catch (e) {} start = -1; } if (depth < 0) depth = 0; }
  }
  return out;
}
// Converte o candidato em um registro de Biblioteca, preservando propriedades desconhecidas
function ceCandidateToLibRecord(cand) {
  let rec;
  if (cand.fromUnit) { rec = Object.assign(deepClone(cand.rec), snapshotUnitForStorage(deepClone(cand.rec))); }
  else rec = deepClone(cand.rec);
  delete rec.fromCharLib; delete rec.fromBestiary; delete rec.syncToLib;
  rec.kind = 'Personagem';
  if (!rec.id || charLib.some(c => c.id === rec.id)) rec.id = newId('char');
  return rec;
}
function openRecoveryDialog(extraSources) {
  const extra = extraSources || [];
  const { cands, report } = scanRecoverableCharacters(extra);
  const backups = CEStore.listBackups();
  const errs = Object.keys(CEStore.loadErrors).filter(k => CEStore.loadErrors[k]);
  const repHtml = report.length
    ? `<ul class="small" style="margin:6px 0 0 18px">${report.map(r => `<li>${esc(r.source)}: <b>${r.found}</b> ficha(s)${r.note ? ' — ' + esc(r.note) : ''}</li>`).join('')}</ul>`
    : '<div class="small muted">Nenhuma fonte de dados antiga encontrada neste navegador.</div>';
  const list = cands.map((c, i) => `<label class="check-label" style="align-items:flex-start;gap:8px">
      <input type="checkbox" data-rec-i="${i}" checked>
      <span><b>${esc(c.rec.name)}</b> <span class="tiny muted">${esc([c.rec.race, c.rec.className].filter(Boolean).join(' · '))}${c.rec.level ? ' · Nv. ' + esc(c.rec.level) : ''}</span><br><span class="tiny muted">Fonte: ${esc(c.source)}</span></span>
    </label>`).join('');
  modal('Recuperar dados', `<div class="formstack" id="ceRecoveryBox">
    <div class="notice">Esta ferramenta <b>só lê</b> os dados guardados neste navegador. Nada é restaurado sem a sua confirmação, e personagens que já estão na Biblioteca não são duplicados nem alterados.</div>
    <div class="small">Biblioteca atual: <b>${charLib.length}</b> personagem(ns) · Backups automáticos: <b>${backups.length}</b>${errs.length ? ` · <span style="color:var(--danger,#e66)">Atenção: dados ilegíveis em ${esc(errs.join(', '))} (guardados em segurança; gravação protegida)</span>` : ''}</div>
    <details open><summary><b>Fontes verificadas</b></summary>${repHtml}</details>
    <div id="ceRecList">${cands.length ? `<b>${cands.length} personagem(ns) recuperável(is) ainda não presente(s) na Biblioteca:</b><div class="formstack" style="margin-top:6px">${list}</div>` : '<div class="notice">Nenhum personagem recuperável encontrado (todos os registros legíveis já estão na Biblioteca, ou não existem dados antigos neste navegador).</div>'}</div>
    ${cands.length ? '<button id="ceRestoreBtn">Restaurar selecionados</button>' : ''}
    <hr style="border:0;border-top:1px solid var(--line);width:100%">
    <div class="small"><b>Tem um arquivo?</b> Importe um backup completo (.json) ou uma ficha (.m7char / .json) exportada antes. As fichas encontradas aparecem na lista acima para você confirmar.</div>
    <div class="row" style="gap:6px;flex-wrap:wrap">
      <button class="secondary" id="ceBackupFileBtn">Importar arquivo…</button>
      <button class="secondary" id="ceExportAllBtn">Exportar backup completo</button>
      <input type="file" id="ceBackupFile" accept=".json,.m7char,application/json" style="display:none">
    </div>
    <div id="ceRecResult" class="small" role="status"></div>
    <button class="secondary" id="ceRecClose">Fechar</button>
  </div>`);
  $('#ceRecClose').onclick = close;
  $('#ceExportAllBtn').onclick = () => {
    try {
      const data = {};
      CEStore.keys().forEach(k => { if (k && (CE_KNOWN_KEYS.has(k) || /^ce_(backup|prev)/.test(k) || /shop|quest|map|m7/i.test(k))) data[k] = CEStore.rawGet(k); });
      const blob = new Blob([JSON.stringify({ format: 'ce-backup', version: 1, exportedAt: new Date().toISOString(), data })], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'Cronicas_do_Eter_backup_' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      $('#ceRecResult').textContent = 'Backup completo exportado.';
    } catch (e) { $('#ceRecResult').textContent = 'Não foi possível exportar: ' + e.message; }
  };
  $('#ceBackupFileBtn').onclick = () => $('#ceBackupFile').click();
  $('#ceBackupFile').onchange = (ev) => {
    const f = ev.target.files && ev.target.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const o = JSON.parse(String(rd.result || ''));
        const ex = [], src = 'Arquivo ' + f.name;
        const push = (list, label, fromUnit) => { if (Array.isArray(list)) ex.push({ list, source: src + (label ? ' › ' + label : ''), fromUnit }); };
        if (Array.isArray(o)) push(o, '', false);
        else if (o && o.format === 'm7char' && o.character) push([o.character], '', false);
        else if (o && o.format === 'ce-backup' && o.data) {
          const cl = CEStore.parseList(o.data.m7charlib); if (cl.ok) push(cl.list, 'Biblioteca', false);
          const st = o.data.m7state ? CEStore.parseObj(o.data.m7state) : null; if (st) push(st.units, 'batalha', true);
        } else if (o && typeof o === 'object') { ['charLib', 'characters', 'personagens', 'library'].forEach(k => push(o[k], k, false)); push(o.units, 'units', true); if (ceLooksLikeChar(o)) push([o], '', false); }
        if (!ex.length) { $('#ceRecResult').textContent = 'O arquivo não contém fichas reconhecíveis.'; return; }
        openRecoveryDialog([...extra, ...ex]);
      } catch (e) { $('#ceRecResult').textContent = 'Arquivo ilegível: ' + e.message; }
    };
    rd.readAsText(f);
  };
  if (cands.length) $('#ceRestoreBtn').onclick = () => {
    const chosen = [...document.querySelectorAll('[data-rec-i]')].filter(x => x.checked).map(x => cands[+x.dataset.recI]);
    const out = $('#ceRecResult');
    if (!chosen.length) { out.textContent = 'Selecione ao menos um personagem.'; return; }
    const before = charLib.slice();
    const backupKey = CEStore.makeBackup('antes de restaurar personagens');
    try {
      const recs = chosen.map(ceCandidateToLibRecord);
      charLib = charLib.concat(recs);
      CEStore.loadErrors.m7charlib = false;
      const ok = saveCharLib();
      // valida: o que está gravado precisa conter todos os restaurados e todos os anteriores
      const stored = CEStore.parseList(CEStore.rawGet('m7charlib'));
      const ids = new Set(stored.list.map(c => c && c.id));
      const good = ok && stored.ok && recs.every(r => ids.has(r.id)) && before.every(b => ids.has(b.id));
      if (!good) {
        charLib = before; renderCharLib();
        out.innerHTML = '<b>Problema:</b> não foi possível gravar a restauração com segurança (provável falta de espaço no navegador). Nada foi alterado.' + (backupKey ? ' Um backup foi mantido.' : '');
        return;
      }
      renderCharLib();
      out.innerHTML = `<b>Recuperação concluída:</b> ${recs.length} personagem(ns) restaurado(s) e verificado(s) na Biblioteca (agora ${charLib.length} no total).`;
      document.querySelectorAll('[data-rec-i]').forEach(x => { if (x.checked) { x.disabled = true; x.checked = false; } });
      $('#ceRestoreBtn').disabled = true;
    } catch (e) {
      charLib = before; renderCharLib();
      out.textContent = 'Problema ao restaurar: ' + e.message + '. Nada foi alterado.';
    }
  };
}

function openStoredInventory(kind, id) {
  const list = kind === 'char' ? charLib : bestiary;
  const saveList = kind === 'char' ? saveCharLib : saveBestiary;
  const entry = list.find(x => x.id === id);
  if (!entry) { alert('Registro não encontrado.'); return; }
  if (!Array.isArray(entry.inventory)) entry.inventory = [];
  if (!entry.equipment || typeof entry.equipment !== 'object') entry.equipment = emptyEquipment();
  EQUIP_SLOTS.forEach(([k]) => { if (!(k in entry.equipment)) entry.equipment[k] = null; });

  const renderBody = () => {
    const inv = entry.inventory;
    const items = inv.map((it, i) => {
      const eq = EQUIP_SLOTS.filter(([k]) => entry.equipment[k] === it.id).map(([,lab]) => lab).join(', ');
      return `<div class="skill" style="margin-bottom:6px">
        <div class="row between"><b>${esc(it.name)}</b><span class="tag">x${Number(it.qty)||0}</span></div>
        <div class="tiny muted">${esc(it.kind || it.category || '')}${eq ? ' · Equipado: ' + esc(eq) : ''}</div>
        <div class="row" style="margin-top:4px">
          <button type="button" class="secondary small-btn" data-lib-qty="${i}">Qtd</button>
          <button type="button" class="secondary small-btn" data-lib-equip="${i}">Equipar</button>
          <button type="button" class="danger small-btn" data-lib-rem="${i}">Remover</button>
        </div>
      </div>`;
    }).join('') || '<p class="small muted">Inventário vazio.</p>';
    const slots = EQUIP_SLOTS.map(([k,lab]) => {
      const it = inv.find(x => x.id === entry.equipment[k]);
      return `<div class="tiny"><b>${esc(lab)}:</b> ${it ? esc(it.name) : '—'}</div>`;
    }).join('');
    return `<div class="formstack">
      <div class="notice">Inventário de <b>${esc(entry.name)}</b> (${kind === 'char' ? 'Biblioteca' : 'Biblioteca de Inimigos'}). Alterações são salvas permanentemente.</div>
      <div>${slots}</div>
      <div style="margin-top:8px">${items}</div>
      <div class="row">
        <button type="button" id="libInvAdd">+ Item simples</button>
        <button type="button" class="secondary" id="libInvClose">Fechar</button>
      </div>
    </div>`;
  };

  const open = () => {
    modal('Inventário — ' + entry.name, renderBody(), { floating: true });
    $('#libInvClose').onclick = close;
    $('#libInvAdd').onclick = () => {
      const name = prompt('Nome do item:');
      if (!name || !name.trim()) return;
      const qty = Math.max(1, parseInt(prompt('Quantidade:', '1') || '1', 10) || 1);
      entry.inventory.push({
        id: newId('item'),
        name: name.trim(),
        qty,
        kind: 'misc',
        category: 'Geral',
        desc: '',
        bonus: { str: 0, magic: 0, def: 0 }
      });
      saveList();
      open();
    };
    document.querySelectorAll('[data-lib-qty]').forEach(b => b.onclick = () => {
      const i = +b.dataset.libQty;
      const it = entry.inventory[i];
      if (!it) return;
      const q = prompt('Nova quantidade:', String(it.qty || 1));
      if (q === null) return;
      it.qty = Math.max(0, parseInt(q, 10) || 0);
      if (it.qty === 0) {
        EQUIP_SLOTS.forEach(([k]) => { if (entry.equipment[k] === it.id) entry.equipment[k] = null; });
        entry.inventory.splice(i, 1);
      }
      saveList();
      open();
    });
    document.querySelectorAll('[data-lib-rem]').forEach(b => b.onclick = () => {
      const i = +b.dataset.libRem;
      const it = entry.inventory[i];
      if (!it || !confirm('Remover ' + it.name + '?')) return;
      EQUIP_SLOTS.forEach(([k]) => { if (entry.equipment[k] === it.id) entry.equipment[k] = null; });
      entry.inventory.splice(i, 1);
      saveList();
      open();
    });
    document.querySelectorAll('[data-lib-equip]').forEach(b => b.onclick = () => {
      const i = +b.dataset.libEquip;
      const it = entry.inventory[i];
      if (!it) return;
      const slotNames = EQUIP_SLOTS.map(([k,lab], idx) => `${idx + 1}. ${lab}`).join('\\n');
      const pick = prompt('Equipar em qual espaço?\\n' + slotNames, '1');
      if (pick === null) return;
      const idx = Math.max(0, (parseInt(pick, 10) || 1) - 1);
      if (!EQUIP_SLOTS[idx]) return;
      const key = EQUIP_SLOTS[idx][0];
      entry.equipment[key] = it.id;
      saveList();
      open();
    });
  };
  open();
}

function renderCharLib() {
  const grid = $('#charLibGrid');
  if (!grid) return;
  const q = ($('#charLibSearch')?.value || '').toLowerCase().trim();
  let list = charLib.slice();
  if (q) list = list.filter(c => (c.name || '').toLowerCase().includes(q));

  if (!list.length) {
    grid.innerHTML = '<p class="small muted" style="grid-column:1/-1">Nenhum personagem na biblioteca. Clique em "+ Novo personagem" para cadastrar.</p>';
    return;
  }

  grid.innerHTML = list.map(c => `
    <div class="char-card" data-char-id="${esc(c.id)}"${validColor(c.panelColor) ? ` data-pcolor="${esc(c.panelColor)}"` : ''}>
      ${c.image ? `<img class="char-img" src="${esc(c.image)}" alt="${esc(c.name)}" onerror="this.remove()">` : ''}
      <h3>${esc(c.name || '(sem nome)')}</h3>
      <div class="meta">${esc(c.race || '—')} · ${esc(c.className || '—')} · Nv. ${c.level || 1}</div>
      <div class="stat">HP ${c.maxHp || 0} · Mana ${c.maxMana || 0}</div>
      <div class="stat">For ${c.str || 0} · Mag ${c.magic || 0} · Int ${Number(c.intelligence) || 0} · Def ${c.def || 0}</div>
      <div class="tiny muted">Pontos ${Math.max(0, Number(c.points)||0)} · Moedas ${Math.max(0, Number(c.coins)||0)}</div>
      <div class="actions">
        <button class="small-btn" data-charlib-view="${esc(c.id)}">Ver</button>
        <button class="small-btn" data-charlib-add="${esc(c.id)}">+ Batalha</button>
        <button class="secondary small-btn" data-charlib-edit="${esc(c.id)}">Editar</button>
        <button class="secondary small-btn" data-charlib-inv="${esc(c.id)}">Inventário</button>
        <button class="secondary small-btn" data-charlib-lore="${esc(c.id)}">Passivas</button>
        <button class="danger small-btn" data-charlib-del="${esc(c.id)}">Excluir</button>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('[data-charlib-view]').forEach(b => b.onclick = () => openCharLibView(b.dataset.charlibView));
  grid.querySelectorAll('[data-charlib-add]').forEach(b => b.onclick = () => addCharFromLib(b.dataset.charlibAdd));
  grid.querySelectorAll('[data-charlib-inv]').forEach(b => b.onclick = () => openStoredInventory('char', b.dataset.charlibInv));
  grid.querySelectorAll('[data-charlib-edit]').forEach(b => b.onclick = () => openCharLibEditor(b.dataset.charlibEdit));
  grid.querySelectorAll('[data-charlib-lore]').forEach(b => b.onclick = () => openCharLibLorePassives(b.dataset.charlibLore));
  grid.querySelectorAll('[data-charlib-del]').forEach(b => b.onclick = () => {
    const id = b.dataset.charlibDel;
    const c = charLib.find(x => x.id === id);
    if (!c || !confirm(`Excluir permanentemente "${c.name}" da Biblioteca?\\n\\nParticipantes já em batalha NÃO serão afetados.`)) return;
    CEStore.allowEmpty.m7charlib = true;
    charLib = charLib.filter(x => x.id !== id);
    saveCharLib();
    renderCharLib();
  });
}

function lorePassiveEditorRow(p) {
  p = p || {};
  return `<div class="passive-row lore-passive-row" data-lpid="${esc(p.id || '')}" style="border:1px solid var(--line);border-radius:10px;padding:8px;margin:6px 0">
    <label>Nome<input data-lp="name" value="${esc(p.name || '')}" placeholder="Ex.: Idiomas antigos"></label>
    <label>Descrição<textarea data-lp="desc" rows="2" placeholder="Descrição sem efeito mecânico">${esc(p.desc || '')}</textarea></label>
    <button type="button" class="danger small-btn lp-remove" style="margin-top:4px">Remover</button>
  </div>`;
}
function wireLorePassiveList(root) {
  if (!root) return;
  root.querySelectorAll('.lp-remove').forEach(btn => {
    btn.onclick = () => {
      const row = btn.closest('.lore-passive-row');
      if (row) row.remove();
    };
  });
}
function passiveEditorRow(p) {
  return `<div class="passive-row" data-pid="${esc(p.id || '')}">
    <div class="row between"><b>Habilidade ativa</b><button type="button" class="danger small-btn" onclick="this.closest('.passive-row').remove()">Remover</button></div>
    <label style="margin-top:6px">Nome<input data-p="name" maxlength="60" value="${esc(p.name || '')}" placeholder="Ex.: Resistência Glacial"></label>
    <label style="margin-top:6px">Descrição<textarea data-p="desc" maxlength="400">${esc(p.desc || '')}</textarea></label>
    <label style="margin-top:6px">Máximo de utilizações<input data-p="max" type="number" min="1" step="1" value="${Math.max(1, Number(p.max) || 1)}"></label>
  </div>`;
}


// Atualização 23: mostra TODAS as propriedades cadastradas no equipamento (somente apresentação).
function equipDetailHtml(it, label) {
  const bonus = it.bonus || {};
  const sg = v => (v > 0 ? '+' : '−') + Math.abs(v);
  const bonusParts = [['str', 'Força'], ['magic', 'Magia'], ['def', 'Defesa']]
    .map(([k, n]) => [n, Number(bonus[k]) || 0]).filter(([, v]) => v)
    .map(([n, v]) => `${n} ${sg(v)}`);
  const fx = itemTurnFx(it);
  const lines = [];
  if (bonusParts.length) lines.push(`<div class="small"><b>Bônus de atributos:</b> ${bonusParts.map(esc).join(' · ')}</div>`);
  if (fx.regenHp.on && fx.regenHp.val) lines.push(`<div class="small"><b>Regenera HP:</b> +${fx.regenHp.val} por turno</div>`);
  if (fx.regenMana.on && fx.regenMana.val) lines.push(`<div class="small"><b>Regenera Mana:</b> +${fx.regenMana.val} por turno</div>`);
  if (fx.drainHp.on && fx.drainHp.val) lines.push(`<div class="small"><b>Reduz HP:</b> −${fx.drainHp.val} por turno</div>`);
  if (fx.drainMana.on && fx.drainMana.val) lines.push(`<div class="small"><b>Reduz Mana:</b> −${fx.drainMana.val} por turno</div>`);
  if (it.ignoreDefOn) {
    lines.push(it.ignoreDefMode === 'fixed'
      ? `<div class="small"><b>Ignora Defesa do alvo:</b> valor fixo — ignora ${Math.max(0, Math.floor(Number(it.ignoreDefValue) || 0))} de Defesa</div>`
      : `<div class="small"><b>Ignora Defesa do alvo:</b> Defesa total — ignora toda a Defesa do alvo</div>`);
  }
  const qty = Number(it.qty) || 0;
  return `<div class="char-sheet-block equip-detail">
      <div class="row between" style="gap:8px"><b>${esc(label)}</b><span class="tag">${esc(it.name)}${qty > 1 ? ' · x' + qty : ''}</span></div>
      ${it.image ? `<img src="${esc(it.image)}" alt="${esc(it.name)}" style="max-width:96px;max-height:96px;border-radius:10px;margin:6px 0;display:block" onerror="this.remove()">` : ''}
      ${it.desc ? `<p class="small muted" style="margin:4px 0;white-space:pre-wrap">${esc(it.desc)}</p>` : ''}
      <div class="tiny"><b>Raridade:</b> ${esc(itemRarityLabel(it.rarity))}</div>
      ${qty > 1 ? `<div class="small"><b>Quantidade:</b> ${qty}</div>` : ''}
      ${lines.join('')}
    </div>`;
}

function displayItemSlot(slot) {
  const v = String(slot || '').toLowerCase();
  if (!v) return '';
  if (v.startsWith('weapon')) return 'Armas';
  if (v.startsWith('accessory') || v.startsWith('acc')) return 'Acessórios';
  if (v === 'armor') return 'Armadura';
  return slot;
}

function buildCharSheetHtml(c, opts) {
  opts = opts || {};
  const fromBattle = !!opts.fromBattle;
  const skills = Array.isArray(c.skills) ? c.skills : [];
  const passives = Array.isArray(c.passives) ? c.passives : [];
  const inv = Array.isArray(c.inventory) ? c.inventory : [];
  const equip = c.equipment && typeof c.equipment === 'object' ? c.equipment : {};
  const effects = Array.isArray(c.effects) ? c.effects : [];

  const skillBlocks = skills.map((s, i) => {
    const lines = [];
    const type = s.useMagic && !s.useStr ? 'Magia' : (s.useStr && !s.useMagic ? 'Força' : (s.useStr && s.useMagic ? 'Força + Magia' : (s.type === 'magic' ? 'Magia' : 'Força')));
    lines.push(`<div class="tiny"><b>Tipo:</b> ${esc(type)}</div>`);
    lines.push(`<div class="tiny"><b>Potência:</b> ${s.power ?? 0} · <b>Custo de Mana:</b> ${s.cost ?? 0}${s.cooldown ? ` · <b>Recarga:</b> ${s.cooldown}` : ''}${s.cooldownLeft > 0 ? ` · em recarga (${s.cooldownLeft})` : ''}</div>`);
    if (s.aoeEnemies) lines.push('<div class="tiny">Afeta múltiplos alvos</div>');
    if (s.ignoreDefense) lines.push(`<div class="tiny">Ignora defesa: ${s.ignoreDefenseMode === 'fixed' ? (s.ignoreDefenseValue + ' pts') : 'total'}</div>`);
    if (s.recoverHp || s.canHealHp) lines.push('<div class="tiny">Recupera HP</div>');
    if (s.recoverMana || s.canHealMana) lines.push('<div class="tiny">Recupera Mana</div>');
    if (s.drainMana || s.canDrainMana) lines.push('<div class="tiny">Drena Mana</div>');
    if (s.canAttr) lines.push(`<div class="tiny">Modifica atributos${s.allowedAttrs && s.allowedAttrs.length ? ': ' + s.allowedAttrs.join(', ') : ''}${s.effectTargetMode === 'individual' ? ' (alvos individuais)' : ''}</div>`);
    if (s.effectName) lines.push(`<div class="tiny"><b>Efeito:</b> ${esc(s.effectName)}${s.effectTurns ? ` (${s.effectTurns} turnos)` : ''}${s.effectDesc ? ' — ' + esc(s.effectDesc) : ''}</div>`);
    return `<div class="char-sheet-block">
      <div class="row between"><b>${esc(s.name || ('Habilidade ' + (i+1)))}</b></div>
      ${s.description ? `<p class="small muted" style="margin:4px 0">${esc(s.description)}</p>` : ''}
      ${lines.join('')}
    </div>`;
  }).join('') || '<p class="small muted">Nenhuma habilidade especial.</p>';

  const passiveBlocks = passives.map((p, i) => {
    return `<div class="char-sheet-block">
      <div class="row between"><b>✦ ${esc(p.name || ('Ativa ' + (i+1)))}</b><span class="tag">${p.used||0}/${p.max||1} usos</span></div>
      ${p.desc ? `<p class="small muted" style="margin:4px 0">${esc(p.desc)}</p>` : ''}
      <div class="tiny">Máximo de usos: ${p.max||1}${p.canAttr ? ' · Pode modificar atributos' : ''}</div>
    </div>`;
  }).join('') || '<p class="small muted">Nenhuma habilidade ativa.</p>';

  const loreList = Array.isArray(c.lorePassives) ? c.lorePassives : [];
  const lorePassiveBlocks = loreList.map((p, i) => {
    return `<div class="char-sheet-block">
      <div class="row between"><b>${esc(p.name || ('Passiva ' + (i+1)))}</b></div>
      ${p.desc ? `<p class="small muted" style="margin:4px 0">${esc(p.desc)}</p>` : '<p class="small muted">Sem descrição.</p>'}
    </div>`;
  }).join('') || '<p class="small muted">Nenhuma habilidade passiva cadastrada.</p>';

  const itemBlocks = inv.map(it => {
    const bonus = it.bonus || {};
    const parts = [];
    if (it.kind === 'consumable') {
      if (it.hp) parts.push(`+${it.hp} HP`);
      if (it.mana) parts.push(`+${it.mana} Mana`);
      if (it.dmgOn && it.dmg) parts.push(`Dano ${it.dmg}`);
    } else {
      if (bonus.str) parts.push(`Força ${bonus.str>0?'+':''}${bonus.str}`);
      if (bonus.magic) parts.push(`Magia ${bonus.magic>0?'+':''}${bonus.magic}`);
      if (bonus.def) parts.push(`Defesa ${bonus.def>0?'+':''}${bonus.def}`);
    }
    return `<div class="char-sheet-block">
      <div class="row between"><b>${esc(it.name)}</b><span class="tag">x${Number(it.qty)||0}${it.category ? ' · ' + esc(it.category) : ''}</span></div>
      ${it.desc ? `<p class="small muted" style="margin:4px 0">${esc(it.desc)}</p>` : ''}
      <div class="tiny"><b>Raridade:</b> ${esc(itemRarityLabel(it.rarity))}</div>
      <div class="tiny">${it.kind === 'consumable' ? 'Consumível' : 'Item / equipamento'}${it.slot ? ' · Espaço: ' + esc(displayItemSlot(it.slot)) : ''}</div>
      ${parts.length ? `<div class="tiny"><b>Efeitos:</b> ${parts.map(esc).join(' · ')}</div>` : ''}
    </div>`;
  }).join('') || '<p class="small muted">Inventário vazio.</p>';

  const slots = (typeof EQUIP_SLOTS !== 'undefined' ? EQUIP_SLOTS : [['weapon1','Arma 1'],['weapon2','Arma 2'],['armor','Armadura'],['acc1','Acessório 1'],['acc2','Acessório 2'],['acc3','Acessório 3']]);
  const equipBlocks = slots.map(([key, label]) => {
    const id = equip[key];
    const it = id ? inv.find(x => x.id === id) : null;
    if (!it) return `<div class="char-sheet-block"><b>${esc(label)}:</b> <span class="muted">Vazio</span></div>`;
    return equipDetailHtml(it, label);
  }).join('');

  const effectBlocks = effects.map(e => {
    let mod = '';
    if (e.attrMod) {
      try {
        const m = typeof normalizeAttrMod === 'function' ? normalizeAttrMod(e.attrMod) : e.attrMod;
        if (m) mod = ` · ${m.stat} ${typeof attrOpLabel === 'function' ? attrOpLabel(m.op) : m.op}${m.value}`;
      } catch (err) {}
    }
    const dur = e.permanent ? 'permanente' : `${e.turns ?? '?'} turno(s)`;
    return `<div class="char-sheet-block">
      <div class="row between"><b>${esc(e.name)}</b><span class="tag">${esc(dur)}</span></div>
      ${e.desc ? `<p class="small muted" style="margin:4px 0">${esc(e.desc)}</p>` : ''}
      <div class="tiny">${mod ? 'Modificação:' + esc(mod) : 'Sem modificação de atributo'}${e.source ? ' · Fonte: ' + esc(e.source) : ''}</div>
    </div>`;
  }).join('') || '<p class="small muted">Nenhum efeito ativo.</p>';

  return `<div class="char-sheet-wrap">
    <div class="row between" style="flex-wrap:wrap;gap:8px;margin-bottom:8px">
      <div>
        <div class="kicker">FICHA COMPLETA</div>
        <h2 style="margin:2px 0">${esc(c.name || 'Sem nome')}</h2>
      </div>
      <div class="row" style="flex-wrap:wrap;gap:6px">
        <button type="button" class="secondary small-btn" id="charSheetDownload">Baixar ficha</button>
        ${fromBattle ? '' : '<button type="button" class="secondary small-btn" id="charSheetEdit">Editar</button>'}
        ${fromBattle ? '' : '<button type="button" class="secondary small-btn" id="charSheetBattle">+ Batalha</button>'}
        <button type="button" id="charSheetClose">Fechar</button>
      </div>
    </div>

    <section class="char-sheet-section">
      <h3>Informações gerais</h3>
      <div class="char-sheet-hero">
        ${c.image ? `<div class="char-sheet-imgframe"><img src="${esc(c.image)}" alt="${esc(c.name)}"></div>` : '<div class="tiny muted" style="width:120px;height:120px;display:grid;place-items:center;border:1px dashed var(--line);border-radius:14px">Sem imagem</div>'}
        <div style="flex:1;min-width:180px">
          <div class="small"><b>Raça:</b> ${esc(c.race || '—')}${c.subRace ? ' · <b>Sub-raça:</b> ' + esc(c.subRace) : ''}</div>
          <div class="small"><b>Classe:</b> ${esc(c.className || '—')}${c.subClass ? ' · <b>Sub-classe:</b> ' + esc(c.subClass) : ''}</div>
          <div class="small"><b>Nível:</b> ${c.level || 1}</div>
          ${c.description ? `<p class="small muted" style="margin-top:8px">${esc(c.description)}</p>` : ''}
        </div>
      </div>
    </section>

    <section class="char-sheet-section">
      <h3>Status</h3>
      <div class="grid2">
        <div class="stat">HP <b>${c.hp != null ? c.hp : (c.maxHp || 0)}/${c.maxHp || 0}</b></div>
        <div class="stat">Mana <b>${c.mana != null ? c.mana : (c.maxMana || 0)}/${c.maxMana || 0}</b></div>
      </div>
      <div class="grid3" style="margin-top:8px">
        <div class="stat">Força<br><b>${c.str || 0}</b></div>
        <div class="stat">Magia<br><b>${c.magic || 0}</b></div>
        <div class="stat">Inteligência<br><b>${Number(c.intelligence) || 0}</b></div>
        <div class="stat">Defesa<br><b>${c.def || 0}</b></div>
      </div>
      <div class="tiny" style="margin-top:8px">XP ${c.xp || 0}/${c.xpNext || 100} · Moedas ${c.coins || 0} · Pontos ${c.points || 0}</div>
      ${(c.regenHp || c.regenMana) ? `<div class="tiny muted">Regeneração: HP ${c.regenHp||0}/turno · Mana ${c.regenMana||0}/turno</div>` : ''}
    </section>

    <section class="char-sheet-section">
      <h3>Habilidades especiais (${skills.length})</h3>
      ${skillBlocks}
    </section>

    <section class="char-sheet-section">
      <h3>Habilidades ativas (${passives.length})</h3>
      <p class="tiny muted">Podem ser usadas em combate (com limite de utilizações).</p>
      ${passiveBlocks}
    </section>

    <section class="char-sheet-section">
      <h3>Habilidades passivas (${(Array.isArray(c.lorePassives)?c.lorePassives:[]).length})</h3>
      <p class="tiny muted">Somente descritivas — não executam ações.</p>
      ${lorePassiveBlocks}
    </section>

    <section class="char-sheet-section">
      <h3>Equipamentos</h3>
      ${equipBlocks}
    </section>

    <section class="char-sheet-section">
      <h3>Inventário (${inv.reduce((n,it)=>n+(Number(it.qty)||0),0)} itens)</h3>
      ${itemBlocks}
    </section>

    <section class="char-sheet-section">
      <h3>Efeitos ativos (${effects.length})</h3>
      ${effectBlocks}
    </section>
  </div>`;
}

function openCharSheetOverlay(htmlContent) {
  let ov = document.getElementById('charSheetOverlay');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = 'charSheetOverlay';
    ov.setAttribute('aria-label', 'Ficha completa');
    document.body.appendChild(ov);
  }
  ov.innerHTML = htmlContent;
  ov.classList.add('open');
  ov.scrollTop = 0;
  try { bringPanelToFront(ov); } catch (e) {}
}
function closeCharSheetOverlay() {
  const ov = document.getElementById('charSheetOverlay');
  if (ov) { ov.classList.remove('open'); ov.innerHTML = ''; }
}

function openCharLibView(id) {
  const c = charLib.find(x => x.id === id);
  if (!c) return;
  openCharSheetOverlay(buildCharSheetHtml(c, { fromBattle: false }));
  const bind = (sel, fn) => { const el = document.querySelector(sel); if (el) el.onclick = fn; };
  bind('#charSheetClose', closeCharSheetOverlay);
  bind('#charSheetDownload', () => exportCharSheet(c));
  bind('#charSheetEdit', () => { closeCharSheetOverlay(); openCharLibEditor(id); });
  bind('#charSheetBattle', () => { closeCharSheetOverlay(); addCharFromLib(id); });
}

function exportCharSheet(source) {
  try {
    // Cópia profunda só de dados (sem funções)
    const data = JSON.parse(JSON.stringify(source));
    // Remove vínculos de batalha que não fazem parte da ficha
    delete data.fromCharLib;
    delete data.fromBestiary;
    delete data.syncToLib;
    delete data.rewardsGranted;
    const payload = {
      format: 'm7char',
      version: 1,
      exportedAt: new Date().toISOString(),
      app: 'Crônicas do Éter',
      character: data
    };
    const text = JSON.stringify(payload, null, 2);
    const blob = new Blob([text], { type: 'application/json' });
    const a = document.createElement('a');
    const safe = String(data.name || 'personagem').replace(/[^\w\u00C0-\u024f\- ]+/g, '').trim().replace(/\s+/g, '_') || 'personagem';
    a.href = URL.createObjectURL(blob);
    a.download = safe + '.m7char';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    try { playSfx('confirm'); } catch (e) {}
  } catch (err) {
    console.error(err);
    alert('Não foi possível exportar a ficha.');
  }
}

function sanitizeImportedCharacter(raw) {
  if (!raw || typeof raw !== 'object') throw new Error('Dados inválidos');
  // Nunca executar código: apenas dados JSON já parseados
  const c = JSON.parse(JSON.stringify(raw));
  c.id = newId('char');
  c.name = String(c.name || 'Personagem importado').slice(0, 80);
  c.kind = 'Personagem';
  c.race = String(c.race || '').slice(0, 60);
  c.subRace = String(c.subRace || '').slice(0, 60);
  c.className = String(c.className || '').slice(0, 60);
  c.subClass = String(c.subClass || '').slice(0, 60);
  c.identityMods = normalizeIdentityMods(c.identityMods);
  c.level = Math.max(1, Math.floor(Number(c.level) || 1));
  c.xp = Math.max(0, Math.floor(Number(c.xp) || 0));
  c.xpNext = Math.max(1, Math.floor(Number(c.xpNext) || 100));
  c.coins = Math.max(0, Math.floor(Number(c.coins) || 0));
  c.points = Math.max(0, Math.floor(Number(c.points) || 0));
  c.maxHp = Math.max(1, Math.floor(Number(c.maxHp) || 60));
  c.maxMana = Math.max(0, Math.floor(Number(c.maxMana) || 100));
  c.hp = Math.max(0, Math.min(c.maxHp, Math.floor(Number(c.hp != null ? c.hp : c.maxHp) || c.maxHp)));
  c.mana = Math.max(0, Math.min(c.maxMana, Math.floor(Number(c.mana != null ? c.mana : c.maxMana) || c.maxMana)));
  c.str = Math.floor(Number(c.str) || 0);
  c.magic = Math.floor(Number(c.magic) || 0);
  c.intelligence = Math.floor(Number(c.intelligence) || 0);
  c.def = Math.floor(Number(c.def) || 0);
  c.regenHp = Math.max(0, Number(c.regenHp) || 0);
  c.regenMana = Math.max(0, Number(c.regenMana) || 0);
  c.description = String(c.description || '').slice(0, 2000);
  // image: only allow data URLs or empty (no arbitrary remote script)
  if (c.image && typeof c.image === 'string') {
    if (!(c.image.startsWith('data:image/') || c.image.startsWith('https://') || c.image.startsWith('http://'))) {
      c.image = '';
    }
    // Cap very large strings
    if (c.image.length > 900000) c.image = '';
  } else c.image = '';
  c.skills = Array.isArray(c.skills) ? c.skills.slice(0, 80).filter(s => s && typeof s === 'object').map(s => ({
    ...s,
    name: String(s.name || '').slice(0, 60),
    description: String(s.description || '').slice(0, 500),
    type: s.type === 'magic' ? 'magic' : 'physical',
    power: Math.floor(Number(s.power) || 0),
    cost: Math.max(0, Math.floor(Number(s.cost) || 0)),
    cooldown: Math.max(0, Math.floor(Number(s.cooldown) || 0)),
    cooldownLeft: 0,
    useStr: !!s.useStr,
    useMagic: !!s.useMagic,
    aoeEnemies: !!s.aoeEnemies,
    recoverHp: !!s.recoverHp,
    recoverMana: !!s.recoverMana,
    ignoreDefense: !!s.ignoreDefense,
    ignoreDefenseMode: s.ignoreDefenseMode === 'fixed' ? 'fixed' : 'all',
    ignoreDefenseValue: Math.max(0, Math.floor(Number(s.ignoreDefenseValue) || 0)),
    canAttr: !!s.canAttr,
    allowedAttrs: Array.isArray(s.allowedAttrs) ? s.allowedAttrs.filter(a => ['str','magic','def'].includes(a)) : [],
    effectTargetMode: s.effectTargetMode === 'individual' ? 'individual' : 'single',
    drainMana: !!s.drainMana,
    canDrainMana: !!s.canDrainMana || !!s.drainMana,
    effectName: String(s.effectName || '').slice(0, 80),
    effectDesc: String(s.effectDesc || '').slice(0, 300),
    effectTurns: Math.max(0, Math.floor(Number(s.effectTurns) || 0))
  })).filter(s => s.name) : [];
  c.passives = Array.isArray(c.passives) ? c.passives.slice(0, 60).filter(p => p && typeof p === 'object').map(p => {
    // Atualização 50: mantém toda a configuração da habilidade (efeitos, alvos, etc.) e propriedades extras
    const np = normalizePassive({ ...p, id: newId('pas'), used: 0 });
    return { ...p, ...np, used: 0, name: String(p.name || '').slice(0, 60), desc: String(p.desc || p.description || '').slice(0, 500) };
  }).filter(p => p.name) : [];
  c.inventory = Array.isArray(c.inventory) ? c.inventory.slice(0, 80).map(it => {
    const turnFx = {};
    const srcFx = it.turnFx && typeof it.turnFx === 'object' ? it.turnFx : {};
    ['regenHp','regenMana','drainHp','drainMana'].forEach(k => {
      const f = srcFx[k] || {};
      turnFx[k] = { on: !!f.on, val: Math.max(0, Math.floor(Number(f.val) || 0)) };
    });
    return {
      id: newId('item'),
      name: String(it.name || 'Item').slice(0, 60),
      desc: String(it.desc || '').slice(0, 500),
      category: String(it.category || '').slice(0, 40),
      qty: Math.max(0, Math.floor(Number(it.qty) || 1)),
      kind: it.kind === 'consumable' ? 'consumable' : 'normal',
      slot: String(it.slot || '').slice(0, 20),
      bonus: {
        str: Math.floor(Number(it.bonus?.str) || 0),
        magic: Math.floor(Number(it.bonus?.magic) || 0),
        def: Math.floor(Number(it.bonus?.def) || 0)
      },
      hp: Math.max(0, Math.floor(Number(it.hp) || 0)),
      mana: Math.max(0, Math.floor(Number(it.mana) || 0)),
      turnFx,
      ignoreDefOn: !!it.ignoreDefOn,
      ignoreDefMode: it.ignoreDefMode === 'fixed' ? 'fixed' : 'all',
      ignoreDefValue: Math.max(0, Math.floor(Number(it.ignoreDefValue) || 0)),
      dmgOn: !!it.dmgOn,
      dmg: Math.max(0, Math.floor(Number(it.dmg) || 0))
    };
  }) : [];
  // Re-map equipment ids by name match after new ids
  const oldEquip = c.equipment && typeof c.equipment === 'object' ? c.equipment : {};
  c.equipment = {};
  if (typeof EQUIP_SLOTS !== 'undefined') {
    EQUIP_SLOTS.forEach(([key]) => { c.equipment[key] = null; });
  }
  // Best effort: leave empty; inventory is preserved. Equips may need re-equip.
  c.effects = [];
  c.baseStats = {
    maxHp: c.maxHp,
    maxMana: c.maxMana,
    str: c.str,
    magic: c.magic,
    intelligence: Number(c.intelligence) || 0,
    def: c.def
  };
  return c;
}

function importCharSheetFromFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const text = String(reader.result || '');
      const data = JSON.parse(text);
      if (!data || data.format !== 'm7char' || !data.character) {
        alert('Arquivo inválido. Selecione um arquivo .m7char exportado pelo Crônicas do Éter.');
        return;
      }
      const incoming = sanitizeImportedCharacter(data.character);
      const name = incoming.name;
      const exists = charLib.some(x => (x.name || '').toLowerCase() === name.toLowerCase());
      let mode = 'new';
      if (exists) {
        const choice = prompt(
          `Já existe um personagem chamado "${name}" na Biblioteca.\n\nDigite:\n1 — Importar como cópia (recomendado)\n2 — Substituir o existente\n3 — Cancelar`,
          '1'
        );
        if (choice === null || choice.trim() === '3') return;
        if (choice.trim() === '2') mode = 'replace';
        else {
          mode = 'new';
          // suffix copy
          let n = 2;
          let cand = name + ' (importado)';
          while (charLib.some(x => (x.name || '').toLowerCase() === cand.toLowerCase())) {
            cand = `${name} (${n})`;
            n++;
          }
          incoming.name = cand;
        }
      } else {
        if (!confirm(`Importar o personagem "${name}" para a Biblioteca de Personagens?`)) return;
      }
      if (mode === 'replace') {
        const idx = charLib.findIndex(x => (x.name || '').toLowerCase() === name.toLowerCase());
        if (idx >= 0) {
          incoming.id = charLib[idx].id;
          charLib[idx] = incoming;
        } else charLib.push(incoming);
      } else {
        charLib.push(incoming);
      }
      saveCharLib();
      renderCharLib();
      alert(`Personagem "${incoming.name}" importado com sucesso.`);
      try { playSfx('confirm'); } catch (e) {}
    } catch (err) {
      console.error(err);
      alert('Não foi possível ler o arquivo. Verifique se é um .m7char válido.');
    }
  };
  reader.onerror = () => alert('Falha ao ler o arquivo.');
  reader.readAsText(file);
}

function openCharLibEditor(id = null) {
  const isNew = !id;
  const c = isNew ? {
    id: 'char-' + Date.now(),
    name: '', race: '', subRace: '', className: '', subClass: '', level: 1,
    maxHp: 60, maxMana: 100, str: 0, magic: 0, intelligence: 0, def: 0,
    identityMods: { race: [], subRace: [], class: [], subClass: [] },
    lastHp: 60, lastMana: 100,
    skills: [], description: ''
  } : JSON.parse(JSON.stringify(charLib.find(x => x.id === id) || {}));
  if (!c.id) c.id = 'char-' + Date.now();
  const skills = c.skills || [];

  modal(isNew ? 'Novo personagem (Biblioteca)' : 'Editar personagem (Biblioteca)', `
    <form id="charLibForm" class="formstack">
      <label>Nome<input name="name" required value="${esc(c.name)}" placeholder="Ex.: Frosten"></label>
      <label>Raça<input name="race" value="${esc(c.race || '')}"></label>
      <label>Sub-raça<input name="subRace" value="${esc(c.subRace || '')}" placeholder="Opcional"></label>
      ${identityModRow('race', 'Raça', (c.identityMods||{}).race)}
      ${identityModRow('subRace', 'Sub-raça', (c.identityMods||{}).subRace)}
      <label>Classe<input name="className" value="${esc(c.className || '')}"></label>
      <label>Sub-classe<input name="subClass" value="${esc(c.subClass || '')}" placeholder="Opcional"></label>
      ${identityModRow('class', 'Classe', (c.identityMods||{}).class)}
      ${identityModRow('subClass', 'Sub-classe', (c.identityMods||{}).subClass)}
      <p class="tiny muted">Atributos abaixo são a base. Modificadores de raça/classe aplicam-se em cima sem duplicar ao salvar.</p>
      <label>Nível<input name="level" type="number" min="1" value="${c.level || 1}"></label>
      <div class="grid3">
        <label>XP<input name="xp" type="number" min="0" value="${c.xp || 0}"></label>
        <label>Moedas<input name="coins" type="number" min="0" value="${c.coins || 0}"></label>
        <label>Pontos<input name="points" type="number" min="0" value="${c.points || 0}"></label>
      </div>
      ${imagePickerHtml('char', c.image || '')}
      <div class="grid2">
        <label>HP máximo<input name="maxHp" type="number" min="1" value="${c.maxHp || 60}"></label>
        <label>Mana máxima<input name="maxMana" type="number" min="0" value="${c.maxMana || 100}"></label>
      </div>
      <div class="grid3">
        <label>Força<input name="str" type="number" value="${c.str || 0}"></label>
        <label>Magia<input name="magic" type="number" value="${c.magic || 0}"></label>
        <label>Defesa<input name="def" type="number" value="${c.def || 0}"></label>
      </div>
      <label>Inteligência<input name="intelligence" type="number" value="${Number(c.intelligence) || 0}"></label>
      <div class="grid2">
        <label>HP regenerado por turno<input name="regenHp" type="number" min="0" value="${c.regenHp ?? 0}"></label>
        <label>Mana regenerada por turno<input name="regenMana" type="number" min="0" value="${c.regenMana ?? 0}"></label>
      </div>
      <label>Observações<textarea name="description">${esc(c.description || '')}</textarea></label>
      <div class="row between" style="margin-top:10px">
        <h3 style="margin:0">Habilidades</h3>
        <button type="button" class="secondary small-btn" id="addCharSkill">+ Habilidade</button>
      </div>
      <div id="charSkillList">${skills.map((s, i) => skillEditor(s, i)).join('')}</div>
      <div class="row between" style="margin-top:10px">
        <h3 style="margin:0">Habilidades ativas</h3>
        <button type="button" class="secondary small-btn" id="addCharPassive">+ Ativa</button>
      </div>
      <div class="tiny muted">Podem ser usadas em combate (com limite de utilizações). Contadores de uso existem apenas durante a batalha.</div>
      <div id="charPassiveList">${(c.passives || []).map(passiveEditorRow).join('')}</div>
      <div class="row between" style="margin-top:12px">
        <h3 style="margin:0">Habilidades passivas</h3>
        <button type="button" class="secondary small-btn" id="addCharLorePassive">+ Passiva</button>
      </div>
      <div class="tiny muted">Apenas descritivas: nome e descrição. Não podem ser usadas em combate e não alteram atributos.</div>
      <div id="charLorePassiveList">${(c.lorePassives || []).map(lorePassiveEditorRow).join('')}</div>
      <div class="row" style="margin-top:14px">
        <button type="submit">Salvar na Biblioteca</button>
        <button type="button" class="secondary" id="cancelCharLib">Cancelar</button>
      </div>
    </form>
  `);

  $('#addCharSkill').onclick = () => {
    const list = $('#charSkillList');
    const i = list.querySelectorAll('.skill').length;
    list.insertAdjacentHTML('beforeend', skillEditor({ name: '', power: 5, cost: 0, cooldown: 0, useStr: true, useMagic: false, aoeEnemies: false, description: '' }, i));
  };
  $('#addCharPassive').onclick = () => {
    $('#charPassiveList').insertAdjacentHTML('beforeend', passiveEditorRow({ name: '', desc: '', max: 3 }));
  };
  $('#addCharLorePassive').onclick = () => {
    $('#charLorePassiveList').insertAdjacentHTML('beforeend', lorePassiveEditorRow({ name: '', desc: '' }));
    wireLorePassiveList(document.getElementById('charLorePassiveList'));
  };
  try { wireLorePassiveList(document.getElementById('charLorePassiveList')); } catch (e) {}
  $('#cancelCharLib').onclick = close;
  try { wireIdentityModSections(document.getElementById('charLibForm')); } catch (e) {}
  const getCharImage = wireImagePicker('char', c.image || '');

  $('#charLibForm').onsubmit = e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const obj = {
      id: c.id,
      name: (fd.get('name') || '').trim(),
      race: (fd.get('race') || '').trim(),
      subRace: (fd.get('subRace') || '').trim(),
      className: (fd.get('className') || '').trim(),
      subClass: (fd.get('subClass') || '').trim(),
      identityMods: readIdentityModsFromDom(document.getElementById('charLibForm') || e.target),
      level: Number(fd.get('level')) || 1,
      xp: Math.max(0, Number(fd.get('xp')) || 0),
      coins: Math.max(0, Number(fd.get('coins')) || 0),
      points: Math.max(0, Math.floor(Number(fd.get('points')) || 0)),
      maxHp: Number(fd.get('maxHp')) || 60,
      maxMana: Number(fd.get('maxMana')) || 0,
      str: Number(fd.get('str')) || 0,
      magic: Number(fd.get('magic')) || 0,
      intelligence: Number(fd.get('intelligence')) || 0,
      def: Number(fd.get('def')) || 0,
      regenHp: Math.max(0, Number(fd.get('regenHp')) || 0),
      regenMana: Math.max(0, Number(fd.get('regenMana')) || 0),
      description: (fd.get('description') || '').trim(),
      image: getCharImage(),
      lastHp: c.lastHp != null ? c.lastHp : (Number(fd.get('maxHp')) || 60),
      lastMana: c.lastMana != null ? c.lastMana : (Number(fd.get('maxMana')) || 0),
      skills: [],
      // Atualização 54: parte da habilidade original (por id) e só sobrescreve nome/descrição/máximo,
      // preservando toda a configuração de efeitos que este formulário não exibe.
      passives: [...document.querySelectorAll('#charPassiveList .passive-row:not(.lore-passive-row)')].map(el => {
        const orig = (c.passives || []).find(x => x && x.id && x.id === el.dataset.pid) || {};
        return {
          ...deepClone(orig),
          id: el.dataset.pid || newId('pas'),
          name: (el.querySelector('[data-p=name]')?.value || '').trim(),
          desc: (el.querySelector('[data-p=desc]')?.value || '').trim(),
          max: Math.max(1, Math.floor(Number(el.querySelector('[data-p=max]')?.value) || 1))
        };
      }).filter(p => p.name),
      lorePassives: [...document.querySelectorAll('#charLorePassiveList .lore-passive-row')].map(el => ({
        id: el.dataset.lpid || newId('lp'),
        name: (el.querySelector('[data-lp=name]')?.value || '').trim(),
        desc: (el.querySelector('[data-lp=desc]')?.value || '').trim()
      })).filter(p => p.name)
    };
    if (!obj.name) { alert('Informe o nome.'); return; }
    document.querySelectorAll('#charSkillList .skill').forEach(skEl => {
      const get = k => skEl.querySelector(`[data-s="${k}"]`);
      const name = (get('name')?.value || '').trim();
      if (!name) return;
      const origSk = (skEl.dataset.sorig !== undefined && Array.isArray(c.skills) && c.skills[+skEl.dataset.sorig]) || {};
      obj.skills.push({
        ...deepClone(origSk), // Atualização 54: preserva campos que o formulário não edita (ex.: ressuscitar, efeitos)
        name,
        description: get('description')?.value || '',
        power: Number(get('power')?.value) || 0,
        cost: Number(get('cost')?.value) || 0,
        cooldown: Number(get('cooldown')?.value) || 0,
        useStr: !!get('useStr')?.checked,
        useMagic: !!get('useMagic')?.checked,
        aoeEnemies: !!get('aoeEnemies')?.checked,
        recoverHp: !!get('recoverHp')?.checked,
        recoverMana: !!get('recoverMana')?.checked,
        ignoreDefense: !!get('ignoreDefense')?.checked,
        ignoreDefenseMode: (get('ignoreDefenseMode')?.value === 'fixed') ? 'fixed' : 'all',
        ignoreDefenseValue: Math.max(0, Math.floor(Number(get('ignoreDefenseValue')?.value) || 0)),
        canAttr: !!get('canAttr')?.checked,
        allowedAttrs: [get('allowStr')?.checked?'str':null, get('allowMagic')?.checked?'magic':null, get('allowDef')?.checked?'def':null].filter(Boolean),
        effectTargetMode: get('effectTargetMode')?.value === 'individual' ? 'individual' : 'single',
        drainMana: !!get('drainMana')?.checked,
        canDrainMana: !!get('drainMana')?.checked,
        effectName: (get('effectName')?.value || '').trim(),
        effectDesc: (get('effectDesc')?.value || '').trim(),
        effectTurns: Math.max(1, Math.floor(Number(get('effectTurns')?.value) || 1)),
        cooldownLeft: 0
      });
    });
    // Preserva campos que o formulário não edita (inventário, equipamentos, cores, etc.)
    Object.keys(c).forEach(k => { if (!(k in obj)) obj[k] = c[k]; });
    const idx = charLib.findIndex(x => x.id === obj.id);
    if (idx >= 0) charLib[idx] = obj;
    else charLib.push(obj);
    saveCharLib();
    close();
    renderCharLib();
    
  };
}

function addCharFromLib(id) {
  const c = charLib.find(x => x.id === id);
  if (!c) { alert('Personagem não encontrado na Biblioteca.'); return; }

  modal('Adicionar à batalha — ' + esc(c.name), `
    <div class="formstack">
      <div class="notice">Como deseja adicionar este personagem?</div>
      <button id="addRestoreAll">Restaurar tudo</button>
      <div class="tiny muted">HP e Mana no máximo, recargas e passivas reiniciadas, efeitos temporários removidos. Inventário e equipamentos preservados.</div>
      <button class="secondary" id="addKeepState">Manter estado atual</button>
      <div class="tiny muted">Entra exatamente como está salvo: HP, Mana, recargas, passivas, efeitos, inventário e equipamentos.</div>
      <button class="secondary" id="cancelAddChar">Cancelar</button>
    </div>
  `);

  const doAdd = (restoreAll) => {
    const copy = unitFromStoredRecord(c, { restoreAll, linkField: 'fromCharLib', linkId: c.id });
    const same = state.units.filter(u => u.name === copy.name || u.name.startsWith(copy.name + ' #')).length;
    if (same > 0) copy.name = copy.name + ' #' + (same + 1);
    ensureBaseStats(copy);
    pushUndoSnapshot('Adicionar personagem da Biblioteca');
    state.units.push(copy);
    if (state.units.length === 1) state.active = 0;
    
    close();
    save();
    render();
  };

  $('#addRestoreAll').onclick = () => doAdd(true);
  $('#addKeepState').onclick = () => doAdd(false);
  $('#cancelAddChar').onclick = close;
}



let bestiary = [];
try {
  bestiary = JSON.parse(localStorage.getItem('m7bestiary') || '[]') || [];
  if (!Array.isArray(bestiary)) bestiary = [];
} catch (e) { bestiary = []; }
(function sanitizeLoadedBestiary50() {
  const L = bestiary;
  const bad = L.filter(c => !c || typeof c !== 'object' || Array.isArray(c));
  if (bad.length) { try { localStorage.setItem('ce_quarantine_bestiary_' + Date.now(), JSON.stringify(bad)); } catch (e) {} }
  bestiary = L.filter(c => c && typeof c === 'object' && !Array.isArray(c));
  bestiary.forEach(c => { if (!c.id) c.id = newId('bst'); });
})();

function saveBestiary() {
  try { return CEStore.write('m7bestiary', JSON.stringify(bestiary)); } catch (e) { return false; }
}

function renderBestiary() {
  const grid = $('#bestiaryGrid');
  if (!grid) return;
  const q = ($('#bestiarySearch')?.value || '').toLowerCase().trim();

  let list = bestiary.slice();
  if (q) list = list.filter(c => (c.name || '').toLowerCase().includes(q));

  if (!list.length) {
    grid.innerHTML = '<p class="small muted" style="grid-column:1/-1">Nenhuma criatura encontrada. Clique em "+ Nova criatura" para cadastrar.</p>';
    return;
  }

  grid.innerHTML = list.map(c => {
    const imgHtml = c.image
      ? `<img class="creature-img" src="${esc(c.image)}" alt="${esc(c.name)}" onerror="this.remove()">`
      : ''; 
    return `
      <div class="creature-card ${c.isBoss ? 'boss' : ''}" data-creature-id="${esc(c.id)}"${validColor(c.panelColor) ? ` data-pcolor="${esc(c.panelColor)}"` : ''}>
        ${c.isBoss ? '<span class="boss-badge">CHEFE</span>' : ''}
        ${imgHtml}
        <h3>${esc(c.name)}</h3>
        <div class="meta">${esc(c.category || '—')} · Nível ${c.level || 1}</div>
        <div class="stat">HP ${c.maxHp || 0} · Mana ${c.maxMana || 0}</div>
        <div class="actions">
          <button class="small-btn" data-bestiary-view="${esc(c.id)}">Ver</button>
          <button class="secondary small-btn" data-bestiary-edit="${esc(c.id)}">Editar</button>
          <button class="secondary small-btn" data-bestiary-inv="${esc(c.id)}">Inventário</button>
          <button class="secondary small-btn" data-bestiary-add="${esc(c.id)}" title="Adicionar cópia à batalha atual">+ Batalha</button>
          <button class="danger small-btn" data-bestiary-del="${esc(c.id)}">Excluir</button>
        </div>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('[data-bestiary-view]').forEach(b => b.onclick = () => openCreatureView(b.dataset.bestiaryView));
  grid.querySelectorAll('[data-bestiary-edit]').forEach(b => b.onclick = () => openCreatureEditor(b.dataset.bestiaryEdit));
  grid.querySelectorAll('[data-bestiary-add]').forEach(b => b.onclick = () => addCreatureToBattle(b.dataset.bestiaryAdd));
  grid.querySelectorAll('[data-bestiary-inv]').forEach(b => b.onclick = () => openStoredInventory('bestiary', b.dataset.bestiaryInv));
  grid.querySelectorAll('[data-bestiary-del]').forEach(b => b.onclick = () => {
    const id = b.dataset.bestiaryDel;
    const c = bestiary.find(x => x.id === id);
    if (!c || !confirm(`Excluir permanentemente "${c.name}" do Biblioteca de Inimigos?\n\nCópias já presentes em batalhas NÃO serão afetadas.`)) return;
    CEStore.allowEmpty.m7bestiary = true;
    bestiary = bestiary.filter(x => x.id !== id);
    saveBestiary();
    renderBestiary();
  });
}

function openCreatureView(id) {
  const c = bestiary.find(x => x.id === id);
  if (!c) return;
  const skillsHtml = (c.skills || []).map(s => `
    <div class="skill" style="margin-bottom:8px">
      <b>${esc(s.name)}</b> [${skillAttrBadge(s)}] · Pot ${s.power ?? 0} · Mana ${s.cost ?? 0} · CD ${s.cooldown ?? 0}
      ${s.description ? `<div class="small muted">${esc(s.description)}</div>` : ''}
      ${s.effectName ? `<div class="small">Efeito: <b>${esc(s.effectName)}</b> (${Math.max(1, s.effectTurns || 1)} turno${(s.effectTurns || 1) === 1 ? '' : 's'})${s.effectDesc ? ` — ${esc(s.effectDesc)}` : ''}</div>` : ''}
    </div>
  `).join('') || '<p class="small muted">Nenhuma habilidade.</p>';

  modal(`Ficha — ${esc(c.name)}`, `
    <div class="formstack">
      ${c.isBoss ? '<div class="notice">★ Esta criatura é marcada como CHEFE</div>' : ''}
      <div class="grid2">
        <div><span class="tiny">CATEGORIA</span><div>${esc(c.category)}</div></div>
        <div><span class="tiny">NÍVEL</span><div>${c.level || 1}</div></div>
      </div>
      <div class="grid3">
        <div class="stat">HP máx<br><b>${c.maxHp}</b></div>
        <div class="stat">Mana máx<br><b>${c.maxMana}</b></div>
        <div class="stat">Defesa<br><b>${c.def}</b></div>
      </div>
      <div class="grid3">
        <div class="stat">Força<br><b>${c.str}</b></div>
        <div class="stat">Magia<br><b>${c.magic}</b></div>
      </div>
      ${c.description ? `<div><span class="tiny">DESCRIÇÃO</span><p class="small">${esc(c.description)}</p></div>` : ''}
      ${c.lore ? `<div><span class="tiny">HISTÓRIA</span><p class="small">${esc(c.lore)}</p></div>` : ''}
      ${c.resistances ? `<div><span class="tiny">RESISTÊNCIAS</span><p class="small">${esc(c.resistances)}</p></div>` : ''}
      ${c.weaknesses ? `<div><span class="tiny">FRAQUEZAS</span><p class="small">${esc(c.weaknesses)}</p></div>` : ''}
      <div class="grid2">
        <div class="stat">XP ao derrotar<br><b>${Math.max(0, Number(c.rewardXp)||0)}</b></div>
        <div class="stat">Moedas ao derrotar<br><b>${Math.max(0, Number(c.rewardCoins)||0)}</b></div>
      </div>
      ${c.rewards ? `<div><span class="tiny">RECOMPENSAS (texto)</span><p class="small">${esc(c.rewards)}</p></div>` : ''}
      ${c.notes ? `<div><span class="tiny">OBSERVAÇÕES</span><p class="small">${esc(c.notes)}</p></div>` : ''}
      <h3>Habilidades</h3>
      ${skillsHtml}
      <div class="row" style="margin-top:12px">
        <button id="addThisToBattle">Adicionar à batalha</button>
        <button class="secondary" id="editThisCreature">Editar ficha</button>
        <button class="secondary" id="closeCreatureView">Fechar</button>
      </div>
    </div>
  `);
  $('#addThisToBattle').onclick = () => { close(); addCreatureToBattle(id); };
  $('#editThisCreature').onclick = () => { close(); openCreatureEditor(id); };
  $('#closeCreatureView').onclick = close;
}

function openCreatureEditor(id = null) {
  const isNew = !id;
  const c = isNew ? {
    id: 'creature-' + Date.now(),
    name: '',
    category: 'Monstros',
    isBoss: false,
    level: 1,
    maxHp: 60,
    maxMana: 50,
    str: 5,
    magic: 0,
    def: 2,
    description: '',
    lore: '',
    resistances: '',
    weaknesses: '',
    rewards: '',
    notes: '',
    image: '',
    skills: [],
    rewardXp: 0,
    rewardCoins: 0
  } : JSON.parse(JSON.stringify(bestiary.find(x => x.id === id) || {}));

  if (!c.id) c.id = 'creature-' + Date.now();

  const skills = c.skills || [];

  modal(isNew ? 'Nova criatura' : 'Editar criatura', `
    <form id="creatureForm" class="formstack">
      <label>Nome<input name="name" required value="${esc(c.name)}" placeholder="Ex.: Dragão das Sombras"></label>
      <div class="grid2">
        <label>Categoria
          <select name="category">
            <option ${c.category === 'Animais' ? 'selected' : ''}>Animais</option>
            <option ${c.category === 'Monstros' ? 'selected' : ''}>Monstros</option>
            <option ${c.category === 'Criaturas sobrenaturais' ? 'selected' : ''}>Criaturas sobrenaturais</option>
            <option ${c.category === 'NPCs' ? 'selected' : ''}>NPCs</option>
          </select>
        </label>
        <label>Nível<input name="level" type="number" min="1" value="${c.level || 1}"></label>
      </div>
      <div class="grid2">
        <label>XP ao derrotar<input name="rewardXp" type="number" min="0" step="1" value="${Math.max(0, Number(c.rewardXp)||0)}"></label>
        <label>Moedas ao derrotar<input name="rewardCoins" type="number" min="0" step="1" value="${Math.max(0, Number(c.rewardCoins)||0)}"></label>
      </div>
      <p class="tiny muted">Esses valores vão com o inimigo para a batalha. Ainda podem ser alterados durante o combate.</p>
      <label class="check-label"><input name="isBoss" type="checkbox" ${c.isBoss ? 'checked' : ''}> É chefe?</label>
      <div style="margin:8px 0">
        <div class="tiny" style="margin-bottom:6px">IMAGEM DA CRIATURA</div>
        <div id="creatureImagePreview" style="margin-bottom:8px;min-height:80px;display:flex;align-items:center;justify-content:center;background:var(--panel2);border-radius:10px;border:1px solid var(--line);overflow:hidden">
          ${c.image ? `<img src="${esc(c.image)}" alt="Prévia" style="max-width:100%;max-height:160px;object-fit:contain">` : '<span class="muted small">Nenhuma imagem selecionada</span>'}
        </div>
        <div class="row" style="flex-wrap:wrap;gap:6px">
          <button type="button" class="secondary small-btn" id="selectCreatureImageBtn">📷 Selecionar imagem</button>
          <button type="button" class="secondary small-btn" id="removeCreatureImageBtn" style="${c.image ? '' : 'display:none'}">Remover imagem</button>
        </div>
        <input type="file" id="creatureImageFile" accept="image/*" style="display:none">
        <input type="hidden" name="image" id="creatureImageData" value="${esc(c.image || '')}">
        <p class="tiny muted" style="margin-top:4px">Escolha uma foto da galeria. A imagem será comprimida e salva junto com a ficha.</p>
      </div>
      <div class="grid2">
        <label>HP máximo<input name="maxHp" type="number" min="1" value="${c.maxHp || 60}"></label>
        <label>Mana máxima<input name="maxMana" type="number" min="0" value="${c.maxMana || 50}"></label>
      </div>
      <div class="grid3">
        <label>Força<input name="str" type="number" value="${c.str || 0}"></label>
        <label>Magia<input name="magic" type="number" value="${c.magic || 0}"></label>
        <label>Defesa<input name="def" type="number" value="${c.def || 0}"></label>
      </div>
      <label>Descrição<textarea name="description">${esc(c.description || '')}</textarea></label>
      <label>História / Lore<textarea name="lore">${esc(c.lore || '')}</textarea></label>
      <label>Resistências<textarea name="resistances">${esc(c.resistances || '')}</textarea></label>
      <label>Fraquezas<textarea name="weaknesses">${esc(c.weaknesses || '')}</textarea></label>
      <label>Recompensas<textarea name="rewards" placeholder="XP, ouro, itens...">${esc(c.rewards || '')}</textarea></label>
      <label>Observações<textarea name="notes">${esc(c.notes || '')}</textarea></label>

      <div class="row between" style="margin-top:10px">
        <h3 style="margin:0">Habilidades</h3>
        <button type="button" class="secondary small-btn" id="addCreatureSkill">+ Habilidade</button>
      </div>
      <div id="creatureSkillList">${skills.map((s, i) => skillEditor(s, i)).join('')}</div>

      <div class="row" style="margin-top:14px">
        <button type="submit">Salvar no Biblioteca de Inimigos</button>
        <button type="button" class="secondary" id="cancelCreature">Cancelar</button>
      </div>
    </form>
  `);

  $('#addCreatureSkill').onclick = () => {
    const list = $('#creatureSkillList');
    const i = list.querySelectorAll('.skill').length;
    list.insertAdjacentHTML('beforeend', skillEditor({ name: '', power: 5, cost: 0, cooldown: 0, useStr: true, useMagic: false, description: '' }, i));
  };

  $('#cancelCreature').onclick = close;

  // Image from gallery handling
  let currentImageData = c.image || '';
  const previewEl = $('#creatureImagePreview');
  const hiddenInput = $('#creatureImageData');
  const removeBtn = $('#removeCreatureImageBtn');

  const updatePreview = (dataUrl) => {
    currentImageData = dataUrl || '';
    if (hiddenInput) hiddenInput.value = currentImageData;
    if (previewEl) {
      if (currentImageData) {
        previewEl.innerHTML = `<img src="${currentImageData}" alt="Prévia" style="max-width:100%;max-height:160px;object-fit:contain">`;
        if (removeBtn) removeBtn.style.display = '';
      } else {
        previewEl.innerHTML = '<span class="muted small">Nenhuma imagem selecionada</span>';
        if (removeBtn) removeBtn.style.display = 'none';
      }
    }
  };

  const compressImage = (file, maxWidth = 400, quality = 0.7) => {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('Arquivo inválido'));
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          try {
            let w = img.width;
            let h = img.height;
            if (w > maxWidth) {
              h = Math.round(h * (maxWidth / w));
              w = maxWidth;
            }
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, w, h);
            const dataUrl = canvas.toDataURL('image/jpeg', quality);
            // Limit size roughly (~150KB)
            if (dataUrl.length > 200000 && quality > 0.4) {
              resolve(canvas.toDataURL('image/jpeg', 0.45));
            } else {
              resolve(dataUrl);
            }
          } catch (err) {
            reject(err);
          }
        };
        img.onerror = () => reject(new Error('Não foi possível ler a imagem'));
        img.src = ev.target.result;
      };
      reader.onerror = () => reject(new Error('Erro ao ler o arquivo'));
      reader.readAsDataURL(file);
    });
  };

  if ($('#selectCreatureImageBtn')) {
    $('#selectCreatureImageBtn').onclick = () => {
      const fileInput = $('#creatureImageFile');
      if (fileInput) fileInput.click();
    };
  }
  if ($('#creatureImageFile')) {
    $('#creatureImageFile').onchange = async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const dataUrl = await compressImage(file);
        updatePreview(dataUrl);
      } catch (err) {
        alert('Não foi possível carregar a imagem. Tente outra foto.');
        console.warn(err);
      }
      e.target.value = '';
    };
  }
  if (removeBtn) {
    removeBtn.onclick = () => updatePreview('');
  }

  $('#creatureForm').onsubmit = e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const obj = {
      id: c.id,
      name: (fd.get('name') || '').trim(),
      category: fd.get('category') || 'Monstros',
      isBoss: !!e.target.querySelector('[name=isBoss]')?.checked,
      level: Number(fd.get('level')) || 1,
      rewardXp: Math.max(0, Math.floor(Number(fd.get('rewardXp')) || 0)),
      rewardCoins: Math.max(0, Math.floor(Number(fd.get('rewardCoins')) || 0)),
      xp: Math.max(0, Number(fd.get('xp')) || 0),
      coins: Math.max(0, Number(fd.get('coins')) || 0),
      points: Math.max(0, Math.floor(Number(fd.get('points')) || 0)),
      maxHp: Number(fd.get('maxHp')) || 60,
      maxMana: Number(fd.get('maxMana')) || 0,
      str: Number(fd.get('str')) || 0,
      magic: Number(fd.get('magic')) || 0,
      def: Number(fd.get('def')) || 0,
      description: (fd.get('description') || '').trim(),
      lore: (fd.get('lore') || '').trim(),
      resistances: (fd.get('resistances') || '').trim(),
      weaknesses: (fd.get('weaknesses') || '').trim(),
      rewards: (fd.get('rewards') || '').trim(),
      notes: (fd.get('notes') || '').trim(),
      image: (document.getElementById('creatureImageData')?.value || currentImageData || '').trim(),
      skills: []
    };
    if (!obj.name) { alert('Informe o nome.'); return; }

    document.querySelectorAll('#creatureSkillList .skill').forEach(skEl => {
      const get = k => skEl.querySelector(`[data-s="${k}"]`);
      const name = (get('name')?.value || '').trim();
      if (!name) return;
      const origSk = (skEl.dataset.sorig !== undefined && Array.isArray(c.skills) && c.skills[+skEl.dataset.sorig]) || {};
      obj.skills.push({
        ...deepClone(origSk), // Atualização 54: preserva campos que o formulário não edita (ex.: ressuscitar, efeitos)
        name,
        description: get('description')?.value || '',
        power: Number(get('power')?.value) || 0,
        cost: Number(get('cost')?.value) || 0,
        cooldown: Number(get('cooldown')?.value) || 0,
        useStr: !!get('useStr')?.checked,
        useMagic: !!get('useMagic')?.checked,
        aoeEnemies: !!get('aoeEnemies')?.checked,
        recoverHp: !!get('recoverHp')?.checked,
        recoverMana: !!get('recoverMana')?.checked,
        ignoreDefense: !!get('ignoreDefense')?.checked,
        ignoreDefenseMode: (get('ignoreDefenseMode')?.value === 'fixed') ? 'fixed' : 'all',
        ignoreDefenseValue: Math.max(0, Math.floor(Number(get('ignoreDefenseValue')?.value) || 0)),
        canAttr: !!get('canAttr')?.checked,
        allowedAttrs: [get('allowStr')?.checked?'str':null, get('allowMagic')?.checked?'magic':null, get('allowDef')?.checked?'def':null].filter(Boolean),
        effectTargetMode: get('effectTargetMode')?.value === 'individual' ? 'individual' : 'single',
        drainMana: !!get('drainMana')?.checked,
        canDrainMana: !!get('drainMana')?.checked,
        effectName: (get('effectName')?.value || '').trim(),
        effectDesc: (get('effectDesc')?.value || '').trim(),
        effectTurns: Math.max(1, Math.floor(Number(get('effectTurns')?.value) || 1)),
        cooldownLeft: 0
      });
    });

    Object.keys(c).forEach(k => { if (!(k in obj)) obj[k] = c[k]; });
    const idx = bestiary.findIndex(x => x.id === obj.id);
    if (idx >= 0) bestiary[idx] = obj;
    else bestiary.push(obj);
    saveBestiary();
    close();
    renderBestiary();
    
  };
}

function addCreatureToBattle(id) {
  const c = bestiary.find(x => x.id === id);
  if (!c) { alert('Criatura não encontrada no Biblioteca de Inimigos.'); return; }

  modal('Adicionar à batalha — ' + esc(c.name), `
    <div class="formstack">
      <div class="notice">Como deseja adicionar esta criatura?</div>
      <button id="addRestoreAllMon">Restaurar tudo</button>
      <div class="tiny muted">HP e Mana no máximo, recargas e passivas reiniciadas, efeitos temporários removidos.</div>
      <button class="secondary" id="addKeepStateMon">Manter estado atual</button>
      <div class="tiny muted">Entra exatamente como está salvo no Biblioteca de Inimigos.</div>
      <button class="secondary" id="cancelAddMon">Cancelar</button>
    </div>
  `);

  const doAdd = (restoreAll) => {
    const copy = unitFromStoredRecord(c, { restoreAll, linkField: 'fromBestiary', linkId: c.id });
    copy.kind = 'Monstro';
    const sameNameCount = state.units.filter(u => u.name === copy.name || u.name.startsWith(copy.name + ' #')).length;
    if (sameNameCount > 0) copy.name = `${copy.name} #${sameNameCount + 1}`;
    ensureBaseStats(copy);
    pushUndoSnapshot('Adicionar criatura do Biblioteca de Inimigos');
    state.units.push(copy);
    if (state.units.length === 1) state.active = 0;
    
    close();
    save();
    render();
  };

  $('#addRestoreAllMon').onclick = () => doAdd(true);
  $('#addKeepStateMon').onclick = () => doAdd(false);
  $('#cancelAddMon').onclick = close;
}



// ==========================================
// ATUALIZAÇÃO 23 — imagens de personagens e cores por participante
// ==========================================
function compressImageFile(file, maxWidth = 400, quality = 0.7) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) { reject(new Error('Arquivo inválido')); return; }
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        try {
          let w = img.width, h = img.height;
          if (w > maxWidth) { h = Math.round(h * (maxWidth / w)); w = maxWidth; }
          const canvas = document.createElement('canvas');
          canvas.width = w; canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve(dataUrl.length > 200000 && quality > 0.4 ? canvas.toDataURL('image/jpeg', 0.45) : dataUrl);
        } catch (err) { reject(err); }
      };
      img.onerror = () => reject(new Error('Não foi possível ler a imagem'));
      img.src = ev.target.result;
    };
    reader.onerror = () => reject(new Error('Erro ao ler o arquivo'));
    reader.readAsDataURL(file);
  });
}
function imagePickerHtml(p, image) {
  return `<div style="margin:8px 0">
    <div class="tiny" style="margin-bottom:6px">IMAGEM DO PERSONAGEM</div>
    <div id="${p}ImagePreview" style="margin-bottom:8px;min-height:80px;display:flex;align-items:center;justify-content:center;background:var(--panel2);border-radius:10px;border:1px solid var(--line);overflow:hidden">
      ${image ? `<img src="${esc(image)}" alt="Prévia" style="max-width:100%;max-height:160px;object-fit:contain">` : '<span class="muted small">Nenhuma imagem selecionada</span>'}
    </div>
    <div class="row" style="flex-wrap:wrap;gap:6px">
      <button type="button" class="secondary small-btn" id="${p}SelectImageBtn">📷 ${image ? 'Alterar imagem' : 'Selecionar imagem'}</button>
      <button type="button" class="secondary small-btn" id="${p}RemoveImageBtn" style="${image ? '' : 'display:none'}">Remover imagem</button>
    </div>
    <input type="file" id="${p}ImageFile" accept="image/*" style="display:none">
    <p class="tiny muted" style="margin-top:4px">Escolha uma foto da galeria. A imagem será comprimida e salva junto com a ficha.</p>
  </div>`;
}
// Retorna um getter do valor atual da imagem
function wireImagePicker(p, initial) {
  let cur = initial || '';
  const prev = document.getElementById(p + 'ImagePreview');
  const rm = document.getElementById(p + 'RemoveImageBtn');
  const sel = document.getElementById(p + 'SelectImageBtn');
  const file = document.getElementById(p + 'ImageFile');
  const upd = d => {
    cur = d || '';
    if (prev) prev.innerHTML = cur ? `<img src="${cur}" alt="Prévia" style="max-width:100%;max-height:160px;object-fit:contain">` : '<span class="muted small">Nenhuma imagem selecionada</span>';
    if (rm) rm.style.display = cur ? '' : 'none';
    if (sel) sel.textContent = cur ? '📷 Alterar imagem' : '📷 Selecionar imagem';
  };
  if (sel) sel.onclick = () => file && file.click();
  if (file) file.onchange = async e => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    try { upd(await compressImageFile(f)); }
    catch (err) { alert('Não foi possível carregar a imagem. Tente outra foto.'); console.warn(err); }
    e.target.value = '';
  };
  if (rm) rm.onclick = () => upd('');
  return () => cur;
}
// Cores = temas existentes (lidas do próprio seletor de temas)
function themeColorChoices() {
  return [...document.querySelectorAll('#themeSelect option')].map(o => [o.value, o.textContent]);
}
function validColor(v) { return !!v && themeColorChoices().some(c => c[0] === v); }
function colorSelectHtml(id, value, kind) {
  return `<select id="${id}" data-swatch="${id}Sw"><option value="">Seguir tema atual</option>${themeColorChoices().map(([v, l]) => `<option value="${esc(v)}" ${value === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
}
function wireColorSwatch(id, kind) {
  const el = document.getElementById(id), sw = document.getElementById(id + 'Sw');
  if (!el || !sw) return;
  const f = () => {
    sw.removeAttribute('data-pcolor'); sw.removeAttribute('data-bcolor');
    if (el.value) sw.setAttribute(kind === 'badge' ? 'data-bcolor' : 'data-pcolor', el.value);
  };
  el.onchange = f; f();
}

// Wire bestiary UI
if ($('#addCreatureBtn')) $('#addCreatureBtn').onclick = () => openCreatureEditor();
if ($('#openBestiaryBtn')) $('#openBestiaryBtn').onclick = () => {
  const panel = $('#bestiaryPanel');
  if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
if ($('#bestiarySearch')) $('#bestiarySearch').oninput = renderBestiary;

// Wire character library
if ($('#addCharLibBtn')) $('#addCharLibBtn').onclick = () => openCharLibEditor();
if ($('#importCharLibBtn')) $('#importCharLibBtn').onclick = () => document.getElementById('importCharFile')?.click();
$('#recoverCharsBtn').onclick = () => openRecoveryDialog();
if ($('#importCharFile')) $('#importCharFile').onchange = (e) => {
  const f = e.target.files && e.target.files[0];
  e.target.value = '';
  if (f) importCharSheetFromFile(f);
};
if ($('#openCharLibBtn')) $('#openCharLibBtn').onclick = () => {
  const panel = $('#charLibPanel');
  if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
if ($('#addFromLibBtn')) $('#addFromLibBtn').onclick = () => {
  if (!charLib.length) {
    alert('A Biblioteca está vazia. Cadastre um personagem primeiro.');
    const panel = $('#charLibPanel');
    if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  // Quick pick list
  modal('Adicionar da Biblioteca', `
    <div class="formstack">
      <label>Personagem
        <select id="pickCharLib">
          ${charLib.map(c => `<option value="${esc(c.id)}">${esc(c.name)} (Nv.${c.level||1})</option>`).join('')}
        </select>
      </label>
      <button id="confirmPickChar">Continuar</button>
      <button class="secondary" id="cancelPickChar">Cancelar</button>
    </div>
  `);
  $('#cancelPickChar').onclick = close;
  $('#confirmPickChar').onclick = () => {
    const id = $('#pickCharLib').value;
    close();
    addCharFromLib(id);
  };
};
if ($('#charLibSearch')) {
  $('#charLibSearch').oninput = renderCharLib;
}


// ==========================================
// ROLADOR VIRTUAL DE DADOS
// ==========================================
// (Atualização 15: removida a linha que apagava a chave 'm7sfx' — ela descartava as configurações de som salvas a cada abertura.)

const diceTypes = [2,3,4,5,6,7,8,9,10,12,14,16,20,24,30,100];
(function initDice() {
  let selectedSides = 6;
  let rolling = false;
  const panel = document.getElementById('dicePanel');
  const face = document.getElementById('diceFace');
  const result = document.getElementById('diceResult');
  const choices = document.getElementById('diceChoices');
  const launcher = document.getElementById('diceLauncher');
  if (!panel || !face || !choices) return;

  const renderChoices = () => {
    choices.innerHTML = diceTypes.map(n =>
      `<button type="button" class="dice-choice ${n === selectedSides ? 'active' : ''}" data-sides="${n}">D${n}</button>`
    ).join('');
    choices.querySelectorAll('[data-sides]').forEach(b => b.onclick = () => {
      selectedSides = +b.dataset.sides;
      face.textContent = 'D' + selectedSides;
      result.textContent = 'Toque no dado para rolar D' + selectedSides;
      renderChoices();
    });
  };
  renderChoices();

  const roll = () => {
    if (rolling) return;
    rolling = true;
    face.classList.add('rolling');
    face.textContent = '…';
    result.textContent = 'Rolando…';
    try { playSfx('dice'); } catch (e) {}
    const steps = 8 + Math.floor(Math.random() * 6);
    let i = 0;
    const tick = () => {
      const preview = selectedSides === 100
        ? Math.floor(Math.random() * 100)
        : (1 + Math.floor(Math.random() * selectedSides));
      face.textContent = String(preview === 0 && selectedSides === 100 ? '00' : preview);
      i++;
      if (i < steps) setTimeout(tick, 70);
      else {
        face.classList.remove('rolling');
        let final;
        if (selectedSides === 100) {
          final = Math.floor(Math.random() * 100);
          face.textContent = final === 0 ? '00' : String(final);
          result.textContent = 'Resultado: ' + (final === 0 ? '100' : final) + ' (D100)';
          try {
            if (final === 0) playSfx('diceCrit');
            else if (final === 1) playSfx('diceFail');
            else playSfx('diceDone');
          } catch (e) {}
        } else {
          final = 1 + Math.floor(Math.random() * selectedSides);
          face.textContent = String(final);
          result.textContent = 'Resultado: ' + final + ' (D' + selectedSides + ')';
          try {
            if (final >= selectedSides) playSfx('diceCrit');
            else if (final <= 1) playSfx('diceFail');
            else playSfx('diceDone');
          } catch (e) {}
        }
        rolling = false;
      }
    };
    setTimeout(tick, 80);
  };
  face.addEventListener('click', roll);
  document.getElementById('rollDiceBtn')?.addEventListener('click', roll);
  face.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); roll(); } });
  launcher?.addEventListener('click', () => {
    panel.classList.toggle('open');
    if (panel.classList.contains('open')) { try { bringPanelToFront(panel); } catch (e) {} }
  });
  document.getElementById('diceClose')?.addEventListener('click', () => panel.classList.remove('open'));
})();

// Renderização inicial (restaurada: a v22 abria com participantes, Biblioteca e Biblioteca de Inimigos em branco até a primeira ação)

// ========== ATUALIZAÇÃO 16 — SISTEMA DE LOJA ==========
const SHOP_KEY = 'm7shop';
const SHOP_CATS = ['Armas','Armaduras','Poções','Acessórios','Itens mágicos','Materiais'];
const SHOP_INTERVALS = [
  { label: '15 minutos', ms: 15*60*1000 },
  { label: '30 minutos', ms: 30*60*1000 },
  { label: '45 minutos', ms: 45*60*1000 },
  { label: '1 hora', ms: 60*60*1000 },
  { label: '2 horas', ms: 2*60*60*1000 },
  { label: '6 horas', ms: 6*60*60*1000 },
  { label: '12 horas', ms: 12*60*60*1000 },
  { label: '24 horas', ms: 24*60*60*1000 }
];

function defaultShopCatalog() {
  return [
    { id: 'shop-sword-iron', name: 'Espada de Ferro', category: 'Armas', price: 50, desc: 'Uma espada simples e resistente.', kind: 'normal', slot: 'weapon1', bonus: { str: 5, magic: 0, def: 0 }, hp: 0, mana: 0, special: '+5 Força ao equipar' },
    { id: 'shop-armor-reinf', name: 'Armadura Reforçada', category: 'Armaduras', price: 80, desc: 'Armadura que oferece proteção adicional.', kind: 'normal', slot: 'armor', bonus: { str: 0, magic: 0, def: 10 }, hp: 0, mana: 0, special: '+10 Defesa ao equipar' },
    { id: 'shop-potion-mana', name: 'Poção Mágica', category: 'Poções', price: 25, desc: 'Ajuda a recuperar energia mágica.', kind: 'consumable', slot: '', bonus: { str: 0, magic: 0, def: 0 }, hp: 0, mana: 20, special: 'Recupera 20 Mana ao usar' },
    { id: 'shop-potion-hp', name: 'Poção de Vida', category: 'Poções', price: 30, desc: 'Restaura vitalidade imediata.', kind: 'consumable', slot: '', bonus: { str: 0, magic: 0, def: 0 }, hp: 35, mana: 0, special: 'Recupera 35 HP ao usar' },
    { id: 'shop-ring-focus', name: 'Anel de Foco', category: 'Acessórios', price: 60, desc: 'Canaliza magia com mais precisão.', kind: 'normal', slot: 'acc1', bonus: { str: 0, magic: 8, def: 0 }, hp: 0, mana: 0, special: '+8 Magia ao equipar' },
    { id: 'shop-amulet', name: 'Amuleto Arcano', category: 'Itens mágicos', price: 90, desc: 'Resíduo de magia antiga preso em cristal.', kind: 'normal', slot: 'acc2', bonus: { str: 0, magic: 5, def: 3 }, hp: 0, mana: 0, special: '+5 Magia e +3 Defesa' },
    { id: 'shop-herb', name: 'Erva Medicinal', category: 'Materiais', price: 12, desc: 'Material comum para preparo de poções.', kind: 'normal', slot: '', bonus: { str: 0, magic: 0, def: 0 }, hp: 0, mana: 0, special: 'Material de craft (sem bônus direto)' },
    { id: 'shop-dagger', name: 'Adaga Rápida', category: 'Armas', price: 40, desc: 'Leve e ideal para ataques ágeis.', kind: 'normal', slot: 'weapon2', bonus: { str: 3, magic: 0, def: 1 }, hp: 0, mana: 0, special: '+3 Força, +1 Defesa' },
    { id: 'shop-cloak', name: 'Manto do Viajante', category: 'Armaduras', price: 45, desc: 'Proteção leve contra o frio e arranhões.', kind: 'normal', slot: 'armor', bonus: { str: 0, magic: 2, def: 4 }, hp: 0, mana: 0, special: '+2 Magia, +4 Defesa' },
    { id: 'shop-elixir', name: 'Elixir Menor', category: 'Poções', price: 55, desc: 'Recupera corpo e espírito.', kind: 'consumable', slot: '', bonus: { str: 0, magic: 0, def: 0 }, hp: 20, mana: 15, special: '+20 HP e +15 Mana' }
  ];
}

function loadShop() {
  let data = null;
  try { data = JSON.parse(localStorage.getItem(SHOP_KEY) || 'null'); } catch (e) { data = null; }
  if (!data || typeof data !== 'object') {
    data = {
      catalog: defaultShopCatalog(),
      availableIds: [],
      intervalMs: 45 * 60 * 1000,
      nextRefreshAt: Date.now() + 45 * 60 * 1000,
      slotCount: 6
    };
  }
  if (!Array.isArray(data.catalog) || !data.catalog.length) data.catalog = defaultShopCatalog();
  data.intervalMs = Math.max(60 * 1000, Number(data.intervalMs) || 45 * 60 * 1000);
  data.slotCount = Math.max(1, Math.min(24, Math.floor(Number(data.slotCount) || 6)));
  data.nextRefreshAt = Number(data.nextRefreshAt) || (Date.now() + data.intervalMs);
  if (!Array.isArray(data.availableIds)) data.availableIds = [];
  data.catalog = data.catalog.map(normalizeShopProduct);
  return data;
}
function saveShop() {
  try { localStorage.setItem(SHOP_KEY, JSON.stringify(shopState)); } catch (e) { console.warn('Loja: falha ao salvar', e); }
}
function normalizeShopProduct(p) {
  if (!p || typeof p !== 'object') p = {};
  const bonus = {
    str: Number(p.bonus?.str) || 0,
    magic: Number(p.bonus?.magic) || 0,
    def: Number(p.bonus?.def) || 0
  };
  let effects = Array.isArray(p.effects) ? p.effects.map(e => ({
    type: String(e.type || 'special'),
    stat: ['str','magic','def'].includes(e.stat) ? e.stat : '',
    op: e.op === 'sub' ? 'sub' : 'add',
    value: Number(e.value) || 0,
    text: String(e.text || '')
  })).filter(e => e.type) : [];
  // Compat: gerar efeitos a partir de bonus/hp/mana legados se lista vazia
  if (!effects.length) {
    if (bonus.str) effects.push({ type: 'attr', stat: 'str', op: bonus.str < 0 ? 'sub' : 'add', value: Math.abs(bonus.str), text: '' });
    if (bonus.magic) effects.push({ type: 'attr', stat: 'magic', op: bonus.magic < 0 ? 'sub' : 'add', value: Math.abs(bonus.magic), text: '' });
    if (bonus.def) effects.push({ type: 'attr', stat: 'def', op: bonus.def < 0 ? 'sub' : 'add', value: Math.abs(bonus.def), text: '' });
    if (Number(p.hp) > 0) effects.push({ type: 'healHp', stat: '', op: 'add', value: Math.floor(Number(p.hp)||0), text: '' });
    if (Number(p.mana) > 0) effects.push({ type: 'healMana', stat: '', op: 'add', value: Math.floor(Number(p.mana)||0), text: '' });
    if (p.special) effects.push({ type: 'special', stat: '', op: 'add', value: 0, text: String(p.special) });
  }
  // Sincroniza bonus/hp/mana a partir dos efeitos (para inventário/equip)
  let hp = 0, mana = 0;
  const b = { str: 0, magic: 0, def: 0 };
  effects.forEach(e => {
    if (e.type === 'attr' && e.stat) b[e.stat] += (e.op === 'sub' ? -1 : 1) * Math.abs(Number(e.value)||0);
    if (e.type === 'healHp') hp += Math.max(0, Math.floor(Number(e.value)||0));
    if (e.type === 'healMana') mana += Math.max(0, Math.floor(Number(e.value)||0));
  });
  const specialParts = effects.filter(e => e.type === 'special' && e.text).map(e => e.text);
  if (effects.some(e => e.type === 'maxHp')) specialParts.push('Aumenta HP máximo (descritivo)');
  if (effects.some(e => e.type === 'maxMana')) specialParts.push('Aumenta Mana máxima (descritivo)');
  return {
    id: p.id || newId('shop'),
    name: String(p.name || 'Item'),
    category: String(p.category || 'Materiais').trim() || 'Materiais',
    rarity: itemRarityLabel(p.rarity),
    price: Math.max(0, Math.floor(Number(p.price) || 0)),
    desc: String(p.desc || ''),
    kind: p.kind === 'consumable' ? 'consumable' : 'normal',
    slot: String(p.slot || ''),
    image: String(p.image || ''),
    bonus: b,
    hp, mana,
    effects,
    special: specialParts.join(' · ') || String(p.special || ''),
    custom: p.custom !== false,
    inRotation: p.inRotation !== false,
    turnFx: (typeof itemTurnFx === 'function') ? itemTurnFx(p) : (p.turnFx || {}),
    ignoreDefOn: !!p.ignoreDefOn,
    ignoreDefMode: p.ignoreDefMode === 'fixed' ? 'fixed' : 'all',
    ignoreDefValue: Math.max(0, Math.floor(Number(p.ignoreDefValue)||0)),
    dmgOn: !!p.dmgOn,
    dmg: Math.max(0, Math.floor(Number(p.dmg)||0))
  };
}
function shopAllCategories() {
  const set = new Set(SHOP_CATS);
  (shopState.catalog || []).forEach(p => { if (p.category) set.add(p.category); });
  return [...set];
}
function shopEffectRowHtml(e = {}) {
  const type = e.type || 'attr';
  return `<div class="shop-fx-row skill" style="margin-bottom:6px;padding:8px">
    <div class="row" style="gap:6px;flex-wrap:wrap;align-items:end">
      <label style="flex:1;min-width:120px">Tipo
        <select class="sfxType">
          <option value="attr" ${type==='attr'?'selected':''}>Modificar atributo</option>
          <option value="healHp" ${type==='healHp'?'selected':''}>Recuperar HP</option>
          <option value="healMana" ${type==='healMana'?'selected':''}>Recuperar Mana</option>
          <option value="maxHp" ${type==='maxHp'?'selected':''}>Aumentar HP máx. (descritivo)</option>
          <option value="maxMana" ${type==='maxMana'?'selected':''}>Aumentar Mana máx. (descritivo)</option>
          <option value="special" ${type==='special'?'selected':''}>Efeito especial (texto)</option>
        </select>
      </label>
      <label class="sfxAttrWrap" style="min-width:100px;${type==='attr'?'':'display:none'}">Atributo
        <select class="sfxStat">
          <option value="str" ${e.stat==='str'?'selected':''}>Força</option>
          <option value="magic" ${e.stat==='magic'?'selected':''}>Magia</option>
          <option value="def" ${e.stat==='def'?'selected':''}>Defesa</option>
        </select>
      </label>
      <label class="sfxOpWrap" style="min-width:100px;${type==='attr'?'':'display:none'}">Operação
        <select class="sfxOp"><option value="add" ${e.op!=='sub'?'selected':''}>Aumentar (+)</option><option value="sub" ${e.op==='sub'?'selected':''}>Diminuir (−)</option></select>
      </label>
      <label class="sfxValWrap" style="width:90px;${type==='special'?'display:none':''}">Valor<input class="sfxVal" type="number" step="1" value="${Number(e.value)||0}"></label>
      <label class="sfxTextWrap" style="flex:2;min-width:140px;${type==='special'?'':'display:none'}">Texto<input class="sfxText" value="${esc(e.text||'')}" placeholder="Descrição do efeito"></label>
      <button type="button" class="danger small-btn sfxRemove">×</button>
    </div>
  </div>`;
}
function wireShopEffectRows(root) {
  const box = root.querySelector('#spEffectsList');
  if (!box) return;
  const refreshRow = (row) => {
    const type = row.querySelector('.sfxType')?.value;
    row.querySelector('.sfxAttrWrap').style.display = type === 'attr' ? '' : 'none';
    row.querySelector('.sfxOpWrap').style.display = type === 'attr' ? '' : 'none';
    row.querySelector('.sfxValWrap').style.display = type === 'special' ? 'none' : '';
    row.querySelector('.sfxTextWrap').style.display = type === 'special' ? '' : 'none';
  };
  box.querySelectorAll('.shop-fx-row').forEach(row => {
    row.querySelector('.sfxType').onchange = () => refreshRow(row);
    refreshRow(row);
  });
  box.onclick = (ev) => {
    if (ev.target.classList.contains('sfxRemove')) {
      const rows = box.querySelectorAll('.shop-fx-row');
      if (rows.length <= 1) { alert('Mantenha ao menos uma linha ou limpe os valores.'); return; }
      ev.target.closest('.shop-fx-row').remove();
    }
  };
}
function collectShopEffects(root) {
  return [...root.querySelectorAll('.shop-fx-row')].map(row => ({
    type: row.querySelector('.sfxType').value,
    stat: row.querySelector('.sfxStat')?.value || '',
    op: row.querySelector('.sfxOp')?.value === 'sub' ? 'sub' : 'add',
    value: Number(row.querySelector('.sfxVal')?.value) || 0,
    text: (row.querySelector('.sfxText')?.value || '').trim()
  })).filter(e => {
    if (e.type === 'special') return !!e.text;
    if (e.type === 'attr') return e.value !== 0;
    return e.value !== 0 || e.type === 'maxHp' || e.type === 'maxMana';
  });
}
let shopState = loadShop();
let shopTimerHandle = null;
let shopBuyLock = false;

function shopProductById(id) {
  return shopState.catalog.find(p => p.id === id) || null;
}

function refreshShopAvailable(preferDifferent) {
  const catalog = shopState.catalog.filter(p => p && p.inRotation !== false);
  const fallback = shopState.catalog.slice();
  const source = catalog.length ? catalog : fallback;
  if (!source.length) { shopState.availableIds = []; return; }
  const n = Math.min(shopState.slotCount, source.length);
  let pool = source.map(p => p.id);
  if (preferDifferent && shopState.availableIds.length) {
    const prev = new Set(shopState.availableIds);
    const others = pool.filter(id => !prev.has(id));
    if (others.length >= n) pool = others;
  }
  // shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  shopState.availableIds = pool.slice(0, n);
  shopState.nextRefreshAt = Date.now() + shopState.intervalMs;
  saveShop();
}

function ensureShopStock() {
  const now = Date.now();
  if (!shopState.availableIds.length) {
    refreshShopAvailable(false);
    return;
  }
  // Catch up missed cycles without spinning forever
  let guard = 0;
  while (shopState.nextRefreshAt <= now && guard < 50) {
    refreshShopAvailable(true);
    guard++;
  }
  if (shopState.nextRefreshAt <= now) {
    shopState.nextRefreshAt = now + shopState.intervalMs;
    saveShop();
  }
}

function formatShopCountdown(ms) {
  const t = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  if (h > 0) return `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

function updateShopTimerUi() {
  ensureShopStock();
  const el = document.getElementById('shopTimerDisplay');
  const hint = document.getElementById('shopTimerHint');
  if (!el) return;
  const left = shopState.nextRefreshAt - Date.now();
  el.textContent = formatShopCountdown(left);
  if (hint) {
    const mins = Math.round(shopState.intervalMs / 60000);
    hint.textContent = `Intervalo: ${mins} min · ${shopState.availableIds.length} produtos em oferta`;
  }
  if (left <= 0) {
    renderShopAvailable();
  }
}

function startShopTimer() {
  if (shopTimerHandle) clearInterval(shopTimerHandle);
  updateShopTimerUi();
  shopTimerHandle = setInterval(updateShopTimerUi, 1000);
}

function shopBuyerUnits() {
  return state.units.filter(u => u && u.kind === 'Personagem');
}

function fillShopBuyerSelect() {
  const sel = document.getElementById('shopBuyerSelect');
  const coinsEl = document.getElementById('shopBuyerCoins');
  if (!sel) return;
  const buyers = shopBuyerUnits();
  const prev = sel.value;
  if (!buyers.length) {
    sel.innerHTML = '<option value="">Nenhum personagem na batalha</option>';
    if (coinsEl) coinsEl.textContent = 'Adicione um personagem à batalha para comprar.';
    return;
  }
  sel.innerHTML = buyers.map(u => {
    const idx = state.units.indexOf(u);
    return `<option value="${idx}">${esc(u.name)} — ${Math.max(0, Number(u.coins)||0)} moedas</option>`;
  }).join('');
  if (prev && [...sel.options].some(o => o.value === prev)) sel.value = prev;
  const sync = () => {
    const u = state.units[Number(sel.value)];
    if (coinsEl) coinsEl.textContent = u ? `Saldo: ${Math.max(0, Number(u.coins)||0)} moedas` : '';
  };
  sel.onchange = sync;
  sync();
}

function shopEffectsHtml(p) {
  p = normalizeShopProduct(p);
  const labels = { str: 'Força', magic: 'Magia', def: 'Defesa' };
  const lines = [];
  (p.effects || []).forEach(e => {
    if (e.type === 'attr' && e.stat) lines.push(`${labels[e.stat] || e.stat}: <b>${e.op === 'sub' ? '−' : '+'}${Math.abs(e.value)}</b>`);
    else if (e.type === 'healHp') lines.push(`Recupera <b>${e.value}</b> HP`);
    else if (e.type === 'healMana') lines.push(`Recupera <b>${e.value}</b> Mana`);
    else if (e.type === 'maxHp') lines.push(`Aumenta HP máximo em <b>${e.value}</b> (descritivo)`);
    else if (e.type === 'maxMana') lines.push(`Aumenta Mana máxima em <b>${e.value}</b> (descritivo)`);
    else if (e.type === 'special' && e.text) lines.push(esc(e.text));
  });
  if (!lines.length && p.special) lines.push(esc(p.special));
  if (!lines.length) return '<div class="tiny muted">Sem efeitos configurados.</div>';
  return `<ul style="margin:4px 0 0 16px;padding:0">${lines.map(l => `<li class="small">${l}</li>`).join('')}</ul>`;
}

function renderShopAvailable() {
  ensureShopStock();
  const grid = document.getElementById('shopAvailableGrid');
  if (!grid) return;
  fillShopBuyerSelect();
  updateShopTimerUi();
  const items = shopState.availableIds.map(shopProductById).filter(Boolean);
  if (!items.length) {
    grid.innerHTML = '<p class="small muted">Nenhum produto disponível. Abra o catálogo ou force uma renovação.</p>';
    return;
  }
  grid.innerHTML = items.map(p => `
    <div class="shop-card" data-shop-id="${esc(p.id)}">
      <div class="shop-cat">${esc(p.category)}</div>
      <h3>${esc(p.name)}</h3>
      ${p.image ? `<img src="${esc(p.image)}" alt="" style="max-width:100%;max-height:90px;object-fit:contain;border-radius:8px" onerror="this.remove()">` : ''}
      <div class="shop-price">${p.price} moedas</div>
      <div class="tiny"><b>Raridade:</b> ${esc(itemRarityLabel(p.rarity))}</div>
      <div class="small muted">${esc(p.desc || 'Sem descrição')}</div>
      <div class="tiny"><b>Efeitos:</b></div>
      ${shopEffectsHtml(p)}
      <div class="row" style="margin-top:auto;padding-top:8px">
        <button type="button" class="small-btn" data-shop-buy="${esc(p.id)}">Comprar</button>
        <button type="button" class="secondary small-btn" data-shop-detail="${esc(p.id)}">Detalhes</button>
      </div>
    </div>
  `).join('');
  grid.querySelectorAll('[data-shop-buy]').forEach(b => b.onclick = () => shopBuy(b.dataset.shopBuy));
  grid.querySelectorAll('[data-shop-detail]').forEach(b => b.onclick = () => shopShowDetail(b.dataset.shopDetail));
}

function shopShowDetail(id) {
  const p = shopProductById(id);
  if (!p) return;
  const np = normalizeShopProduct(p);
  modal(np.name, `<div class="formstack">
    <div class="notice"><b>${esc(np.category)}</b> · <span class="shop-price">${np.price} moedas</span><br><b>Raridade:</b> ${esc(itemRarityLabel(np.rarity))}</div>
    ${np.image ? `<img src="${esc(np.image)}" alt="" style="max-width:100%;max-height:160px;object-fit:contain;border-radius:10px" onerror="this.remove()">` : ''}
    <p>${esc(np.desc || 'Sem descrição')}</p>
    <h4 style="margin:8px 0 4px">Atributos e efeitos</h4>
    ${shopEffectsHtml(np)}
    <div class="tiny muted">Tipo: ${np.kind === 'consumable' ? 'Consumível' : 'Equipamento / item comum'}${np.slot ? ' · Espaço: ' + esc(np.slot) : ''}</div>
    <div class="row" style="margin-top:10px">
      <button type="button" id="shopDetailBuy">Comprar</button>
      <button type="button" class="secondary" id="shopDetailClose">Fechar</button>
    </div>
  </div>`);
  document.getElementById('shopDetailClose').onclick = close;
  document.getElementById('shopDetailBuy').onclick = () => { close(); shopBuy(np.id); };
}

function shopProductToInventoryItem(p) {
  const np = normalizeShopProduct(p);
  const effectLines = [];
  (np.effects || []).forEach(e => {
    if (e.type === 'special' && e.text) effectLines.push(e.text);
    if (e.type === 'maxHp') effectLines.push('HP máx. +' + e.value);
    if (e.type === 'maxMana') effectLines.push('Mana máx. +' + e.value);
  });
  const descExtra = effectLines.length ? ('\nEfeitos: ' + effectLines.join('; ')) : '';
  // Reconstruir turnFx a partir dos efeitos da loja + dados brutos do produto
  const turnFx = typeof itemTurnFx === 'function' ? itemTurnFx(p.turnFx ? p : {}) : {};
  if (p.turnFx && typeof p.turnFx === 'object') {
    ['regenHp','regenMana','drainHp','drainMana'].forEach(k => {
      if (p.turnFx[k]) turnFx[k] = { on: !!p.turnFx[k].on, val: Math.max(0, Math.floor(Number(p.turnFx[k].val)||0)) };
    });
  }
  // Mapear efeitos heal da loja para turnFx quando fizer sentido em equipamentos
  (np.effects || []).forEach(e => {
    
  });
  return {
    id: newId('item'),
    name: np.name,
    desc: (np.desc || '') + descExtra,
    category: np.category || 'Geral',
    rarity: itemRarityLabel(np.rarity),
    qty: 1,
    kind: np.kind === 'consumable' ? 'consumable' : 'normal',
    slot: np.slot || '',
    bonus: {
      str: Number((np.bonus&&np.bonus.str) != null ? np.bonus.str : (p.bonus&&p.bonus.str))||0,
      magic: Number((np.bonus&&np.bonus.magic) != null ? np.bonus.magic : (p.bonus&&p.bonus.magic))||0,
      def: Number((np.bonus&&np.bonus.def) != null ? np.bonus.def : (p.bonus&&p.bonus.def))||0
    },
    hp: Math.max(0, Number(np.hp != null ? np.hp : p.hp)||0),
    mana: Math.max(0, Number(np.mana != null ? np.mana : p.mana)||0),
    turnFx,
    ignoreDefOn: !!(np.ignoreDefOn || p.ignoreDefOn),
    ignoreDefMode: (np.ignoreDefMode === 'fixed' || p.ignoreDefMode === 'fixed') ? 'fixed' : 'all',
    ignoreDefValue: Math.max(0, Math.floor(Number(np.ignoreDefValue != null ? np.ignoreDefValue : p.ignoreDefValue)||0)),
    dmgOn: !!p.dmgOn,
    dmg: Math.max(0, Math.floor(Number(p.dmg)||0)),
    fromShop: np.id
  };
}

function shopBuy(productId) {
  if (shopBuyLock) return;
  const p = shopProductById(productId);
  if (!p) { alert('Produto não encontrado.'); return; }
  if (!shopState.availableIds.includes(productId)) { alert('Este produto não está mais disponível nesta oferta.'); return; }
  const sel = document.getElementById('shopBuyerSelect');
  const idx = sel ? Number(sel.value) : -1;
  const buyer = state.units[idx];
  if (!buyer || buyer.kind !== 'Personagem') {
    alert('Selecione um personagem da batalha para realizar a compra.');
    return;
  }
  ensureBaseStats(buyer);
  const price = Math.max(0, Math.floor(Number(p.price)||0));
  const coins = Math.max(0, Math.floor(Number(buyer.coins)||0));
  if (coins < price) {
    alert(`${buyer.name} não tem moedas suficientes.\nPrecisa de ${price}, possui ${coins} (faltam ${price - coins}).`);
    return;
  }
  if (!confirm(`Comprar "${p.name}" por ${price} moedas com ${buyer.name}?`)) return;
  shopBuyLock = true;
  try {
    pushUndoSnapshot(`Compra loja: ${p.name}`);
    buyer.coins = coins - price;
    if (!Array.isArray(buyer.inventory)) buyer.inventory = [];
    // Stack same name+category consumable/material
    const invItem = shopProductToInventoryItem(p);
    const stack = buyer.inventory.find(x => x.name === invItem.name && x.category === invItem.category && x.kind === invItem.kind && x.kind === 'consumable');
    if (stack) stack.qty = (Number(stack.qty)||0) + 1;
    else buyer.inventory.push(invItem);
    
    try { playSfx('confirm'); } catch (e) {}
    save();
    renderShopAvailable();
    alert(`Compra concluída!\n"${p.name}" foi para o inventário de ${buyer.name}.`);
  } catch (err) {
    console.error(err);
    alert('Não foi possível concluir a compra.');
  } finally {
    setTimeout(() => { shopBuyLock = false; }, 400);
  }
}


/** Abre/fecha overlays com slide sem travar a UI (Atualização 49). */
function animateOverlayOpen(ov, focusSelector) {
  if (!ov) return;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  ov.classList.remove('ce-ov-leave', 'ce-slide-back');
  ov.classList.add('ce-ov-animating');
  if (typeof setOverlayOpen === 'function') setOverlayOpen(ov, true, focusSelector);
  else { ov.classList.add('open'); ov.setAttribute('aria-hidden', 'false'); }
  if (!reduced) {
    ov.classList.add('ce-ov-enter');
    setTimeout(() => {
      ov.classList.remove('ce-ov-enter', 'ce-ov-animating');
    }, 320);
  } else {
    ov.classList.remove('ce-ov-animating');
  }
}
function animateOverlayClose(ov) {
  if (!ov) return;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    if (typeof setOverlayOpen === 'function') setOverlayOpen(ov, false);
    else { ov.classList.remove('open'); }
    return;
  }
  ov.classList.add('ce-ov-animating', 'ce-ov-leave');
  setTimeout(() => {
    if (typeof setOverlayOpen === 'function') setOverlayOpen(ov, false);
    else { ov.classList.remove('open'); }
    ov.classList.remove('ce-ov-animating', 'ce-ov-leave', 'ce-ov-enter');
  }, 230);
}

function openShop() {
  ensureShopStock();
  const ov = document.getElementById('shopOverlay');
  try { bringPanelToFront(ov); } catch(e) {}
  animateOverlayOpen(ov, null);
  renderShopAvailable();
  startShopTimer();
  try { playSfx('open'); } catch (e) {}
}
function closeShop() {
  const ov = document.getElementById('shopOverlay');
  animateOverlayClose(ov);
  try { playSfx('ui'); } catch (e) {}
}

function shopProductForm(editId) {
  const raw = editId ? (shopProductById(editId) || {}) : { custom: true, effects: [{ type: 'attr', stat: 'str', op: 'add', value: 0 }] };
  const p = normalizeShopProduct(raw);
  const isNew = !editId;
  const cats = shopAllCategories();
  const catOpts = cats.map(c => `<option value="${esc(c)}" ${p.category===c?'selected':''}>${esc(c)}</option>`).join('');
  const fxRows = (p.effects && p.effects.length ? p.effects : [{ type: 'attr', stat: 'str', op: 'add', value: 0 }]).map(shopEffectRowHtml).join('');
  modal(isNew ? 'Criar produto' : 'Editar produto', `<div class="formstack">
    <div class="notice">Configure nome, preço, categoria e quantos efeitos quiser. Itens de equipamento usam os bônus de Força/Magia/Defesa no inventário atual.</div>
    <label>Nome<input id="spName" value="${esc(p.name === 'Item' ? '' : p.name)}" required placeholder="Ex.: Espada Flamejante"></label>
    <label>Categoria
      <select id="spCat">${catOpts}<option value="__custom__">+ Nova categoria...</option></select>
    </label>
    <label id="spCatCustomWrap" style="display:none">Nova categoria<input id="spCatCustom" placeholder="Nome da categoria"></label>
    <label>Preço (moedas)<input id="spPrice" type="number" min="0" step="1" value="${p.price}"></label>
    <label>Raridade<select id="spRarity">${ITEM_RARITIES.map(x=>`<option value="${x}" ${itemRarityLabel(p.rarity)===x?'selected':''}>${x}</option>`).join('')}</select></label>
    <label>Descrição<textarea id="spDesc" rows="3">${esc(p.desc||'')}</textarea></label>
    <label>Tipo de produto
      <select id="spKind">
        <option value="normal" ${p.kind!=='consumable'?'selected':''}>Arma / armadura / acessório / material</option>
        <option value="consumable" ${p.kind==='consumable'?'selected':''}>Poção / consumível</option>
      </select>
    </label>
    <label>Espaço de equipamento (opcional)
      <select id="spSlot">
        <option value="" ${!p.slot?'selected':''}>Nenhum / material</option>
        <option value="weapon1" ${p.slot==='weapon1'?'selected':''}>Arma 1</option>
        <option value="weapon2" ${p.slot==='weapon2'?'selected':''}>Arma 2</option>
        <option value="armor" ${p.slot==='armor'?'selected':''}>Armadura</option>
        <option value="acc1" ${p.slot==='acc1'?'selected':''}>Acessório 1</option>
        <option value="acc2" ${p.slot==='acc2'?'selected':''}>Acessório 2</option>
        <option value="acc3" ${p.slot==='acc3'?'selected':''}>Acessório 3</option>
      </select>
    </label>
    <label>URL ou dados da imagem (opcional)<input id="spImage" value="${esc(p.image||'')}" placeholder="https://... ou deixe vazio"></label>
    <h4 style="margin:10px 0 4px">Bônus de atributos (equipamento)</h4>
    <div class="grid3">
      <label>Força<input id="spBonusStr" type="number" value="${Number((p.bonus&&p.bonus.str)||0)}"></label>
      <label>Magia<input id="spBonusMagic" type="number" value="${Number((p.bonus&&p.bonus.magic)||0)}"></label>
      <label>Defesa<input id="spBonusDef" type="number" value="${Number((p.bonus&&p.bonus.def)||0)}"></label>
    </div>
    <div class="grid2">
      <label>Cura HP (consumível)<input id="spHp" type="number" min="0" value="${Math.max(0,Number(p.hp)||0)}"></label>
      <label>Cura Mana (consumível)<input id="spMana" type="number" min="0" value="${Math.max(0,Number(p.mana)||0)}"></label>
    </div>
    <label class="check-label"><input type="checkbox" id="spIgnoreDefOn" ${p.ignoreDefOn?'checked':''}> Este equipamento ignora Defesa</label>
    <div class="grid2">
      <label>Modo ignorar Defesa
        <select id="spIgnoreDefMode">
          <option value="all" ${p.ignoreDefMode!=='fixed'?'selected':''}>Ignorar toda a Defesa</option>
          <option value="fixed" ${p.ignoreDefMode==='fixed'?'selected':''}>Ignorar valor fixo</option>
        </select>
      </label>
      <label>Valor fixo<input id="spIgnoreDefValue" type="number" min="0" value="${Math.max(0,Number(p.ignoreDefValue)||0)}"></label>
    </div>
    <h4 style="margin:10px 0 4px">Efeitos por turno (equipado)</h4>
    <div class="grid2">
      <label class="check-label"><input type="checkbox" id="spFxRegenHpOn" ${(p.turnFx&&p.turnFx.regenHp&&p.turnFx.regenHp.on)?'checked':''}> Regenerar HP / turno</label>
      <label>Valor<input id="spFxRegenHpVal" type="number" min="0" value="${Math.max(0,Number(p.turnFx&&p.turnFx.regenHp&&p.turnFx.regenHp.val)||0)}"></label>
      <label class="check-label"><input type="checkbox" id="spFxRegenManaOn" ${(p.turnFx&&p.turnFx.regenMana&&p.turnFx.regenMana.on)?'checked':''}> Regenerar Mana / turno</label>
      <label>Valor<input id="spFxRegenManaVal" type="number" min="0" value="${Math.max(0,Number(p.turnFx&&p.turnFx.regenMana&&p.turnFx.regenMana.val)||0)}"></label>
      <label class="check-label"><input type="checkbox" id="spFxDrainHpOn" ${(p.turnFx&&p.turnFx.drainHp&&p.turnFx.drainHp.on)?'checked':''}> Diminuir HP / turno</label>
      <label>Valor<input id="spFxDrainHpVal" type="number" min="0" value="${Math.max(0,Number(p.turnFx&&p.turnFx.drainHp&&p.turnFx.drainHp.val)||0)}"></label>
      <label class="check-label"><input type="checkbox" id="spFxDrainManaOn" ${(p.turnFx&&p.turnFx.drainMana&&p.turnFx.drainMana.on)?'checked':''}> Diminuir Mana / turno</label>
      <label>Valor<input id="spFxDrainManaVal" type="number" min="0" value="${Math.max(0,Number(p.turnFx&&p.turnFx.drainMana&&p.turnFx.drainMana.val)||0)}"></label>
    </div>
    <label class="check-label"><input type="checkbox" id="spInRotation" ${p.inRotation!==false?'checked':''}> Pode aparecer nas renovações da loja</label>
    <h4 style="margin:10px 0 4px">Efeitos do item (extras)</h4>
    <div id="spEffectsList">${fxRows}</div>
    <button type="button" class="secondary small-btn" id="spAddFx">+ Adicionar efeito</button>
    <div class="row" style="margin-top:12px">
      <button type="button" id="spSave">Salvar produto</button>
      <button type="button" class="secondary" id="spCancel">Cancelar</button>
    </div>
  </div>`);
  const body = document.getElementById('modalBody');
  const syncCat = () => { document.getElementById('spCatCustomWrap').style.display = document.getElementById('spCat').value === '__custom__' ? '' : 'none'; };
  document.getElementById('spCat').onchange = syncCat; syncCat();
  wireShopEffectRows(body);
  document.getElementById('spAddFx').onclick = () => {
    document.getElementById('spEffectsList').insertAdjacentHTML('beforeend', shopEffectRowHtml({ type: 'attr', stat: 'str', op: 'add', value: 0 }));
    wireShopEffectRows(body);
  };
  document.getElementById('spCancel').onclick = () => close();
  document.getElementById('spSave').onclick = () => {
    const name = document.getElementById('spName').value.trim();
    if (!name) { alert('Informe o nome do produto.'); return; }
    let category = document.getElementById('spCat').value;
    if (category === '__custom__') {
      category = document.getElementById('spCatCustom').value.trim();
      if (!category) { alert('Informe o nome da nova categoria.'); return; }
    }
    const effects = collectShopEffects(body);
    const obj = normalizeShopProduct({
      id: p.id || newId('shop'),
      name,
      category,
      rarity: itemRarityLabel(document.getElementById('spRarity').value),
      price: Number(document.getElementById('spPrice').value) || 0,
      desc: document.getElementById('spDesc').value.trim(),
      kind: document.getElementById('spKind').value,
      slot: document.getElementById('spSlot').value,
      image: document.getElementById('spImage').value.trim(),
      effects,
      inRotation: document.getElementById('spInRotation').checked,
      custom: true
    });
    const idx = shopState.catalog.findIndex(x => x.id === obj.id);
    if (idx >= 0) shopState.catalog[idx] = obj;
    else shopState.catalog.push(obj);
    // campos alinhados ao inventário
      try {
        const prod = shopState.catalog.find(x => x.id === (p && p.id)) || shopState.catalog[shopState.catalog.length-1];
        if (prod) {
          prod.bonus = {
            str: Number(document.getElementById('spBonusStr')?.value) || 0,
            magic: Number(document.getElementById('spBonusMagic')?.value) || 0,
            def: Number(document.getElementById('spBonusDef')?.value) || 0
          };
          prod.hp = Math.max(0, Number(document.getElementById('spHp')?.value) || 0);
          prod.mana = Math.max(0, Number(document.getElementById('spMana')?.value) || 0);
          prod.ignoreDefOn = !!document.getElementById('spIgnoreDefOn')?.checked;
          prod.ignoreDefMode = document.getElementById('spIgnoreDefMode')?.value === 'fixed' ? 'fixed' : 'all';
          prod.ignoreDefValue = Math.max(0, Math.floor(Number(document.getElementById('spIgnoreDefValue')?.value) || 0));
          prod.turnFx = {
            regenHp: { on: !!document.getElementById('spFxRegenHpOn')?.checked, val: Math.max(0, Math.floor(Number(document.getElementById('spFxRegenHpVal')?.value)||0)) },
            regenMana: { on: !!document.getElementById('spFxRegenManaOn')?.checked, val: Math.max(0, Math.floor(Number(document.getElementById('spFxRegenManaVal')?.value)||0)) },
            drainHp: { on: !!document.getElementById('spFxDrainHpOn')?.checked, val: Math.max(0, Math.floor(Number(document.getElementById('spFxDrainHpVal')?.value)||0)) },
            drainMana: { on: !!document.getElementById('spFxDrainManaOn')?.checked, val: Math.max(0, Math.floor(Number(document.getElementById('spFxDrainManaVal')?.value)||0)) }
          };
        }
      } catch (err) { console.warn(err); }
      saveShop();
    close();
    try { playSfx('confirm'); } catch (e) {}
    renderShopAvailable();
    // Reabrir catálogo se estava no fluxo de catálogo
    if (document.getElementById('shopOverlay')?.classList.contains('open')) {
      // stay on shop; user can open catalog
    }
    alert(isNew ? `Produto "${obj.name}" criado no catálogo.` : `Produto "${obj.name}" atualizado.`);
  };
}

function openShopCatalog() {
  const renderList = () => {
    const q = (document.getElementById('scSearch')?.value || '').toLowerCase().trim();
    const cat = document.getElementById('scFilterCat')?.value || '';
    let list = shopState.catalog.slice();
    if (q) list = list.filter(p => (p.name || '').toLowerCase().includes(q) || (p.desc || '').toLowerCase().includes(q));
    if (cat) list = list.filter(p => p.category === cat);
    const cats = shopAllCategories();
    const filterOpts = `<option value="">Todas as categorias</option>` + cats.map(c => `<option value="${esc(c)}" ${cat===c?'selected':''}>${esc(c)}</option>`).join('');
    if (document.getElementById('scFilterCat')) document.getElementById('scFilterCat').innerHTML = filterOpts;
    const htmlList = list.map(p => `
      <div class="skill" style="margin-bottom:8px">
        <div class="row between"><b>${esc(p.name)}</b><span class="tag">${esc(p.category)} · ${p.price} moedas · ${esc(itemRarityLabel(p.rarity))}</span></div>
        ${p.image ? `<img src="${esc(p.image)}" alt="" style="max-width:100%;max-height:80px;object-fit:contain;border-radius:8px" onerror="this.remove()">` : ''}
        <div class="small muted">${esc(p.desc||'')}</div>
        ${shopEffectsHtml(p)}
        <div class="tiny muted">${p.inRotation === false ? 'Fora das renovações' : 'Participa das renovações'} · ${shopState.availableIds.includes(p.id) ? 'Em oferta agora' : 'Fora da oferta atual'}</div>
        <div class="row" style="margin-top:6px;flex-wrap:wrap">
          <button type="button" class="secondary small-btn" data-sc-detail="${esc(p.id)}">Detalhes</button>
          <button type="button" class="secondary small-btn" data-sc-edit="${esc(p.id)}">Editar</button>
          <button type="button" class="secondary small-btn" data-sc-offer="${esc(p.id)}">Colocar em oferta</button>
          <button type="button" class="danger small-btn" data-sc-del="${esc(p.id)}">Excluir</button>
        </div>
      </div>
    `).join('') || '<p class="small muted">Nenhum produto encontrado.</p>';
    const box = document.getElementById('scList');
    if (box) box.innerHTML = htmlList;
    document.querySelectorAll('[data-sc-detail]').forEach(b => b.onclick = () => shopShowDetail(b.dataset.scDetail));
    document.querySelectorAll('[data-sc-edit]').forEach(b => b.onclick = () => shopProductForm(b.dataset.scEdit));
    document.querySelectorAll('[data-sc-offer]').forEach(b => b.onclick = () => {
      const id = b.dataset.scOffer;
      if (!shopState.availableIds.includes(id)) {
        shopState.availableIds.push(id);
        if (shopState.availableIds.length > shopState.slotCount) shopState.availableIds = shopState.availableIds.slice(-shopState.slotCount);
        saveShop();
        renderShopAvailable();
        alert('Produto adicionado à oferta atual.');
      } else alert('Este produto já está na oferta.');
      openShopCatalog();
    });
    document.querySelectorAll('[data-sc-del]').forEach(b => b.onclick = () => {
      const id = b.dataset.scDel;
      const p = shopProductById(id);
      if (!p || !confirm(`Remover "${p.name}" do catálogo?\nItens já no inventário não serão apagados.`)) return;
      shopState.catalog = shopState.catalog.filter(x => x.id !== id);
      shopState.availableIds = shopState.availableIds.filter(x => x !== id);
      saveShop();
      renderShopAvailable();
      openShopCatalog();
    });
  };
  modal('Catálogo da loja', `<div class="formstack">
    <div class="notice">Todos os produtos cadastrados. A oferta da loja é uma seleção renovável deste catálogo.</div>
    <div class="row" style="flex-wrap:wrap;gap:6px">
      <input type="search" id="scSearch" placeholder="Pesquisar nome..." style="flex:1;min-width:140px">
      <select id="scFilterCat" style="min-width:140px"></select>
    </div>
    <button type="button" id="scAdd">+ Criar produto</button>
    <div id="scList" style="max-height:50vh;overflow:auto;margin-top:8px"></div>
    <button type="button" class="secondary" id="scClose">Fechar</button>
  </div>`);
  document.getElementById('scClose').onclick = close;
  document.getElementById('scAdd').onclick = () => shopProductForm(null);
  document.getElementById('scSearch').oninput = () => renderList();
  document.getElementById('scFilterCat').onchange = () => renderList();
  renderList();
}

function openShopSettings() {
  const opts = SHOP_INTERVALS.map(x => `<option value="${x.ms}" ${shopState.intervalMs===x.ms?'selected':''}>${x.label}</option>`).join('');
  modal('Configurações da loja', `<div class="formstack">
    <label>Intervalo de renovação
      <select id="ssInterval">${opts}<option value="custom">Personalizado (minutos)...</option></select>
    </label>
    <label id="ssCustomWrap" style="display:none">Minutos personalizados<input id="ssCustomMin" type="number" min="1" step="1" value="${Math.round(shopState.intervalMs/60000)}"></label>
    <label>Quantidade de produtos em cada oferta<input id="ssSlots" type="number" min="1" max="24" value="${shopState.slotCount}"></label>
    <div class="tiny muted">A renovação escolhe produtos do catálogo. Preferência por itens diferentes da oferta anterior.</div>
    <button id="ssSave">Salvar</button>
    <button class="secondary" id="ssClose">Cancelar</button>
  </div>`);
  const sync = () => { $('#ssCustomWrap').style.display = $('#ssInterval').value === 'custom' ? '' : 'none'; };
  $('#ssInterval').onchange = sync; sync();
  $('#ssClose').onclick = close;
  $('#ssSave').onclick = () => {
    let ms = Number($('#ssInterval').value);
    if ($('#ssInterval').value === 'custom') {
      const mins = Math.max(1, Math.floor(Number($('#ssCustomMin').value)||45));
      ms = mins * 60 * 1000;
    }
    shopState.intervalMs = Math.max(60*1000, ms);
    shopState.slotCount = Math.max(1, Math.min(24, Math.floor(Number($('#ssSlots').value)||6)));
    // Adjust next refresh relative to new interval from now if user prefers - keep absolute end but clamp
    if (shopState.nextRefreshAt - Date.now() > shopState.intervalMs) {
      shopState.nextRefreshAt = Date.now() + shopState.intervalMs;
    }
    saveShop();
    close();
    renderShopAvailable();
    alert('Configurações da loja salvas.');
  };
}

document.getElementById('openShopBtn')?.addEventListener('click', openShop);
document.getElementById('shopCreateBtn')?.addEventListener('click', () => shopProductForm(null));
document.getElementById('shopBackBtn')?.addEventListener('click', closeShop);
document.getElementById('shopSettingsBtn')?.addEventListener('click', openShopSettings);
document.getElementById('shopCatalogBtn')?.addEventListener('click', openShopCatalog);
document.getElementById('shopForceRefreshBtn')?.addEventListener('click', () => {
  if (!confirm('Renovar a oferta da loja agora?')) return;
  refreshShopAvailable(true);
  renderShopAvailable();
});
// Timer roda em background mesmo fora da loja
ensureShopStock();
startShopTimer();



// ========== ATUALIZAÇÃO 25 — MAPAS, MISSÕES, ACESSIBILIDADE ==========
const MAPS_KEY = 'm7maps';
const QUESTS_KEY = 'm7quests';
const A11Y_KEY = 'm7a11y';
const PIN_MODELS = [
  { id: 'pin', label: 'Localização', icon: '📍' },
  { id: 'castle', label: 'Castelo', icon: '🏰' },
  { id: 'city', label: 'Cidade', icon: '🏙️' },
  { id: 'port', label: 'Porto', icon: '⚓' },
  { id: 'star', label: 'Estrela', icon: '⭐' },
  { id: 'danger', label: 'Perigo', icon: '⚠️' },
  { id: 'dungeon', label: 'Dungeon', icon: '🗝️' },
  { id: 'mountain', label: 'Montanha', icon: '⛰️' },
  { id: 'forest', label: 'Floresta', icon: '🌲' },
  { id: 'island', label: 'Ilha', icon: '🏝️' }
];
function pinModel(id) { return PIN_MODELS.find(p => p.id === id) || PIN_MODELS[0]; }

function loadMapsState() {
  try {
    const d = JSON.parse(localStorage.getItem(MAPS_KEY) || 'null');
    if (d && Array.isArray(d.maps)) {
      if (!Array.isArray(d.pinLibrary)) d.pinLibrary = [];
      // Atualização 28: todo pin pertence a um mapa; posição nula = ainda não colocado no mapa
      d.maps.forEach(m => {
        if (!Array.isArray(m.pins)) m.pins = [];
        m.pins.forEach(pn => {
          if (pn.x === null || pn.y === null || pn.x === undefined || pn.y === undefined || !isFinite(Number(pn.x)) || !isFinite(Number(pn.y))) { pn.x = null; pn.y = null; }
        });
      });
      return d;
    }
  } catch (e) {}
  return { maps: [], pinLibrary: [] };
}
function saveMapsState() {
  try { localStorage.setItem(MAPS_KEY, JSON.stringify(mapsState)); } catch (e) { console.warn('Mapas: quota', e); }
}
let mapsState = loadMapsState();
let currentMapId = null;
let mapView = { scale: 1, x: 0, y: 0, dragging: false, lastX: 0, lastY: 0, mode: 'pan' };

function loadQuestsState() {
  try {
    const d = JSON.parse(localStorage.getItem(QUESTS_KEY) || 'null');
    if (d && Array.isArray(d.quests)) return d;
  } catch (e) {}
  return { quests: [] };
}
function saveQuestsState() {
  try { localStorage.setItem(QUESTS_KEY, JSON.stringify(questsState)); } catch (e) { console.warn('Missões: quota', e); }
}
let questsState = loadQuestsState();

// --- A11y helpers ---
let a11yLarge = false;
try { a11yLarge = localStorage.getItem(A11Y_KEY) === '1'; } catch (e) {}
function applyA11yText() {
  document.body.classList.toggle('a11y-large', a11yLarge);
  const btn = document.getElementById('a11yTextBtn');
  if (btn) {
    btn.setAttribute('aria-pressed', a11yLarge ? 'true' : 'false');
    btn.title = a11yLarge ? 'Reduzir tamanho do texto' : 'Aumentar tamanho do texto';
  }
}
applyA11yText();

let lastFocusEl = null;
function setOverlayOpen(ov, open, focusSelector) {
  if (!ov) return;
  ov.classList.toggle('open', open);
  ov.setAttribute('aria-hidden', open ? 'false' : 'true');
  if (open) {
    lastFocusEl = document.activeElement;
    try { bringPanelToFront(ov); } catch (e) {}
    // Inert background for better screen reader isolation when supported
    document.querySelectorAll('main, header, #diceLauncher, #dicePanel').forEach(el => {
      try { el.inert = true; } catch (e) { el.setAttribute('aria-hidden', 'true'); }
    });
    requestAnimationFrame(() => {
      const t = focusSelector ? ov.querySelector(focusSelector) : ov.querySelector('h2, h3, [tabindex="-1"]');
      if (t) { try { t.focus(); } catch (e) {} }
    });
  } else {
    document.querySelectorAll('main, header, #diceLauncher, #dicePanel').forEach(el => {
      try { el.inert = false; } catch (e) { el.removeAttribute('aria-hidden'); }
    });
    if (lastFocusEl && typeof lastFocusEl.focus === 'function') {
      try { lastFocusEl.focus(); } catch (e) {}
    }
    lastFocusEl = null;
  }
}

// Patch character sheet open/close for TalkBack focus
(function patchCharSheetA11y() {
  const _open = typeof openCharSheetOverlay === 'function' ? openCharSheetOverlay : null;
  const _close = typeof closeCharSheetOverlay === 'function' ? closeCharSheetOverlay : null;
  if (_open) {
    window.openCharSheetOverlay = function(htmlContent) {
      lastFocusEl = document.activeElement;
      _open(htmlContent);
      const ov = document.getElementById('charSheetOverlay');
      if (ov) {
        ov.setAttribute('role', 'dialog');
        ov.setAttribute('aria-modal', 'true');
        ov.setAttribute('aria-hidden', 'false');
        ov.setAttribute('aria-label', 'Ficha completa do personagem');
        document.querySelectorAll('main, header, #diceLauncher, #dicePanel').forEach(el => {
          try { el.inert = true; } catch (e) {}
        });
        requestAnimationFrame(() => {
          const title = ov.querySelector('h2, .kicker, [tabindex="-1"]');
          if (title) {
            title.setAttribute('tabindex', '-1');
            try { title.focus(); } catch (e) {}
          }
        });
      }
    };
  }
  if (_close) {
    window.closeCharSheetOverlay = function() {
      const ov = document.getElementById('charSheetOverlay');
      if (ov) ov.setAttribute('aria-hidden', 'true');
      document.querySelectorAll('main, header, #diceLauncher, #dicePanel').forEach(el => {
        try { el.inert = false; } catch (e) {}
      });
      _close();
      if (lastFocusEl && lastFocusEl.focus) { try { lastFocusEl.focus(); } catch (e) {} }
      lastFocusEl = null;
    };
  }
})();

// Patch modal for focus
(function patchModalA11y() {
  if (typeof modal !== 'function') return;
  const _modal = modal;
  const _close = typeof close === 'function' ? close : null;
  window.modal = function(title, content, options) {
    lastFocusEl = document.activeElement;
    _modal(title, content, options || {});
    const box = document.getElementById('dialogBox') || document.getElementById('modal');
    const mt = document.getElementById('modalTitle');
    if (mt) { mt.setAttribute('tabindex', '-1'); requestAnimationFrame(() => { try { mt.focus(); } catch (e) {} }); }
  };
  if (_close) {
    const origClose = _close;
    // wrap only if not already
  }
})();

// ========== MAPS ==========
function openMaps() {
  const ov = document.getElementById('mapsOverlay');
  animateOverlayOpen(ov, '#mapsTitle');
  showMapsList();
  try { playSfx('open'); } catch (e) {}
}
function closeMaps() {
  animateOverlayClose(document.getElementById('mapsOverlay'));
  currentMapId = null;
}
function showMapsList() {
  document.getElementById('mapsListView').style.display = '';
  document.getElementById('mapsEditorView').style.display = 'none';
  const grid = document.getElementById('mapsListGrid');
  if (!mapsState.maps.length) {
    grid.innerHTML = '<p class="small muted" role="listitem">Nenhum mapa ainda. Crie o primeiro.</p>';
    return;
  }
  grid.innerHTML = mapsState.maps.map(m => `
    <div class="map-card" role="listitem">
      ${m.image ? `<img src="${esc(m.image)}" alt="Prévia do mapa ${esc(m.name)}">` : '<div class="tiny muted" style="height:80px;display:grid;place-items:center;border:1px dashed var(--line);border-radius:10px">Sem imagem</div>'}
      <h3 style="margin:8px 0 4px">${esc(m.name)}</h3>
      <div class="tiny muted">${(m.pins||[]).length} pin(s) · ${(m.pins||[]).filter(isPinPlaced).length} no mapa</div>
      <div class="row" style="margin-top:8px;flex-wrap:wrap;gap:6px">
        <button type="button" class="small-btn" data-map-open="${esc(m.id)}">Abrir</button>
        <button type="button" class="secondary small-btn" data-map-edit="${esc(m.id)}">Editar</button>
        <button type="button" class="danger small-btn" data-map-del="${esc(m.id)}">Excluir</button>
      </div>
    </div>
  `).join('');
  grid.querySelectorAll('[data-map-open]').forEach(b => b.onclick = () => openMapEditor(b.dataset.mapOpen));
  grid.querySelectorAll('[data-map-edit]').forEach(b => b.onclick = () => editMapMeta(b.dataset.mapEdit));
  grid.querySelectorAll('[data-map-del]').forEach(b => b.onclick = () => {
    const m = mapsState.maps.find(x => x.id === b.dataset.mapDel);
    if (!m || !confirm(`Excluir o mapa "${m.name}"?`)) return;
    mapsState.maps = mapsState.maps.filter(x => x.id !== m.id);
    saveMapsState();
    showMapsList();
  });
}
function editMapMeta(id) {
  const m = id ? mapsState.maps.find(x => x.id === id) : null;
  modal(m ? 'Editar mapa' : 'Novo mapa', `<div class="formstack">
    <label>Nome<input id="mapName" value="${esc(m?.name || '')}" required></label>
    <label>Imagem de fundo<input type="file" id="mapImageFile" accept="image/*"></label>
    ${m?.image ? '<div class="tiny muted">Já existe uma imagem. Envie outra para substituir.</div>' : ''}
    <div class="row"><button type="button" id="mapMetaSave">Salvar</button><button type="button" class="secondary" id="mapMetaCancel">Cancelar</button></div>
  </div>`);
  document.getElementById('mapMetaCancel').onclick = close;
  document.getElementById('mapMetaSave').onclick = async () => {
    const name = document.getElementById('mapName').value.trim();
    if (!name) { alert('Informe o nome.'); return; }
    let image = m?.image || '';
    const file = document.getElementById('mapImageFile').files?.[0];
    if (file) {
      try {
        if (typeof compressImageFile === 'function') image = await compressImageFile(file, 1400, 0.72);
        else {
          image = await new Promise((res, rej) => {
            const r = new FileReader();
            r.onload = () => res(r.result);
            r.onerror = rej;
            r.readAsDataURL(file);
          });
        }
      } catch (e) { alert('Falha ao ler a imagem.'); return; }
    }
    if (!m && !image) { alert('Envie uma imagem de fundo para o mapa.'); return; }
    if (m) {
      m.name = name;
      if (image) m.image = image;
    } else {
      mapsState.maps.push({
        id: newId('map'),
        name,
        image,
        pins: [],
        legend: [
          { id: newId('leg'), name: 'Perigo', color: '#ef4444' },
          { id: newId('leg'), name: 'Cidade', color: '#3b82f6' },
          { id: newId('leg'), name: 'Natureza', color: '#22c55e' },
          { id: newId('leg'), name: 'Importante', color: '#eab308' }
        ]
      });
    }
    saveMapsState();
    close();
    showMapsList();
  };
}
let selectedPinId = null; // pin escolhido na lista, aguardando o toque no mapa
function isPinPlaced(p) { return !!p && p.x !== null && p.x !== undefined && p.y !== null && p.y !== undefined && isFinite(Number(p.x)) && isFinite(Number(p.y)); }
function currentMap() { return mapsState.maps.find(x => x.id === currentMapId) || null; }
function fitMapToView() {
  const wrap = document.getElementById('mapStageWrap');
  const img = document.getElementById('mapBgImg');
  if (!wrap || !img || !img.naturalWidth) return;
  const ww = wrap.clientWidth || 1;
  const wh = wrap.clientHeight || 1;
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  // Escala para caber inteira com pequena margem
  const s = Math.min(ww / iw, wh / ih) * 0.98;
  mapView.scale = Math.max(0.15, Math.min(4, s));
  mapView.x = (ww - iw * mapView.scale) / 2;
  mapView.y = (wh - ih * mapView.scale) / 2;
  applyMapTransform();
}
function openMapEditor(id) {
  const m = mapsState.maps.find(x => x.id === id);
  if (!m) return;
  currentMapId = id;
  selectedPinId = null;
  // Pins da antiga lista global (versões anteriores) passam para o primeiro mapa aberto, sem perder nenhum
  if (Array.isArray(mapsState.pinLibrary) && mapsState.pinLibrary.length) {
    m.pins = m.pins || [];
    mapsState.pinLibrary.forEach(lp => m.pins.push({ id: lp.id || newId('pin'), name: lp.name || 'Pin', model: lp.model, color: lp.color, desc: lp.desc || '', image: lp.image || '', x: null, y: null }));
    mapsState.pinLibrary = [];
    saveMapsState();
  }
  document.getElementById('mapsListView').style.display = 'none';
  document.getElementById('mapsEditorView').style.display = '';
  document.getElementById('mapsEditorTitle').textContent = m.name;
  const img = document.getElementById('mapBgImg');
  img.src = m.image || '';
  img.alt = 'Mapa: ' + m.name;
  mapView = { scale: 1, x: 0, y: 0, dragging: false, lastX: 0, lastY: 0, mode: 'pan' };
  const afterLoad = () => { fitMapToView(); renderMapPins(); renderMapLegend(); renderSidePinList(); };
  img.onload = afterLoad;
  if (img.complete && img.naturalWidth) afterLoad();
  requestAnimationFrame(() => document.getElementById('mapsEditorTitle')?.focus());
}
function applyMapTransform() {
  const stage = document.getElementById('mapStage');
  if (!stage) return;
  stage.style.transform = `translate(${mapView.x}px, ${mapView.y}px) scale(${mapView.scale})`;
}
function pinStyleVars(p) {
  const sz = { s: .75, m: 1, l: 1.4 }[p.size] || 1;
  return `--ps:${sz};--pc:${esc(p.color || '#eab308')}`;
}
function updatePinHint() {
  const hint = document.getElementById('mapsPinPlaceHint');
  const cancel = document.getElementById('mapsCancelSelectBtn');
  const wrap = document.getElementById('mapStageWrap');
  const m = currentMap();
  const sel = m && m.pins.find(x => x.id === selectedPinId);
  if (selectedPinId && !sel) selectedPinId = null;
  if (hint) hint.textContent = sel
    ? `Pin selecionado: ${sel.name}. Toque no local do mapa onde ele deve ficar.`
    : 'Crie um pin, selecione-o na lista e toque no mapa para colocá-lo.';
  if (cancel) cancel.style.display = sel ? '' : 'none';
  if (wrap) wrap.classList.toggle('placing', !!sel);
}
function renderSidePinList() {
  const list = document.getElementById('mapSidePinList');
  const m = currentMap();
  if (!list || !m) return;
  if (!m.pins.length) {
    list.innerHTML = '<p class="small muted">Nenhum pin criado neste mapa. Use “+ Criar pin”.</p>';
    updatePinHint();
    return;
  }
  list.innerHTML = m.pins.map(p => {
    const model = pinModel(p.model);
    const placed = isPinPlaced(p);
    return `<div class="map-pin-row ${selectedPinId === p.id ? 'selected' : ''}" data-pin-row="${esc(p.id)}">
      <button type="button" class="map-pin-chip" data-lib-pin="${esc(p.id)}" style="${pinStyleVars(p)}" aria-label="Ver informações do pin ${esc(p.name)}">
        <span class="pin-badge" aria-hidden="true">${model.icon}</span>
        <span class="map-pin-chip-name">${esc(p.name)}</span>
        <span class="tiny muted">${placed ? '· no mapa' : '· na lista'}</span>
      </button>
      <button type="button" class="small-btn map-pin-select-btn" data-pin-select="${esc(p.id)}" aria-label="Selecionar ${esc(p.name)} para colocar no mapa">${placed ? 'Mover' : 'Colocar'}</button>
    </div>`;
  }).join('');
  list.querySelectorAll('[data-lib-pin]').forEach(b => b.onclick = () => openPinInfo(b.dataset.libPin));
  list.querySelectorAll('[data-pin-select]').forEach(b => b.onclick = () => selectPinForPlacing(b.dataset.pinSelect));
  updatePinHint();
}
function selectPinForPlacing(pinId) {
  const m = currentMap();
  if (!m || !m.pins.some(x => x.id === pinId)) return;
  selectedPinId = pinId;
  renderSidePinList();
}
function renderMapPins() {
  const m = currentMap();
  const layer = document.getElementById('mapPinsLayer');
  const img = document.getElementById('mapBgImg');
  if (!m || !layer || !img) return;
  const w = img.naturalWidth || img.width || 1;
  const h = img.naturalHeight || img.height || 1;
  layer.innerHTML = m.pins.filter(isPinPlaced).map(p => {
    const model = pinModel(p.model);
    const left = (Number(p.x) || 0) * w;
    const top = (Number(p.y) || 0) * h;
    return `<button type="button" class="map-pin" data-pin="${esc(p.id)}"
      style="left:${left}px;top:${top}px;${pinStyleVars(p)}"
      aria-label="Pin ${esc(p.name || model.label)}"><span class="map-pin-icon pin-badge">${model.icon}</span>${p.showLabel ? `<span class="map-pin-label">${esc(p.name)}</span>` : ''}</button>`;
  }).join('');
  layer.querySelectorAll('[data-pin]').forEach(b => {
    b.onclick = (ev) => { ev.stopPropagation(); openPinInfo(b.dataset.pin); };
  });
}
function renderMapLegend() {
  const m = mapsState.maps.find(x => x.id === currentMapId);
  const bar = document.getElementById('mapLegendBar');
  if (!m || !bar) return;
  bar.innerHTML = (m.legend || []).map(l =>
    `<span class="map-legend-item"><span class="map-legend-swatch" style="background:${esc(l.color)}"></span>${esc(l.name)}</span>`
  ).join('') || '<span class="tiny muted">Sem legenda. Use o botão Legenda para configurar.</span>';
}
function openPinInfo(pinId) {
  const m = currentMap();
  const p = m?.pins?.find(x => x.id === pinId);
  if (!p) return;
  const model = pinModel(p.model);
  const placed = isPinPlaced(p);
  modal(p.name || model.label, `<div class="formstack pin-info">
    ${p.image ? `<img src="${esc(p.image)}" alt="Imagem de ${esc(p.name)}" style="max-width:100%;max-height:180px;border-radius:10px;object-fit:contain;align-self:center">` : ''}
    <div class="notice"><span class="pin-badge pin-info-icon" style="--pc:${esc(p.color||'#eab308')}">${model.icon}</span> ${esc(model.label)} · <span style="color:${esc(p.color||'#eab308')}">●</span> ${esc(p.color||'')}<br><span class="tiny">${placed ? 'Colocado no mapa' : 'Ainda não colocado no mapa'}</span></div>
    <p style="white-space:pre-wrap;margin:0">${esc(p.desc || 'Sem descrição.')}</p>
    <div class="row" style="flex-wrap:wrap;gap:6px">
      <button type="button" id="pinPlaceBtn">${placed ? '📍 Selecionar para mover no mapa' : '📍 Selecionar e colocar no mapa'}</button>
      <button type="button" class="secondary" id="pinEditBtn">Editar</button>
      ${placed ? '<button type="button" class="secondary" id="pinUnplaceBtn">Tirar do mapa</button>' : ''}
      <button type="button" class="danger" id="pinDelBtn">Excluir</button>
      <button type="button" class="secondary" id="pinCloseBtn">Fechar</button>
    </div>
  </div>`);
  document.getElementById('pinCloseBtn').onclick = close;
  document.getElementById('pinPlaceBtn').onclick = () => { close(); selectPinForPlacing(pinId); };
  document.getElementById('pinEditBtn').onclick = () => { close(); openPinForm(pinId); };
  const un = document.getElementById('pinUnplaceBtn');
  if (un) un.onclick = () => { p.x = null; p.y = null; saveMapsState(); close(); renderMapPins(); renderSidePinList(); };
  document.getElementById('pinDelBtn').onclick = () => {
    if (!confirm(`Excluir o pin "${p.name}"? Ele também sai do mapa.`)) return;
    m.pins = m.pins.filter(x => x.id !== pinId);
    if (selectedPinId === pinId) selectedPinId = null;
    saveMapsState();
    close();
    renderMapPins();
    renderSidePinList();
  };
}
function openPinForm(pinId) {
  const m = currentMap();
  if (!m) return;
  const p = pinId ? m.pins.find(x => x.id === pinId) : null;
  if (pinId && !p) return;
  let model = p ? pinModel(p.model).id : PIN_MODELS[0].id;
  let imageData = p?.image || '';
  const icons = PIN_MODELS.map(pm => `<button type="button" class="pin-icon-opt ${pm.id === model ? 'on' : ''}" data-pin-icon="${pm.id}" title="${pm.label}" aria-label="${pm.label}" aria-pressed="${pm.id === model}"><span aria-hidden="true">${pm.icon}</span><span class="tiny">${pm.label}</span></button>`).join('');
  const swatches = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#14b8a6', '#3b82f6', '#8b5cf6', '#ec4899', '#f1f5f9', '#64748b'].map(c => `<button type="button" class="pin-swatch" data-pin-swatch="${c}" style="background:${c}" aria-label="Cor ${c}"></button>`).join('');
  const size = p?.size || 'm';
  modal(p ? 'Editar pin' : 'Criar pin', `<div class="formstack">
    <label>Nome do pin<input id="pinName" value="${esc(p?.name || '')}" maxlength="80"></label>
    <label>Descrição<textarea id="pinDesc" rows="4">${esc(p?.desc || '')}</textarea></label>
    <div><div class="small" style="margin-bottom:4px">Ícone</div><div class="pin-icon-grid" id="pinIconGrid">${icons}</div></div>
    <div><div class="small" style="margin-bottom:4px">Cor</div>
      <div class="row" style="gap:6px;flex-wrap:wrap;align-items:center">${swatches}<input id="pinColor" type="color" value="${esc(p?.color || '#eab308')}" aria-label="Escolher outra cor"></div></div>
    <div class="grid2">
      <label>Tamanho no mapa<select id="pinSize"><option value="s" ${size==='s'?'selected':''}>Pequeno</option><option value="m" ${size==='m'?'selected':''}>Médio</option><option value="l" ${size==='l'?'selected':''}>Grande</option></select></label>
      <label style="display:flex;align-items:center;gap:8px;margin-top:20px"><input type="checkbox" id="pinShowLabel" ${p?.showLabel ? 'checked' : ''} style="width:auto"> Mostrar o nome ao lado do pin</label>
    </div>
    <div><label>Imagem do local (opcional)<input type="file" id="pinImgFile" accept="image/*"></label>
      <div id="pinImgPrev" style="margin-top:6px"></div></div>
    <div class="tiny muted">${p ? (isPinPlaced(p) ? 'As alterações aparecem também no pin que já está no mapa.' : 'Este pin ainda não está no mapa.') : 'Salvar cria o pin na lista. Ele só entra no mapa depois que você o selecionar e tocar no local desejado.'}</div>
    <div class="row"><button type="button" id="pinSave">Salvar</button><button type="button" class="secondary" id="pinCancel">Cancelar</button></div>
  </div>`);
  const prev = () => {
    const el = document.getElementById('pinImgPrev');
    el.innerHTML = imageData ? `<img src="${esc(imageData)}" alt="Prévia" style="max-width:100%;max-height:120px;object-fit:contain;border-radius:8px"> <button type="button" class="secondary small-btn" id="pinImgRemove">Remover imagem</button>` : '';
    const r = document.getElementById('pinImgRemove'); if (r) r.onclick = () => { imageData = ''; document.getElementById('pinImgFile').value = ''; prev(); };
  };
  prev();
  document.getElementById('pinImgFile').onchange = async (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    try {
      imageData = typeof compressImageFile === 'function' ? await compressImageFile(file, 600, 0.7) : await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); });
      prev();
    } catch (err) { alert('Falha ao ler a imagem.'); }
  };
  document.querySelectorAll('[data-pin-icon]').forEach(b => b.onclick = () => {
    model = b.dataset.pinIcon;
    document.querySelectorAll('[data-pin-icon]').forEach(x => { const on = x.dataset.pinIcon === model; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
  });
  document.querySelectorAll('[data-pin-swatch]').forEach(b => b.onclick = () => { document.getElementById('pinColor').value = b.dataset.pinSwatch; });
  document.getElementById('pinCancel').onclick = close;
  document.getElementById('pinSave').onclick = () => {
    const name = document.getElementById('pinName').value.trim();
    if (!name) { alert('Informe o nome do pin.'); return; }
    const data = {
      name, model,
      color: document.getElementById('pinColor').value,
      desc: document.getElementById('pinDesc').value.trim(),
      image: imageData,
      size: document.getElementById('pinSize').value,
      showLabel: document.getElementById('pinShowLabel').checked
    };
    if (p) Object.assign(p, data); // mantém id e posição: o pin já colocado no mapa é atualizado automaticamente
    else m.pins.push({ id: newId('pin'), ...data, x: null, y: null }); // criar NÃO coloca no mapa
    saveMapsState();
    close();
    renderMapPins();
    renderSidePinList();
  };
}

function openLegendEditor() {
  const m = mapsState.maps.find(x => x.id === currentMapId);
  if (!m) return;
  m.legend = Array.isArray(m.legend) ? m.legend : [];
  const rows = m.legend.map((l, i) => `
    <div class="row" style="gap:6px;margin-bottom:6px;flex-wrap:wrap" data-leg-i="${i}">
      <input data-leg-name value="${esc(l.name)}" style="flex:1;min-width:120px" aria-label="Nome da legenda">
      <input data-leg-color type="color" value="${esc(l.color||'#888888')}" aria-label="Cor da legenda">
      <button type="button" class="danger small-btn" data-leg-del="${i}">×</button>
    </div>`).join('');
  modal('Legenda do mapa', `<div class="formstack">
    <div id="legRows">${rows || '<p class="small muted">Nenhum item.</p>'}</div>
    <button type="button" class="secondary small-btn" id="legAdd">+ Item</button>
    <div class="row"><button type="button" id="legSave">Salvar</button><button type="button" class="secondary" id="legCancel">Cancelar</button></div>
  </div>`);
  document.getElementById('legCancel').onclick = close;
  document.getElementById('legAdd').onclick = () => {
    m.legend.push({ id: newId('leg'), name: 'Nova categoria', color: '#a78bfa' });
    close(); openLegendEditor();
  };
  document.querySelectorAll('[data-leg-del]').forEach(b => b.onclick = () => {
    m.legend.splice(+b.dataset.legDel, 1);
    close(); openLegendEditor();
  });
  document.getElementById('legSave').onclick = () => {
    const nodes = [...document.querySelectorAll('#legRows [data-leg-i]')];
    m.legend = nodes.map(n => ({
      id: newId('leg'),
      name: n.querySelector('[data-leg-name]').value.trim() || 'Item',
      color: n.querySelector('[data-leg-color]').value
    }));
    saveMapsState();
    close();
    renderMapLegend();
  };
}
// Map pan/zoom
(function wireMapNav() {
  const wrap = () => document.getElementById('mapStageWrap');
  const onDown = (e) => {
    if (!document.getElementById('mapsEditorView') || document.getElementById('mapsEditorView').style.display === 'none') return;
    if (e.target.closest('.map-pin') || !e.target.closest('#mapStageWrap')) return;
    mapView.moved = false;
    mapView.startX = e.clientX ?? e.touches?.[0]?.clientX;
    mapView.startY = e.clientY ?? e.touches?.[0]?.clientY;
    mapView.dragging = true;
    mapView.lastX = e.clientX ?? e.touches?.[0]?.clientX;
    mapView.lastY = e.clientY ?? e.touches?.[0]?.clientY;
  };
  const onMove = (e) => {
    if (!mapView.dragging) return;
    const cx = e.clientX ?? e.touches?.[0]?.clientX;
    const cy = e.clientY ?? e.touches?.[0]?.clientY;
    if (cx == null) return;
    if (Math.hypot(cx - mapView.startX, cy - mapView.startY) > 5) mapView.moved = true;
    mapView.x += cx - mapView.lastX;
    mapView.y += cy - mapView.lastY;
    mapView.lastX = cx; mapView.lastY = cy;
    applyMapTransform();
    e.preventDefault();
  };
  const onUp = () => { mapView.dragging = false; };
  document.addEventListener('mousedown', onDown);
  document.addEventListener('mousemove', onMove);
  document.addEventListener('mouseup', onUp);
  document.addEventListener('touchstart', onDown, { passive: true });
  document.addEventListener('touchmove', onMove, { passive: false });
  document.addEventListener('touchend', onUp);
  document.getElementById('mapsZoomIn')?.addEventListener('click', () => { mapView.scale = Math.min(4, mapView.scale * 1.2); applyMapTransform(); });
  document.getElementById('mapsZoomOut')?.addEventListener('click', () => { mapView.scale = Math.max(0.3, mapView.scale / 1.2); applyMapTransform(); });
  document.getElementById('mapsZoomReset')?.addEventListener('click', () => { fitMapToView(); });
  document.getElementById('mapsAddPinBtn')?.addEventListener('click', () => openPinForm(null));
  document.getElementById('mapsCreatePinBtn')?.addEventListener('click', () => openPinForm(null));
  document.getElementById('mapsCancelSelectBtn')?.addEventListener('click', () => { selectedPinId = null; renderSidePinList(); });
  // Toque no mapa: coloca (ou move) o pin selecionado na lista exatamente naquele ponto
  document.getElementById('mapStageWrap')?.addEventListener('click', (e) => {
    if (!selectedPinId) return;
    if (e.target.closest('.map-pin')) return;
    if (mapView.moved) { mapView.moved = false; return; } // foi um arrastar, não um toque
    const m = currentMap();
    const pin = m && m.pins.find(x => x.id === selectedPinId);
    const img = document.getElementById('mapBgImg');
    const wrapEl = document.getElementById('mapStageWrap');
    if (!pin || !img || !wrapEl || !img.naturalWidth) return;
    const rect = wrapEl.getBoundingClientRect();
    const cx = (e.clientX - rect.left - mapView.x) / mapView.scale;
    const cy = (e.clientY - rect.top - mapView.y) / mapView.scale;
    if (cx < 0 || cy < 0 || cx > img.naturalWidth || cy > img.naturalHeight) return; // fora da imagem
    pin.x = cx / img.naturalWidth;
    pin.y = cy / img.naturalHeight;
    selectedPinId = null;
    saveMapsState();
    renderMapPins();
    renderSidePinList();
    try { playSfx('confirm'); } catch (err) {}
  });
  document.getElementById('mapsLegendBtn')?.addEventListener('click', openLegendEditor);
  document.getElementById('mapsEditMetaBtn')?.addEventListener('click', () => editMapMeta(currentMapId));
  document.getElementById('mapsEditorBack')?.addEventListener('click', showMapsList);
})();

// ========== QUESTS ==========
function openQuests() {
  animateOverlayOpen(document.getElementById('questsOverlay'), '#questsTitle');
  renderQuests();
  try { playSfx('open'); } catch (e) {}
}

// ========== ATUALIZAÇÃO 53 — Missões prontas VISÍVEIS (HTML estático + lógica da Loja) ==========
(function initQuestsReady53() {
  const READY_KEY = 'ce_ready_quests_v51';
  const TEMPLATES = [
    {title:'Ecos da Floresta',difficulty:'Fácil',desc:'Investigue os sinais estranhos que surgiram em uma região florestal.',rewardXp:80,rewardCoins:35},
    {title:'Rastro dos Saqueadores',difficulty:'Normal',desc:'Siga as pistas deixadas por um grupo de saqueadores e recupere os bens perdidos.',rewardXp:140,rewardCoins:65},
    {title:'Ruínas Esquecidas',difficulty:'Difícil',desc:'Explore ruínas antigas e descubra o que está escondido em seu interior.',rewardXp:220,rewardCoins:100},
    {title:'O Guardião Adormecido',difficulty:'Épica',desc:'Encontre uma passagem protegida por uma criatura ancestral.',rewardXp:350,rewardCoins:160},
    {title:'O Selo do Éter',difficulty:'Lendária',desc:'Investigue uma ruptura misteriosa ligada à energia do Éter.',rewardXp:500,rewardCoins:250},
    {title:'Névoa do Vale',difficulty:'Normal',desc:'Atravessse a névoa e descubra o que está afetando os viajantes.',rewardXp:160,rewardCoins:70},
    {title:'Cristal Quebrado',difficulty:'Difícil',desc:'Recupere fragmentos de um cristal de Éter antes que caia em mãos erradas.',rewardXp:260,rewardCoins:120},
    {title:'Chamado das Sombras',difficulty:'Épica',desc:'Uma presença sombria ameaça a região. Investigue e contenha o perigo.',rewardXp:400,rewardCoins:180}
  ];
  const INTERVALS = [
    { ms: 15*60*1000, label: '15 minutos' },
    { ms: 30*60*1000, label: '30 minutos' },
    { ms: 45*60*1000, label: '45 minutos' },
    { ms: 60*60*1000, label: '1 hora' },
    { ms: 3*60*60*1000, label: '3 horas' },
    { ms: 6*60*60*1000, label: '6 horas' },
    { ms: 12*60*60*1000, label: '12 horas' },
    { ms: 24*60*60*1000, label: '24 horas' },
    { ms: 'custom', label: 'Personalizado (minutos)…' }
  ];

  function loadState() {
    let data = null;
    try { data = JSON.parse(localStorage.getItem(READY_KEY) || 'null'); } catch (e) {}
    if (!data || typeof data !== 'object') {
      data = { intervalMs: 24*60*60*1000, nextRefreshAt: Date.now() + 24*60*60*1000, order: null, slotCount: 3 };
    }
    data.intervalMs = Math.max(60*1000, Number(data.intervalMs) || 24*60*60*1000);
    data.nextRefreshAt = Number(data.nextRefreshAt) || (Date.now() + data.intervalMs);
    data.slotCount = Math.max(1, Math.min(8, Number(data.slotCount) || 3));
    if (!Array.isArray(data.order) || !data.order.length) {
      data.order = shuffle(TEMPLATES.length).slice(0, data.slotCount);
    }
    return data;
  }
  function saveState() {
    try { localStorage.setItem(READY_KEY, JSON.stringify(rqState)); } catch (e) {}
  }
  function shuffle(n) {
    const a = Array.from({length:n}, (_,i)=>i);
    for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
    return a;
  }
  function refreshOffers(preferDifferent) {
    const n = Math.min(rqState.slotCount, TEMPLATES.length);
    let pool = shuffle(TEMPLATES.length);
    if (preferDifferent && rqState.order && rqState.order.length) {
      const prev = new Set(rqState.order);
      const others = pool.filter(i => !prev.has(i));
      if (others.length >= n) pool = others.concat(pool.filter(i => prev.has(i)));
    }
    rqState.order = pool.slice(0, n);
    rqState.nextRefreshAt = Date.now() + rqState.intervalMs;
    saveState();
  }
  function ensureStock() {
    const now = Date.now();
    if (!rqState.order || !rqState.order.length) { refreshOffers(false); return; }
    let g = 0;
    while (rqState.nextRefreshAt <= now && g < 40) { refreshOffers(true); g++; }
    if (rqState.nextRefreshAt <= now) {
      rqState.nextRefreshAt = now + rqState.intervalMs;
      saveState();
    }
  }
  function fmt(ms) {
    const t = Math.max(0, Math.floor(ms/1000));
    const h = Math.floor(t/3600), m = Math.floor((t%3600)/60), s = t%60;
    if (h > 0) return h + ':' + String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
    return String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
  }
  function esc(s) {
    return String(s||'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  let rqState = loadState();
  let timerHandle = null;

  function updateTimerUi() {
    ensureStock();
    const el = document.getElementById('questsReadyTimerDisplay');
    const hint = document.getElementById('questsReadyTimerHint');
    if (el) {
      const left = rqState.nextRefreshAt - Date.now();
      el.textContent = fmt(left);
      if (left <= 0) renderGrid();
    }
    if (hint) {
      const mins = Math.round(rqState.intervalMs / 60000);
      hint.textContent = 'Intervalo: ' + mins + ' min · ' + (rqState.order||[]).length + ' missões em oferta';
    }
  }
  function startTimer() {
    if (timerHandle) clearInterval(timerHandle);
    updateTimerUi();
    timerHandle = setInterval(updateTimerUi, 1000);
  }
  function renderGrid() {
    const grid = document.getElementById('questsReadyGrid');
    if (!grid) return;
    ensureStock();
    grid.innerHTML = (rqState.order||[]).map(i => {
      const t = TEMPLATES[i];
      if (!t) return '';
      return '<article style="padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--panel2,transparent)">' +
        '<b>' + esc(t.title) + '</b>' +
        '<div class="tiny muted">' + esc(t.difficulty) + ' · ' + t.rewardXp + ' XP · ' + t.rewardCoins + ' moedas</div>' +
        '<p class="tiny">' + esc(t.desc) + '</p>' +
        '<button type="button" class="small-btn" data-rq-add="' + i + '">Adicionar missão</button></article>';
    }).join('');
    grid.querySelectorAll('[data-rq-add]').forEach(btn => {
      btn.onclick = () => acceptReady(Number(btn.dataset.rqAdd));
    });
  }
  function acceptReady(idx) {
    const t = TEMPLATES[idx];
    if (!t) return;
    if (typeof allKnownCharacters !== 'function') { alert('Personagens indisponíveis.'); return; }
    const chars = allKnownCharacters();
    if (!chars.length) { alert('Cadastre ou adicione um personagem antes de aceitar uma missão.'); return; }
    const checks = chars.map(c =>
      '<label style="display:block;margin:6px 0"><input type="checkbox" data-rq-id="' + esc(c.id) +
      '" data-rq-name="' + esc(c.name) + '"> ' + esc(c.name) + '</label>'
    ).join('');
    if (typeof modal !== 'function') return;
    modal('Adicionar missão pronta', '<div class="formstack"><p>' + esc(t.desc) + '</p>' +
      '<b>Participantes:</b><div style="max-height:190px;overflow:auto">' + checks + '</div>' +
      '<button type="button" id="rqAccept53">Adicionar à minha lista</button>' +
      '<button type="button" class="secondary" id="rqCancel53">Cancelar</button></div>');
    document.getElementById('rqCancel53').onclick = () => { try { close(); } catch(e) {} };
    document.getElementById('rqAccept53').onclick = () => {
      const ids=[], names=[];
      document.querySelectorAll('[data-rq-id]:checked').forEach(el => {
        ids.push(el.dataset.rqId); names.push(el.dataset.rqName);
      });
      if (!ids.length) { alert('Selecione ao menos um participante.'); return; }
      if (typeof questsState === 'undefined' || !Array.isArray(questsState.quests)) {
        alert('Lista de missões indisponível.'); return;
      }
      questsState.quests.push({
        id: (typeof newId === 'function' ? newId('quest') : ('q'+Date.now())),
        title: t.title, desc: t.desc, difficulty: t.difficulty,
        participantIds: ids, participantNames: names,
        rewardXp: t.rewardXp, rewardCoins: t.rewardCoins,
        completed: false, rewardsGranted: false, completedAt: null, fromReadyTemplate: true
      });
      if (typeof saveQuestsState === 'function') saveQuestsState();
      try { close(); } catch(e) {}
      if (typeof renderQuests === 'function') renderQuests();
      try { playSfx('confirm'); } catch(e) {}
      alert('Missão adicionada. Ela não será afetada pela renovação automática.');
    };
  }
  function openSettings() {
    if (typeof modal !== 'function') return;
    const opts = INTERVALS.map(x => {
      const sel = (x.ms !== 'custom' && x.ms === rqState.intervalMs) ? ' selected' : '';
      return '<option value="' + x.ms + '"' + sel + '>' + x.label + '</option>';
    }).join('');
    modal('Configurações das missões prontas', '<div class="formstack">' +
      '<label>Intervalo de renovação<select id="rqInt53">' + opts + '</select></label>' +
      '<label id="rqCustWrap53" style="display:none">Minutos personalizados<input id="rqCust53" type="number" min="1" step="1" value="' + Math.round(rqState.intervalMs/60000) + '"></label>' +
      '<label>Quantidade de missões em cada oferta<input id="rqSlots53" type="number" min="1" max="8" value="' + rqState.slotCount + '"></label>' +
      '<div class="tiny muted">Só as ofertas automáticas mudam. Missões manuais e em andamento permanecem.</div>' +
      '<button type="button" id="rqSave53">Salvar</button>' +
      '<button type="button" class="secondary" id="rqClose53">Cancelar</button></div>');
    const sync = () => {
      const w = document.getElementById('rqCustWrap53');
      if (w) w.style.display = document.getElementById('rqInt53').value === 'custom' ? '' : 'none';
    };
    document.getElementById('rqInt53').onchange = sync; sync();
    document.getElementById('rqClose53').onclick = () => { try { close(); } catch(e) {} };
    document.getElementById('rqSave53').onclick = () => {
      let ms = document.getElementById('rqInt53').value;
      if (ms === 'custom') {
        const mins = Math.max(1, Math.floor(Number(document.getElementById('rqCust53').value)||60));
        ms = mins * 60 * 1000;
      } else ms = Number(ms);
      rqState.intervalMs = Math.max(60*1000, ms);
      rqState.slotCount = Math.max(1, Math.min(8, Math.floor(Number(document.getElementById('rqSlots53').value)||3)));
      if (rqState.nextRefreshAt - Date.now() > rqState.intervalMs) {
        rqState.nextRefreshAt = Date.now() + rqState.intervalMs;
      }
      if ((rqState.order||[]).length !== rqState.slotCount) refreshOffers(true);
      saveState();
      try { close(); } catch(e) {}
      renderGrid();
      updateTimerUi();
      alert('Configurações salvas.');
      try { playSfx('confirm'); } catch(e) {}
    };
  }

  // Wire buttons (static HTML)
  document.getElementById('questsReadyRefreshBtn')?.addEventListener('click', () => {
    if (!confirm('Renovar as missões prontas agora?')) return;
    refreshOffers(true);
    renderGrid();
    updateTimerUi();
    try { playSfx('confirm'); } catch(e) {}
  });
  document.getElementById('questsReadySettingsBtn')?.addEventListener('click', openSettings);

  // Hide/remove legacy dynamic boxes that conflict
  function cleanupLegacy() {
    const leg = document.getElementById('ceReadyQuests47');
    if (leg && leg.id !== 'ceReadyQuestsPanel') leg.style.display = 'none';
  }

  // Hook openQuests
  const _openQ = typeof openQuests === 'function' ? openQuests : null;
  if (_openQ) {
    window.openQuests = openQuests = function() {
      _openQ.apply(this, arguments);
      cleanupLegacy();
      renderGrid();
      startTimer();
    };
  }

  // Init stock on load (catch-up after closed app)
  try { ensureStock(); saveState(); } catch(e) {}
  // If panel already in DOM, prepare grid
  if (document.getElementById('questsReadyGrid')) {
    cleanupLegacy();
    renderGrid();
  }

  console.info('[Crônicas do Éter] Missões prontas v53 ativas');
})();

function closeQuests() {
  animateOverlayClose(document.getElementById('questsOverlay'));
}
function allKnownCharacters() {
  const byId = new Map();
  (typeof charLib !== 'undefined' ? charLib : []).forEach(c => byId.set(c.id, c));
  (state.units || []).filter(u => u.kind === 'Personagem').forEach(u => {
    if (u.fromCharLib && byId.has(u.fromCharLib)) return;
    byId.set(u.id || ('battle-' + u.name), { id: u.fromCharLib || u.id || u.name, name: u.name, _battleRef: true, _unit: u });
  });
  return [...byId.values()];
}
function applyRewardToCharacter(refId, name, xp, coins) {
  // Update library
  if (typeof charLib !== 'undefined') {
    const c = charLib.find(x => x.id === refId) || charLib.find(x => x.name === name);
    if (c) {
      c.xp = Math.max(0, Number(c.xp) || 0) + xp;
      c.coins = Math.max(0, Number(c.coins) || 0) + coins;
    }
  }
  // Update battle units
  (state.units || []).forEach(u => {
    if (u.kind !== 'Personagem') return;
    if ((refId && (u.fromCharLib === refId || u.id === refId)) || u.name === name) {
      u.xp = Math.max(0, Number(u.xp) || 0) + xp;
      u.coins = Math.max(0, Number(u.coins) || 0) + coins;
      if (typeof processXpLevelUps === 'function') processXpLevelUps(u);
      else if (typeof ensureBaseStats === 'function') ensureBaseStats(u);
    }
  });
}
function renderQuests() {
  const pending = questsState.quests.filter(q => !q.completed);
  const done = questsState.quests.filter(q => q.completed);
  const fmt = (q) => {
    const parts = (q.participantNames || []).join(', ') || '—';
    return `<div class="quest-card ${q.completed ? 'done' : ''}" role="listitem">
      <div class="row between" style="flex-wrap:wrap;gap:6px">
        <div>
          <h3 style="margin:0">${esc(q.title)}</h3>
          <div class="tiny muted">${esc(q.difficulty || 'Normal')} · ${esc(parts)}</div>
        </div>
        <span class="tag">${q.rewardXp || 0} XP · ${q.rewardCoins || 0} moedas</span>
      </div>
      ${q.desc ? `<p class="small muted">${esc(q.desc)}</p>` : ''}
      <div class="row" style="margin-top:8px;flex-wrap:wrap;gap:6px">
        <button type="button" class="secondary small-btn" data-q-view="${esc(q.id)}">Detalhes</button>
        ${q.completed
          ? `<span class="tag" aria-label="Missão concluída">Concluída</span>
             <button type="button" class="danger small-btn" data-q-remove-done="${esc(q.id)}" title="Remove da lista sem retirar recompensas">Remover</button>`
          : `<button type="button" class="small-btn" data-q-done="${esc(q.id)}">Concluir</button>
             <button type="button" class="secondary small-btn" data-q-edit="${esc(q.id)}">Editar</button>
             <button type="button" class="danger small-btn" data-q-del="${esc(q.id)}">Excluir</button>`}
      </div>
    </div>`;
  };
  document.getElementById('questsPending').innerHTML = pending.map(fmt).join('') || '<p class="small muted">Nenhuma missão pendente.</p>';
  document.getElementById('questsDone').innerHTML = done.map(fmt).join('') || '<p class="small muted">Nenhuma missão concluída.</p>';
  document.querySelectorAll('[data-q-done]').forEach(b => b.onclick = () => completeQuest(b.dataset.qDone));
  document.querySelectorAll('[data-q-edit]').forEach(b => b.onclick = () => openQuestForm(b.dataset.qEdit));
  document.querySelectorAll('[data-q-del]').forEach(b => b.onclick = () => {
    const q = questsState.quests.find(x => x.id === b.dataset.qDel);
    if (!q || q.completed) return;
    if (!confirm(`Excluir a missão "${q.title}"?`)) return;
    questsState.quests = questsState.quests.filter(x => x.id !== q.id);
    saveQuestsState();
    renderQuests();
  });
  document.querySelectorAll('[data-q-remove-done]').forEach(b => b.onclick = () => {
    const q = questsState.quests.find(x => x.id === b.dataset.qRemoveDone);
    if (!q || !q.completed) return;
    if (!confirm(`Remover "${q.title}" da lista de concluídas?\nAs recompensas já entregues NÃO serão retiradas.`)) return;
    // Apenas limpa a lista — não estorna XP/moedas e não redistribui
    questsState.quests = questsState.quests.filter(x => x.id !== q.id);
    saveQuestsState();
    renderQuests();
  });
  document.querySelectorAll('[data-q-view]').forEach(b => b.onclick = () => {
    const q = questsState.quests.find(x => x.id === b.dataset.qView);
    if (!q) return;
    modal(q.title, `<div class="formstack">
      <div class="notice">${esc(q.difficulty)} · ${q.completed ? 'Concluída' : 'Pendente'}</div>
      <p>${esc(q.desc || 'Sem descrição')}</p>
      <div class="tiny"><b>Participantes:</b> ${esc((q.participantNames||[]).join(', ') || '—')}</div>
      <div class="tiny"><b>Recompensa:</b> ${q.rewardXp||0} XP e ${q.rewardCoins||0} moedas para cada participante</div>
      ${q.completedAt ? `<div class="tiny muted">Concluída em ${esc(q.completedAt)}</div>` : ''}
      <button type="button" class="secondary" id="qViewClose">Fechar</button>
    </div>`);
    document.getElementById('qViewClose').onclick = close;
  });
}
function openQuestForm(id) {
  const q = id ? questsState.quests.find(x => x.id === id) : null;
  const chars = allKnownCharacters();
  const checks = chars.map(c => {
    const selected = q && (q.participantIds || []).includes(c.id);
    return `<label class="check-label" style="display:block;margin:4px 0">
      <input type="checkbox" data-qp-id="${esc(c.id)}" data-qp-name="${esc(c.name)}" ${selected?'checked':''}> ${esc(c.name)}
    </label>`;
  }).join('') || '<p class="small muted">Cadastre personagens na Biblioteca ou adicione-os à batalha.</p>';
  const diffs = ['Fácil','Normal','Difícil','Épica','Lendária'];
  modal(q ? 'Editar missão' : 'Nova missão', `<div class="formstack">
    <label>Título<input id="qTitle" value="${esc(q?.title || '')}" required></label>
    <label>Descrição<textarea id="qDesc" rows="3">${esc(q?.desc || '')}</textarea></label>
    <label>Dificuldade<select id="qDiff">${diffs.map(d => `<option ${ (q?.difficulty||'Normal')===d?'selected':''}>${d}</option>`).join('')}</select></label>
    <div class="grid2">
      <label>XP (cada um)<input id="qXp" type="number" min="0" value="${q?.rewardXp ?? 100}"></label>
      <label>Moedas (cada um)<input id="qCoins" type="number" min="0" value="${q?.rewardCoins ?? 50}"></label>
    </div>
    <div class="tiny" style="margin-top:6px"><b>Participantes</b></div>
    <div style="max-height:200px;overflow:auto;border:1px solid var(--line);border-radius:10px;padding:8px">${checks}</div>
    <div class="row"><button type="button" id="qSave">Salvar</button><button type="button" class="secondary" id="qCancel">Cancelar</button></div>
  </div>`);
  document.getElementById('qCancel').onclick = close;
  document.getElementById('qSave').onclick = () => {
    const title = document.getElementById('qTitle').value.trim();
    if (!title) { alert('Informe o título.'); return; }
    const ids = []; const names = [];
    document.querySelectorAll('[data-qp-id]:checked').forEach(el => {
      ids.push(el.dataset.qpId);
      names.push(el.dataset.qpName);
    });
    if (!ids.length) { alert('Selecione ao menos um participante.'); return; }
    const obj = {
      id: q?.id || newId('quest'),
      title,
      desc: document.getElementById('qDesc').value.trim(),
      difficulty: document.getElementById('qDiff').value,
      participantIds: ids,
      participantNames: names,
      rewardXp: Math.max(0, Math.floor(Number(document.getElementById('qXp').value) || 0)),
      rewardCoins: Math.max(0, Math.floor(Number(document.getElementById('qCoins').value) || 0)),
      completed: q?.completed || false,
      rewardsGranted: !!q?.rewardsGranted,
      completedAt: q?.completedAt || null
    };
    if (q) Object.assign(q, obj);
    else questsState.quests.push(obj);
    saveQuestsState();
    close();
    renderQuests();
  };
}
function completeQuest(id) {
  const q = questsState.quests.find(x => x.id === id);
  if (!q || q.completed || q.rewardsGranted) {
    alert('Esta missão já foi concluída ou as recompensas já foram entregues.');
    return;
  }
  if (!confirm(`Concluir "${q.title}"?\nCada participante receberá ${q.rewardXp||0} XP e ${q.rewardCoins||0} moedas.`)) return;
  const xp = Math.max(0, Math.floor(Number(q.rewardXp) || 0));
  const coins = Math.max(0, Math.floor(Number(q.rewardCoins) || 0));
  (q.participantIds || []).forEach((pid, i) => {
    const name = (q.participantNames || [])[i] || '';
    applyRewardToCharacter(pid, name, xp, coins);
  });
  q.completed = true;
  q.rewardsGranted = true;
  q.completedAt = new Date().toLocaleString('pt-BR');
  saveQuestsState();
  if (typeof saveCharLib === 'function') saveCharLib();
  if (typeof save === 'function') save();
  
  renderQuests();
  alert('Missão concluída e recompensas distribuídas.');
  try { playSfx('confirm'); } catch (e) {}
}

// Wire top buttons
document.getElementById('openMapsBtn')?.addEventListener('click', openMaps);
document.getElementById('mapsBackBtn')?.addEventListener('click', closeMaps);
document.getElementById('mapsNewBtn')?.addEventListener('click', () => editMapMeta(null));
document.getElementById('openQuestsBtn')?.addEventListener('click', openQuests);
document.getElementById('questsBackBtn')?.addEventListener('click', closeQuests);
document.getElementById('questsNewBtn')?.addEventListener('click', () => openQuestForm(null));
document.getElementById('a11yTextBtn')?.addEventListener('click', () => {
  a11yLarge = !a11yLarge;
  try { localStorage.setItem(A11Y_KEY, a11yLarge ? '1' : '0'); } catch (e) {}
  applyA11yText();
});





// ========== ATUALIZAÇÃO 47 — MELHORIAS ==========
(function initUpdate47() {
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $47 = (s, r=document) => r.querySelector(s);

  // 1) Barra de vida e mana com transição visual.
  const originalRender47 = render;
  let battleResultShown47 = false;
  render = function(...args) {
    const result = originalRender47.apply(this, args);
    requestAnimationFrame(() => {
      document.querySelectorAll('#units .hp-fill, #units .mana-fill, #units .bar-fill, #units [data-bar], #units .bar > i').forEach(el => el.classList.add('ce-animated-bar'));
      document.querySelectorAll('#units .unit-card, #units .participant-card').forEach(el => el.classList.add('ce-appear'));
    });
    checkBattleResult47();
    return result;
  };

  // 2) Telas de vitória e derrota, verificadas pelos participantes presentes.
  function checkBattleResult47() {
    if (battleResultShown47 || !state || !Array.isArray(state.units) || !state.units.length) return;
    const heroes = state.units.filter(u => u.kind === 'Personagem');
    const enemies = state.units.filter(u => u.kind === 'Monstro');
    if (!heroes.length || !enemies.length) return;
    const heroesDown = heroes.every(u => Number(u.hp) <= 0);
    const enemiesDown = enemies.every(u => Number(u.hp) <= 0);
    if (!heroesDown && !enemiesDown) return;
    battleResultShown47 = true;
    const victory = enemiesDown && !heroesDown;
    const overlay = document.createElement('div');
    overlay.className = 'ce-result-overlay';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:99990;display:grid;place-items:center;padding:20px;background:#070a10dd;backdrop-filter:blur(7px);';
    overlay.innerHTML = `<div style="width:min(100%,440px);padding:26px;border:1px solid var(--gold);border-radius:20px;background:var(--panel-grad,var(--panel));text-align:center;box-shadow:0 18px 60px #0009" class="ce-appear">
      <div style="font-size:3rem;margin-bottom:8px">${victory ? '🏆' : '🌑'}</div>
      <h2 style="margin:0 0 8px">${victory ? 'Vitória!' : 'Derrota'}</h2>
      <p class="muted">${victory ? 'Todos os inimigos foram derrotados.' : 'Todos os participantes aliados foram derrotados.'}</p>
      <button type="button" id="ceResultClose47">Continuar</button>
    </div>`;
    document.body.appendChild(overlay);
    $47('#ceResultClose47', overlay).onclick = () => overlay.remove();
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
  }

  // Recolher/Expandir painéis: reescrito na Atualização 50 (initPanels50)

  // 4) Animações de abertura em opções e seções expansíveis.
  document.addEventListener('toggle', e => {
    if (e.target instanceof HTMLDetailsElement && e.target.open) e.target.classList.add('ce-appear');
  }, true);
  document.addEventListener('click', e => {
    const target = e.target.closest('button, [role="button"]');
    if (!target || target.id === 'ceResultClose47') return;
    const parent = target.closest('.panel, .card, .section');
    if (parent) parent.classList.add('ce-appear');
  });

  // 5) Ordenação alfabética e filtro de temas.
  const themeSelect = $47('#themeSelect');
  if (themeSelect) {
    const current = themeSelect.value;
    const options = [...themeSelect.options].sort((a,b) => a.textContent.localeCompare(b.textContent,'pt-BR',{sensitivity:'base'}));
    themeSelect.replaceChildren(...options);
    themeSelect.value = current;
    /* filtro de temas removido na Atualização 48 */
  }

  // 6) Missões prontas — DESATIVADO (substituído pelo painel estático v53)
  if (false && $47('#questsOverlay .quests-wrap > .row') && $47('#ceReadyQuests47') === null) {
    const box = document.createElement('section');
    box.id = 'ceReadyQuests47';
    box.className = 'ce-appear';
    box.style.cssText = 'margin:12px 0;padding:12px;border:1px solid var(--line);border-radius:14px;background:var(--panel)';
    box.innerHTML = `<div class="row between" style="flex-wrap:wrap;gap:8px"><div><b>Missões prontas</b><div class="tiny muted">Sugestões renovadas a cada 24 horas.</div></div><span class="tag" id="ceQuestRefresh47"></span></div><div id="ceReadyQuestGrid47" class="grid2" style="margin-top:10px"></div>`;
    questHead.insertAdjacentElement('afterend', box);
    const templates = [
      {title:'Ecos da Floresta',difficulty:'Fácil',desc:'Investigue os sinais estranhos que surgiram em uma região florestal.',rewardXp:80,rewardCoins:35},
      {title:'Rastro dos Saqueadores',difficulty:'Normal',desc:'Siga as pistas deixadas por um grupo de saqueadores e recupere os bens perdidos.',rewardXp:140,rewardCoins:65},
      {title:'Ruínas Esquecidas',difficulty:'Difícil',desc:'Explore ruínas antigas e descubra o que está escondido em seu interior.',rewardXp:220,rewardCoins:100},
      {title:'O Guardião Adormecido',difficulty:'Épica',desc:'Encontre uma passagem protegida por uma criatura ancestral.',rewardXp:350,rewardCoins:160},
      {title:'O Selo do Éter',difficulty:'Lendária',desc:'Investigue uma ruptura misteriosa ligada à energia do Éter.',rewardXp:500,rewardCoins:250}
    ];
    const key = 'ce_ready_quests_rotation_v47';
    let rotation = {};
    try { rotation = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch(e) {}
    const day = Math.floor(Date.now() / 86400000);
    if (rotation.day !== day) {
      rotation = {day, order: templates.map((_,i)=>i).sort(()=>Math.random()-.5).slice(0,3)};
      try { localStorage.setItem(key, JSON.stringify(rotation)); } catch(e) {}
    }
    const grid = $47('#ceReadyQuestGrid47');
    const refresh = $47('#ceQuestRefresh47');
    refresh.textContent = 'Renova em até 24h';
    grid.innerHTML = (rotation.order || [0,1,2]).map(i => {
      const t = templates[i];
      return `<article style="padding:10px;border:1px solid var(--line);border-radius:10px"><b>${t.title}</b><div class="tiny muted">${t.difficulty} · ${t.rewardXp} XP · ${t.rewardCoins} moedas</div><p class="tiny">${t.desc}</p><button type="button" class="small-btn" data-ready-quest47="${i}">Adicionar missão</button></article>`;
    }).join('');
    grid.addEventListener('click', e => {
      const btn = e.target.closest('[data-ready-quest47]');
      if (!btn) return;
      const t = templates[Number(btn.dataset.readyQuest47)];
      const chars = allKnownCharacters();
      if (!chars.length) { alert('Cadastre ou adicione um personagem antes de aceitar uma missão.'); return; }
      const checks = chars.map(c => `<label style="display:block;margin:6px 0"><input type="checkbox" data-rq-id="${esc(c.id)}" data-rq-name="${esc(c.name)}"> ${esc(c.name)}</label>`).join('');
      modal('Adicionar missão pronta', `<div class="formstack"><p>${esc(t.desc)}</p><b>Escolha os participantes:</b><div style="max-height:190px;overflow:auto">${checks}</div><button type="button" id="ceAcceptReady47">Adicionar à minha lista</button><button type="button" class="secondary" id="ceCancelReady47">Cancelar</button></div>`);
      $47('#ceCancelReady47').onclick = close;
      $47('#ceAcceptReady47').onclick = () => {
        const ids=[], names=[];
        document.querySelectorAll('[data-rq-id]:checked').forEach(el=>{ids.push(el.dataset.rqId);names.push(el.dataset.rqName);});
        if (!ids.length) { alert('Selecione ao menos um participante.'); return; }
        questsState.quests.push({id:newId('quest'),title:t.title,desc:t.desc,difficulty:t.difficulty,participantIds:ids,participantNames:names,rewardXp:t.rewardXp,rewardCoins:t.rewardCoins,completed:false,rewardsGranted:false,completedAt:null,readyTemplate:true});
        saveQuestsState(); close(); renderQuests();
      };
    });
  }

  // 7) Animação de entrada: uma vez por sessão, usando a logo já existente.
  if (!sessionStorage.getItem('ce_intro_seen47')) {
    sessionStorage.setItem('ce_intro_seen47','1');
    const intro = document.createElement('div');
    intro.id = 'ceIntro';
    intro.innerHTML = `<div class="ce-intro-glow"></div><img src="./logo.jpg" alt="Crônicas do Éter"><div style="position:absolute;bottom:18%;font-size:.72rem;letter-spacing:.24em;color:#d7ad62">CRÔNICAS DO ÉTER</div>`;
    document.body.appendChild(intro);
    const finish = () => { intro.classList.add('ce-intro-out'); setTimeout(()=>intro.remove(),700); };
    setTimeout(finish, reducedMotion ? 300 : 1900);
    intro.addEventListener('click', finish, {once:true});
  }
})();

renderBestiary();
renderCharLib();
render();

// ========== ATUALIZAÇÃO 50 — RECOLHER/EXPANDIR PAINÉIS (padrão único) ==========
// Um único mecanismo para todos os painéis de <main>. Recolhido = só o título + botão.
// O conteúdo apenas fica oculto por CSS (display:none): nada é removido nem reiniciado.
(function initPanels50() {
  const KEY = 'ce_panel_collapse_v50';
  const readMap = () => { try { const m = JSON.parse(localStorage.getItem(KEY) || '{}'); return (m && typeof m === 'object') ? m : {}; } catch (e) { return {}; } };
  const writeMap = (m) => { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {} };
  const slug = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  function setCollapsed(panel, btn, collapsed) {
    panel.classList.toggle('ce-panel-collapsed', collapsed);
    btn.textContent = collapsed ? '▼' : '▲';
    btn.title = collapsed ? 'Expandir painel' : 'Recolher painel';
    btn.setAttribute('aria-label', btn.title);
    btn.setAttribute('aria-expanded', String(!collapsed));
  }
  document.querySelectorAll('main > section.panel').forEach(panel => {
    if (panel.dataset.cePanel50) return;
    const title = panel.querySelector('h2');
    if (!title) return;
    let head = title;
    while (head.parentElement && head.parentElement !== panel) head = head.parentElement;
    panel.dataset.cePanel50 = '1';
    head.classList.add('ce-head');
    title.classList.add('ce-title');
    // Dentro do cabeçalho, tudo que não é o título (nem um ancestral dele) só aparece expandido
    head.classList.add('ce-keep');
    for (let n = title.parentElement; n && n !== panel; n = n.parentElement) n.classList.add('ce-keep');
    if (head !== title) {
      head.querySelectorAll('*').forEach(el => {
        if (el === title || el.classList.contains('ce-keep') || title.contains(el)) return;
        el.classList.add('ce-only-expanded');
      });
    }
    const id = panel.id || ('panel-' + slug(title.textContent));
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'secondary ce-panel-toggle';
    btn.dataset.panelKey = id;
    panel.appendChild(btn);
    setCollapsed(panel, btn, !!readMap()[id]);
    btn.addEventListener('click', ev => {
      ev.preventDefault(); ev.stopPropagation();
      const c = !panel.classList.contains('ce-panel-collapsed');
      setCollapsed(panel, btn, c);
      const m = readMap(); m[id] = c; writeMap(m);
      try { playSfx('ui'); } catch (e) {}
    });
  });
})();



// Crônicas do Éter — suporte offline e atualização do aplicativo instalado.
// O site continua funcionando normalmente quando aberto com conexão.
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(err => {
      console.warn('Não foi possível ativar o modo offline:', err);
    });
  });
}


// ========== ATUALIZAÇÃO 48 ==========
(function initUpdate48() {
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r=document) => r.querySelector(s);

  // 1) Animações de painéis mais elaboradas
  document.querySelectorAll('main .panel, main .card').forEach((p, i) => {
    p.classList.add('ce-panel-open-anim');
    if (!reduced) p.style.animationDelay = (i % 6) * 40 + 'ms';
  });

  // 2) Transições: usam animateOverlayOpen/Close (sem MutationObserver)

  // 3) Estilos sonoros — UI no header perto do volume
  const volLabel = document.querySelector('label.tiny[title="Volume"], #sfxVolume')?.closest('label') || document.getElementById('sfxVolume')?.parentElement;
  if (volLabel && !document.getElementById('ceSfxStyle48')) {
    const wrap = document.createElement('label');
    wrap.className = 'tiny ce-sfx-style';
    wrap.title = 'Estilo sonoro';
    wrap.innerHTML = `Som <select id="ceSfxStyle48" aria-label="Estilo sonoro">
      <option value="ether">Éter</option>
      <option value="crystal">Cristal</option>
      <option value="soft">Suave</option>
      <option value="classic">Clássico</option>
    </select>`;
    volLabel.parentElement.insertBefore(wrap, volLabel.nextSibling);
    const sel = document.getElementById('ceSfxStyle48');
    if (sel) {
      sel.value = (typeof sfxCfg !== 'undefined' && sfxCfg.style) || 'ether';
      sel.onchange = () => {
        if (typeof sfxCfg === 'undefined') return;
        sfxCfg.style = sel.value;
        if (typeof saveSfxCfg === 'function') saveSfxCfg();
        try { playSfx('ui'); } catch (e) {}
      };
    }
  }

  // 4) Partículas nos painéis
  function particleColor() {
    try {
      const cs = getComputedStyle(document.documentElement);
      return cs.getPropertyValue('--gold').trim() || cs.getPropertyValue('--blue').trim() || '#d7ad62';
    } catch (e) { return '#d7ad62'; }
  }
  function addParticles(panel) {
    if (reduced || panel.querySelector('.ce-particles')) return;
    const layer = document.createElement('div');
    layer.className = 'ce-particles';
    layer.setAttribute('aria-hidden', 'true');
    const n = 1;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      const size = 2 + Math.random() * 1.5;
      s.style.width = size + 'px';
      s.style.height = size + 'px';
      s.style.left = (2 + Math.random() * 96) + '%';
      s.style.bottom = (Math.random() * 70) + '%';
      s.style.animationDuration = (3 + Math.random() * 6) + 's';
      s.style.animationDelay = (Math.random() * 4) + 's';
      s.style.background = particleColor();
      s.style.boxShadow = '0 0 8px ' + particleColor();
      s.style.opacity = String(0.25 + Math.random() * 0.35);
      layer.appendChild(s);
    }
    panel.insertBefore(layer, panel.firstChild);
  }
  function refreshParticles() {
    document.querySelectorAll('.ce-particles span').forEach(s => {
      s.style.background = particleColor();
      s.style.boxShadow = '0 0 6px ' + particleColor();
    });
  }
  document.querySelectorAll('main .panel').forEach(addParticles);
  const themeSel = document.getElementById('themeSelect');
  if (themeSel) {
    themeSel.addEventListener('change', () => setTimeout(refreshParticles, 50));
  }

  // 5) Temporizador de missões prontas + botão Atualizar
  const QUEST_TIMER_KEY = 'ce_ready_quests_timer_v48';
  function loadQuestTimerCfg() {
    try {
      const raw = JSON.parse(localStorage.getItem(QUEST_TIMER_KEY) || '{}');
      return {
        intervalMin: Math.max(5, Math.min(24 * 60, Number(raw.intervalMin) || 24 * 60)),
        lastRefresh: Number(raw.lastRefresh) || 0
      };
    } catch (e) {
      return { intervalMin: 24 * 60, lastRefresh: 0 };
    }
  }
  function saveQuestTimerCfg(cfg) {
    try { localStorage.setItem(QUEST_TIMER_KEY, JSON.stringify(cfg)); } catch (e) {}
  }
  function forceReadyQuestRefresh() {
    const key = 'ce_ready_quests_rotation_v47';
    try {
      const templatesLen = 5;
      const order = [0,1,2,3,4].sort(() => Math.random() - 0.5).slice(0, 3);
      localStorage.setItem(key, JSON.stringify({ day: -1, order, forced: Date.now() }));
    } catch (e) {}
    const cfg = loadQuestTimerCfg();
    cfg.lastRefresh = Date.now();
    saveQuestTimerCfg(cfg);
  }
  // Patch ready quests UI when quests open
  const origOpenQuests = window.openQuests;
  if (typeof openQuests === 'function') {
    const _oq = openQuests;
    window.openQuests = openQuests = function() {
      _oq.apply(this, arguments);
      setTimeout(() => {
        const box = document.getElementById('ceReadyQuests47');
        if (!box || box.dataset.ceTimer48) return;
        box.dataset.ceTimer48 = '1';
        const cfg = loadQuestTimerCfg();
        const row = document.createElement('div');
        row.className = 'row';
        row.style.cssText = 'flex-wrap:wrap;gap:8px;margin-top:8px;align-items:end';
        row.innerHTML = `
          <label class="tiny">Intervalo (min)
            <input type="number" id="ceQuestInterval48" min="5" max="10080" step="5" value="${cfg.intervalMin}" style="width:90px">
          </label>
          <button type="button" class="secondary small-btn" id="ceQuestSaveInterval48">Salvar intervalo</button>
          <button type="button" class="small-btn" id="ceQuestForceRefresh48">Atualizar</button>
          <span class="tiny muted" id="ceQuestTimerHint48"></span>`;
        box.appendChild(row);
        const updateHint = () => {
          const c = loadQuestTimerCfg();
          const left = Math.max(0, c.lastRefresh + c.intervalMin * 60000 - Date.now());
          const m = Math.floor(left / 60000);
          const s = Math.floor((left % 60000) / 1000);
          const el = document.getElementById('ceQuestTimerHint48');
          if (el) el.textContent = c.lastRefresh ? `Próxima renovação automática em ~${m}m ${s}s` : 'Renovação automática pelo intervalo';
        };
        updateHint();
        document.getElementById('ceQuestSaveInterval48').onclick = () => {
          const v = Math.max(5, Math.min(10080, Number(document.getElementById('ceQuestInterval48').value) || 1440));
          const c = loadQuestTimerCfg();
          c.intervalMin = v;
          saveQuestTimerCfg(c);
          updateHint();
          alert('Intervalo salvo: ' + v + ' minutos.');
        };
        document.getElementById('ceQuestForceRefresh48').onclick = () => {
          forceReadyQuestRefresh();
          // Re-render ready grid by simulating day change
          try {
            const key = 'ce_ready_quests_rotation_v47';
            localStorage.removeItem(key);
          } catch (e) {}
          forceReadyQuestRefresh();
          alert('Missões prontas renovadas.');
          try { if (typeof renderQuests === 'function') renderQuests(); } catch (e) {}
        };
        // Auto refresh if interval passed
        const c = loadQuestTimerCfg();
        if (c.lastRefresh && Date.now() - c.lastRefresh > c.intervalMin * 60000) {
          forceReadyQuestRefresh();
        }
        if (!c.lastRefresh) {
          c.lastRefresh = Date.now();
          saveQuestTimerCfg(c);
        }
      }, 200);
    };
  }

  // 8) Som na animação de entrada
  const intro = document.getElementById('ceIntro');
  if (intro && !intro.dataset.sfx48) {
    intro.dataset.sfx48 = '1';
    const playIntro = () => {
      try {
        if (typeof sfxCfg !== 'undefined' && !sfxCfg.enabled) return;
        if (typeof ensureAudio === 'function') ensureAudio();
        if (typeof _tone === 'function') {
          _tone(320, 0.2, 'sine', 0.05);
          _tone(480, 0.25, 'triangle', 0.04, 0.12);
          _tone(720, 0.3, 'sine', 0.035, 0.28);
          _tone(1080, 0.35, 'sine', 0.025, 0.45);
        }
      } catch (e) {}
    };
    // Tentar no primeiro gesto do usuário se autoplay bloquear
    playIntro();
    const once = () => { playIntro(); document.removeEventListener('pointerdown', once); };
    document.addEventListener('pointerdown', once, { once: true });
  }

  // 9) Brilho nas barras de HP/Mana
  function enhanceBars() {
    document.querySelectorAll('#units .hp-fill, #units .mana-fill, #units .bar > i, #units [data-bar]').forEach(el => {
      el.classList.add('ce-animated-bar', 'ce-bar-shine');
      if (el.classList.contains('hp-fill') || /hp/i.test(el.className)) el.classList.add('hp-like');
    });
  }
  enhanceBars();
  const _r = render;
  if (typeof render === 'function') {
    render = function() {
      const out = _r.apply(this, arguments);
      requestAnimationFrame(enhanceBars);
      return out;
    };
  }

  // 10) Detalhes decorativos em painéis
  const decorSymbols = ['✦', '✧', '⟡', '◈', '⬡', '◉'];
  document.querySelectorAll('main .panel').forEach((p, i) => {
    if (p.querySelector('.ce-decor')) return;
    const d = document.createElement('span');
    d.className = 'ce-decor';
    d.setAttribute('aria-hidden', 'true');
    d.textContent = decorSymbols[i % decorSymbols.length];
    p.appendChild(d);
  });

  // Re-aplicar partículas/cores ao mudar tema
  const origApply = window.applyTheme;
  if (typeof applyTheme === 'function') {
    const _at = applyTheme;
    applyTheme = function(theme) {
      const r = _at.apply(this, arguments);
      setTimeout(() => {
        refreshParticles();
        enhanceBars();
      }, 30);
      return r;
    };
  }


  // Fundo com partículas globais
  if (!reduced && !document.querySelector('.ce-bg-particles')) {
    const bg = document.createElement('div');
    bg.className = 'ce-bg-particles';
    bg.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 4; i++) {
      const s = document.createElement('span');
      const size = 2 + Math.random() * 5;
      s.style.width = size + 'px';
      s.style.height = size + 'px';
      s.style.left = (Math.random() * 100) + '%';
      s.style.bottom = (-10 - Math.random() * 20) + '%';
      s.style.animationDuration = (12 + Math.random() * 18) + 's';
      s.style.animationDelay = (Math.random() * 10) + 's';
      bg.appendChild(s);
    }
    document.body.insertBefore(bg, document.body.firstChild);
  }

  // Decorações nas bordas dos painéis
  const edgeSym = ['⟡', '✦', '⬡', '◈', '✧', '◉'];
  document.querySelectorAll('main .panel').forEach((p, i) => {
    if (p.querySelector('.ce-decor-edge')) return;
    ['tl','tr','bl','br'].forEach((pos, j) => {
      const e = document.createElement('span');
      e.className = 'ce-decor-edge ' + pos;
      e.setAttribute('aria-hidden', 'true');
      e.textContent = edgeSym[(i + j) % edgeSym.length];
      p.appendChild(e);
    });
  });

  // Animar modais ao abrir
  const modalRoot = document.getElementById('modal');
  if (modalRoot && !modalRoot.dataset.ceAnim49) {
    modalRoot.dataset.ceAnim49 = '1';
    const mo = new MutationObserver(() => {
      // Atualização 50: só mexe na classe se ela existir. classList.remove() de uma classe ausente
      // ainda regrava o atributo, o que reacionava este observador em laço infinito (página travada).
      if (modalRoot.classList.contains('open') && modalRoot.classList.contains('ce-modal-leave')) {
        modalRoot.classList.remove('ce-modal-leave');
      }
    });
    mo.observe(modalRoot, { attributes: true, attributeFilter: ['class'] });
  }
  console.info('[Crônicas do Éter] Atualização 49 carregada');

// ========== ATUALIZAÇÃO 51 — Temporizador de Missões prontas + temas ==========
(function initUpdate51() {
  const READY_KEY = 'ce_ready_quests_v51';
  const TEMPLATES = [
    {title:'Ecos da Floresta',difficulty:'Fácil',desc:'Investigue os sinais estranhos que surgiram em uma região florestal.',rewardXp:80,rewardCoins:35},
    {title:'Rastro dos Saqueadores',difficulty:'Normal',desc:'Siga as pistas deixadas por um grupo de saqueadores e recupere os bens perdidos.',rewardXp:140,rewardCoins:65},
    {title:'Ruínas Esquecidas',difficulty:'Difícil',desc:'Explore ruínas antigas e descubra o que está escondido em seu interior.',rewardXp:220,rewardCoins:100},
    {title:'O Guardião Adormecido',difficulty:'Épica',desc:'Encontre uma passagem protegida por uma criatura ancestral.',rewardXp:350,rewardCoins:160},
    {title:'O Selo do Éter',difficulty:'Lendária',desc:'Investigue uma ruptura misteriosa ligada à energia do Éter.',rewardXp:500,rewardCoins:250},
    {title:'Névoa do Vale',difficulty:'Normal',desc:'Atravessse a névoa e descubra o que está afetando os viajantes.',rewardXp:160,rewardCoins:70},
    {title:'Cristal Quebrado',difficulty:'Difícil',desc:'Recupere fragmentos de um cristal de Éter antes que caia em mãos erradas.',rewardXp:260,rewardCoins:120},
    {title:'Chamado das Sombras',difficulty:'Épica',desc:'Uma presença sombria ameaça a região. Investigue e contenha o perigo.',rewardXp:400,rewardCoins:180}
  ];
  const INTERVALS = [
    { ms: 15 * 60 * 1000, label: '15 minutos' },
    { ms: 30 * 60 * 1000, label: '30 minutos' },
    { ms: 45 * 60 * 1000, label: '45 minutos' },
    { ms: 60 * 60 * 1000, label: '1 hora' },
    { ms: 3 * 60 * 60 * 1000, label: '3 horas' },
    { ms: 6 * 60 * 60 * 1000, label: '6 horas' },
    { ms: 12 * 60 * 60 * 1000, label: '12 horas' },
    { ms: 24 * 60 * 60 * 1000, label: '24 horas' },
    { ms: 0, label: 'Personalizado…' }
  ];

  function loadReadyState() {
    let data = null;
    try { data = JSON.parse(localStorage.getItem(READY_KEY) || 'null'); } catch (e) { data = null; }
    // Migrar configuração antiga v48 se existir
    let legacy = null;
    try { legacy = JSON.parse(localStorage.getItem('ce_ready_quests_timer_v48') || 'null'); } catch (e) {}
    if (!data || typeof data !== 'object') {
      const intervalMs = legacy && legacy.intervalMin
        ? Math.max(60 * 1000, Number(legacy.intervalMin) * 60 * 1000)
        : 24 * 60 * 60 * 1000;
      data = {
        intervalMs,
        nextRefreshAt: Date.now() + intervalMs,
        order: null,
        slotCount: 3
      };
    }
    data.intervalMs = Math.max(60 * 1000, Number(data.intervalMs) || 24 * 60 * 60 * 1000);
    data.nextRefreshAt = Number(data.nextRefreshAt) || (Date.now() + data.intervalMs);
    data.slotCount = Math.max(1, Math.min(6, Number(data.slotCount) || 3));
    if (!Array.isArray(data.order) || !data.order.length) {
      data.order = shuffleIndices(TEMPLATES.length).slice(0, data.slotCount);
    }
    return data;
  }

  function saveReadyState() {
    try { localStorage.setItem(READY_KEY, JSON.stringify(readyQuestState)); } catch (e) {}
  }

  function shuffleIndices(n) {
    const a = Array.from({ length: n }, (_, i) => i);
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function refreshReadyQuests(preferDifferent) {
    const n = Math.min(readyQuestState.slotCount, TEMPLATES.length);
    let pool = shuffleIndices(TEMPLATES.length);
    if (preferDifferent && Array.isArray(readyQuestState.order) && readyQuestState.order.length) {
      const prev = new Set(readyQuestState.order);
      const others = pool.filter(i => !prev.has(i));
      if (others.length >= n) pool = others.concat(pool.filter(i => prev.has(i)));
    }
    readyQuestState.order = pool.slice(0, n);
    readyQuestState.nextRefreshAt = Date.now() + readyQuestState.intervalMs;
    saveReadyState();
  }

  function ensureReadyStock() {
    const now = Date.now();
    if (!readyQuestState.order || !readyQuestState.order.length) {
      refreshReadyQuests(false);
      return;
    }
    let guard = 0;
    while (readyQuestState.nextRefreshAt <= now && guard < 40) {
      refreshReadyQuests(true);
      guard++;
    }
    if (readyQuestState.nextRefreshAt <= now) {
      readyQuestState.nextRefreshAt = now + readyQuestState.intervalMs;
      saveReadyState();
    }
  }

  function formatCountdown(ms) {
    const t = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(t / 3600);
    const m = Math.floor((t % 3600) / 60);
    const s = t % 60;
    if (h > 0) return h + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  let readyQuestState = loadReadyState();
  let readyTimerHandle = null;

  function updateReadyTimerUi() {
    ensureReadyStock();
    const el = document.getElementById('ceReadyTimerDisplay51');
    const hint = document.getElementById('ceReadyTimerHint51');
    if (el) {
      const left = readyQuestState.nextRefreshAt - Date.now();
      el.textContent = formatCountdown(left);
      if (left <= 0) renderReadyQuestGrid51();
    }
    if (hint) {
      const mins = Math.round(readyQuestState.intervalMs / 60000);
      hint.textContent = 'Intervalo: ' + mins + ' min · ' + (readyQuestState.order || []).length + ' missões em oferta';
    }
  }

  function startReadyTimer() {
    if (readyTimerHandle) clearInterval(readyTimerHandle);
    updateReadyTimerUi();
    readyTimerHandle = setInterval(updateReadyTimerUi, 1000);
  }

  function renderReadyQuestGrid51() {
    const grid = document.getElementById('ceReadyQuestGrid47') || document.getElementById('ceReadyQuestGrid51');
    if (!grid) return;
    ensureReadyStock();
    const order = readyQuestState.order || [];
    grid.innerHTML = order.map(i => {
      const t = TEMPLATES[i];
      if (!t) return '';
      return '<article class="ce-ready-card51" style="padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--panel2,#0001)">' +
        '<b>' + escapeHtml51(t.title) + '</b>' +
        '<div class="tiny muted">' + escapeHtml51(t.difficulty) + ' · ' + t.rewardXp + ' XP · ' + t.rewardCoins + ' moedas</div>' +
        '<p class="tiny">' + escapeHtml51(t.desc) + '</p>' +
        '<button type="button" class="small-btn" data-ready-idx51="' + i + '">Adicionar missão</button></article>';
    }).join('');
    grid.querySelectorAll('[data-ready-idx51]').forEach(btn => {
      btn.onclick = () => acceptReadyQuest51(Number(btn.dataset.readyIdx51));
    });
    // animação leve
    grid.classList.remove('ce-appear');
    void grid.offsetWidth;
    grid.classList.add('ce-appear');
  }

  function escapeHtml51(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  function acceptReadyQuest51(idx) {
    const t = TEMPLATES[idx];
    if (!t) return;
    if (typeof allKnownCharacters !== 'function') {
      alert('Sistema de personagens indisponível.');
      return;
    }
    const chars = allKnownCharacters();
    if (!chars.length) {
      alert('Cadastre ou adicione um personagem antes de aceitar uma missão.');
      return;
    }
    const checks = chars.map(c =>
      '<label style="display:block;margin:6px 0"><input type="checkbox" data-rq51-id="' + escapeHtml51(c.id) +
      '" data-rq51-name="' + escapeHtml51(c.name) + '"> ' + escapeHtml51(c.name) + '</label>'
    ).join('');
    if (typeof modal !== 'function') {
      alert(t.title + '\n' + t.desc);
      return;
    }
    modal('Adicionar missão pronta',
      '<div class="formstack"><p>' + escapeHtml51(t.desc) + '</p>' +
      '<b>Escolha os participantes:</b><div style="max-height:190px;overflow:auto">' + checks + '</div>' +
      '<button type="button" id="ceAcceptReady51">Adicionar à minha lista</button>' +
      '<button type="button" class="secondary" id="ceCancelReady51">Cancelar</button></div>');
    const accept = document.getElementById('ceAcceptReady51');
    const cancel = document.getElementById('ceCancelReady51');
    if (cancel) cancel.onclick = () => { try { close(); } catch (e) {} };
    if (accept) accept.onclick = () => {
      const ids = [], names = [];
      document.querySelectorAll('[data-rq51-id]:checked').forEach(el => {
        ids.push(el.dataset.rq51Id);
        names.push(el.dataset.rq51Name);
      });
      if (!ids.length) { alert('Selecione ao menos um participante.'); return; }
      if (typeof questsState === 'undefined' || !Array.isArray(questsState.quests)) {
        alert('Lista de missões indisponível.');
        return;
      }
      const obj = {
        id: (typeof newId === 'function' ? newId('quest') : ('quest-' + Date.now())),
        title: t.title,
        desc: t.desc,
        difficulty: t.difficulty,
        participantIds: ids,
        participantNames: names,
        rewardXp: t.rewardXp,
        rewardCoins: t.rewardCoins,
        completed: false,
        rewardsGranted: false,
        completedAt: null,
        fromReadyTemplate: true
      };
      questsState.quests.push(obj);
      if (typeof saveQuestsState === 'function') saveQuestsState();
      try { close(); } catch (e) {}
      if (typeof renderQuests === 'function') renderQuests();
      try { playSfx('confirm'); } catch (e) {}
      alert('Missão adicionada à sua lista. O progresso fica salvo independentemente da renovação das ofertas.');
    };
  }

  function ensureReadyQuestsUI() {
    const wrap = document.querySelector('#questsOverlay .quests-wrap');
    if (!wrap) return;
    let box = document.getElementById('ceReadyQuests47');
    if (!box) {
      box = document.createElement('section');
      box.id = 'ceReadyQuests47';
      box.style.cssText = 'margin:12px 0;padding:12px;border:1px solid var(--line);border-radius:14px;background:var(--panel)';
      const head = wrap.querySelector(':scope > .row');
      if (head) head.insertAdjacentElement('afterend', box);
      else wrap.insertBefore(box, wrap.firstChild);
    }
    // UI estilo Loja
    if (!document.getElementById('ceReadyTimerDisplay51')) {
      box.innerHTML =
        '<div class="row between" style="flex-wrap:wrap;gap:8px;align-items:center">' +
          '<div class="row" style="gap:8px;align-items:center;flex-wrap:wrap">' +
            '<h3 style="margin:0">Missões prontas</h3>' +
            '<button type="button" class="secondary small-btn" id="ceReadyRefresh51" title="Renovar agora">Renovar agora</button>' +
            '<button type="button" class="secondary small-btn" id="ceReadySettings51" title="Configurações">⚙ Configurações</button>' +
          '</div>' +
          '<div style="text-align:right">' +
            '<div class="tiny muted">Próxima renovação</div>' +
            '<div class="shop-timer" id="ceReadyTimerDisplay51">--:--</div>' +
            '<div class="tiny muted" id="ceReadyTimerHint51">Intervalo</div>' +
          '</div>' +
        '</div>' +
        '<p class="tiny muted" style="margin:8px 0 0">Ofertas automáticas. Não alteram missões manuais, aceitas ou concluídas.</p>' +
        '<div id="ceReadyQuestGrid51" class="grid2" style="margin-top:12px"></div>';
      // also alias old grid id for compatibility
      const g = document.getElementById('ceReadyQuestGrid51');
      if (g) g.id = 'ceReadyQuestGrid51';
    }
    // fill interval select
    const sel = document.getElementById('ceReadyInterval51');
    if (sel && !sel.dataset.filled) {
      sel.dataset.filled = '1';
      const match = INTERVALS.find(x => x.ms && x.ms === readyQuestState.intervalMs);
      sel.innerHTML = INTERVALS.map(x =>
        '<option value="' + x.ms + '"' +
        ((match && x.ms === readyQuestState.intervalMs) || (!match && x.ms === 0) ? ' selected' : '') +
        '>' + x.label + '</option>'
      ).join('');
      if (!match) {
        const cw = document.getElementById('ceReadyCustomWrap51');
        if (cw) cw.style.display = '';
        const ci = document.getElementById('ceReadyCustomMin51');
        if (ci) ci.value = Math.round(readyQuestState.intervalMs / 60000);
      }
      sel.onchange = () => {
        const cw = document.getElementById('ceReadyCustomWrap51');
        if (cw) cw.style.display = Number(sel.value) === 0 ? '' : 'none';
      };
    }
    const saveBtn = document.getElementById('ceReadySaveInterval51');
    if (saveBtn && !saveBtn.dataset.bound) {
      saveBtn.dataset.bound = '1';
      saveBtn.onclick = () => {
        let ms = Number(document.getElementById('ceReadyInterval51').value);
        if (ms === 0) {
          const mins = Math.max(1, Number(document.getElementById('ceReadyCustomMin51').value) || 60);
          ms = mins * 60 * 1000;
        }
        readyQuestState.intervalMs = Math.max(60 * 1000, ms);
        // Se o tempo restante for maior que o novo intervalo, ajusta
        if (readyQuestState.nextRefreshAt - Date.now() > readyQuestState.intervalMs) {
          readyQuestState.nextRefreshAt = Date.now() + readyQuestState.intervalMs;
        }
        saveReadyState();
        updateReadyTimerUi();
        try { playSfx('confirm'); } catch (e) {}
        alert('Intervalo salvo: ' + Math.round(readyQuestState.intervalMs / 60000) + ' minutos.');
      };
    }
    const refreshBtn = document.getElementById('ceReadyRefresh51');
    if (refreshBtn && !refreshBtn.dataset.bound) {
      refreshBtn.dataset.bound = '1';
      refreshBtn.onclick = () => {
        refreshReadyQuests(true);
        renderReadyQuestGrid51();
        updateReadyTimerUi();
        try { playSfx('confirm'); } catch (e) {}
      };
    }

    const settingsBtn = document.getElementById('ceReadySettings51');
    if (settingsBtn && !settingsBtn.dataset.bound) {
      settingsBtn.dataset.bound = '1';
      settingsBtn.onclick = () => {
        const opts = INTERVALS.map(x => '<option value="' + x.ms + '"' +
          (x.ms && x.ms === readyQuestState.intervalMs ? ' selected' : '') + '>' + x.label + '</option>').join('');
        modal('Configurações das missões prontas', '<div class="formstack">' +
          '<label>Intervalo de renovação<select id="rqInterval52">' + opts + '</select></label>' +
          '<label id="rqCustomWrap52" style="display:none">Minutos personalizados<input id="rqCustomMin52" type="number" min="1" step="1" value="' + Math.round(readyQuestState.intervalMs/60000) + '"></label>' +
          '<label>Quantidade de missões em cada oferta<input id="rqSlots52" type="number" min="1" max="8" value="' + readyQuestState.slotCount + '"></label>' +
          '<div class="tiny muted">A renovação só altera as ofertas automáticas. Missões manuais e em andamento não são afetadas.</div>' +
          '<button type="button" id="rqSave52">Salvar</button>' +
          '<button type="button" class="secondary" id="rqClose52">Cancelar</button></div>');
        const sync = () => {
          const w = document.getElementById('rqCustomWrap52');
          if (w) w.style.display = Number(document.getElementById('rqInterval52').value) === 0 ? '' : 'none';
        };
        document.getElementById('rqInterval52').onchange = sync; sync();
        document.getElementById('rqClose52').onclick = () => { try { close(); } catch(e) {} };
        document.getElementById('rqSave52').onclick = () => {
          let ms = Number(document.getElementById('rqInterval52').value);
          if (ms === 0) {
            const mins = Math.max(1, Math.floor(Number(document.getElementById('rqCustomMin52').value) || 60));
            ms = mins * 60 * 1000;
          }
          readyQuestState.intervalMs = Math.max(60 * 1000, ms);
          readyQuestState.slotCount = Math.max(1, Math.min(8, Math.floor(Number(document.getElementById('rqSlots52').value) || 3)));
          if (readyQuestState.nextRefreshAt - Date.now() > readyQuestState.intervalMs) {
            readyQuestState.nextRefreshAt = Date.now() + readyQuestState.intervalMs;
          }
          // Ajusta quantidade da oferta atual
          if ((readyQuestState.order || []).length !== readyQuestState.slotCount) {
            refreshReadyQuests(true);
          }
          saveReadyState();
          try { close(); } catch(e) {}
          renderReadyQuestGrid51();
          updateReadyTimerUi();
          alert('Configurações de missões salvas.');
        };
      };
    }

    // limpar UI legada incompleta da v48 se existir fora
    const legacyTimer = document.getElementById('ceQuestInterval48');
    if (legacyTimer) {
      const row = legacyTimer.closest('.row');
      if (row && row.id !== 'ceReadyQuests47') row.remove();
    }
    renderReadyQuestGrid51();
    startReadyTimer();
  }

  // Patch openQuests
  if (typeof openQuests === 'function') {
    const _oq = openQuests;
    window.openQuests = openQuests = function() {
      _oq.apply(this, arguments);
      try { ensureReadyQuestsUI(); } catch (err) { console.warn('Missões prontas:', err); }
    };
  }

  // Ao carregar, garantir catch-up do timer (mesmo com app fechado)
  try {
    ensureReadyStock();
    saveReadyState();
  } catch (e) {}

  // Ordenar temas alfabeticamente de novo (inclui Sonic e Ravena)
  const themeSelect = document.getElementById('themeSelect');
  if (themeSelect) {
    const current = themeSelect.value;
    const options = [...themeSelect.options].sort((a, b) =>
      a.textContent.localeCompare(b.textContent, 'pt-BR', { sensitivity: 'base' })
    );
    themeSelect.replaceChildren(...options);
    if ([...themeSelect.options].some(o => o.value === current)) themeSelect.value = current;
  }

  console.info('[Crônicas do Éter] Atualização 51 carregada');

// ========== ATUALIZAÇÃO 52 — Venda de itens + derrota ==========
(function initUpdate52() {
  function estimateSellPrice(it) {
    if (!it) return 1;
    if (Number(it.sellPrice) > 0) return Math.floor(Number(it.sellPrice));
    if (Number(it.price) > 0) return Math.max(1, Math.floor(Number(it.price) * 0.5));
    if (Number(it.buyPrice) > 0) return Math.max(1, Math.floor(Number(it.buyPrice) * 0.5));
    // Heurística por categoria / bônus
    let base = 5;
    const cat = String(it.category || it.kind || '').toLowerCase();
    if (/arma|weapon/.test(cat)) base = 20;
    else if (/armadura|armor/.test(cat)) base = 18;
    else if (/acess/.test(cat)) base = 15;
    else if (/po[cç][aã]o|consum/.test(cat)) base = 8;
    const bonus = Math.abs(Number(it.str)||0) + Math.abs(Number(it.magic)||0) + Math.abs(Number(it.def)||0) +
      Math.abs(Number(it.hp)||0) + Math.abs(Number(it.mana)||0) + Math.abs(Number(it.maxHp)||0) + Math.abs(Number(it.maxMana)||0);
    return Math.max(1, base + Math.floor(bonus * 2));
  }

  function isItemEquipped(u, itemId) {
    if (!u || !u.equipment || !itemId) return false;
    return Object.values(u.equipment).some(id => id === itemId);
  }

  function openSellItems() {
    const chars = [];
    if (typeof charLib !== 'undefined') {
      charLib.forEach(c => chars.push({ id: c.id, name: c.name, source: 'lib', ref: c }));
    }
    (state.units || []).filter(u => u.kind === 'Personagem').forEach(u => {
      if (u.fromCharLib && chars.some(c => c.id === u.fromCharLib)) return;
      chars.push({ id: u.id || u.name, name: u.name, source: 'battle', ref: u });
    });
    if (!chars.length) {
      alert('Nenhum personagem disponível para venda.');
      return;
    }
    const opts = chars.map((c, i) => '<option value="' + i + '">' + (c.name || '?') + (c.source === 'battle' ? ' (batalha)' : '') + '</option>').join('');
    modal('Vender itens', '<div class="formstack">' +
      '<label>Personagem<select id="sellChar52">' + opts + '</select></label>' +
      '<div id="sellInv52" class="tiny muted">Selecione um personagem.</div>' +
      '<button type="button" class="secondary" id="sellClose52">Fechar</button></div>');
    document.getElementById('sellClose52').onclick = () => { try { close(); } catch(e) {} };
    const sel = document.getElementById('sellChar52');
    const renderInv = () => {
      const c = chars[Number(sel.value)];
      const box = document.getElementById('sellInv52');
      if (!c || !box) return;
      const inv = Array.isArray(c.ref.inventory) ? c.ref.inventory : [];
      if (!inv.length) {
        box.innerHTML = '<p class="muted">Inventário vazio.</p>';
        return;
      }
      box.innerHTML = inv.map((it, idx) => {
        const eq = isItemEquipped(c.ref, it.id);
        const auto = estimateSellPrice(it);
        const qty = Math.max(0, Number(it.qty) || 1);
        return '<article style="border:1px solid var(--line);border-radius:10px;padding:10px;margin:8px 0">' +
          '<b>' + (it.name || 'Item') + '</b> · <span class="tiny muted">' + (it.category || it.kind || 'item') + '</span>' +
          (eq ? ' <span class="tag">Equipado</span>' : '') +
          '<div class="tiny">Qtd: ' + qty + (it.desc ? ' · ' + it.desc : '') + '</div>' +
          '<div class="tiny">Valor automático: <b>' + auto + '</b> moedas</div>' +
          (eq ? '<div class="tiny muted">Desequipe antes de vender.</div>' :
          '<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px">' +
            '<label class="tiny">Qtd<input type="number" min="1" max="' + qty + '" value="1" data-sell-qty="' + idx + '" style="width:70px"></label>' +
            '<label class="tiny">Preço un.<input type="number" min="0" value="' + auto + '" data-sell-price="' + idx + '" style="width:90px"></label>' +
            '<button type="button" class="small-btn" data-sell-do="' + idx + '">Vender</button>' +
          '</div>') +
          '</article>';
      }).join('');
      box.querySelectorAll('[data-sell-do]').forEach(btn => {
        btn.onclick = () => {
          const idx = Number(btn.dataset.sellDo);
          const it = inv[idx];
          if (!it) return;
          if (isItemEquipped(c.ref, it.id)) {
            alert('Desequipe o item antes de vender.');
            return;
          }
          const qtyEl = box.querySelector('[data-sell-qty="' + idx + '"]');
          const priceEl = box.querySelector('[data-sell-price="' + idx + '"]');
          const qty = Math.max(1, Math.min(Number(it.qty) || 1, Math.floor(Number(qtyEl && qtyEl.value) || 1)));
          const price = Math.max(0, Math.floor(Number(priceEl && priceEl.value) || estimateSellPrice(it)));
          const total = qty * price;
          if (!confirm('Vender ' + qty + 'x "' + (it.name || 'Item') + '" de ' + c.name + ' por ' + total + ' moedas?')) return;
          it.qty = (Number(it.qty) || 1) - qty;
          if (it.qty <= 0) {
            c.ref.inventory = c.ref.inventory.filter(x => x !== it);
          }
          c.ref.coins = Math.max(0, Number(c.ref.coins) || 0) + total;
          // Sync battle unit if same
          if (c.source === 'lib' && typeof state !== 'undefined') {
            (state.units || []).forEach(u => {
              if (u.kind === 'Personagem' && (u.fromCharLib === c.id || u.name === c.name)) {
                // refresh from lib? better update coins on matching unit
                u.coins = Math.max(0, Number(u.coins) || 0) + total;
              }
            });
          }
          if (c.source === 'lib' && typeof saveCharLib === 'function') saveCharLib();
          if (typeof save === 'function') save();
          if (typeof syncUnitToLibrary === 'function' && c.source === 'battle') {
            try { syncUnitToLibrary(c.ref); } catch(e) {}
          }
          try { playSfx('confirm'); } catch(e) {}
          alert('Venda concluída: +' + total + ' moedas para ' + c.name + '.');
          renderInv();
        };
      });
    };
    sel.onchange = renderInv;
    renderInv();
  }

  document.getElementById('shopSellBtn')?.addEventListener('click', openSellItems);

  // Garantir markDefeated após clamp genérico
  if (typeof render === 'function') {
    const _r = render;
    render = function() {
      try {
        (state.units || []).forEach(u => {
          if ((Number(u.hp) || 0) <= 0) { u.hp = 0; u.defeated = true; }
          else if (u.defeated && (Number(u.hp) || 0) > 0) { u.defeated = false; }
        });
      } catch (e) {}
      return _r.apply(this, arguments);
    };
  }

  console.info('[Crônicas do Éter] Atualização 52 carregada');
})();

})();

})();



// ======================================================================
// ATUALIZAÇÃO 55 — (1) efeitos visuais intensificados  (2) Comparação de Fichas
// ======================================================================
(function ceUpdate55() {
  'use strict';
  const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const R = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // ---------------- 1) PARTÍCULAS ----------------
  const lowEnd = (() => {
    try {
      const mem = navigator.deviceMemory || 8, cores = navigator.hardwareConcurrency || 8;
      return mem <= 4 || cores <= 4 || Math.min(screen.width, screen.height) < 600;
    } catch (e) { return false; }
  })();
  const fxState = { scale: lowEnd ? 0.65 : 1 };   // ajustado depois pela medição de FPS
  const layers = [];

  function makeLayer(kind) {
    const layer = document.createElement('div');
    layer.className = 'ce-fx-layer' + (kind === 'bg' ? ' ce-fx-bg' : '');
    layer.setAttribute('aria-hidden', 'true');
    layer._kind = kind;
    fill(layer);
    return layer;
  }
  function fill(layer) {
    layer.textContent = '';
    const bg = layer._kind === 'bg';
    const base = bg ? 3 : 2;
    const n = Math.max(1, Math.min(3, Math.round(base * (fxState.scale || 1))));
    const frag = document.createDocumentFragment();
    for (let i = 0; i < n; i++) {
      const r = Math.random();
      const type = 'dot';
      const s = document.createElement('span');
      s.className = type + ' ' + pick(['c1', 'c1', 'c2', 'c3']);
      let size = R(2, 3);
      /* v57: somente brilhos pequenos */
      s.style.height = size + 'px';
      s.style.width = size + 'px';
      s.style.left = R(1, 98) + '%';
      s.style.setProperty('--dx', R(-26, 26) + 'px');
      if (bg) s.style.bottom = R(-8, 4) + '%'; else s.style.bottom = R(0, 80) + '%';
      const dur = bg ? R(9, 22) : (type === 'streak' ? R(2.2, 4.2) : type === 'orb' ? R(5, 10) : R(2.6, 6.5));
      s.style.animationDuration = dur + 's';
      s.style.animationDelay = (-R(0, dur)) + 's';
      frag.appendChild(s);
    }
    layer.appendChild(frag);
  }
  function addPanelLayer(host, kind) {
    if (reduced || !host || host.querySelector(':scope > .ce-fx-layer')) return null;
    // remove camadas antigas (Atualização 48) para não duplicar nem competir
    host.querySelectorAll(':scope > .ce-particles').forEach(o => o.remove());
    const layer = makeLayer(kind || 'panel');
    host.insertBefore(layer, host.firstChild);
    layers.push(layer);
    observe(layer, host);
    return layer;
  }
  // pausa o que não está visível (economia de CPU/GPU/bateria)
  let io = null;
  function observe(layer, host) {
    if (!('IntersectionObserver' in window)) return;
    if (!io) io = new IntersectionObserver(entries => {
      entries.forEach(en => { const l = en.target._fx; if (l) l.classList.toggle('ce-fx-paused', !en.isIntersecting); });
    }, { rootMargin: '80px' });
    host._fx = layer; io.observe(host);
  }
  function init() {
    if (reduced) return;
    document.querySelectorAll('.ce-particles, .ce-bg-particles').forEach(o => o.remove());
    document.querySelectorAll('main > .panel').forEach(p => addPanelLayer(p, 'panel'));
    const bg = makeLayer('bg'); document.body.insertBefore(bg, document.body.firstChild); layers.push(bg);
    // janelas (diálogos) também ganham partículas
    const dlg = document.getElementById('dialogBox');
    if (dlg) addPanelLayer(dlg, 'modal');
    // telas cheias (Loja/Mapas/Missões/Comparação): camada própria dentro de cada wrap
    ['shop-wrap', 'quests-wrap', 'compare-wrap'].forEach(c => {
      document.querySelectorAll('.' + c).forEach(w => { w.style.position = w.style.position || 'relative'; addPanelLayer(w, 'modal'); });
    });
    document.addEventListener('visibilitychange', () => document.documentElement.classList.toggle('ce-fx-off', document.hidden));
    measureAndAdapt();
  }
  // mede FPS por ~1,6 s; se estiver baixo reduz as partículas (celulares fracos)
  function measureAndAdapt() {
    let frames = 0, t0 = 0, done = false;
    function tick(t) {
      if (done) return;
      if (!t0) t0 = t;
      frames++;
      if (t - t0 >= 1600) {
        done = true;
        const fps = frames / ((t - t0) / 1000);
        window.__ceFps = Math.round(fps);
        if (fps < 30 && fxState.scale > 0.35) { fxState.scale = Math.max(0.35, fxState.scale * 0.55); layers.forEach(fill); }
        return;
      }
      requestAnimationFrame(tick);
    }
    // só mede depois que o app terminou de abrir (a animação de entrada distorceria o FPS)
    setTimeout(() => { if (!window.__ceNoAdapt) requestAnimationFrame(tick); }, 2500);
  }

  // ---------------- 2) BARRAS HP / MANA ----------------
  const prevPct = new Map();
  function barsFx() {
    if (reduced) return;
    const cards = document.querySelectorAll('#units > *');
    cards.forEach((card, ci) => {
      const unit = (typeof state !== 'undefined' && state.units) ? state.units[ci] : null;
      const nm = unit ? unit.name : String(ci);
      card.querySelectorAll('.bar').forEach(bar => {
        const fillEl = bar.querySelector(':scope > i');
        if (!fillEl) return;
        const key = nm + '|' + (bar.classList.contains('mana') ? 'mana' : 'hp');
        const pct = parseFloat(fillEl.style.width) || 0;
        const prev = prevPct.get(key);
        prevPct.set(key, pct);
        if (prev === undefined || Math.abs(pct - prev) < 0.05) return;
        if (pct < prev) {            // perda: rastro claro que esvazia + tremor
          const g = document.createElement('b');
          g.className = 'ce-bar-ghost'; g.style.width = prev + '%';
          bar.insertBefore(g, bar.firstChild);
          bar.classList.add('ce-bar-hit');
          requestAnimationFrame(() => requestAnimationFrame(() => { g.style.width = pct + '%'; g.style.opacity = '.0'; }));
          setTimeout(() => { g.remove(); bar.classList.remove('ce-bar-hit'); }, 1500);
        } else {                      // ganho: preenche da quantidade anterior até a nova + faíscas
          const finalW = fillEl.style.width;
          fillEl.style.transition = 'none'; fillEl.style.width = prev + '%';
          void fillEl.offsetWidth;
          fillEl.style.transition = ''; fillEl.style.width = finalW;
          bar.classList.add('ce-bar-heal');
          const w = bar.getBoundingClientRect().width || 100;
          for (let k = 0; k < 7; k++) {
            const sp = document.createElement('s'); sp.className = 'ce-bar-spark';
            sp.style.left = (prev / 100 * w + R(0, Math.max(6, (pct - prev) / 100 * w))) + 'px';
            sp.style.setProperty('--sx', R(-6, 16) + 'px'); sp.style.setProperty('--sy', R(-9, 9) + 'px');
            sp.style.animationDelay = R(0, 0.35) + 's';
            bar.appendChild(sp); setTimeout(() => sp.remove(), 1300);
          }
          setTimeout(() => bar.classList.remove('ce-bar-heal'), 900);
        }
      });
    });
  }
  try {
    const _render = render;
    render = function () { const out = _render.apply(this, arguments); requestAnimationFrame(barsFx); return out; };
  } catch (e) { console.warn('barsFx: render não encapsulado', e); }
  requestAnimationFrame(() => requestAnimationFrame(barsFx));   // registra os valores iniciais

  // ---------------- 3) COMPARAÇÃO DE FICHAS ----------------
  const ov = document.getElementById('compareOverlay');
  const selA = document.getElementById('cmpSelA'), selB = document.getElementById('cmpSelB');
  const body = document.getElementById('cmpBody');
  const esc2 = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isNum = (v) => typeof v === 'number' && isFinite(v);
  const num = (v) => { if (v === undefined || v === null || v === '') return undefined; const n = Number(v); return isFinite(n) ? n : undefined; };
  const norm = (v) => String(v == null ? '' : v).trim().toLowerCase();
  const NA = '<span class="cmp-na">não disponível</span>';

  // Lista de fontes (lida sempre do estado ATUAL; nada é copiado/guardado)
  function listSources() {
    const out = [];
    (typeof charLib !== 'undefined' ? charLib : []).forEach(c => out.push({ key: 'lib:' + c.id, group: 'Biblioteca de Personagens', label: c.name || '(sem nome)', get: () => (charLib.find(x => x.id === c.id) || null), type: 'Personagem' }));
    (typeof bestiary !== 'undefined' ? bestiary : []).forEach(c => out.push({ key: 'bes:' + c.id, group: 'Biblioteca de Inimigos', label: c.name || '(sem nome)', get: () => (bestiary.find(x => x.id === c.id) || null), type: 'Inimigo' }));
    ((typeof state !== 'undefined' && state.units) || []).forEach((u, i) => out.push({
      key: 'bat:' + i + ':' + u.name, group: 'Participantes da batalha', label: u.name + (u.kind === 'Monstro' ? ' (inimigo)' : ''),
      get: () => { const cur = state.units[i]; if (cur && cur.name === u.name) return cur; return state.units.find(x => x.name === u.name) || null; },
      type: u.kind === 'Monstro' ? 'Inimigo' : 'Personagem'
    }));
    return out;
  }
  function typeOf(src, rec) {
    if (!rec) return src.type;
    return (rec.kind === 'Monstro' || src.type === 'Inimigo') ? (rec.isBoss ? 'Inimigo (Chefe)' : 'Inimigo') : 'Personagem';
  }
  let current = { a: '', b: '' };
  function fillSelects() {
    const srcs = listSources();
    const groups = {};
    srcs.forEach(s => { (groups[s.group] = groups[s.group] || []).push(s); });
    const html = (sel) => '<option value="">— escolher ficha —</option>' + Object.keys(groups).map(g =>
      `<optgroup label="${esc2(g)}">${groups[g].map(s => `<option value="${esc2(s.key)}" ${s.key === sel ? 'selected' : ''}>${esc2(s.label)}</option>`).join('')}</optgroup>`).join('');
    // mantém a seleção atual se ainda existir; senão, tenta o mesmo nome
    const keep = (k) => srcs.some(s => s.key === k) ? k : '';
    current.a = keep(current.a); current.b = keep(current.b);
    selA.innerHTML = html(current.a); selB.innerHTML = html(current.b);
    return srcs;
  }

  // ---- extração de dados (somente leitura) ----
  function view(src) {
    const rec = src ? src.get() : null;
    if (!rec) return null;
    const v = { rec, name: rec.name || '(sem nome)', type: typeOf(src, rec) };
    v.hp = num(rec.hp != null ? rec.hp : rec.lastHp); v.mana = num(rec.mana != null ? rec.mana : rec.lastMana);
    return v;
  }
  const BONUS = [['str', 'Força'], ['magic', 'Magia'], ['def', 'Defesa']];
  function equipOf(rec) { return (rec && rec.equipment && typeof rec.equipment === 'object') ? rec.equipment : {}; }
  function bonusTotal(rec, stat) {
    const eq = equipOf(rec); let any = false, t = 0;
    Object.keys(eq).forEach(k => { const it = eq[k]; if (it && typeof it === 'object') { any = true; t += Number(it.bonus && it.bonus[stat]) || 0; } });
    return any ? t : 0;
  }
  const slotLabel = (k) => { try { const f = EQUIP_SLOTS.find(x => x[0] === k); return f ? f[1] : k; } catch (e) { return k; } };
  const fmtSigned = (n) => (n > 0 ? '+' + n : String(n));
  function diffCell(a, b) {
    // Diferença = 1ª ficha − 2ª ficha (fórmula fixa)
    if (!isNum(a) || !isNum(b)) return '<span class="cmp-st na">—</span>';
    let d = a - b; d = Math.round(d * 100) / 100;
    if (d > 0) return `<span class="cmp-d pos" title="A 1ª ficha possui mais">▲ ${fmtSigned(d)}</span>`;
    if (d < 0) return `<span class="cmp-d neg" title="A 1ª ficha possui menos">▼ ${d}</span>`;
    return '<span class="cmp-d zero" title="Valores iguais">＝ 0</span>';
  }
  function statusCell(a, b) {
    const ea = a === undefined || a === null || a === '', eb = b === undefined || b === null || b === '';
    if (ea && eb) return '<span class="cmp-st na">indisponível</span>';
    if (ea || eb) return '<span class="cmp-st na">só em uma</span>';
    return norm(a) === norm(b) ? '<span class="cmp-st same">igual</span>' : '<span class="cmp-st diff">diferente</span>';
  }
  const rowNum = (label, a, b) => `<tr data-k="${esc2(label)}"><th class="cmp-f">${esc2(label)}</th><td>${isNum(a) ? esc2(a) : NA}</td><td>${isNum(b) ? esc2(b) : NA}</td><td class="cmp-d">${diffCell(a, b)}</td></tr>`;
  const rowTxt = (label, a, b) => `<tr data-k="${esc2(label)}"><th class="cmp-f">${esc2(label)}</th><td>${a ? esc2(a) : NA}</td><td>${b ? esc2(b) : NA}</td><td>${statusCell(a, b)}</td></tr>`;
  const rowHtml = (label, ah, bh, dh) => `<tr data-k="${esc2(label)}"><th class="cmp-f">${esc2(label)}</th><td>${ah || NA}</td><td>${bh || NA}</td><td>${dh}</td></tr>`;
  const sec = (t) => `<tr class="cmp-sec"><th colspan="4">${esc2(t)}</th></tr>`;

  // união por nome (itens presentes em cada ficha)
  function byName(list) { const m = new Map(); (Array.isArray(list) ? list : []).forEach(x => { if (x && typeof x === 'object' && x.name) { const k = norm(x.name); if (!m.has(k)) m.set(k, x); } }); return m; }
  function unionRows(la, lb, detail, subDiffs, labelOnly) {
    const A = byName(la), B = byName(lb);
    const keys = [...new Set([...A.keys(), ...B.keys()])];
    if (!keys.length) return '';
    return keys.map(k => {
      const x = A.get(k), y = B.get(k);
      const nm = (x || y).name;
      let d;
      if (x && y) { const sd = subDiffs ? subDiffs(x, y) : ''; d = `<span class="cmp-st same">em ambas</span>${sd ? '<span class="cmp-sub">' + sd + '</span>' : ''}`; }
      else d = `<span class="cmp-st diff">só na ${x ? '1ª' : '2ª'}</span>`;
      return rowHtml(nm, x ? detail(x) : '', y ? detail(y) : '', d);
    }).join('');
  }
  const sd = (label, a, b) => { const x = num(a), y = num(b); if (x === undefined || y === undefined) return ''; const d = Math.round((x - y) * 100) / 100; return `${label} ${d > 0 ? '+' + d : d}`; };
  function skillDetail(s) {
    const parts = [`Poder ${num(s.power) ?? 0}`, `Mana ${num(s.cost) ?? 0}`, `CD ${num(s.cooldown) ?? 0}`];
    const attrs = [s.useStr ? 'Força' : '', s.useMagic ? 'Magia' : ''].filter(Boolean).join('+');
    const fl = [s.aoeEnemies && 'afeta todos', (s.recoverHp || s.canHealHp) && 'recupera HP', (s.recoverMana || s.canHealMana) && 'recupera Mana', s.ignoreDefense && 'ignora Defesa', s.canAttr && 'altera atributos', s.canDrainMana && 'drena Mana'].filter(Boolean);
    return esc2(parts.join(' · ')) + (attrs ? `<span class="cmp-sub">Atributos: ${esc2(attrs)}</span>` : '') + (s.effectName ? `<span class="cmp-sub">Efeito: ${esc2(s.effectName)} (${esc2(num(s.effectTurns) || 1)} t)</span>` : '') + (fl.length ? `<span class="cmp-sub">${esc2(fl.join(', '))}</span>` : '');
  }
  function activeDetail(p) {
    const fl = [p.canAttr && 'altera atributos' + (Array.isArray(p.allowedAttrs) && p.allowedAttrs.length ? ' (' + p.allowedAttrs.join('/') + ')' : ''), p.canHealHp && 'cura HP', p.canDmgHp && 'causa dano', p.canHealMana && 'cura Mana', p.canDrainMana && 'drena Mana', p.canStatus && 'aplica status'].filter(Boolean);
    return esc2('Usos máx. ' + (num(p.max) ?? 1)) + (fl.length ? `<span class="cmp-sub">${esc2(fl.join(', '))}</span>` : '') + (p.desc ? `<span class="cmp-sub">${esc2(p.desc)}</span>` : '');
  }
  function effDetail(e) { const t = num(e.turns); return esc2(t === undefined ? '' : (t >= 9999 ? 'permanente' : t + ' turno(s)')) + (e.desc ? `<span class="cmp-sub">${esc2(e.desc)}</span>` : ''); }
  function idMods(rec) {
    const src = (rec && rec.identityMods && typeof rec.identityMods === 'object') ? rec.identityMods : {};
    const L = { race: 'Raça', subRace: 'Sub-raça', class: 'Classe', subClass: 'Subclasse' }, SN = { str: 'Força', magic: 'Magia', def: 'Defesa' }, OP = { add: '+', sub: '−', mul: '×', div: '÷' };
    const out = [];
    Object.keys(L).forEach(k => { (Array.isArray(src[k]) ? src[k] : []).forEach(m => { if (m && SN[m.stat]) out.push(`${L[k]}: ${SN[m.stat]} ${OP[m.op] || '+'}${m.value}`); }); });
    return out;
  }

  function buildTable(A, B) {
    const a = A.rec, b = B.rec;
    let h = `<div class="cmp-scroll"><table class="cmp-table" id="cmpTable"><thead><tr><th class="cmp-f">Campo</th><th><span class="cmp-badge a">1ª</span> ${esc2(A.name)}</th><th><span class="cmp-badge b">2ª</span> ${esc2(B.name)}</th><th>Diferença<span class="cmp-sub">1ª − 2ª</span></th></tr></thead><tbody>`;
    h += sec('Informações gerais');
    h += rowTxt('Nome', A.name, B.name) + rowTxt('Tipo de ficha', A.type, B.type);
    h += rowNum('Nível', num(a.level), num(b.level));
    h += rowTxt('Raça', a.race || '', b.race || '') + rowTxt('Sub-raça', a.subRace || '', b.subRace || '') + rowTxt('Classe', a.className || '', b.className || '') + rowTxt('Subclasse', a.subClass || '', b.subClass || '');
    if (a.category || b.category) h += rowTxt('Categoria', a.category || '', b.category || '');
    h += sec('Atributos e recursos');
    h += rowNum('Força', num(a.str), num(b.str)) + rowNum('Magia', num(a.magic), num(b.magic)) + rowNum('Defesa', num(a.def), num(b.def));
    h += rowNum('HP atual', A.hp, B.hp) + rowNum('HP máximo', num(a.maxHp), num(b.maxHp));
    h += rowNum('Mana atual', A.mana, B.mana) + rowNum('Mana máxima', num(a.maxMana), num(b.maxMana));
    if (num(a.regenHp) || num(b.regenHp)) h += rowNum('Regeneração de HP', num(a.regenHp) ?? 0, num(b.regenHp) ?? 0);
    if (num(a.regenMana) || num(b.regenMana)) h += rowNum('Regeneração de Mana', num(a.regenMana) ?? 0, num(b.regenMana) ?? 0);
    if (num(a.turnSlots) !== undefined || num(b.turnSlots) !== undefined) h += rowNum('Ações por turno', num(a.turnSlots), num(b.turnSlots));
    const ba = a.basicAttack, bb = b.basicAttack;
    if (ba || bb) h += rowNum('Poder do ataque básico', ba ? num(ba.power) : undefined, bb ? num(bb.power) : undefined);
    if (num(a.rewardXp) || num(b.rewardXp) || num(a.rewardCoins) || num(b.rewardCoins)) h += rowNum('XP ao derrotar', num(a.rewardXp) ?? 0, num(b.rewardXp) ?? 0) + rowNum('Moedas ao derrotar', num(a.rewardCoins) ?? 0, num(b.rewardCoins) ?? 0);
    // habilidades
    const sk = unionRows(a.skills, b.skills, skillDetail, (x, y) => [sd('Poder', x.power, y.power), sd('Mana', x.cost, y.cost), sd('CD', x.cooldown, y.cooldown)].filter(Boolean).join(' · '));
    h += sec('Habilidades de combate') + (sk || rowHtml('—', '', '', '<span class="cmp-st na">nenhuma</span>'));
    h += rowNum('Quantidade de habilidades de combate', (Array.isArray(a.skills) ? a.skills.length : undefined), (Array.isArray(b.skills) ? b.skills.length : undefined));
    const ac = unionRows(a.passives, b.passives, activeDetail, (x, y) => sd('Usos máx.', x.max, y.max));
    h += sec('Habilidades ativas') + (ac || rowHtml('—', '', '', '<span class="cmp-st na">nenhuma</span>'));
    const ps = unionRows(a.lorePassives, b.lorePassives, (p) => p.desc ? esc2(p.desc) : '<span class="cmp-na">sem descrição</span>', (x, y) => norm(x.desc) === norm(y.desc) ? 'descrição igual' : 'descrição diferente');
    h += sec('Habilidades passivas') + (ps || rowHtml('—', '', '', '<span class="cmp-st na">nenhuma</span>'));
    // equipamentos
    h += sec('Equipamentos');
    const ea = equipOf(a), eb = equipOf(b);
    const slots = [...new Set([...Object.keys(ea), ...Object.keys(eb)])].filter(k => (ea[k] && ea[k].name) || (eb[k] && eb[k].name));
    const eqDetail = (it) => { const bt = BONUS.filter(([k]) => it.bonus && Number(it.bonus[k])).map(([k, n]) => `${n} ${fmtSigned(Number(it.bonus[k]))}`); return esc2(it.name) + (bt.length ? `<span class="cmp-sub">${esc2(bt.join(' · '))}</span>` : ''); };
    h += slots.length ? slots.map(k => {
      const x = ea[k] && ea[k].name ? ea[k] : null, y = eb[k] && eb[k].name ? eb[k] : null;
      let d;
      if (x && y) d = (norm(x.name) === norm(y.name) ? '<span class="cmp-st same">mesmo item</span>' : '<span class="cmp-st diff">itens diferentes</span>') + `<span class="cmp-sub">${esc2([sd('Força', x.bonus && x.bonus.str, y.bonus && y.bonus.str), sd('Magia', x.bonus && x.bonus.magic, y.bonus && y.bonus.magic), sd('Defesa', x.bonus && x.bonus.def, y.bonus && y.bonus.def)].filter(Boolean).join(' · '))}</span>`;
      else d = `<span class="cmp-st diff">só na ${x ? '1ª' : '2ª'}</span>`;
      return rowHtml(slotLabel(k), x ? eqDetail(x) : '', y ? eqDetail(y) : '', d);
    }).join('') : rowHtml('—', '', '', '<span class="cmp-st na">nenhum equipado</span>');
    BONUS.forEach(([k, n]) => { h += rowNum('Bônus de ' + n + ' (equipamentos)', bonusTotal(a, k), bonusTotal(b, k)); });
    // efeitos ativos
    const ef = unionRows(a.effects, b.effects, effDetail, (x, y) => sd('Turnos', x.turns, y.turns));
    h += sec('Efeitos ativos') + (ef || rowHtml('—', '', '', '<span class="cmp-st na">nenhum</span>'));
    // resistências / modificadores / texto
    const ia = idMods(a), ib = idMods(b);
    const hasText = a.resistances || b.resistances || a.weaknesses || b.weaknesses || ia.length || ib.length;
    if (hasText) {
      h += sec('Resistências e modificadores');
      if (a.resistances || b.resistances) h += rowTxt('Resistências', a.resistances || '', b.resistances || '');
      if (a.weaknesses || b.weaknesses) h += rowTxt('Fraquezas', a.weaknesses || '', b.weaknesses || '');
      if (ia.length || ib.length) h += rowHtml('Modificadores de identidade', ia.map(esc2).join('<br>'), ib.map(esc2).join('<br>'), statusCell(ia.join('|'), ib.join('|')));
    }
    h += '</tbody></table></div><div class="tiny muted" style="margin-top:6px">Valores salvos em cada ficha (sem contar efeitos temporários). Informações ausentes aparecem como “não disponível” e não entram nos cálculos.</div>';
    return h;
  }
  function render55() {
    const srcs = fillSelects();
    const sa = srcs.find(s => s.key === current.a), sb = srcs.find(s => s.key === current.b);
    const A = sa ? view(sa) : null, B = sb ? view(sb) : null;
    document.getElementById('cmpInfoA').textContent = A ? `${A.name} — ${A.type}` : '';
    document.getElementById('cmpInfoB').textContent = B ? `${B.name} — ${B.type}` : '';
    if (!A || !B) { body.innerHTML = `<div class="notice">Selecione as duas fichas acima para ver a comparação${(!srcs.length) ? ' (ainda não há personagens, inimigos ou participantes cadastrados)' : ''}.</div>`; return; }
    try { body.innerHTML = buildTable(A, B); }
    catch (e) { console.error('Comparação:', e); body.innerHTML = '<div class="notice">Não foi possível montar a comparação destas fichas.</div>'; }
  }
  selA.addEventListener('change', () => { current.a = selA.value; render55(); });
  selB.addEventListener('change', () => { current.b = selB.value; render55(); });
  document.getElementById('compareSwapBtn').addEventListener('click', () => { const t = current.a; current.a = current.b; current.b = t; render55(); });
  document.getElementById('compareRefreshBtn').addEventListener('click', render55);
  function openCompare() {
    animateOverlayOpen(ov, '#compareTitle');
    render55();
    try { playSfx('open'); } catch (e) {}
  }
  function closeCompare() { animateOverlayClose(ov); try { playSfx('ui'); } catch (e) {} }
  document.getElementById('openCompareBtn').addEventListener('click', openCompare);
  document.getElementById('compareBackBtn').addEventListener('click', closeCompare);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && ov.classList.contains('open')) closeCompare(); });
  window.ceCompare55 = { open: openCompare, close: closeCompare, render: render55, select(a, b) { current.a = a; current.b = b; render55(); } };

  init();
  console.info('[Crônicas do Éter] Atualização 55 carregada');

// ========== ATUALIZAÇÃO 56 ==========
(function initUpdate56() {
  // --- 1) Comparação completa com equipamentos ---
  const cmpBody = document.getElementById('cmpBody');
  let cmpMode = 'base';
  try { cmpMode = localStorage.getItem('ce_cmp_mode_v56') || 'base'; } catch (e) {}
  const modeBase = document.getElementById('cmpModeBase');
  const modeFull = document.getElementById('cmpModeFull');
  if (modeBase && modeFull) {
    if (cmpMode === 'full') modeFull.checked = true; else modeBase.checked = true;
    const onMode = () => {
      cmpMode = modeFull.checked ? 'full' : 'base';
      try { localStorage.setItem('ce_cmp_mode_v56', cmpMode); } catch (e) {}
      try { if (window.ceCompare55 && window.ceCompare55.render) window.ceCompare55.render(); } catch (e) {}
    };
    modeBase.onchange = onMode; modeFull.onchange = onMode;
  }

  // Patch effective values for comparison via monkey-patch of build path
  // We wrap ceCompare55.render to inject equip-aware stats display
  function finalStats(rec) {
    if (!rec) return { str: 0, magic: 0, def: 0, maxHp: 0, maxMana: 0 };
    // Prefer effectiveStats when unit-like
    try {
      if (typeof effectiveStats === 'function') {
        const st = effectiveStats(rec);
        return {
          str: Number(st.str) || 0,
          magic: Number(st.magic) || 0,
          def: Number(st.def) || 0,
          maxHp: Number(rec.maxHp) || 0,
          maxMana: Number(rec.maxMana) || 0
        };
      }
    } catch (e) {}
    // Manual: base + equipment bonuses
    const out = {
      str: Number(rec.str) || 0,
      magic: Number(rec.magic) || 0,
      def: Number(rec.def) || 0,
      maxHp: Number(rec.maxHp) || 0,
      maxMana: Number(rec.maxMana) || 0
    };
    const inv = Array.isArray(rec.inventory) ? rec.inventory : [];
    const eq = (rec.equipment && typeof rec.equipment === 'object') ? rec.equipment : {};
    Object.values(eq).forEach(id => {
      if (!id) return;
      let item = null;
      if (typeof id === 'object' && id.bonus) item = id;
      else item = inv.find(x => x && x.id === id);
      if (!item) return;
      const b = item.bonus || {};
      out.str += Number(b.str) || 0;
      out.magic += Number(b.magic) || 0;
      out.def += Number(b.def) || 0;
      out.maxHp += Number(b.maxHp) || Number(item.maxHp) || 0;
      out.maxMana += Number(b.maxMana) || Number(item.maxMana) || 0;
    });
    return out;
  }

  function enhanceCompareTable() {
    if (cmpMode !== 'full') return;
    const table = document.getElementById('cmpTable');
    if (!table || !window.ceCompare55) return;
    // Re-read selected records
    const sa = document.getElementById('cmpSelA');
    const sb = document.getElementById('cmpSelB');
    if (!sa || !sb || !sa.value || !sb.value) return;
    // Find records via option labels is hard; use render path by patching numbers in place if data-attrs exist
    // Instead: append a section with final stats
    if (document.getElementById('cmpFullSection56')) return;
    // Pull from last render by reading displayed names - better approach: store on render
  }

  // Override render55 to support full mode
  const waitCmp = setInterval(() => {
    if (!window.ceCompare55 || !window.ceCompare55.render) return;
    clearInterval(waitCmp);
    const orig = window.ceCompare55.render;
    window.ceCompare55.render = function() {
      orig.apply(this, arguments);
      if (cmpMode !== 'full') {
        const note = document.querySelector('#cmpBody .tiny.muted');
        return;
      }
      // After basic table, rewrite attribute rows with equipment-inclusive values
      try {
        const selA = document.getElementById('cmpSelA');
        const selB = document.getElementById('cmpSelB');
        if (!selA || !selB || !selA.value || !selB.value) return;
        // Access sources the same way as v55: from option values like lib:id / best:id / battle:idx
        function resolve(key) {
          if (!key) return null;
          if (key.startsWith('char:')) {
            const id = key.slice(5);
            return (typeof charLib !== 'undefined' ? charLib.find(c => c.id === id) : null);
          }
          if (key.startsWith('best:')) {
            const id = key.slice(5);
            return (typeof bestiary !== 'undefined' ? bestiary.find(c => c.id === id) : null);
          }
          if (key.startsWith('unit:')) {
            const i = Number(key.slice(5));
            return (state.units || [])[i] || null;
          }
          // try match any format used
          if (typeof charLib !== 'undefined') {
            const c = charLib.find(x => ('char:' + x.id) === key || x.id === key);
            if (c) return c;
          }
          if (typeof bestiary !== 'undefined') {
            const c = bestiary.find(x => ('best:' + x.id) === key || x.id === key);
            if (c) return c;
          }
          return null;
        }
        // Parse keys from select values as-is; v55 uses custom keys
        function findRec(key) {
          // brute: search all known sources used in fillSelects
          const pools = [];
          if (typeof charLib !== 'undefined') charLib.forEach(c => pools.push({ key: 'L:' + c.id, rec: c }));
          if (typeof bestiary !== 'undefined') bestiary.forEach(c => pools.push({ key: 'B:' + c.id, rec: c }));
          (state.units || []).forEach((u, i) => pools.push({ key: 'U:' + i, rec: u }));
          // also try exact key match by scanning option dataset - fall back: iterate get from option text matching
          let found = pools.find(p => p.key === key);
          if (found) return found.rec;
          // v55 keys often include full key string - match endsWith id
          found = pools.find(p => key.endsWith(p.rec.id) || key.indexOf(p.rec.id) >= 0);
          if (found) return found.rec;
          found = pools.find(p => p.rec.name && key.indexOf(p.rec.name) >= 0);
          return found ? found.rec : null;
        }
        // Better: re-query using same get functions if exposed - parse from select by reusing fill
        // Simplest robust way: temporarily set mode and rebuild rows for str/magic/def/maxHp/maxMana
        const aKey = selA.value, bKey = selB.value;
        // Get records by evaluating option groups labels - use global lists + battle
        function recFromSelect(sel) {
          const opt = sel.selectedOptions[0];
          if (!opt || !opt.value) return null;
          const v = opt.value;
          if (v.startsWith('lib:') && typeof charLib !== 'undefined') {
            return charLib.find(c => c.id === v.slice(4)) || null;
          }
          if (v.startsWith('bes:') && typeof bestiary !== 'undefined') {
            return bestiary.find(c => c.id === v.slice(4)) || null;
          }
          if (v.startsWith('bat:')) {
            const parts = v.split(':');
            const idx = Number(parts[1]);
            if (Number.isFinite(idx) && state.units && state.units[idx]) return state.units[idx];
            const name = parts.slice(2).join(':');
            return (state.units || []).find(u => u.name === name) || null;
          }
          const name = (opt.textContent || '').split('(')[0].trim();
          let r = (typeof charLib !== 'undefined' && charLib.find(c => c.name === name));
          if (r) return r;
          r = (typeof bestiary !== 'undefined' && bestiary.find(c => c.name === name));
          if (r) return r;
          return (state.units || []).find(u => u.name === name) || null;
        }
        const ra = recFromSelect(selA), rb = recFromSelect(selB);
        if (!ra || !rb) return;
        const fa = finalStats(ra), fb = finalStats(rb);
        const tbody = document.querySelector('#cmpTable tbody');
        if (!tbody) return;
        // Update numeric cells for Força, Magia, Defesa by label
        function setRow(label, va, vb) {
          const rows = tbody.querySelectorAll('tr');
          for (const tr of rows) {
            const th = tr.querySelector('th.cmp-f');
            if (!th || th.textContent.trim() !== label) continue;
            const tds = tr.querySelectorAll('td');
            if (tds.length < 3) return;
            tds[0].textContent = String(va);
            tds[1].textContent = String(vb);
            const d = va - vb;
            const dtd = tds[2];
            if (d > 0) dtd.innerHTML = '<span class="cmp-d pos">▲ +' + d + '</span>';
            else if (d < 0) dtd.innerHTML = '<span class="cmp-d neg">▼ ' + d + '</span>';
            else dtd.innerHTML = '<span class="cmp-d zero">＝ 0</span>';
            return;
          }
        }
        setRow('Força', fa.str, fb.str);
        setRow('Magia', fa.magic, fb.magic);
        setRow('Defesa', fa.def, fb.def);
        // Note under table
        let note = document.getElementById('cmpFullNote56');
        if (!note) {
          note = document.createElement('div');
          note.id = 'cmpFullNote56';
          note.className = 'notice';
          note.style.marginTop = '8px';
          document.getElementById('cmpBody').appendChild(note);
        }
        note.innerHTML = '<b>Modo completo:</b> Força, Magia e Defesa incluem bônus dos equipamentos equipados. As fichas originais não foram alteradas.';
      } catch (err) {
        console.warn('Comparação completa:', err);
      }
    };
  }, 200);

  // --- 6) Text size 5 options ---
  const TEXT_KEY = 'ce_text_size_v56';
  const sizes = [
    { id: 'menor', label: 'Menor' },
    { id: 'pequeno', label: 'Pequeno' },
    { id: 'padrao', label: 'Padrão' },
    { id: 'maior', label: 'Maior' },
    { id: 'grande', label: 'Grande' }
  ];
  let textSize = 'padrao';
  try { textSize = localStorage.getItem(TEXT_KEY) || 'padrao'; } catch (e) {}
  if (!sizes.some(s => s.id === textSize)) textSize = 'padrao';
  document.documentElement.setAttribute('data-text-size', textSize);

  const textBtn = document.getElementById('a11yTextBtn');
  if (textBtn) {
    // Remove old toggle behavior by cloning
    const nb = textBtn.cloneNode(true);
    textBtn.parentNode.replaceChild(nb, textBtn);
    const menu = document.createElement('div');
    menu.className = 'ce-text-size-menu';
    menu.id = 'ceTextSizeMenu56';
    menu.setAttribute('role', 'menu');
    menu.innerHTML = sizes.map(s =>
      '<button type="button" role="menuitem" data-size="' + s.id + '"' +
      (s.id === textSize ? ' class="active"' : '') + '>' + s.label + '</button>'
    ).join('');
    document.body.appendChild(menu);
    const place = () => {
      const r = nb.getBoundingClientRect();
      menu.style.top = (r.bottom + 6 + window.scrollY) + 'px';
      menu.style.left = Math.min(r.left, window.innerWidth - 180) + 'px';
    };
    nb.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      place();
      menu.classList.toggle('open');
      try { playSfx('ui'); } catch (err) {}
    });
    menu.querySelectorAll('[data-size]').forEach(b => {
      b.onclick = () => {
        textSize = b.dataset.size;
        document.documentElement.setAttribute('data-text-size', textSize);
        try { localStorage.setItem(TEXT_KEY, textSize); } catch (err) {}
        menu.querySelectorAll('button').forEach(x => x.classList.toggle('active', x.dataset.size === textSize));
        menu.classList.remove('open');
        try { playSfx('confirm'); } catch (err) {}
      };
    });
    document.addEventListener('click', () => menu.classList.remove('open'));
  }

  // --- 7) Central de Ajuda ---
  const helpContent = document.getElementById('helpContent');
  if (helpContent) {
    helpContent.innerHTML = `
<section class="help-sec"><h3>Visão geral</h3>
<p>O <b>Crônicas do Éter</b> é um simulador de RPG para gerenciar personagens, inimigos, combate, inventário, loja, missões e mapas. Tudo é salvo no dispositivo (armazenamento local) e funciona offline como PWA.</p>
</section>
<section class="help-sec"><h3>Cabeçalho e botões superiores</h3>
<ul>
<li><b>Tema</b> — troca a aparência do aplicativo. A escolha é salva.</li>
<li><b>Som / Volume</b> — liga/desliga efeitos sonoros e ajusta o volume.</li>
<li><b>Biblioteca</b> — personagens salvos permanentemente.</li>
<li><b>Biblioteca de Inimigos</b> — fichas de monstros e inimigos.</li>
<li><b>Mapas</b> — mapas e pins da campanha.</li>
<li><b>Missões</b> — diário de missões e ofertas automáticas.</li>
<li><b>Loja</b> — comprar e vender itens com moedas dos personagens.</li>
<li><b>Comparar</b> — compara duas fichas lado a lado.</li>
<li><b>Texto</b> — tamanho do texto (Menor até Grande).</li>
<li><b>❔</b> — esta Central de Ajuda.</li>
</ul>
</section>
<section class="help-sec"><h3>Simulador e combate</h3>
<ul>
<li>Adicione participantes (personagens ou inimigos) à batalha.</li>
<li>Use <b>turno anterior/próximo</b>, ataques básicos e habilidades.</li>
<li><b>Desfazer ação</b> reverte a última ação de combate quando disponível.</li>
<li>HP ≤ 0 marca o participante como <b>derrotado</b>; regeneração de HP automática fica suspensa até uma cura que possa ressuscitar.</li>
<li>Armazene participantes na Biblioteca para guardar o estado completo (habilidades, efeitos, turnos).</li>
</ul>
</section>
<section class="help-sec"><h3>Personagens e fichas</h3>
<ul>
<li>Crie e edite atributos, raça, classe, sub-raça, subclasse, HP, Mana e regeneração.</li>
<li>Configure <b>habilidades de combate</b>, <b>ativas</b> e <b>passivas</b>.</li>
<li>Exporte/importe fichas pelos botões da Biblioteca.</li>
</ul>
</section>
<section class="help-sec"><h3>Inventário, equipamentos e Loja</h3>
<ul>
<li>Itens ficam no inventário do personagem; equipamentos ocupam espaços de arma, armadura e acessórios.</li>
<li>Na <b>Loja</b>, compre produtos (usa moedas do personagem) ou use <b>Vender itens</b>.</li>
<li>Produtos da loja renovam conforme o temporizador e as configurações da loja.</li>
</ul>
</section>
<section class="help-sec"><h3>Missões</h3>
<ul>
<li><b>Missões prontas</b> são ofertas automáticas com temporizador, botão <b>Renovar agora</b> e ⚙ Configurações.</li>
<li>Missões manuais, aceitas e concluídas <b>não</b> são apagadas na renovação.</li>
<li>Ao concluir, XP e moedas são distribuídos aos participantes selecionados.</li>
</ul>
</section>
<section class="help-sec"><h3>Comparação de fichas</h3>
<ul>
<li>Escolha a 1ª ficha (referência) e a 2ª ficha.</li>
<li><b>Diferença = 1ª − 2ª</b>.</li>
<li>Modo <b>Básica</b>: atributos salvos sem equipamentos.</li>
<li>Modo <b>Completa</b>: inclui bônus dos equipamentos equipados.</li>
</ul>
</section>
<section class="help-sec"><h3>Dicas</h3>
<ul>
<li>Os dados ficam no navegador do aparelho; faça exportações se quiser backup.</li>
<li>Em celulares, use a instalação PWA para uso offline.</li>
<li>Preferência “reduzir movimento” do sistema diminui animações e partículas.</li>
</ul>
</section>`;
  }
  function openHelp() {
    const ov = document.getElementById('helpOverlay');
    if (!ov) return;
    ov.classList.add('open');
    ov.setAttribute('aria-hidden', 'false');
    try { document.getElementById('helpTitle').focus(); } catch (e) {}
    try { playSfx('open'); } catch (e) {}
  }
  function closeHelp() {
    const ov = document.getElementById('helpOverlay');
    if (!ov) return;
    ov.classList.remove('open');
    ov.setAttribute('aria-hidden', 'true');
    try { playSfx('ui'); } catch (e) {}
  }
  document.getElementById('openHelpBtn')?.addEventListener('click', openHelp);
  document.getElementById('helpBackBtn')?.addEventListener('click', closeHelp);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.getElementById('helpOverlay')?.classList.contains('open')) closeHelp();
  });

  // --- 5) Mais sons (mapeamento ampliado, sem quebrar existentes) ---
  if (typeof playSfx === 'function') {
    const _ps = playSfx;
    window.playSfx = playSfx = function(kind) {
      // aliases para variedade
      const map = {
        attack: 'hit', physical: 'hit', magic: 'skill', skill: 'skill',
        miss: 'fail', fail: 'fail', crit: 'crit', special: 'crit',
        open: 'open', close: 'ui', menu: 'ui', click: 'ui',
        confirm: 'confirm', cancel: 'cancel', turn: 'turn', heal: 'heal', damage: 'hit'
      };
      const k = map[kind] || kind;
      return _ps(k);
    };
  }

  // --- Sort themes including Shadow ---
  const themeSelect = document.getElementById('themeSelect');
  if (themeSelect) {
    const current = themeSelect.value;
    const options = [...themeSelect.options].sort((a, b) =>
      a.textContent.localeCompare(b.textContent, 'pt-BR', { sensitivity: 'base' })
    );
    themeSelect.replaceChildren(...options);
    if ([...themeSelect.options].some(o => o.value === current)) themeSelect.value = current;
  }

  console.info('[Crônicas do Éter] Atualização 56 carregada');
})();

// ========== ATUALIZAÇÃO 57 — Ajuda funcional + visuais ==========
(function initUpdate57() {
  const HELP_SECTIONS = [
    { id: 'inicio', title: 'Início e navegação', html: `
      <h3>Tela inicial e cabeçalho</h3>
      <p>O topo do aplicativo reúne os controles principais da campanha. Tudo é salvo no dispositivo (armazenamento local) e pode funcionar offline como PWA.</p>
      <h4>Botões do cabeçalho</h4>
      <ul>
        <li><b>Tema</b> — troca a aparência (cores de painéis, botões e partículas). A escolha fica salva.</li>
        <li><b>Som / Volume</b> — liga ou silencia efeitos sonoros e ajusta o volume.</li>
        <li><b>Biblioteca</b> — personagens permanentes (criar, editar, importar/exportar, adicionar à batalha).</li>
        <li><b>Biblioteca de Inimigos</b> — fichas de monstros e chefes.</li>
        <li><b>Mapas</b> — mapas da campanha e pins de locais.</li>
        <li><b>Missões</b> — diário de missões e ofertas automáticas com temporizador.</li>
        <li><b>Loja</b> — comprar produtos e vender itens do inventário.</li>
        <li><b>Comparar</b> — comparação lado a lado de duas fichas.</li>
        <li><b>Texto</b> — tamanho do texto (Menor, Pequeno, Padrão, Maior, Grande).</li>
        <li><b>❔</b> — esta Central de Ajuda.</li>
      </ul>` },
    { id: 'simulador', title: 'Simulador e combate', html: `
      <h3>Simulador</h3>
      <p>Área principal de batalha: participantes, turnos, HP, Mana, habilidades e histórico de ações.</p>
      <h4>Participantes</h4>
      <ul>
        <li>Adicione personagens ou inimigos à batalha a partir das bibliotecas ou com cadastro rápido.</li>
        <li>Cada card mostra HP, Mana, atributos, efeitos, regeneração e botões de inventário/habilidades.</li>
        <li>É possível recolher/expandir informações de cada participante.</li>
        <li><b>Armazenar</b> envia o participante à Biblioteca (cópia ou retirar da batalha), preservando habilidades, efeitos e turnos.</li>
      </ul>
      <h4>Turnos e ações</h4>
      <ul>
        <li><b>Turno anterior / próximo</b> — navega entre participantes no ciclo.</li>
        <li><b>Desfazer ação</b> — reverte a última ação de combate quando disponível.</li>
        <li>Ataque básico e habilidades de combate gastam Mana (quando configurado) e aplicam dano/cura/efeitos.</li>
        <li>Rolagem de dados aparece nas ações que exigem teste (acerto, crítico, falha).</li>
      </ul>
      <h4>Derrota e ressurreição</h4>
      <ul>
        <li>Com HP em 0 o participante fica <b>derrotado</b>.</li>
        <li>Regeneração automática de HP e Mana fica suspensa enquanto estiver derrotado. Qualquer recuperação de HP pode ressuscitar.</li>
        <li>Qualquer habilidade, poção ou passiva que recupere HP pode trazer o participante de volta.</li>
      </ul>` },
    { id: 'fichas', title: 'Personagens e inimigos', html: `
      <h3>Fichas</h3>
      <ul>
        <li><b>Personagens</b> — raça, sub-raça, classe, subclasse, nível, XP, moedas, pontos, atributos, regeneração, turnos por ciclo.</li>
        <li><b>Inimigos</b> — mesmos fundamentos de combate, com recompensas de XP e moedas ao derrotar.</li>
        <li>Habilidades de combate, habilidades ativas (com usos) e passivas de lore ficam na ficha.</li>
        <li>Exportar/importar ficha pela Biblioteca preserva a configuração completa.</li>
      </ul>
      <h4>Atributos e modificadores</h4>
      <ul>
        <li>Força, Magia e Defesa entram nos cálculos de combate.</li>
        <li>Equipamentos e efeitos ativos podem modificar atributos.</li>
        <li>A comparação de fichas pode mostrar valores básicos ou com bônus de equipamentos.</li>
      </ul>` },
    { id: 'itens', title: 'Inventário e Loja', html: `
      <h3>Inventário e equipamentos</h3>
      <ul>
        <li>Itens ficam no inventário do personagem (ou no baú compartilhado).</li>
        <li>Espaços de arma, armadura e acessórios concedem bônus enquanto equipados.</li>
        <li>Poções e consumíveis recuperam HP/Mana ou aplicam efeitos ao usar.</li>
      </ul>
      <h3>Loja</h3>
      <ul>
        <li>Escolha o personagem comprador; o preço sai das moedas dele e o item vai ao inventário.</li>
        <li><b>Renovar agora</b> e ⚙ Configurações controlam a oferta automática de produtos.</li>
        <li><b>Vender itens</b> remove quantidades do inventário e credita moedas (itens equipados precisam ser desequipados).</li>
        <li>É possível criar/editar produtos personalizados no catálogo.</li>
      </ul>` },
    { id: 'missoes', title: 'Missões e Mapas', html: `
      <h3>Missões</h3>
      <ul>
        <li><b>Missões prontas</b> — ofertas automáticas com contagem regressiva, botão <b>Renovar agora</b> e ⚙ Configurações (intervalo e quantidade).</li>
        <li>Renovação altera só as ofertas automáticas; missões manuais, aceitas e concluídas permanecem.</li>
        <li>Ao concluir, XP e moedas são distribuídos aos participantes escolhidos.</li>
      </ul>
      <h3>Mapas</h3>
      <ul>
        <li>Crie mapas com imagem de fundo e pins personalizados (ícone, cor, nome, descrição).</li>
        <li>Pins podem ser editados e reposicionados; os dados ficam salvos no dispositivo.</li>
      </ul>` },
    { id: 'ferramentas', title: 'Ferramentas e ajustes', html: `
      <h3>Comparação de fichas</h3>
      <ul>
        <li>Escolha a 1ª ficha (referência) e a 2ª.</li>
        <li>Diferença = valor da 1ª − valor da 2ª.</li>
        <li>Modo <b>Básica</b>: atributos salvos. Modo <b>Completa</b>: inclui bônus de equipamentos.</li>
      </ul>
      <h3>Temas, texto e sons</h3>
      <ul>
        <li>Dezenas de temas, inclusive <b>Shadow</b> (preto e vermelho).</li>
        <li>Tamanho do texto em cinco níveis, salvo automaticamente.</li>
        <li>Sons de interface e combate respeitam o volume e o silenciar.</li>
      </ul>
      <h3>Dicas</h3>
      <ul>
        <li>Faça exportações se quiser backup fora do navegador.</li>
        <li>A preferência do sistema “reduzir movimento” diminui animações e partículas.</li>
        <li>Nada nesta Central de Ajuda altera dados da campanha.</li>
      </ul>` }
  ];

  function ensureHelpDom() {
    let ov = document.getElementById('helpOverlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'helpOverlay';
      ov.setAttribute('role', 'dialog');
      ov.setAttribute('aria-modal', 'true');
      ov.setAttribute('aria-labelledby', 'helpTitle');
      ov.setAttribute('aria-hidden', 'true');
      ov.innerHTML = '<div class="help-wrap">' +
        '<div class="row between" style="flex-wrap:wrap;gap:8px;margin-bottom:12px">' +
        '<div><div class="kicker">SUPORTE</div><h2 id="helpTitle" style="margin:2px 0" tabindex="-1">Central de Ajuda</h2>' +
        '<div class="tiny muted">Guia completo do Crônicas do Éter.</div></div>' +
        '<button type="button" id="helpBackBtn">Voltar ao Simulador</button></div>' +
        '<nav class="row" style="flex-wrap:wrap;gap:6px;margin-bottom:12px" id="helpNav"></nav>' +
        '<div id="helpContent"></div></div>';
      document.body.appendChild(ov);
    }
    return ov;
  }

  function fillHelpContent() {
    const ov = ensureHelpDom();
    const nav = document.getElementById('helpNav');
    const box = document.getElementById('helpContent');
    if (!box) return;
    if (nav && !nav.dataset.ready) {
      nav.dataset.ready = '1';
      nav.innerHTML = HELP_SECTIONS.map(s =>
        '<button type="button" class="secondary small-btn help-nav-btn" data-help-sec="' + s.id + '">' + s.title + '</button>'
      ).join('');
      nav.querySelectorAll('[data-help-sec]').forEach(btn => {
        btn.onclick = () => {
          const el = document.getElementById('help-sec-' + btn.dataset.helpSec);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
      });
    }
    box.innerHTML = HELP_SECTIONS.map(s =>
      '<section class="help-sec" id="help-sec-' + s.id + '"><h3>' + s.title + '</h3>' + s.html + '</section>'
    ).join('');
  }

  function openHelp() {
    fillHelpContent();
    const ov = ensureHelpDom();
    ov.classList.add('open');
    ov.setAttribute('aria-hidden', 'false');
    // bind back every time (ids may be recreated)
    const back = document.getElementById('helpBackBtn');
    if (back) {
      back.onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        closeHelp();
      };
    }
    try { document.getElementById('helpTitle')?.focus(); } catch (e) {}
    try { playSfx('open'); } catch (e) {}
    try { ov.scrollTop = 0; } catch (e) {}
  }

  function closeHelp() {
    const ov = document.getElementById('helpOverlay');
    if (!ov) return;
    ov.classList.remove('open');
    ov.setAttribute('aria-hidden', 'true');
    try { playSfx('ui'); } catch (e) {}
  }

  // Wire ❔ button (replace any broken handler)
  function wireHelpBtn() {
    const btn = document.getElementById('openHelpBtn');
    if (!btn) return;
    const fresh = btn.cloneNode(true);
    btn.parentNode.replaceChild(fresh, btn);
    fresh.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      openHelp();
    });
  }

  wireHelpBtn();
  // Also event delegation as safety net
  document.addEventListener('click', function(e) {
    const t = e.target.closest('#openHelpBtn');
    if (t) { e.preventDefault(); openHelp(); return; }
    const b = e.target.closest('#helpBackBtn');
    if (b) { e.preventDefault(); closeHelp(); return; }
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && document.getElementById('helpOverlay')?.classList.contains('open')) {
      closeHelp();
    }
  });

  // Pre-fill content when DOM is fully ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fillHelpContent);
  } else {
    fillHelpContent();
  }

  // Extra: strip striped backgrounds from HP bars after render
  const stripHp = () => {
    document.querySelectorAll('#units .bar > i, #units .hp-fill').forEach(el => {
      /* v65: não zerar backgroundImage das barras */
    });
  };
  try {
    const _r = typeof render === 'function' ? render : null;
    if (_r) {
      window.render = render = function() {
        const out = _r.apply(this, arguments);
        try { stripHp(); } catch (e) {}
        return out;
      };
    }
  } catch (e) {}

  console.info('[Crônicas do Éter] Atualização 57 carregada');
}); // fecha listener legado pendente da Ajuda removida
})();



(function initUpdate58Fixes(){
  const key='ce_text_size_v56';
  const scales={menor:.85,pequeno:.92,padrao:1,maior:1.10,grande:1.20};
  let scale=1;
  function apply(){
    let id='padrao'; try{id=localStorage.getItem(key)||'padrao';}catch(e){}
    scale=scales[id]||1; document.documentElement.setAttribute('data-text-size',id);
    document.querySelectorAll('body *:not(script):not(style):not(svg):not(path):not(canvas):not(.ce-text-size-menu):not(.ce-text-size-menu *)').forEach(el=>{
      if(!el.textContent||!el.textContent.trim())return;
      if(!el.dataset.ceFontBase58){const n=parseFloat(getComputedStyle(el).fontSize);if(Number.isFinite(n)&&n>0)el.dataset.ceFontBase58=n;}
      const base=Number(el.dataset.ceFontBase58);if(base>0)el.style.setProperty('font-size',(base*scale)+'px','important');
    });
  }
  apply();
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#ceTextSizeMenu56 [data-size]'))setTimeout(apply,0);});
  if(window.MutationObserver){const mo=new MutationObserver(rs=>rs.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1&&n.querySelectorAll){n.querySelectorAll('body *').forEach(el=>{if(el.textContent&&el.textContent.trim()&&!el.dataset.ceFontBase58){const v=parseFloat(getComputedStyle(el).fontSize);if(v>0)el.dataset.ceFontBase58=v;el.style.setProperty('font-size',(v*scale)+'px','important');}});}})));mo.observe(document.body,{childList:true,subtree:true});}
})();


(()=>{
 const $=id=>document.getElementById(id), KEY='ce_evolution_config_v62';
 let cfg={mode:'automatic',classes:{},skills:{}};
 try{cfg={...cfg,...JSON.parse(localStorage.getItem(KEY)||'{}')};cfg.classes=cfg.classes||{};cfg.skills=cfg.skills||{};}catch(e){}
 const num=v=>Number.isFinite(Number(v))?Number(v):0, integer=v=>Math.trunc(num(v));
 const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
 const lib=()=>Array.isArray(window.charLib)?window.charLib:charLib;
 const selected=()=>{
  const id=$('evoCharacter').value;
  let c=lib().find(x=>String(x.id)===String(id));
  if(c) return c;
  // personagem só na batalha
  const findIn=(arr)=> (arr||[]).find(x=>x&&String(x.id)===String(id)&&x.kind!=='Monstro'&&x.kind!=='Inimigo');
  c=findIn(state&&state.units);
  if(c) return c;
  if(state&&Array.isArray(state.battles)){
    for(const b of state.battles){ c=findIn(b.units); if(c) return c; }
  }
  return null;
};
 const charCfg=c=>{c.evoProgression=c.evoProgression&&typeof c.evoProgression==='object'?c.evoProgression:{skills:{},mods:{}};c.evoProgression.skills=c.evoProgression.skills||{};c.evoProgression.mods=c.evoProgression.mods||{};return c.evoProgression;};
 const saveCfg=()=>{try{localStorage.setItem(KEY,JSON.stringify(cfg));}catch(e){alert('Não foi possível salvar as configurações.');}};
 const profile=cls=>({...{str:0,magic:0,def:0,power:0,cost:0,cooldown:0},...(cfg.classes[cls||'Sem classe']||{})});
 function syncCharacter(c){
  if(!c)return;
  const snap=typeof snapshotUnitForStorage==='function'?snapshotUnitForStorage(c):JSON.parse(JSON.stringify(c));
  snap.id=c.id;
  const idx=lib().findIndex(x=>x.id===c.id);if(idx>=0)lib()[idx]={...lib()[idx],...snap,id:c.id};
  if(typeof saveCharLib==='function')saveCharLib();
  if(typeof state!=='undefined'&&state.units){
    state.units.forEach(u=>{
      if(u.fromCharLib===c.id || String(u.id)===String(c.id)){
        const hp=u.hp,mana=u.mana;
        Object.assign(u,JSON.parse(JSON.stringify(snap)),{
          fromCharLib:u.fromCharLib||c.id,
          id:u.id||c.id,
          hp:Math.min(num(hp),num(snap.maxHp)),
          mana:Math.min(num(mana),num(snap.maxMana))
        });
      }
    });
  }
  if(typeof state!=='undefined'&&Array.isArray(state.battles)){
    state.battles.forEach(b=> (b.units||[]).forEach(u=>{
      if(u.fromCharLib===c.id || String(u.id)===String(c.id)){
        const hp=u.hp,mana=u.mana;
        Object.assign(u,JSON.parse(JSON.stringify(snap)),{
          fromCharLib:u.fromCharLib||c.id,id:u.id||c.id,
          hp:Math.min(num(hp),num(snap.maxHp)),mana:Math.min(num(mana),num(snap.maxMana))
        });
      }
    }));
  }
  if(typeof save==='function')save();if(typeof render==='function')render();if(typeof renderCharLib==='function')renderCharLib();
 }
 function statCard(label,value,percent){return `<div class="evo-stat"><b>${esc(label)}</b><strong>${esc(value)}</strong>${percent==null?'':`<div class="evo-bar"><i style="width:${Math.max(0,Math.min(100,percent))}%"></i></div>`}</div>`;}
 function renderOverview(){
  const c=selected();if(!c){$('evoOverview').innerHTML='<div class="evo-empty">Selecione um personagem da Biblioteca ou de uma Batalha.</div>';$('evoLevelBtn').disabled=true;$('evoPointsInfo').textContent='Selecione um personagem.';$('evoSkillsList').innerHTML='<div class="evo-empty">Nenhum personagem selecionado.</div>';$('evoModifiersList').innerHTML='<div class="evo-empty">Nenhum personagem selecionado.</div>';return;}
  charCfg(c);const xp=Math.max(0,num(c.xp)),need=Math.max(1,num(c.xpNext)||100),hp=Math.max(0,num(c.hp)),maxHp=Math.max(0,num(c.maxHp)),mana=Math.max(0,num(c.mana)),maxMana=Math.max(0,num(c.maxMana));
  const identity=[c.race&&'Raça: '+c.race,c.subRace&&'Sub-raça: '+c.subRace,c.className&&'Classe: '+c.className,c.subClass&&'Subclasse: '+c.subClass].filter(Boolean).join(' • ');
  $('evoOverview').innerHTML=`<div class="evo-card-head"><div><h3 style="margin:0">${esc(c.name||'Personagem sem nome')}</h3><div class="evo-note">${esc(identity||'Sem raça ou classe definida')}</div></div><span class="evo-tag">Nível ${integer(c.level)||1}</span></div><div class="evo-progress">${statCard('Experiência',`${xp} / ${need}`,xp/need*100)}${statCard('HP',`${hp} / ${maxHp}`,maxHp?hp/maxHp*100:0)}${statCard('Mana',`${mana} / ${maxMana}`,maxMana?mana/maxMana*100:0)}</div><div class="evo-grid" style="margin-top:10px">${statCard('Nível',integer(c.level)||1)}${statCard('XP restante',Math.max(0,xp-need))}${statCard('Força',num(c.str))}${statCard('Magia',num(c.magic))}${statCard('Defesa',num(c.def))}${statCard('Inteligência',num(c.intelligence))}${statCard('Pontos disponíveis',integer(c.evoPoints))}</div><p class="evo-note">Próxima evolução: +10 HP máximo, +10 Mana máxima e +4 pontos. Recursos atuais não são restaurados.</p>`;
  $('evoLevelBtn').disabled=xp<need;$('evoPointsInfo').textContent=`Você possui ${integer(c.evoPoints)} ponto(s). Distribua entre Força, Magia e Defesa. Inteligência não recebe pontos.`;
  $('evoSpendStr').value=0;$('evoSpendMagic').value=0;$('evoSpendDef').value=0;
  renderSkills(c);renderMods(c);
 }
 function skillKey(s,i){return String(s.id??s.name??i);}
 function renderSkills(c){
  const list=Array.isArray(c.skills)?c.skills:[];if(!list.length){$('evoSkillsList').innerHTML='<div class="evo-empty">Este personagem não possui habilidades cadastradas.</div>';return;}
  const pc=charCfg(c);
  $('evoSkillsList').innerHTML=list.map((s,i)=>{const key=skillKey(s,i),v=pc.skills[key]||{power:0,cost:0,cooldown:0};return `<div class="evo-card" data-evo-skill="${esc(key)}"><div class="evo-card-head"><b>${esc(s.name||'Habilidade '+(i+1))}</b><span class="evo-tag">${esc(s.type||s.kind||'Habilidade')}</span></div><div class="evo-note">Atuais — Potência: ${num(s.power??s.damage)} • Mana: ${num(s.cost??s.manaCost)} • Recarga: ${num(s.cooldown??s.recharge)} turnos</div><div class="evo-fields"><label>Potência por nível<input data-field="power" type="number" step="any" value="${num(v.power)}"></label><label>Alteração de Mana por nível<input data-field="cost" type="number" step="any" value="${num(v.cost)}"></label><label>Alteração de recarga por nível<input data-field="cooldown" type="number" step="any" value="${num(v.cooldown)}"></label></div><button type="button" class="small-btn evo-save-skill" style="margin-top:9px">Salvar esta habilidade</button></div>`;}).join('');
  $('evoSkillsList').querySelectorAll('.evo-save-skill').forEach(btn=>btn.addEventListener('click',()=>{const card=btn.closest('[data-evo-skill]'),key=card.dataset.evoSkill;const v={};card.querySelectorAll('[data-field]').forEach(inp=>v[inp.dataset.field]=num(inp.value));charCfg(c).skills[key]=v;persistOnly(c);btn.textContent='Salvo ✓';setTimeout(()=>btn.textContent='Salvar esta habilidade',1300);}));
 }
 function modGroups(c){
  const im=typeof normalizeIdentityMods==='function'?normalizeIdentityMods(c.identityMods||{}):(c.identityMods||{});
  return [['race','Raça',c.race],['subRace','Sub-raça',c.subRace],['class','Classe',c.className],['subClass','Subclasse',c.subClass]].filter(([k,label,name])=>name&&Array.isArray(im[k])&&im[k].length).map(([k,label,name])=>({key:k,label,name,mods:im[k]}));
 }
 function renderMods(c){
  const groups=modGroups(c);if(!groups.length){$('evoModifiersList').innerHTML='<div class="evo-empty">Este personagem não possui modificadores de identidade configurados.</div>';return;}
  const pc=charCfg(c);
  $('evoModifiersList').innerHTML=groups.map(g=>`<div class="evo-card"><div class="evo-card-head"><b>${esc(g.label)} — ${esc(g.name)}</b><span class="evo-tag">${g.mods.length} modificador(es)</span></div>${g.mods.map((m,i)=>{const key=g.key+'|'+i,v=pc.mods[key]||{value:0};return `<div class="evo-card" data-evo-mod="${esc(key)}"><div class="evo-card-head"><b>${esc(({str:'Força',magic:'Magia',def:'Defesa',intelligence:'Inteligência',hp:'HP',mana:'Mana'}[m.stat]||m.stat||'Atributo'))}</b><span class="evo-tag">${esc(m.op||'add')} ${esc(m.value??0)}</span></div><div class="evo-fields"><label>Alteração do modificador por nível<input data-field="value" type="number" step="any" value="${num(v.value)}"></label></div><button type="button" class="small-btn evo-save-mod" style="margin-top:8px">Salvar modificador</button></div>`;}).join('')}</div>`).join('');
  $('evoModifiersList').querySelectorAll('.evo-save-mod').forEach(btn=>btn.addEventListener('click',()=>{const card=btn.closest('[data-evo-mod]'),key=card.dataset.evoMod;charCfg(c).mods[key]={value:num(card.querySelector('[data-field=value]').value)};persistOnly(c);btn.textContent='Salvo ✓';setTimeout(()=>btn.textContent='Salvar modificador',1300);}));
 }
 function persistOnly(c){syncCharacter(c);}
 function render(){
  const L=lib().filter(c=>c&&c.kind!=='Monstro');
  // v68: incluir personagens em batalha (todas as batalhas simultâneas)
  const battleChars=[];
  try {
    const seen=new Set(L.map(c=>String(c.id)));
    const addU=(u)=>{
      if(!u||u.kind==='Monstro'||u.kind==='Inimigo')return;
      const id=String(u.id||('battle:'+u.name));
      if(seen.has(id))return; seen.add(id);
      battleChars.push({...u, id, _fromBattle:true});
    };
    if(state&&Array.isArray(state.units)) state.units.forEach(addU);
    if(state&&Array.isArray(state.battles)) state.battles.forEach(b=> (b.units||[]).forEach(addU));
  } catch(e){}
  const all=[...L.map(c=>({...c,_fromBattle:false})), ...battleChars];
  const previous=$('evoCharacter').value;
  $('evoCharacter').innerHTML=all.map(c=>`<option value="${esc(c.id)}">${esc(c.name||'Sem nome')} — Nv. ${integer(c.level)||1}${c._fromBattle?' · Em batalha':''}</option>`).join('')||'<option value="">Nenhum personagem</option>';
  if(all.some(c=>String(c.id)===previous))$('evoCharacter').value=previous;
  $('evoMode').value=cfg.mode==='custom'?'custom':'automatic';$('evoAutoSettings').style.display='block';$('evoClass').innerHTML=[...new Set(L.map(c=>c.className||'Sem classe'))].map(x=>`<option>${esc(x)}</option>`).join('');
  loadAuto();renderOverview();
 }
 function loadAuto(){const p=profile($('evoClass').value);['str','magic','def','power','cost','cooldown'].forEach(k=>$('evoAuto'+({str:'Str',magic:'Magic',def:'Def',power:'Power',cost:'Cost',cooldown:'Cd'}[k])).value=num(p[k]));}
 function open(){render();$('evolutionOverlay').classList.add('open');}function close(){$('evolutionOverlay').classList.remove('open');}
 $('openEvolutionBtn').addEventListener('click',open);$('evolutionClose').addEventListener('click',close);$('evolutionOverlay').addEventListener('click',e=>{if(e.target===$('evolutionOverlay'))close();});
 $('evoCharacter').addEventListener('change',renderOverview);/* v64: botão Configurações gerais removido da UI */ const _evoSetBtn=$('evoSettingsBtn'); if(_evoSetBtn)_evoSetBtn.addEventListener('click',()=>{$('evoSettings').style.display=$('evoSettings').style.display==='none'?'block':'none';});
 $('evoMode').addEventListener('change',()=>{cfg.mode=$('evoMode').value;saveCfg();});$('evoClass').addEventListener('change',loadAuto);
 $('evoSaveAuto').addEventListener('click',()=>{const cls=$('evoClass').value;if(!cls)return;cfg.classes[cls]={str:num($('evoAutoStr').value),magic:num($('evoAutoMagic').value),def:num($('evoAutoDef').value),power:num($('evoAutoPower').value),cost:num($('evoAutoCost').value),cooldown:num($('evoAutoCd').value)};saveCfg();alert('Configuração antiga da classe salva.');});
 function applyField(obj,keys,delta,min=0){for(const k of keys){if(obj[k]!==undefined){obj[k]=Math.max(min,num(obj[k])+delta);return;}}}
 function evolve(){
  const c=selected();if(!c)return;if(typeof ensureBaseStats==='function')ensureBaseStats(c);
  const level=integer(c.level)||1,need=Math.max(1,integer(c.xpNext)||100),xp=Math.max(0,integer(c.xp));if(xp<need){alert('XP insuficiente para evoluir.');return;}
  const pc=charCfg(c),nextNeed=need+100,skillChanges=[],modChanges=[];
  (c.skills||[]).forEach((s,i)=>{const v=pc.skills[skillKey(s,i)]||{},power=num(s.power??s.damage),cost=num(s.cost??s.manaCost),cd=num(s.cooldown??s.recharge);const np=Math.max(0,power+num(v.power)),nc=Math.max(0,cost+num(v.cost)),nd=Math.max(0,cd+num(v.cooldown));if(np!==power||nc!==cost||nd!==cd)skillChanges.push(`${s.name||'Habilidade '+(i+1)}: potência ${power}→${np}, Mana ${cost}→${nc}, recarga ${cd}→${nd}`);});
  const im=typeof normalizeIdentityMods==='function'?normalizeIdentityMods(c.identityMods||{}):(c.identityMods||{});
  ['race','subRace','class','subClass'].forEach(group=>(im[group]||[]).forEach((m,i)=>{const v=pc.mods[group+'|'+i];if(v&&num(v.value)!==0)modChanges.push(`${group} — ${m.stat}: ${num(m.value)}→${num(m.value)+num(v.value)}`);}));
  const preview=[`Nível: ${level} → ${level+1}`,`XP: ${xp} → ${xp-need} (consumidos ${need})`,`Próximo requisito: ${nextNeed}`,`HP máximo: ${num(c.maxHp)} → ${num(c.maxHp)+10}`,`Mana máxima: ${num(c.maxMana)} → ${num(c.maxMana)+10}`,'Pontos recebidos: +4',...(skillChanges.length?['','HABILIDADES',...skillChanges]:[]),...(modChanges.length?['','MODIFICADORES',...modChanges]:[])].join('\n');
  if(!confirm('Confirmar evolução?\n\n'+preview))return;
  c.level=level+1;c.xp=xp-need;c.xpNext=nextNeed;c.maxHp=num(c.maxHp)+10;c.maxMana=num(c.maxMana)+10;c.evoPoints=integer(c.evoPoints)+4;c.hp=Math.min(num(c.hp),c.maxHp);c.mana=Math.min(num(c.mana),c.maxMana);
  const cls=profile(c.className||'Sem classe');
  // Mantém a configuração automática antiga de classe, mas evita duplicar o mesmo bônus quando o usuário usa o modo personalizado.
  if(cfg.mode==='automatic'){c.str=num(c.str)+num(cls.str);c.magic=num(c.magic)+num(cls.magic);c.def=num(c.def)+num(cls.def);c.baseStats=c.baseStats||{};c.baseStats.str=num(c.baseStats.str)+num(cls.str);c.baseStats.magic=num(c.baseStats.magic)+num(cls.magic);c.baseStats.def=num(c.baseStats.def)+num(cls.def);}
  (c.skills||[]).forEach((s,i)=>{const v=pc.skills[skillKey(s,i)]||{};let powerDelta=num(v.power),costDelta=num(v.cost),cdDelta=num(v.cooldown);if(cfg.mode==='automatic'){powerDelta+=num(cls.power);costDelta-=num(cls.cost);cdDelta-=num(cls.cooldown);}applyField(s,['power','damage'],powerDelta);applyField(s,['cost','manaCost'],costDelta);applyField(s,['cooldown','recharge'],cdDelta);});
  ['race','subRace','class','subClass'].forEach(group=>(im[group]||[]).forEach((m,i)=>{const v=pc.mods[group+'|'+i];if(v&&num(v.value)!==0)m.value=num(m.value)+num(v.value);}));
  c.identityMods=im;c.baseStats=c.baseStats||{};c.baseStats.maxHp=num(c.baseStats.maxHp|| (c.maxHp-10))+10;c.baseStats.maxMana=num(c.baseStats.maxMana|| (c.maxMana-10))+10;
  syncCharacter(c);render();alert('Personagem evoluiu com sucesso!');
 }
 $('evoLevelBtn').addEventListener('click',evolve);
 $('evoSpendBtn').addEventListener('click',()=>{const c=selected();if(!c)return;if(typeof ensureBaseStats==='function')ensureBaseStats(c);const a=Math.max(0,integer($('evoSpendStr').value)),b=Math.max(0,integer($('evoSpendMagic').value)),d=Math.max(0,integer($('evoSpendDef').value)),total=a+b+d;if(total<1){alert('Informe pelo menos 1 ponto.');return;}if(total>integer(c.evoPoints)){alert('Você não possui pontos suficientes.');return;}c.str=num(c.str)+a;c.magic=num(c.magic)+b;c.def=num(c.def)+d;c.evoPoints=integer(c.evoPoints)-total;c.baseStats=c.baseStats||{};c.baseStats.str=num(c.baseStats.str)+a;c.baseStats.magic=num(c.baseStats.magic)+b;c.baseStats.def=num(c.baseStats.def)+d;syncCharacter(c);renderOverview();});
})();

// ========== ATUALIZAÇÃO 66 — Arena visual + HP verde + floats ==========
(function initUpdate66() {
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function floatNum(text, kind, anchorEl) {
    if (reduced) return;
    const el = document.createElement('div');
    el.className = 'ce-float-num ' + (kind || 'dmg');
    el.textContent = text;
    let x = window.innerWidth / 2, y = window.innerHeight / 3;
    try {
      if (anchorEl && anchorEl.getBoundingClientRect) {
        const r = anchorEl.getBoundingClientRect();
        x = r.left + r.width / 2 + (Math.random() * 24 - 12);
        y = r.top + 8 + (Math.random() * 10);
      }
    } catch (e) {}
    el.style.left = Math.max(8, Math.min(window.innerWidth - 80, x)) + 'px';
    el.style.top = Math.max(8, y) + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  }
  window.ceFloatNum66 = floatNum;

  function updateStageAndHud() {
    const stageA = document.getElementById('ceStageAllies66');
    const stageE = document.getElementById('ceStageEnemies66');
    const hud = document.getElementById('cePartyHud66');
    const order = document.getElementById('ceTurnOrder66');
    if (!state || !Array.isArray(state.units)) return;

    if (stageA && stageE) {
      stageA.innerHTML = '';
      stageE.innerHTML = '';
      state.units.forEach((u, i) => {
        const isEnemy = u.kind === 'Monstro' || u.kind === 'Inimigo';
        const sp = document.createElement('div');
        sp.className = 'ce-stage-sprite' +
          (i === state.active ? ' active' : '') +
          ((u.defeated || (Number(u.hp)||0) <= 0) ? ' defeated' : '');
        sp.dataset.unitIndex = String(i);
        sp.title = u.name + (i === state.active ? ' · turno atual' : '');
        if (u.image) {
          const img = document.createElement('img');
          img.src = u.image; img.alt = u.name || '';
          sp.appendChild(img);
        } else {
          sp.textContent = isEnemy ? '☠' : '⚔';
        }
        sp.onclick = () => {
          if (typeof state !== 'undefined') {
            state.active = i;
            try { if (typeof render === 'function') render(); } catch (e) {}
          }
        };
        (isEnemy ? stageE : stageA).appendChild(sp);
      });
    }

    if (hud) {
      const allies = state.units.filter(u => u.kind !== 'Monstro' && u.kind !== 'Inimigo');
      const list = allies.length ? allies : state.units.filter(u => u.kind === 'Personagem');
      // show all non-monsters first; if empty show all
      const show = list.length ? list : state.units;
      hud.innerHTML = show.map((u) => {
        const i = state.units.indexOf(u);
        const hpPct = u.maxHp ? Math.max(0, Math.min(100, (Number(u.hp)||0) / u.maxHp * 100)) : 0;
        const mpPct = u.maxMana ? Math.max(0, Math.min(100, (Number(u.mana)||0) / u.maxMana * 100)) : 0;
        const face = u.image
          ? '<img src="' + String(u.image).replace(/"/g, '') + '" alt="">'
          : (u.kind === 'Monstro' ? '☠' : '⚔');
        return '<div class="ce-hud-card' + (i === state.active ? ' active' : '') +
          ((u.defeated || (Number(u.hp)||0)<=0) ? ' defeated' : '') + '" data-hud="' + i + '">' +
          '<div class="ce-hud-face">' + face + '</div>' +
          '<div><div class="ce-hud-name">' + (u.name || '?') + '</div>' +
          '<div class="ce-hud-vals">HP ' + (Number(u.hp)||0) + '/' + (Number(u.maxHp)||0) +
          ' · MP ' + (Number(u.mana)||0) + '/' + (Number(u.maxMana)||0) + '</div>' +
          '<div class="ce-hud-bars">' +
          '<div class="bar"><i style="width:' + hpPct + '%"></i></div>' +
          '<div class="bar mana"><i style="width:' + mpPct + '%"></i></div>' +
          '</div></div></div>';
      }).join('');
      hud.querySelectorAll('[data-hud]').forEach(el => {
        el.onclick = () => {
          state.active = Number(el.dataset.hud);
          try { render(); } catch (e) {}
        };
      });
    }

    if (order) {
      const chips = state.units.map((u, i) => {
        const isEnemy = u.kind === 'Monstro' || u.kind === 'Inimigo';
        let cls = 'ce-turn-chip' + (isEnemy ? ' enemy' : '');
        if (i === state.active) cls += ' now';
        else if (i < state.active) cls += ' done';
        return '<span class="' + cls + '">' + (i === state.active ? '▶ ' : '') +
          (u.name || ('#' + (i+1))) + '</span>';
      }).join('');
      order.innerHTML = '<span class="tiny">Ordem · Rodada ' + (state.round || 1) + ':</span>' +
        (chips || '<span class="tiny muted">Sem participantes</span>');
    }
  }

  // Hook render
  if (typeof render === 'function') {
    const _render = render;
    window.render = render = function() {
      const r = _render.apply(this, arguments);
      try { updateStageAndHud(); } catch (e) { console.warn('stage66', e); }
      return r;
    };
  }

  // Floating numbers when HP/Mana changes (observe after actions)
  const lastHp = new Map();
  function watchResources() {
    if (!state || !state.units) return;
    state.units.forEach((u, i) => {
      const key = (u.id || u.name || i) + '';
      const prev = lastHp.get(key);
      const cur = { hp: Number(u.hp)||0, mana: Number(u.mana)||0 };
      if (prev) {
        const anchor = document.querySelector('.ce-stage-sprite[data-unit-index="' + i + '"]') ||
          document.querySelector('[data-unit-index="' + i + '"]');
        if (cur.hp < prev.hp) {
          floatNum('-' + (prev.hp - cur.hp), 'dmg', anchor);
          if (anchor) { anchor.classList.add('hit'); setTimeout(() => anchor.classList.remove('hit'), 400); }
          try { playSfx('hit'); } catch (e) {}
        } else if (cur.hp > prev.hp) {
          floatNum('+' + (cur.hp - prev.hp), 'heal', anchor);
          try { playSfx('heal'); } catch (e) {}
        }
        if (cur.mana > prev.mana) floatNum('+' + (cur.mana - prev.mana) + ' MP', 'mana', anchor);
        else if (cur.mana < prev.mana) floatNum('-' + (prev.mana - cur.mana) + ' MP', 'mana', anchor);
      }
      lastHp.set(key, cur);
    });
  }
  if (typeof render === 'function') {
    const _r2 = render;
    window.render = render = function() {
      const out = _r2.apply(this, arguments);
      try { watchResources(); } catch (e) {}
      return out;
    };
  }

  // Action category filter (visual only — buttons still work)
  const cats = document.getElementById('ceActionCats66');
  const panelBtns = () => document.querySelectorAll('#ceActionButtons66 button');
  const catMap = {
    attack: ['basicBtn'],
    special: ['skillBtn', 'passiveBtn'],
    magic: ['skillBtn', 'manaBtn'],
    defend: ['effectBtn'],
    items: ['battleInventoryBtn', 'healBtn'],
    more: ['editBtn', 'effectBtn', 'passiveBtn', 'healBtn', 'manaBtn']
  };
  if (cats) {
    cats.querySelectorAll('[data-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        cats.querySelectorAll('[data-cat]').forEach(b => {
          b.classList.toggle('sel', b === btn);
          b.classList.toggle('secondary', b !== btn);
        });
        const ids = catMap[btn.dataset.cat] || [];
        panelBtns().forEach(b => {
          const show = !ids.length || ids.includes(b.id);
          b.style.display = show ? '' : 'none';
        });
        try { playSfx('ui'); } catch (e) {}
      });
    });
  }

  // Initial paint
  setTimeout(() => { try { updateStageAndHud(); } catch (e) {} }, 100);

  console.info('[Crônicas do Éter] Atualização 66 carregada');
})();


// ========== ATUALIZAÇÃO 67 ==========
(function initUpdate67() {
  const BG_KEY = 'ce_battle_bg_v67';
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function applyBattleBg(color) {
    const stage = document.getElementById('ceBattleStage66');
    if (!stage || !color) return;
    stage.style.background =
      'radial-gradient(ellipse at 50% 120%, rgba(255,255,255,.06), transparent 55%), linear-gradient(180deg, ' +
      color + ' 0%, ' + color + 'cc 55%, ' + color + ' 100%)';
    try { localStorage.setItem(BG_KEY, color); } catch (e) {}
    document.querySelectorAll('.ce-bg-swatch').forEach(s => {
      s.classList.toggle('sel', s.dataset.bg === color);
    });
  }
  try {
    const saved = localStorage.getItem(BG_KEY);
    if (saved) applyBattleBg(saved);
  } catch (e) {}
  document.getElementById('ceBgPicker67')?.addEventListener('click', e => {
    const sw = e.target.closest('.ce-bg-swatch');
    if (!sw) return;
    applyBattleBg(sw.dataset.bg);
    try { playSfx('ui'); } catch (err) {}
  });

  function skillAttr(s) {
    if (!s) return { useStr: true, useMagic: false };
    const hasHybrid = typeof s.useStr === 'boolean' || typeof s.useMagic === 'boolean';
    const useStr = hasHybrid ? !!s.useStr : (s.bonus !== false && s.type !== 'magic');
    const useMagic = hasHybrid ? !!s.useMagic : (s.bonus !== false && s.type === 'magic');
    return { useStr, useMagic };
  }

  function renderAttackList() {
    const list = document.getElementById('ceAttackList67');
    const hint = document.getElementById('ceItemsHint67');
    if (!list) return;
    if (hint) hint.style.display = 'none';
    list.style.display = '';
    const a = (typeof active === 'function') ? active() : (state && state.units && state.units[state.active]);
    if (!a) {
      list.innerHTML = '<div class="notice">Selecione um participante para ver os ataques.</div>';
      return;
    }
    const items = [];
    // Basic
    const ba = a.basicAttack || { name: 'Ataque básico', power: 5, useStr: true, useMagic: false };
    const baAttr = skillAttr(ba);
    items.push({
      kind: 'basic',
      name: ba.name || 'Ataque básico',
      desc: 'Ataque básico do personagem.',
      power: ba.power,
      mana: 0,
      cd: 0,
      useStr: baAttr.useStr,
      useMagic: baAttr.useMagic,
      disabled: !!(a.defeated || (Number(a.hp)||0) <= 0)
    });
    (a.skills || []).forEach((s, si) => {
      const at = skillAttr(s);
      const cost = Math.max(0, Number(s.manaCost != null ? s.manaCost : s.cost) || 0);
      const cd = Math.max(0, Number(s.cooldownLeft) || 0);
      const noMana = cost > 0 && (Number(a.mana)||0) < cost;
      const dead = !!(a.defeated || (Number(a.hp)||0) <= 0);
      items.push({
        kind: 'skill',
        skillIndex: si,
        name: s.name || ('Habilidade ' + (si+1)),
        desc: s.desc || s.description || '',
        power: s.power,
        mana: cost,
        cd,
        useStr: at.useStr,
        useMagic: at.useMagic,
        type: s.type || '',
        disabled: dead || noMana || cd > 0
      });
    });
    list.innerHTML = items.map((it, idx) => {
      const attrLabel = it.useStr && it.useMagic ? 'Força + Magia' : (it.useMagic ? 'Magia' : 'Força');
      const meta = [
        attrLabel,
        it.power != null ? ('Potência ' + it.power) : null,
        it.mana ? ('Mana ' + it.mana) : null,
        it.cd ? ('Recarga ' + it.cd) : null,
        it.type ? ('Tipo: ' + it.type) : null
      ].filter(Boolean).join(' · ');
      return '<button type="button" class="ce-attack-item' + (it.disabled ? ' disabled' : '') +
        '" data-atk="' + idx + '"' + (it.disabled ? ' disabled' : '') + '>' +
        '<div class="title">' + (it.name || '') + '</div>' +
        (it.desc ? '<div class="desc">' + it.desc + '</div>' : '') +
        '<div class="meta">' + meta + '</div></button>';
    }).join('') || '<div class="notice">Nenhum ataque disponível.</div>';

    list.querySelectorAll('[data-atk]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.disabled || btn.classList.contains('disabled')) return;
        const it = items[Number(btn.dataset.atk)];
        if (!it) return;
        try {
          if (it.kind === 'basic') {
            playAttackFx67(a, it, 'phys');
            if (typeof startAttack === 'function') startAttack(false);
            else document.getElementById('basicBtn')?.click();
          } else {
            const style = it.useStr && it.useMagic ? 'hybrid' : (it.useMagic ? 'magic' : 'phys');
            playAttackFx67(a, it, style);
            // Prefer existing skill flow
            if (typeof startAttack === 'function') startAttack(true);
            else document.getElementById('skillBtn')?.click();
          }
        } catch (e) { console.warn(e); }
      });
    });
  }

  function showItemsPanel() {
    const list = document.getElementById('ceAttackList67');
    const hint = document.getElementById('ceItemsHint67');
    if (list) list.style.display = 'none';
    if (hint) hint.style.display = '';
    try {
      if (typeof active === 'function' && active()) openInventory(state.active);
      else if (state && state.units && state.units[state.active]) openInventory(state.active);
      else alert('Selecione um participante primeiro.');
    } catch (e) {
      document.getElementById('battleInventoryBtn')?.click();
    }
  }

  document.getElementById('ceBtnAttack67')?.addEventListener('click', () => {
    document.getElementById('ceBtnAttack67')?.classList.add('sel');
    document.getElementById('ceBtnAttack67')?.classList.remove('secondary');
    document.getElementById('ceBtnItems67')?.classList.add('secondary');
    document.getElementById('ceBtnItems67')?.classList.remove('sel');
    renderAttackList();
    try { playSfx('ui'); } catch (e) {}
  });
  document.getElementById('ceBtnItems67')?.addEventListener('click', () => {
    document.getElementById('ceBtnItems67')?.classList.add('sel');
    document.getElementById('ceBtnItems67')?.classList.remove('secondary');
    document.getElementById('ceBtnAttack67')?.classList.add('secondary');
    document.getElementById('ceBtnAttack67')?.classList.remove('sel');
    showItemsPanel();
    try { playSfx('ui'); } catch (e) {}
  });

  function playAttackFx67(attacker, skillInfo, style) {
    if (reduced) return;
    const stage = document.getElementById('ceBattleStage66');
    const layer = document.getElementById('ceFxLayer67');
    if (!stage || !layer) return;
    const sprites = stage.querySelectorAll('.ce-stage-sprite');
    let fromEl = null, toEl = null;
    sprites.forEach(sp => {
      const i = Number(sp.dataset.unitIndex);
      const u = state.units[i];
      if (!u) return;
      if (u === attacker || (attacker && u.name === attacker.name && i === state.active)) fromEl = sp;
    });
    // target: prefer first opposing living unit
    const isEnemyAtk = attacker && (attacker.kind === 'Monstro' || attacker.kind === 'Inimigo');
    sprites.forEach(sp => {
      const i = Number(sp.dataset.unitIndex);
      const u = state.units[i];
      if (!u || u === attacker) return;
      const isEn = u.kind === 'Monstro' || u.kind === 'Inimigo';
      if (isEnemyAtk ? !isEn : isEn) {
        if (!toEl && !(u.defeated || (Number(u.hp)||0) <= 0)) toEl = sp;
      }
    });
    if (!fromEl) fromEl = sprites[0];
    if (!toEl) toEl = sprites[sprites.length - 1] || fromEl;
    if (!fromEl || !toEl) return;
    const sr = stage.getBoundingClientRect();
    const fr = fromEl.getBoundingClientRect();
    const tr = toEl.getBoundingClientRect();
    const x0 = fr.left + fr.width/2 - sr.left;
    const y0 = fr.top + fr.height/2 - sr.top;
    const x1 = tr.left + tr.width/2 - sr.left;
    const y1 = tr.top + tr.height/2 - sr.top;
    const bolt = document.createElement('div');
    bolt.className = 'ce-fx-bolt ' + (style || 'phys');
    bolt.style.left = x0 + 'px';
    bolt.style.top = y0 + 'px';
    layer.appendChild(bolt);
    const start = performance.now();
    const dur = 420;
    function step(t) {
      const p = Math.min(1, (t - start) / dur);
      const x = x0 + (x1 - x0) * p;
      const y = y0 + (y1 - y0) * p;
      bolt.style.left = x + 'px';
      bolt.style.top = y + 'px';
      if (p < 1) requestAnimationFrame(step);
      else {
        bolt.remove();
        const hit = document.createElement('div');
        hit.className = 'ce-fx-impact ' + (style === 'magic' ? 'magic' : 'phys');
        hit.style.left = x1 + 'px';
        hit.style.top = y1 + 'px';
        layer.appendChild(hit);
        toEl.classList.add('hit');
        setTimeout(() => { hit.remove(); toEl.classList.remove('hit'); }, 420);
        try {
          playSfx(style === 'magic' ? 'skill_magic' : (style === 'phys' ? 'skill_physical' : 'skill'));
        } catch (e) {}
      }
    }
    requestAnimationFrame(step);
  }
  window.playAttackFx67 = playAttackFx67;

  function updateStageHpBars() {
    const top = document.getElementById('ceStageBarsTop67');
    const bot = document.getElementById('ceStageBarsBottom67');
    if (!top || !bot || !state || !state.units) return;
    top.innerHTML = '';
    bot.innerHTML = '';
    state.units.forEach(u => {
      const isEnemy = u.kind === 'Monstro' || u.kind === 'Inimigo';
      const pct = u.maxHp ? Math.max(0, Math.min(100, (Number(u.hp)||0) / u.maxHp * 100)) : 0;
      const el = document.createElement('div');
      el.className = 'ce-stage-hp';
      el.innerHTML = '<div class="nm">' + (u.name || '?') + ' ' + (Number(u.hp)||0) + '/' + (Number(u.maxHp)||0) +
        '</div><div class="bar"><i style="width:' + pct + '%"></i></div>';
      (isEnemy ? top : bot).appendChild(el);
    });
  }

  // Hook render to refresh attack list + HP bars
  if (typeof render === 'function') {
    const prev = render;
    window.render = render = function() {
      const out = prev.apply(this, arguments);
      try {
        updateStageHpBars();
        const attackSel = document.getElementById('ceBtnAttack67')?.classList.contains('sel');
        if (attackSel !== false) renderAttackList();
      } catch (e) {}
      return out;
    };
  }

  // Initial
  setTimeout(() => {
    try {
      renderAttackList();
      updateStageHpBars();
      const saved = localStorage.getItem(BG_KEY);
      if (saved) applyBattleBg(saved);
    } catch (e) {}
  }, 150);

  console.info('[Crônicas do Éter] Atualização 67 carregada');
})();


// ========== ATUALIZAÇÃO 68 ==========
(function initUpdate68() {
  // Hide legacy stage HUD/bars if JS still fills them
  const hide = () => {
    ['ceStageBarsTop67','ceStageBarsBottom67','cePartyHud66'].forEach(id => {
      const el = document.getElementById(id);
      if (el) { el.innerHTML = ''; el.style.display = 'none'; }
    });
  };
  hide();

  let combatMode = 'ataques'; // ataques | ativas

  function skillAttr(s) {
    if (!s) return { useStr: true, useMagic: false };
    const hasHybrid = typeof s.useStr === 'boolean' || typeof s.useMagic === 'boolean';
    return {
      useStr: hasHybrid ? !!s.useStr : (s.bonus !== false && s.type !== 'magic'),
      useMagic: hasHybrid ? !!s.useMagic : (s.bonus !== false && s.type === 'magic')
    };
  }

  function getActiveUnit() {
    try {
      if (typeof active === 'function') return active();
    } catch (e) {}
    return state && state.units ? state.units[state.active] : null;
  }

  function renderAtaquesList() {
    const list = document.getElementById('ceAttackList67');
    const actives = document.getElementById('ceActivesList68');
    const hint = document.getElementById('ceItemsHint67');
    if (hint) hint.style.display = 'none';
    if (actives) actives.style.display = 'none';
    if (!list) return;
    list.style.display = '';
    const a = getActiveUnit();
    if (!a) {
      list.innerHTML = '<div class="notice">Selecione um participante.</div>';
      return;
    }
    const items = [];
    const ba = a.basicAttack || { name: 'Ataque básico', power: 5, useStr: true, useMagic: false };
    const baA = skillAttr(ba);
    items.push({ kind: 'basic', name: ba.name || 'Ataque básico', desc: 'Ataque básico.', power: ba.power, mana: 0, cd: 0, useStr: baA.useStr, useMagic: baA.useMagic,
      disabled: !!(a.defeated || (Number(a.hp)||0) <= 0) });
    (a.skills || []).forEach((s, si) => {
      const at = skillAttr(s);
      const cost = Math.max(0, Number(s.manaCost != null ? s.manaCost : s.cost) || 0);
      const cd = Math.max(0, Number(s.cooldownLeft) || 0);
      items.push({ kind: 'skill', skillIndex: si, name: s.name || ('Habilidade ' + (si+1)), desc: s.desc || s.description || '',
        power: s.power, mana: cost, cd, useStr: at.useStr, useMagic: at.useMagic, type: s.type || '',
        disabled: !!(a.defeated || (Number(a.hp)||0) <= 0) || (cost > 0 && (Number(a.mana)||0) < cost) || cd > 0 });
    });
    list.innerHTML = items.map((it, idx) => {
      const attrLabel = it.useStr && it.useMagic ? 'Força + Magia' : (it.useMagic ? 'Magia' : 'Força');
      const meta = [attrLabel, it.power != null ? 'Potência ' + it.power : null, it.mana ? 'Mana ' + it.mana : null, it.cd ? 'Recarga ' + it.cd : null].filter(Boolean).join(' · ');
      return '<button type="button" class="ce-attack-item' + (it.disabled ? ' disabled' : '') + '" data-atk="' + idx + '"' + (it.disabled ? ' disabled' : '') + '><div class="title">' + it.name + '</div>' +
        (it.desc ? '<div class="desc">' + it.desc + '</div>' : '') + '<div class="meta">' + meta + '</div></button>';
    }).join('') || '<div class="notice">Nenhum ataque.</div>';
    list.querySelectorAll('[data-atk]').forEach(btn => {
      btn.onclick = () => {
        if (btn.disabled) return;
        const it = items[Number(btn.dataset.atk)];
        if (!it) return;
        try {
          if (typeof playAttackFx67 === 'function') {
            const style = it.useStr && it.useMagic ? 'hybrid' : (it.useMagic ? 'magic' : 'phys');
            playAttackFx67(a, it, style);
          }
          if (it.kind === 'basic') {
            if (typeof startAttack === 'function') startAttack(false);
            else document.getElementById('basicBtn')?.click();
          } else {
            if (typeof startAttack === 'function') startAttack(true);
            else document.getElementById('skillBtn')?.click();
          }
        } catch (e) { console.warn(e); }
      };
    });
  }

  function renderAtivasList() {
    const list = document.getElementById('ceActivesList68');
    const attacks = document.getElementById('ceAttackList67');
    const hint = document.getElementById('ceItemsHint67');
    if (hint) hint.style.display = 'none';
    if (attacks) attacks.style.display = 'none';
    if (!list) return;
    list.style.display = '';
    const a = getActiveUnit();
    if (!a) {
      list.innerHTML = '<div class="notice">Selecione um participante.</div>';
      return;
    }
    // passives array = habilidades ativas (usos limitados) no sistema atual
    const passives = Array.isArray(a.passives) ? a.passives : [];
    if (!passives.length) {
      list.innerHTML = '<div class="notice">Este participante não possui habilidades ativas cadastradas.</div>';
      return;
    }
    list.innerHTML = passives.map((p, pi) => {
      const max = Math.max(1, Number(p.max) || 1);
      const used = Math.max(0, Number(p.used) || 0);
      const left = Math.max(0, max - used);
      const disabled = left <= 0 || !!(a.defeated || (Number(a.hp)||0) <= 0);
      return '<button type="button" class="ce-attack-item' + (disabled ? ' disabled' : '') + '" data-pas="' + pi + '"' + (disabled ? ' disabled' : '') + '>' +
        '<div class="title">◎ ' + (p.name || ('Ativa ' + (pi+1))) + '</div>' +
        (p.desc ? '<div class="desc">' + p.desc + '</div>' : '') +
        '<div class="meta">Usos ' + used + '/' + max + (left ? '' : ' · Esgotada') + '</div></button>';
    }).join('');
    list.querySelectorAll('[data-pas]').forEach(btn => {
      btn.onclick = () => {
        if (btn.disabled) return;
        try {
          if (typeof openPassiveUse === 'function') openPassiveUse(state.active, Number(btn.dataset.pas));
          else document.getElementById('passiveBtn')?.click();
        } catch (e) {
          document.getElementById('passiveBtn')?.click();
        }
      };
    });
  }

  function showCombat() {
    const sub = document.getElementById('ceCombatSub68');
    if (sub) sub.style.display = 'flex';
    document.getElementById('ceBtnCombat68')?.classList.add('sel');
    document.getElementById('ceBtnCombat68')?.classList.remove('secondary');
    document.getElementById('ceBtnItems67')?.classList.add('secondary');
    document.getElementById('ceBtnItems67')?.classList.remove('sel');
    if (combatMode === 'ativas') renderAtivasList();
    else renderAtaquesList();
  }

  document.getElementById('ceBtnCombat68')?.addEventListener('click', () => {
    showCombat();
    try { playSfx('ui'); } catch (e) {}
  });
  document.getElementById('ceBtnAtaques68')?.addEventListener('click', () => {
    combatMode = 'ataques';
    document.getElementById('ceBtnAtaques68')?.classList.add('sel');
    document.getElementById('ceBtnAtaques68')?.classList.remove('secondary');
    document.getElementById('ceBtnAtivas68')?.classList.add('secondary');
    document.getElementById('ceBtnAtivas68')?.classList.remove('sel');
    renderAtaquesList();
  });
  document.getElementById('ceBtnAtivas68')?.addEventListener('click', () => {
    combatMode = 'ativas';
    document.getElementById('ceBtnAtivas68')?.classList.add('sel');
    document.getElementById('ceBtnAtivas68')?.classList.remove('secondary');
    document.getElementById('ceBtnAtaques68')?.classList.add('secondary');
    document.getElementById('ceBtnAtaques68')?.classList.remove('sel');
    renderAtivasList();
  });

  // Items button still from v67 — enhance
  const itemsBtn = document.getElementById('ceBtnItems67');
  if (itemsBtn) {
    itemsBtn.addEventListener('click', () => {
      document.getElementById('ceCombatSub68') && (document.getElementById('ceCombatSub68').style.display = 'none');
      const list = document.getElementById('ceAttackList67');
      const act = document.getElementById('ceActivesList68');
      if (list) list.style.display = 'none';
      if (act) act.style.display = 'none';
    }, true);
  }

  // Hook render
  if (typeof render === 'function') {
    const prev = render;
    window.render = render = function() {
      const out = prev.apply(this, arguments);
      try {
        hide();
        const combatSel = document.getElementById('ceBtnCombat68')?.classList.contains('sel');
        if (combatSel) {
          if (combatMode === 'ativas') renderAtivasList();
          else renderAtaquesList();
        }
      } catch (e) {}
      return out;
    };
  }

  // Ensure circular avatars on sheet-like images
  try {
    document.querySelectorAll('.char-img, .unit-avatar, #evoOverview img').forEach(el => {
      el.style.borderRadius = '50%';
      el.style.objectFit = 'cover';
    });
  } catch (e) {}

  setTimeout(() => { try { showCombat(); hide(); } catch (e) {} }, 200);
  console.info('[Crônicas do Éter] Atualização 68 carregada');
})();


// ========== ATUALIZAÇÃO 69 ==========
(function initUpdate69() {
  // --- Fundo: toggle discreto + aplicar ---
  const BG_KEY = 'ce_battle_bg_v67';
  function applyBattleBg(color) {
    const stage = document.getElementById('ceBattleStage66');
    if (!stage || !color) return;
    stage.style.background =
      'radial-gradient(ellipse at 50% 120%, rgba(255,255,255,.08), transparent 55%), linear-gradient(180deg, ' +
      color + ' 0%, ' + color + ' 100%)';
    try { localStorage.setItem(BG_KEY, color); } catch (e) {}
    document.querySelectorAll('.ce-bg-swatch').forEach(s => s.classList.toggle('sel', s.dataset.bg === color));
  }
  try {
    const saved = localStorage.getItem(BG_KEY);
    if (saved) applyBattleBg(saved);
  } catch (e) {}
  const picker = document.getElementById('ceBgPicker67');
  const toggle = document.getElementById('ceBgToggle69');
  if (picker) { picker.hidden = true; picker.classList.remove('open'); }
  if (toggle) {
    toggle.onclick = () => {
      if (!picker) return;
      const open = picker.hidden;
      picker.hidden = !open;
      picker.classList.toggle('open', open);
      try { playSfx('ui'); } catch (e) {}
    };
  }
  if (picker) {
    picker.addEventListener('click', e => {
      const sw = e.target.closest('.ce-bg-swatch');
      if (!sw) return;
      applyBattleBg(sw.dataset.bg);
      try { playSfx('ui'); } catch (err) {}
    });
  }

  // --- Biblioteca: reutilizar sistemas da batalha ---
  function openLibWithBattleTools(kind, id, mode) {
    // mode: edit | inventory | passives | skills
    const isChar = kind === 'char';
    const list = isChar ? charLib : bestiary;
    const saveList = isChar ? saveCharLib : saveBestiary;
    const entry = list.find(x => x.id === id);
    if (!entry) { alert('Registro não encontrado.'); return; }
    // Garantir estrutura de participante de batalha
    if (!entry.kind) entry.kind = isChar ? 'Personagem' : 'Monstro';
    if (!Array.isArray(entry.inventory)) entry.inventory = [];
    if (!entry.equipment || typeof entry.equipment !== 'object') entry.equipment = (typeof emptyEquipment === 'function') ? emptyEquipment() : {};
    if (!Array.isArray(entry.skills)) entry.skills = [];
    if (!Array.isArray(entry.passives)) entry.passives = [];
    if (!Array.isArray(entry.effects)) entry.effects = [];
    // Inserir temporariamente em state.units
    const temp = entry; // mesma referência → edições gravam direto
    const idx = state.units.length;
    state.units.push(temp);
    const prevActive = state.active;
    state.active = idx;
    const finish = () => {
      // Remover temp se ainda for a mesma referência no final
      const at = state.units.indexOf(temp);
      if (at >= 0) state.units.splice(at, 1);
      state.active = Math.max(0, Math.min(prevActive, Math.max(0, state.units.length - 1)));
      try { saveList(); } catch (e) {}
      try { if (typeof renderCharLib === 'function') renderCharLib(); } catch (e) {}
      try { if (typeof renderBestiary === 'function') renderBestiary(); } catch (e) {}
      try { save(); render(); } catch (e) {}
    };
    // Observar fechamento aproximado: após ações, usuário fecha modal
    // Para edit: openUnit grava em state.units[idx] que É entry
    try {
      if (mode === 'edit') {
        openUnit(idx);
        // Ao salvar, openUnit já muta entry; ao fechar precisamos remover do array
        const obs = new MutationObserver(() => {
          if (!document.getElementById('unitForm')) {
            obs.disconnect();
            // delay para save do form concluir
            setTimeout(finish, 50);
          }
        });
        obs.observe(document.body, { childList: true, subtree: true });
        // fallback
        setTimeout(() => { if (!document.getElementById('unitForm')) finish(); }, 30000);
      } else if (mode === 'inventory') {
        openInventory(idx);
        const obs = new MutationObserver(() => {
          // inventário usa modal; quando some form de inventário típico
          const open = document.querySelector('.modal, #modal, [role="dialog"]');
          // weaker: timeout based cleanup via intercept close buttons
        });
        // Hook close buttons after open
        setTimeout(() => {
          document.querySelectorAll('#invClose, #closeInv, button').forEach(btn => {
            if (/fechar|voltar|close/i.test(btn.textContent || '') || btn.id === 'invClose') {
              btn.addEventListener('click', () => setTimeout(finish, 30), { once: true });
            }
          });
        }, 100);
        // Safety: also write-back when page render happens
        setTimeout(finish, 120000);
      } else if (mode === 'passives') {
        if (typeof openPassivesManager === 'function') openPassivesManager(idx);
        else alert('Gerenciador de habilidades ativas indisponível.');
        setTimeout(() => {
          document.querySelectorAll('button').forEach(btn => {
            if (/fechar|voltar|cancelar/i.test(btn.textContent || '')) {
              btn.addEventListener('click', () => setTimeout(finish, 30), { once: true });
            }
          });
        }, 100);
        setTimeout(finish, 120000);
      } else if (mode === 'skills') {
        // Abrir editor de participante focado em habilidades = openUnit
        openUnit(idx);
        setTimeout(() => {
          const obs = new MutationObserver(() => {
            if (!document.getElementById('unitForm')) { obs.disconnect(); setTimeout(finish, 50); }
          });
          obs.observe(document.body, { childList: true, subtree: true });
        }, 50);
      }
    } catch (e) {
      console.warn(e);
      finish();
    }
  }
  window.openLibWithBattleTools = openLibWithBattleTools;

  // Redirecionar botões da biblioteca após render
  function patchLibraryButtons() {
    document.querySelectorAll('[data-charlib-edit]').forEach(b => {
      b.onclick = () => openLibWithBattleTools('char', b.dataset.charlibEdit, 'edit');
    });
    document.querySelectorAll('[data-charlib-inv]').forEach(b => {
      b.onclick = () => openLibWithBattleTools('char', b.dataset.charlibInv, 'inventory');
    });
    // Passivas (ativas) — usar mesmo gerenciador da batalha
    document.querySelectorAll('[data-charlib-lore]').forEach(b => {
      const id = b.dataset.charlibLore;
      // manter lore passives se for descrição; adicionar botão ativas via dbl path
      const orig = b.onclick;
      // Adiciona segundo botão se ainda não
    });
    document.querySelectorAll('[data-bestiary-edit]').forEach(b => {
      b.onclick = () => openLibWithBattleTools('bestiary', b.dataset.bestiaryEdit, 'edit');
    });
    document.querySelectorAll('[data-bestiary-inv]').forEach(b => {
      b.onclick = () => openLibWithBattleTools('bestiary', b.dataset.bestiaryInv, 'inventory');
    });
  }

  // Injetar botão "Ativas" nos cards da biblioteca
  function enhanceCharCards() {
    document.querySelectorAll('.char-card[data-char-id]').forEach(card => {
      if (card.querySelector('[data-charlib-actives]')) return;
      const id = card.dataset.charId;
      const actions = card.querySelector('.actions');
      if (!actions) return;
      const btn = document.createElement('button');
      btn.className = 'secondary small-btn';
      btn.dataset.charlibActives = id;
      btn.textContent = 'Ativas';
      btn.onclick = () => openLibWithBattleTools('char', id, 'passives');
      const lore = actions.querySelector('[data-charlib-lore]');
      if (lore) actions.insertBefore(btn, lore);
      else actions.appendChild(btn);
    });
    document.querySelectorAll('#bestiaryGrid .char-card, #bestiaryGrid [data-creature-id], #bestiaryGrid > div').forEach(card => {
      // bestiary cards vary - try data attributes on buttons
    });
    document.querySelectorAll('[data-bestiary-edit]').forEach(b => {
      const parent = b.parentElement;
      if (!parent || parent.querySelector('[data-bestiary-actives]')) return;
      const id = b.dataset.bestiaryEdit;
      const btn = document.createElement('button');
      btn.className = 'secondary small-btn';
      btn.dataset.bestiaryActives = id;
      btn.textContent = 'Ativas';
      btn.onclick = () => openLibWithBattleTools('bestiary', id, 'passives');
      parent.appendChild(btn);
    });
    patchLibraryButtons();
  }

  // --- Ordem manual dos turnos ---
  function renderTurnOrderPanel() {
    const host = document.getElementById('ceTurnOrderList69');
    if (!host || !state || !Array.isArray(state.units)) return;
    if (!state.units.length) {
      host.innerHTML = '<div class="tiny muted">Adicione participantes para definir a ordem.</div>';
      return;
    }
    host.innerHTML = state.units.map((u, i) => {
      const face = u.image
        ? '<img src="' + String(u.image).replace(/"/g, '') + '" alt="">'
        : '<span class="tag">' + (u.kind === 'Monstro' || u.kind === 'Inimigo' ? '☠' : '⚔') + '</span>';
      return '<div class="ce-order-row69' + (i === state.active ? ' active' : '') + '" data-ord="' + i + '">' +
        '<span class="ord">' + (i + 1) + '</span>' + face +
        '<span class="nm">' + (u.name || ('#' + (i + 1))) +
        ' <span class="tiny muted">(' + (u.kind || '') + ')</span></span>' +
        '<div class="btns">' +
        '<button type="button" class="secondary small-btn" data-up="' + i + '" title="Subir"' + (i === 0 ? ' disabled' : '') + '>▲</button>' +
        '<button type="button" class="secondary small-btn" data-down="' + i + '" title="Descer"' + (i >= state.units.length - 1 ? ' disabled' : '') + '>▼</button>' +
        '</div></div>';
    }).join('');
    host.querySelectorAll('[data-up]').forEach(btn => {
      btn.onclick = () => {
        const i = Number(btn.dataset.up);
        if (i <= 0) return;
        if (typeof reorderUnits === 'function') reorderUnits(i, i - 1);
        else {
          const t = state.units[i];
          state.units[i] = state.units[i - 1];
          state.units[i - 1] = t;
          if (state.active === i) state.active = i - 1;
          else if (state.active === i - 1) state.active = i;
          save(); render();
        }
      };
    });
    host.querySelectorAll('[data-down]').forEach(btn => {
      btn.onclick = () => {
        const i = Number(btn.dataset.down);
        if (i >= state.units.length - 1) return;
        if (typeof reorderUnits === 'function') reorderUnits(i, i + 1);
        else {
          const t = state.units[i];
          state.units[i] = state.units[i + 1];
          state.units[i + 1] = t;
          if (state.active === i) state.active = i + 1;
          else if (state.active === i + 1) state.active = i;
          save(); render();
        }
      };
    });
  }

  // Hook render
  if (typeof render === 'function') {
    const prev = render;
    window.render = render = function() {
      const out = prev.apply(this, arguments);
      try {
        renderTurnOrderPanel();
        enhanceCharCards();
      } catch (e) { console.warn('v69', e); }
      return out;
    };
  }
  // Hook library renders
  if (typeof renderCharLib === 'function') {
    const prevCL = renderCharLib;
    window.renderCharLib = renderCharLib = function() {
      const out = prevCL.apply(this, arguments);
      try { enhanceCharCards(); } catch (e) {}
      return out;
    };
  }
  if (typeof renderBestiary === 'function') {
    const prevB = renderBestiary;
    window.renderBestiary = renderBestiary = function() {
      const out = prevB.apply(this, arguments);
      try { enhanceCharCards(); } catch (e) {}
      return out;
    };
  }

  setTimeout(() => {
    try {
      renderTurnOrderPanel();
      enhanceCharCards();
      const saved = localStorage.getItem(BG_KEY);
      if (saved) applyBattleBg(saved);
    } catch (e) {}
  }, 200);

  console.info('[Crônicas do Éter] Atualização 69 carregada');
})();


// ========== ATUALIZAÇÃO 70 ==========
(function initUpdate70() {
  // --- Combate: fluxo direto ---
  function goBasic() {
    if (typeof active === 'function' && !active()) {
      alert('Selecione um participante primeiro.');
      return;
    }
    try {
      if (typeof startAttack === 'function') startAttack(false);
      else document.getElementById('basicBtn')?.click();
    } catch (e) { console.warn(e); document.getElementById('basicBtn')?.click(); }
  }
  function goSkills() {
    if (typeof active === 'function' && !active()) {
      alert('Selecione um participante primeiro.');
      return;
    }
    try {
      if (typeof startAttack === 'function') startAttack(true);
      else document.getElementById('skillBtn')?.click();
    } catch (e) { console.warn(e); document.getElementById('skillBtn')?.click(); }
  }
  document.getElementById('ceBtnBasic70')?.addEventListener('click', () => {
    try { playSfx('ui'); } catch (e) {}
    goBasic();
  });
  document.getElementById('ceBtnSkills70')?.addEventListener('click', () => {
    try { playSfx('ui'); } catch (e) {}
    goSkills();
  });
  // Ao abrir Combate, mostrar só as duas opções diretas
  document.getElementById('ceBtnCombat68')?.addEventListener('click', () => {
    const list = document.getElementById('ceAttackList67');
    const act = document.getElementById('ceActivesList68');
    const sub = document.getElementById('ceCombatSub68');
    const direct = document.getElementById('ceCombatDirect70');
    if (list) list.style.display = 'none';
    if (act) act.style.display = 'none';
    if (sub) sub.style.display = 'none';
    if (direct) direct.style.display = 'flex';
  });

  // --- Barras: garantir transição suave (CSS) + classe animada ---
  function animateBarsIn(root) {
    (root || document).querySelectorAll('.bar > i, .hp-fill, .mana-fill').forEach(el => {
      if (!el.style.transition) el.style.transition = 'width .55s cubic-bezier(.22,.8,.25,1)';
    });
  }
  if (typeof render === 'function') {
    const prev = render;
    window.render = render = function() {
      const out = prev.apply(this, arguments);
      try { animateBarsIn(document); } catch (e) {}
      return out;
    };
  }

  // --- Aprimorar equipamentos ---
  const HIST_KEY = 'ce_enhance_hist_v70';
  let enhanceState = { charId: null, itemId: null, itemRef: null, charRef: null };

  function loadHist() {
    try { return JSON.parse(localStorage.getItem(HIST_KEY) || '[]') || []; } catch (e) { return []; }
  }
  function saveHist(h) {
    try { localStorage.setItem(HIST_KEY, JSON.stringify(h.slice(0, 80))); } catch (e) {}
  }

  function allEnhanceChars() {
    const out = [];
    const seen = new Set();
    const add = (c, tag) => {
      if (!c || c.kind === 'Monstro' || c.kind === 'Inimigo') return;
      const id = String(c.id || ('tmp:' + c.name));
      if (seen.has(id)) return;
      seen.add(id);
      out.push({ c, id, tag });
    };
    try {
      if (typeof charLib !== 'undefined') (charLib || []).forEach(c => add(c, 'Biblioteca'));
      if (state && Array.isArray(state.units)) state.units.forEach(u => add(u, 'Batalha'));
      if (state && Array.isArray(state.battles)) state.battles.forEach(b => (b.units || []).forEach(u => add(u, 'Batalha')));
    } catch (e) {}
    return out;
  }

  function getCharByEnhanceId(id) {
    const all = allEnhanceChars();
    const hit = all.find(x => x.id === String(id));
    return hit ? hit.c : null;
  }

  function equipItemsOf(c) {
    if (!c) return [];
    const inv = Array.isArray(c.inventory) ? c.inventory : [];
    return inv.filter(it => {
      if (!it) return false;
      const kind = String(it.kind || '').toLowerCase();
      const slot = String(it.slot || '');
      if (kind === 'consumable' || kind === 'potion') return false;
      // equipment-like
      if (kind === 'equip' || kind === 'equipment' || kind === 'weapon' || kind === 'armor' || kind === 'accessory') return true;
      if (slot && (slot.startsWith('weapon') || slot === 'armor' || slot.startsWith('accessory'))) return true;
      if (it.bonus || it.ignoreDefOn || it.turnFx) return true;
      return false;
    });
  }

  function catOf(it) {
    const slot = String(it.slot || '');
    if (slot === 'armor') return 'Armaduras';
    if (slot.startsWith('accessory')) return 'Acessórios';
    if (slot.startsWith('weapon')) return 'Armas';
    const k = String(it.kind || '').toLowerCase();
    if (k.includes('armor')) return 'Armaduras';
    if (k.includes('access')) return 'Acessórios';
    return 'Armas';
  }

  function propDefs(it) {
    const b = it.bonus || {};
    const fx = it.turnFx || {};
    const defs = [
      { key: 'bonus.str', label: 'Força', get: () => Number(b.str) || 0, set: (v) => { it.bonus = it.bonus || {}; it.bonus.str = v; } },
      { key: 'bonus.magic', label: 'Magia', get: () => Number(b.magic) || 0, set: (v) => { it.bonus = it.bonus || {}; it.bonus.magic = v; } },
      { key: 'bonus.def', label: 'Defesa', get: () => Number(b.def) || 0, set: (v) => { it.bonus = it.bonus || {}; it.bonus.def = v; } },
      { key: 'ignoreDefValue', label: 'Ignorar Defesa (valor)', get: () => Number(it.ignoreDefValue) || 0, set: (v) => { it.ignoreDefValue = v; if (v > 0) it.ignoreDefOn = true; } },
    ];
    // turnFx keys
    const fxKeys = [
      ['regenHp', 'Regenerar HP/turno'],
      ['regenMana', 'Regenerar Mana/turno'],
      ['drainHp', 'Reduzir HP/turno'],
      ['drainMana', 'Reduzir Mana/turno']
    ];
    fxKeys.forEach(([k, lab]) => {
      defs.push({
        key: 'turnFx.' + k,
        label: lab,
        get: () => {
          const f = it.turnFx && it.turnFx[k];
          return f && f.on ? (Number(f.val) || 0) : 0;
        },
        set: (v) => {
          it.turnFx = it.turnFx || {};
          it.turnFx[k] = { on: v > 0, val: Math.max(0, v) };
        }
      });
    });
    return defs;
  }

  function suggestDelta(val, rarity) {
    const r = String(rarity || '').toLowerCase();
    let base = 1;
    if (r.includes('raro') || r.includes('rare')) base = 2;
    if (r.includes('épico') || r.includes('epico') || r.includes('epic')) base = 3;
    if (r.includes('lend') || r.includes('legend')) base = 4;
    return Math.max(1, base + Math.floor(Math.abs(val) / 10));
  }

  function suggestCost(deltas, rarity, level) {
    let sum = 0;
    deltas.forEach(d => { sum += Math.abs(d) * 12; });
    const r = String(rarity || '').toLowerCase();
    let mult = 1;
    if (r.includes('raro')) mult = 1.3;
    if (r.includes('épico') || r.includes('epico')) mult = 1.7;
    if (r.includes('lend')) mult = 2.2;
    const lv = Math.max(0, Number(level) || 0);
    return Math.max(5, Math.round(sum * mult * (1 + lv * 0.08)));
  }

  function renderEnhanceHistory() {
    const host = document.getElementById('enhanceHistory');
    if (!host) return;
    const h = loadHist();
    if (!h.length) {
      host.textContent = 'Nenhum aprimoramento registrado ainda.';
      return;
    }
    host.innerHTML = h.map(e =>
      '<div style="margin-bottom:6px"><b>' + (e.item || '?') + '</b> · ' + (e.char || '') +
      ' · Nv.apr ' + (e.level || 0) + ' · −' + (e.cost || 0) + ' moedas<br><span class="tiny">' +
      (e.changes || '') + '</span></div>'
    ).join('');
  }

  function fillEnhanceChars() {
    const sel = document.getElementById('enhanceCharacter');
    if (!sel) return;
    const prev = sel.value;
    const all = allEnhanceChars();
    sel.innerHTML = all.map(x =>
      '<option value="' + x.id + '">' + (x.c.name || 'Sem nome') + ' — Nv.' + (x.c.level || 1) +
      (x.tag ? ' · ' + x.tag : '') + '</option>'
    ).join('') || '<option value="">Nenhum personagem</option>';
    if (all.some(x => x.id === prev)) sel.value = prev;
  }

  function renderEnhanceEquips() {
    const host = document.getElementById('enhanceEquipList');
    const info = document.getElementById('enhanceCharInfo');
    const c = enhanceState.charRef = getCharByEnhanceId(document.getElementById('enhanceCharacter')?.value);
    enhanceState.charId = c ? String(c.id || document.getElementById('enhanceCharacter').value) : null;
    if (!host) return;
    if (!c) {
      host.innerHTML = '<div class="notice">Selecione um personagem.</div>';
      if (info) info.textContent = '';
      document.getElementById('enhanceDetail').style.display = 'none';
      return;
    }
    if (info) {
      info.textContent = (c.name || '') + ' · Moedas: ' + Math.max(0, Number(c.coins) || 0) +
        ' · HP ' + (c.hp || 0) + '/' + (c.maxHp || 0) + ' · Mana ' + (c.mana || 0) + '/' + (c.maxMana || 0);
    }
    const items = equipItemsOf(c);
    if (!items.length) {
      host.innerHTML = '<div class="notice">Este personagem não possui armas, armaduras ou acessórios no inventário.</div>';
      return;
    }
    const groups = { 'Armas': [], 'Armaduras': [], 'Acessórios': [] };
    items.forEach(it => { (groups[catOf(it)] || groups['Armas']).push(it); });
    let html = '';
    Object.keys(groups).forEach(g => {
      if (!groups[g].length) return;
      html += '<div class="tiny" style="margin:8px 0 4px;font-weight:700">' + g + '</div>';
      groups[g].forEach(it => {
        const lvl = Number(it.enhanceLevel) || 0;
        html += '<button type="button" class="enhance-item' + (enhanceState.itemId === it.id ? ' sel' : '') +
          '" data-item="' + String(it.id).replace(/"/g, '') + '"><b>' + (it.name || 'Item') +
          '</b> <span class="tiny muted">' + (it.rarity || '') + (lvl ? ' · Apr.' + lvl : '') +
          '</span></button>';
      });
    });
    host.innerHTML = html;
    host.querySelectorAll('[data-item]').forEach(btn => {
      btn.onclick = () => selectEnhanceItem(btn.dataset.item);
    });
  }

  function selectEnhanceItem(itemId) {
    const c = enhanceState.charRef;
    if (!c) return;
    const it = (c.inventory || []).find(x => String(x.id) === String(itemId));
    if (!it) return;
    enhanceState.itemId = String(it.id);
    enhanceState.itemRef = it;
    const detail = document.getElementById('enhanceDetail');
    detail.style.display = '';
    document.getElementById('enhanceItemName').textContent = it.name || 'Equipamento';
    const info = [];
    info.push('Categoria: ' + catOf(it));
    if (it.rarity) info.push('Raridade: ' + it.rarity);
    if (it.desc) info.push(it.desc);
    info.push('Nível de aprimoramento: ' + (Number(it.enhanceLevel) || 0));
    document.getElementById('enhanceItemInfo').textContent = info.join(' · ');

    const props = propDefs(it);
    const host = document.getElementById('enhanceProps');
    host.innerHTML = props.map(p => {
      const cur = p.get();
      const sug = suggestDelta(cur, it.rarity);
      return '<div class="enhance-prop-row" data-pkey="' + p.key + '">' +
        '<span class="tiny"><b>' + p.label + '</b> (atual: ' + cur + ')</span>' +
        '<input type="number" data-delta step="1" value="' + sug + '" aria-label="Melhoria ' + p.label + '">' +
        '<span class="tiny muted">sugerido +' + sug + '</span></div>';
    }).join('');

    const deltas = props.map(p => suggestDelta(p.get(), it.rarity));
    const cost = suggestCost(deltas, it.rarity, it.enhanceLevel);
    document.getElementById('enhanceCost').value = cost;
    updateCoinsInfo();
    renderEnhanceEquips();
  }

  function updateCoinsInfo() {
    const c = enhanceState.charRef;
    const cost = Math.max(0, Math.floor(Number(document.getElementById('enhanceCost')?.value) || 0));
    const coins = c ? Math.max(0, Number(c.coins) || 0) : 0;
    const el = document.getElementById('enhanceCoinsInfo');
    if (el) el.innerHTML = 'Saldo: <b>' + coins + '</b> · Após: <b>' + Math.max(0, coins - cost) + '</b>';
  }

  function confirmEnhance() {
    const c = enhanceState.charRef;
    const it = enhanceState.itemRef;
    const msg = document.getElementById('enhanceMsg');
    if (!c || !it) return;
    const cost = Math.max(0, Math.floor(Number(document.getElementById('enhanceCost')?.value) || 0));
    const coins = Math.max(0, Number(c.coins) || 0);
    if (cost > coins) {
      if (msg) { msg.style.display = ''; msg.textContent = 'Moedas insuficientes. Necessário: ' + cost + ', disponível: ' + coins + '.'; }
      alert('Moedas insuficientes.');
      return;
    }
    const props = propDefs(it);
    const changes = [];
    const before = {};
    document.querySelectorAll('#enhanceProps .enhance-prop-row').forEach(row => {
      const key = row.dataset.pkey;
      const delta = Math.floor(Number(row.querySelector('[data-delta]')?.value) || 0);
      if (!delta) return;
      const p = props.find(x => x.key === key);
      if (!p) return;
      const oldV = p.get();
      before[key] = oldV;
      p.set(oldV + delta);
      changes.push(p.label + ': ' + oldV + ' → ' + (oldV + delta));
    });
    if (!changes.length && cost === 0) {
      alert('Defina ao menos uma melhoria ou um custo.');
      return;
    }
    // Operação atômica: moedas + item
    c.coins = coins - cost;
    it.enhanceLevel = (Number(it.enhanceLevel) || 0) + 1;
    // Histórico
    const hist = loadHist();
    hist.unshift({
      ts: Date.now(),
      char: c.name,
      item: it.name,
      level: it.enhanceLevel,
      cost,
      changes: changes.join('; ')
    });
    saveHist(hist);
    // Persistência biblioteca / batalha
    try {
      if (typeof charLib !== 'undefined' && c.id) {
        const idx = charLib.findIndex(x => x.id === c.id);
        if (idx >= 0) {
          // entry may be same ref
          charLib[idx] = c;
        }
        if (typeof saveCharLib === 'function') saveCharLib();
      }
    } catch (e) {}
    try { if (typeof save === 'function') save(); } catch (e) {}
    try { if (typeof render === 'function') render(); } catch (e) {}
    try { if (typeof renderCharLib === 'function') renderCharLib(); } catch (e) {}
    if (msg) { msg.style.display = ''; msg.textContent = 'Aprimoramento aplicado com sucesso.'; }
    renderEnhanceHistory();
    selectEnhanceItem(it.id);
    updateCoinsInfo();
    try { playSfx('confirm'); } catch (e) {}
  }

  function openEnhance() {
    const ov = document.getElementById('enhanceOverlay');
    if (!ov) return;
    ov.classList.add('open');
    fillEnhanceChars();
    renderEnhanceEquips();
    renderEnhanceHistory();
    document.getElementById('enhanceDetail').style.display = 'none';
    try { playSfx('open'); } catch (e) {}
  }
  function closeEnhance() {
    document.getElementById('enhanceOverlay')?.classList.remove('open');
  }

  document.getElementById('openEnhanceBtn')?.addEventListener('click', openEnhance);
  document.getElementById('enhanceClose')?.addEventListener('click', closeEnhance);
  document.getElementById('enhanceOverlay')?.addEventListener('click', e => {
    if (e.target.id === 'enhanceOverlay') closeEnhance();
  });
  document.getElementById('enhanceCharacter')?.addEventListener('change', () => {
    enhanceState.itemId = null;
    enhanceState.itemRef = null;
    document.getElementById('enhanceDetail').style.display = 'none';
    renderEnhanceEquips();
  });
  document.getElementById('enhanceCost')?.addEventListener('input', updateCoinsInfo);
  document.getElementById('enhanceConfirm')?.addEventListener('click', confirmEnhance);
  document.getElementById('enhanceCancelItem')?.addEventListener('click', () => {
    enhanceState.itemId = null;
    enhanceState.itemRef = null;
    document.getElementById('enhanceDetail').style.display = 'none';
    renderEnhanceEquips();
  });

  console.info('[Crônicas do Éter] Atualização 70 carregada');
})();



// ========== ATUALIZAÇÃO 71 ==========
(function initUpdate71() {
  const grid = document.querySelector('.ce-action-grid71');
  if (!grid) return;
  const requireParticipant = () => {
    if (typeof active === 'function' && active()) return true;
    alert('Selecione um participante primeiro.');
    return false;
  };
  const run = (id) => {
    const el = document.getElementById(id);
    if (el) el.click();
  };
  grid.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action71]');
    if (!button) return;
    const action = button.dataset.action71;
    try { if (typeof playSfx === 'function') playSfx('ui'); } catch (e) {}
    if (action !== 'basic' && action !== 'special' && !requireParticipant()) return;
    try {
      switch (action) {
        case 'basic':
          if (!requireParticipant()) return;
          if (typeof startAttack === 'function') startAttack(false); else run('basicBtn');
          break;
        case 'special':
          if (typeof startAttack === 'function') startAttack(true); else run('skillBtn');
          break;
        case 'active':
          if (typeof openPassivesManager === 'function') openPassivesManager(state.active); else run('passiveBtn');
          break;
        case 'edit': run('editBtn'); break;
        case 'mana': run('manaBtn'); break;
        case 'hp': run('healBtn'); break;
        case 'items': run('battleInventoryBtn'); break;
        case 'passives':
          if (typeof openLorePassivesManager === 'function') openLorePassivesManager(state.active);
          else alert('O painel de passivas não está disponível.');
          break;
      }
    } catch (error) {
      console.error('Erro ao abrir ação do participante:', action, error);
      alert('Não foi possível abrir esta ação. Verifique se o participante está selecionado.');
    }
  });
  // Garante a velocidade visual ajustada também nos elementos criados dinamicamente.
  function applySlowerResourceTransitions(root) {
    (root || document).querySelectorAll('.bar > i, .hp-fill, .mana-fill, .ce-animated-bar').forEach(el => {
      el.style.setProperty('transition', 'width 850ms cubic-bezier(.22,.8,.25,1)', 'important');
    });
  }
  if (typeof render === 'function') {
    const previousRender = render;
    window.render = render = function() {
      const result = previousRender.apply(this, arguments);
      try { applySlowerResourceTransitions(document); } catch (e) {}
      return result;
    };
  }
  applySlowerResourceTransitions(document);
  console.info('[Crônicas do Éter] Atualização 71 carregada');
})();

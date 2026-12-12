const OCCASIONS = [
  { id: 'all', label: 'All Styles' },
  { id: 'smart-casual', label: 'Smart Casual' },
  { id: 'casual', label: 'Casual' },
  { id: 'formal', label: 'Formal' },
  { id: 'streetwear', label: 'Streetwear' }
];

const CATEGORY_LABELS = {
  tops: 'Tops',
  bottoms: 'Bottoms',
  outerwear: 'Outerwear',
  footwear: 'Footwear',
  accessories: 'Accessories'
};

const SAMPLE_GARMENTS = [
  {
    id: 'sample-navy-blazer',
    label: 'Navy Linen Blazer',
    primary: '#1E3A5F',
    draw: (ctx) => {
      ctx.fillStyle = '#F6F4EF';
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = '#1E3A5F';
      ctx.beginPath();
      ctx.moveTo(160, 88); ctx.lineTo(220, 72); ctx.lineTo(256, 196); ctx.lineTo(292, 72);
      ctx.lineTo(352, 88); ctx.lineTo(432, 180); ctx.lineTo(396, 404); ctx.lineTo(348, 404);
      ctx.lineTo(348, 212); ctx.lineTo(348, 444); ctx.lineTo(164, 444); ctx.lineTo(164, 212);
      ctx.lineTo(164, 404); ctx.lineTo(116, 404); ctx.lineTo(80, 180);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#152842';
      ctx.beginPath();
      ctx.moveTo(220, 72); ctx.lineTo(200, 190); ctx.lineTo(256, 196); ctx.lineTo(312, 190);
      ctx.lineTo(292, 72); ctx.lineTo(256, 196);
      ctx.closePath(); ctx.fill();
    }
  },
  {
    id: 'sample-leather-moto',
    label: 'Black Leather Jacket',
    primary: '#18181B',
    draw: (ctx) => {
      ctx.fillStyle = '#F2F2F0';
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = '#18181B';
      ctx.beginPath();
      ctx.moveTo(168, 92); ctx.lineTo(224, 76); ctx.lineTo(256, 118); ctx.lineTo(288, 76);
      ctx.lineTo(344, 92); ctx.lineTo(432, 184); ctx.lineTo(392, 368); ctx.lineTo(344, 368);
      ctx.lineTo(344, 216); ctx.lineTo(344, 420); ctx.lineTo(168, 420); ctx.lineTo(168, 216);
      ctx.lineTo(168, 368); ctx.lineTo(120, 368); ctx.lineTo(80, 184);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#A1A1AA'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(274, 120); ctx.lineTo(252, 418); ctx.stroke();
    }
  },
  {
    id: 'sample-sage-shirt',
    label: 'Sage Linen Shirt',
    primary: '#84A98C',
    draw: (ctx) => {
      ctx.fillStyle = '#F7F5F0';
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = '#84A98C';
      ctx.beginPath();
      ctx.moveTo(168, 96); ctx.lineTo(224, 78); ctx.lineTo(256, 118); ctx.lineTo(288, 78);
      ctx.lineTo(344, 96); ctx.lineTo(418, 178); ctx.lineTo(376, 232); ctx.lineTo(336, 198);
      ctx.lineTo(336, 428); ctx.lineTo(176, 428); ctx.lineTo(176, 198); ctx.lineTo(136, 232);
      ctx.lineTo(94, 178);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#52796F'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(256, 124); ctx.lineTo(256, 420); ctx.stroke();
    }
  }
];

const state = {
  apiKey: localStorage.getItem('gemini_api_key') || '',
  hasServerKey: false,
  selectedFile: null,
  occasion: 'all',
  matchResult: null,
  selectedOutfit: {},
  activeRecCategory: 'all',
  catalogItems: [],
  searchResults: null
};

function garmentSvg(silhouette, swatchHex = ['#334155', '#1E293B']) {
  const [primary, secondary = primary] = swatchHex;
  const isLight = ['#ffffff', '#f8f9fa', '#f3efe6'].includes(primary.toLowerCase());
  const stroke = isLight ? '#CBD5E1' : 'rgba(15, 23, 42, 0.18)';

  const shapes = {
    shirt: `<path d="M42 26 L56 20 L64 28 L72 20 L86 26 L104 44 L94 56 L84 48 L84 106 L44 106 L44 48 L34 56 L24 44 Z" fill="${primary}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/><path d="M56 20 L64 34 L72 20" fill="none" stroke="${stroke}" stroke-width="2"/>`,
    sweater: `<path d="M44 24 Q64 32 84 24 L106 46 L94 60 L84 50 L84 106 L44 106 L44 50 L34 60 L22 46 Z" fill="${primary}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/><rect x="52" y="18" width="24" height="10" rx="4" fill="${secondary}" stroke="${stroke}" stroke-width="1.5"/>`,
    tee: `<path d="M44 24 Q64 34 84 24 L104 42 L94 56 L84 48 L84 106 L44 106 L44 48 L34 56 L24 42 Z" fill="${primary}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/><line x1="45" y1="54" x2="83" y2="54" stroke="${secondary}" stroke-width="3" opacity="0.65"/><line x1="45" y1="70" x2="83" y2="70" stroke="${secondary}" stroke-width="3" opacity="0.65"/>`,
    blazer: `<path d="M42 22 L56 18 L64 46 L72 18 L86 22 L106 44 L98 98 L86 98 L86 50 L86 112 L42 112 L42 50 L42 98 L30 98 L22 44 Z" fill="${primary}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/><path d="M56 18 L50 48 L64 46 L78 48 L72 18" fill="${secondary}" opacity="0.85"/>`,
    coat: `<path d="M42 22 L56 18 L64 46 L72 18 L86 22 L106 44 L98 98 L86 98 L86 50 L86 112 L42 112 L42 50 L42 98 L30 98 L22 44 Z" fill="${primary}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/><path d="M56 18 L50 48 L64 46 L78 48 L72 18" fill="${secondary}" opacity="0.85"/>`,
    jacket: `<path d="M44 22 L56 18 L64 26 L72 18 L84 22 L106 44 L96 86 L84 86 L84 48 L84 104 L44 104 L44 48 L44 86 L32 86 L22 44 Z" fill="${primary}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/><line x1="64" y1="26" x2="64" y2="104" stroke="${secondary}" stroke-width="2.5"/>`,
    trousers: `<path d="M40 20 L88 20 L92 112 L70 112 L64 56 L58 112 L36 112 Z" fill="${primary}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>`,
    jeans: `<path d="M40 20 L88 20 L92 112 L70 112 L64 56 L58 112 L36 112 Z" fill="${primary}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>`,
    cargo: `<path d="M40 20 L88 20 L92 112 L70 112 L64 56 L58 112 L36 112 Z" fill="${primary}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/><rect x="37" y="62" width="10" height="16" rx="2" fill="${secondary}"/><rect x="81" y="62" width="10" height="16" rx="2" fill="${secondary}"/>`,
    loafer: `<path d="M30 56 L52 50 L70 66 L100 72 Q108 76 106 88 L26 88 Z" fill="${primary}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/><rect x="26" y="88" width="80" height="8" rx="3" fill="${secondary}"/>`,
    sneaker: `<path d="M30 56 L52 50 L70 66 L100 72 Q108 76 106 88 L26 88 Z" fill="${primary}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/><rect x="26" y="88" width="80" height="8" rx="3" fill="${secondary}"/>`,
    boot: `<path d="M36 32 L64 32 L66 68 L98 78 Q106 82 104 92 L32 92 L32 76 Z" fill="${primary}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/><rect x="26" y="88" width="80" height="8" rx="3" fill="${secondary}"/>`,
    belt: `<ellipse cx="64" cy="64" rx="40" ry="22" fill="none" stroke="${primary}" stroke-width="12"/><rect x="92" y="54" width="16" height="20" rx="3" fill="none" stroke="#94A3B8" stroke-width="3.5"/>`,
    sunglasses: `<rect x="20" y="50" width="38" height="26" rx="8" fill="${primary}" stroke="${secondary}" stroke-width="3"/><rect x="70" y="50" width="38" height="26" rx="8" fill="${primary}" stroke="${secondary}" stroke-width="3"/><path d="M58 58 Q64 52 70 58" fill="none" stroke="${secondary}" stroke-width="3"/>`,
    watch: `<rect x="52" y="18" width="24" height="92" rx="4" fill="${secondary}"/><circle cx="64" cy="64" r="24" fill="${primary}" stroke="#E2E8F0" stroke-width="3"/><circle cx="64" cy="64" r="18" fill="#0F172A"/>`,
    bag: `<path d="M48 44 C48 24, 80 24, 80 44" fill="none" stroke="${secondary}" stroke-width="5" stroke-linecap="round"/><rect x="30" y="44" width="68" height="62" rx="6" fill="${primary}" stroke="${stroke}" stroke-width="2"/>`,
    scarf: `<path d="M36 28 Q64 18 92 28 L96 46 Q64 56 32 46 Z" fill="${primary}" stroke="${stroke}" stroke-width="2"/><rect x="44" y="44" width="22" height="58" rx="4" fill="${primary}" stroke="${stroke}" stroke-width="2"/><rect x="66" y="44" width="20" height="46" rx="4" fill="${secondary}"/>`
  };

  return `<svg viewBox="0 0 128 128" aria-hidden="true">${shapes[silhouette] || `<circle cx="64" cy="64" r="32" fill="${primary}"/>`}</svg>`;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function hasReadyKey() {
  return Boolean(state.apiKey.trim() || state.hasServerKey);
}

function updateKeyUI() {
  const dot = document.getElementById('key-status-dot');
  const text = document.getElementById('key-status-text');
  const ready = hasReadyKey();
  dot.className = `status-dot ${ready ? 'ok' : 'warn'}`;
  text.textContent = ready ? 'Gemini Key Ready' : 'Set Gemini Key';
}

function handleFileSelect(file) {
  if (!file) return;
  state.selectedFile = file;
  document.getElementById('file-size-label').textContent = `${Math.round(file.size / 1024)} KB`;
  document.getElementById('preview-img').src = URL.createObjectURL(file);
  document.getElementById('preview-wrap').classList.remove('hidden');
  document.getElementById('dropzone-icon').classList.add('hidden');
  document.getElementById('dropzone-label').textContent = 'Click or drop to replace photo';
  document.getElementById('match-btn').disabled = false;
  document.getElementById('match-error').classList.add('hidden');
}

function renderResults() {
  const panel = document.getElementById('results-panel');
  const res = state.matchResult;
  if (!res) return;

  const totalOutfitPrice = Object.values(state.selectedOutfit).reduce((sum, item) => sum + (item?.price || 0), 0);
  const tipsHtml = (res.stylingTips || []).map((t) => `<li>${escapeHtml(t)}</li>`).join('');

  const topCardsHtml = Object.entries(state.selectedOutfit)
    .map(([cat, item]) => `
      <div class="item-card selected">
        <div class="item-visual">
          <span class="cat-badge">${CATEGORY_LABELS[cat] || cat}</span>
          <span class="match-badge">${item.scores?.matchPercent}% Match</span>
          ${garmentSvg(item.silhouette, item.swatchHex)}
        </div>
        <div class="item-body">
          <div class="item-brand">${escapeHtml(item.brand)}</div>
          <div class="item-name">${escapeHtml(item.name)}</div>
          <p class="item-reason">${escapeHtml(item.pairingReason)}</p>
          <div class="item-meta">
            <span class="item-price">$${item.price}</span>
            <span class="sim-detail">cos ${item.scores?.combined}</span>
          </div>
        </div>
      </div>
    `)
    .join('');

  const catPillsHtml = [
    `<button class="occasion-pill ${state.activeRecCategory === 'all' ? 'active' : ''}" data-rec-cat="all">All Categories</button>`,
    ...Object.keys(res.recommendationsByCategory || {}).map(
      (cat) => `<button class="occasion-pill ${state.activeRecCategory === cat ? 'active' : ''}" data-rec-cat="${cat}">${CATEGORY_LABELS[cat] || cat}</button>`
    )
  ].join('');

  const altCardsHtml = Object.entries(res.recommendationsByCategory || {})
    .filter(([cat]) => state.activeRecCategory === 'all' || state.activeRecCategory === cat)
    .flatMap(([cat, items]) =>
      items.map((item) => {
        const isSelected = state.selectedOutfit[cat]?.id === item.id;
        return `
          <div class="item-card ${isSelected ? 'selected' : ''}">
            <div class="item-visual">
              <span class="cat-badge">${CATEGORY_LABELS[cat] || cat}</span>
              <span class="match-badge">${item.scores?.matchPercent}% Match</span>
              ${garmentSvg(item.silhouette, item.swatchHex)}
            </div>
            <div class="item-body">
              <div class="item-brand">${escapeHtml(item.brand)}</div>
              <div class="item-name">${escapeHtml(item.name)}</div>
              <div class="sim-detail" style="margin-bottom:8px">query: ${item.scores?.querySimilarity} • img: ${item.scores?.imageSimilarity}</div>
              <div class="item-meta">
                <span class="item-price">$${item.price}</span>
                <span class="sim-detail">${escapeHtml(item.colors.join(', '))}</span>
              </div>
              <button type="button" class="swap-btn ${isSelected ? 'active' : ''}" data-swap-cat="${cat}" data-swap-id="${item.id}">
                ${isSelected ? '✓ In Active Look' : 'Swap into Look'}
              </button>
            </div>
          </div>
        `;
      })
    )
    .join('');

  panel.innerHTML = `
    <div class="card analysis-card">
      <div class="card-title">
        <span>Detected Garment Profile</span>
        <span>${res.models?.vectorDimensions}-d Gemini Vector</span>
      </div>
      <h2 class="analysis-title serif-title">${escapeHtml(res.detectedItem?.name)}</h2>
      <p style="margin:0;color:var(--ink-muted);font-size:0.9rem">${escapeHtml(res.detectedItem?.summary)}</p>
      <div class="tag-row">
        <span class="attr-tag">Category: ${CATEGORY_LABELS[res.detectedItem?.category] || escapeHtml(res.detectedItem?.category)}</span>
        <span class="attr-tag">Color: ${escapeHtml(res.detectedItem?.primaryColor)}</span>
        <span class="attr-tag">Fabric: ${escapeHtml(res.detectedItem?.fabric)}</span>
        <span class="attr-tag">Vibe: ${escapeHtml(res.detectedItem?.styleAesthetic)}</span>
        <span class="attr-tag">Formality: ${res.detectedItem?.formality}/5</span>
      </div>
      ${tipsHtml ? `<div class="tips-list"><strong style="font-size:0.8rem;text-transform:uppercase;letter-spacing:0.06em">Stylist Notes</strong><ul>${tipsHtml}</ul></div>` : ''}
    </div>

    <div class="card" style="margin-bottom:20px">
      <div class="card-title">
        <span>Your Curated Complete Outfit</span>
        <span>Est. Total: $${totalOutfitPrice}</span>
      </div>
      <div class="outfit-grid">${topCardsHtml}</div>
    </div>

    <div class="card">
      <div class="card-title"><span>Explore Ranked Alternatives (Click to Swap)</span></div>
      <div class="pill-row" style="margin-bottom:16px">${catPillsHtml}</div>
      <div class="outfit-grid">${altCardsHtml}</div>
    </div>
  `;

  panel.querySelectorAll('[data-rec-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeRecCategory = btn.dataset.recCat;
      renderResults();
    });
  });

  panel.querySelectorAll('[data-swap-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.swapCat;
      const item = res.recommendationsByCategory[cat]?.find((i) => i.id === btn.dataset.swapId);
      if (item) {
        state.selectedOutfit[cat] = item;
        renderResults();
      }
    });
  });
}

function renderCatalog() {
  const items = state.searchResults ?? state.catalogItems;
  const grid = document.getElementById('catalog-grid');
  grid.innerHTML = items
    .map(
      (item) => `
      <div class="item-card">
        <div class="item-visual">
          <span class="cat-badge">${CATEGORY_LABELS[item.category] || item.category}</span>
          ${item.scores?.matchPercent ? `<span class="match-badge">${item.scores.matchPercent}% Match</span>` : ''}
          ${garmentSvg(item.silhouette, item.swatchHex)}
        </div>
        <div class="item-body">
          <div class="item-brand">${escapeHtml(item.brand)}</div>
          <div class="item-name">${escapeHtml(item.name)}</div>
          <p class="item-reason">${escapeHtml(item.embeddingText)}</p>
          <div class="item-meta">
            <span class="item-price">$${item.price}</span>
            <span class="sim-detail">${escapeHtml(item.styleTags.slice(0, 2).join(' · '))}</span>
          </div>
        </div>
      </div>
    `
    )
    .join('');
}

async function init() {
  // Theme toggle
  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const themeLabel = document.getElementById('theme-label');

  function syncThemeButton() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeIcon.textContent = isDark ? '☀️' : '🌙';
    themeLabel.textContent = isDark ? 'Light' : 'Dark';
  }

  syncThemeButton();
  themeBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('atelier_theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('atelier_theme', 'dark');
    }
    syncThemeButton();
  });

  // Render samples
  const samplesGrid = document.getElementById('samples-grid');
  SAMPLE_GARMENTS.forEach((sample) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sample-chip';
    btn.innerHTML = `<div class="sample-swatch" style="background:${sample.primary}"></div><div class="sample-name">${sample.label}</div>`;
    btn.addEventListener('click', () => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      sample.draw(canvas.getContext('2d'));
      canvas.toBlob((blob) => {
        handleFileSelect(new File([blob], `${sample.id}.png`, { type: 'image/png' }));
      }, 'image/png');
    });
    samplesGrid.appendChild(btn);
  });

  // Render occasions
  const occWrap = document.getElementById('occasion-pills');
  OCCASIONS.forEach((occ) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `occasion-pill ${state.occasion === occ.id ? 'active' : ''}`;
    btn.textContent = occ.label;
    btn.addEventListener('click', () => {
      state.occasion = occ.id;
      occWrap.querySelectorAll('.occasion-pill').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
    });
    occWrap.appendChild(btn);
  });

  // Dropzone events
  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('file-input');
  dropzone.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => handleFileSelect(e.target.files?.[0]));
  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragging');
  });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragging'));
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragging');
    handleFileSelect(e.dataTransfer.files?.[0]);
  });

  // Tabs
  const tabMatcher = document.getElementById('tab-matcher');
  const tabCatalog = document.getElementById('tab-catalog');
  const viewMatcher = document.getElementById('view-matcher');
  const viewCatalog = document.getElementById('view-catalog');

  tabMatcher.addEventListener('click', () => {
    tabMatcher.classList.add('active');
    tabCatalog.classList.remove('active');
    viewMatcher.classList.remove('hidden');
    viewCatalog.classList.add('hidden');
  });

  tabCatalog.addEventListener('click', () => {
    tabCatalog.classList.add('active');
    tabMatcher.classList.remove('active');
    viewCatalog.classList.remove('hidden');
    viewMatcher.classList.add('hidden');
  });

  // API Key Modal
  const keyModal = document.getElementById('key-modal');
  const keyInput = document.getElementById('key-input');
  document.getElementById('open-key-modal').addEventListener('click', () => {
    keyInput.value = state.apiKey;
    keyModal.classList.remove('hidden');
  });
  document.getElementById('key-cancel-btn').addEventListener('click', () => keyModal.classList.add('hidden'));
  keyModal.addEventListener('click', (e) => {
    if (e.target === keyModal) keyModal.classList.add('hidden');
  });
  document.getElementById('key-save-btn').addEventListener('click', () => {
    state.apiKey = keyInput.value.trim();
    if (state.apiKey) localStorage.setItem('gemini_api_key', state.apiKey);
    else localStorage.removeItem('gemini_api_key');
    updateKeyUI();
    keyModal.classList.add('hidden');
  });

  // Match button
  const matchBtn = document.getElementById('match-btn');
  const matchError = document.getElementById('match-error');
  matchBtn.addEventListener('click', async () => {
    if (!state.selectedFile) return;
    if (!hasReadyKey()) {
      keyInput.value = state.apiKey;
      keyModal.classList.remove('hidden');
      return;
    }

    matchBtn.disabled = true;
    matchBtn.textContent = 'Embedding & Matching...';
    matchError.classList.add('hidden');

    try {
      const formData = new FormData();
      formData.append('garment', state.selectedFile);
      formData.append('occasion', state.occasion);
      const headers = state.apiKey.trim() ? { 'x-gemini-api-key': state.apiKey.trim() } : {};

      const res = await fetch('/api/match', { method: 'POST', headers, body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to match outfit.');

      state.matchResult = data;
      state.selectedOutfit = { ...(data.topOutfit || {}) };
      state.activeRecCategory = 'all';
      renderResults();
    } catch (err) {
      matchError.textContent = err.message;
      matchError.classList.remove('hidden');
    } finally {
      matchBtn.disabled = false;
      matchBtn.textContent = 'Recommend Matching Outfit';
    }
  });

  // Catalog search
  const searchForm = document.getElementById('catalog-search-form');
  const searchInput = document.getElementById('catalog-search-input');
  const clearBtn = document.getElementById('catalog-clear-btn');
  const catalogError = document.getElementById('catalog-error');

  searchForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (!query) {
      state.searchResults = null;
      clearBtn.classList.add('hidden');
      renderCatalog();
      return;
    }
    if (!hasReadyKey()) {
      keyInput.value = state.apiKey;
      keyModal.classList.remove('hidden');
      return;
    }

    catalogError.classList.add('hidden');
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (state.apiKey.trim()) headers['x-gemini-api-key'] = state.apiKey.trim();
      const res = await fetch('/api/search-text', {
        method: 'POST',
        headers,
        body: JSON.stringify({ query })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Search failed.');
      state.searchResults = data.results;
      clearBtn.classList.remove('hidden');
      renderCatalog();
    } catch (err) {
      catalogError.textContent = err.message;
      catalogError.classList.remove('hidden');
    }
  });

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    state.searchResults = null;
    clearBtn.classList.add('hidden');
    renderCatalog();
  });

  // Fetch initial health & catalog
  try {
    const [h, c] = await Promise.all([
      fetch('/api/health').then((r) => r.json()),
      fetch('/api/catalog').then((r) => r.json())
    ]);
    state.hasServerKey = Boolean(h.hasServerKey);
    state.catalogItems = c.items || [];
    document.getElementById('catalog-count').textContent = state.catalogItems.length;
    updateKeyUI();
    renderCatalog();
  } catch {
    updateKeyUI();
  }
}

init();

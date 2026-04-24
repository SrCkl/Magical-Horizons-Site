const qs = (selector, parent = document) => parent.querySelector(selector);
const qsa = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const PLAYER_NICK_KEY = 'magicalHorizonsPlayerNick';
let currentVipPlan = null;

function getSavedNick() {
  return localStorage.getItem(PLAYER_NICK_KEY) || '';
}

function saveNick(nick) {
  localStorage.setItem(PLAYER_NICK_KEY, nick);
}

function removeNick() {
  localStorage.removeItem(PLAYER_NICK_KEY);
}

function sanitizeNick(value) {
  return value.replace(/[^a-zA-Z0-9_]/g, '').slice(0, 16);
}

function setTextContent() {
  qs('#serverName').textContent = SERVER_CONFIG.serverName;
  qs('#serverTagline').textContent = SERVER_CONFIG.tagline;
  qs('#heroTitle').textContent = SERVER_CONFIG.heroTitle;
  qs('#heroDescription').textContent = SERVER_CONFIG.heroDescription;
  qs('#footerServerName').textContent = SERVER_CONFIG.serverName;
  qs('#footerDescription').textContent = SERVER_CONFIG.footerDescription;
  document.title = SERVER_CONFIG.serverName;
}

function createGuideCard(guide) {
  const card = document.createElement('article');
  card.className = 'guide-card reveal visible';

  const stepsHtml = guide.steps
    .map(
      (step, index) => `
        <li class="guide-step">
          <span class="step-number">${index + 1}</span>
          <span>${step}</span>
        </li>
      `
    )
    .join('');

  card.innerHTML = `
    <h3>${guide.title}</h3>
    <ul class="guide-steps">${stepsHtml}</ul>
    <div class="guide-image clickable-media" data-image="${guide.image}" data-title="${guide.title}">
      <img src="${guide.image}" alt="${guide.imageAlt}" onerror="this.remove(); this.parentElement.innerHTML='${guide.placeholder}'" />
      <span class="media-overlay">Clique para ampliar</span>
    </div>
  `;

  return card;
}

function renderGuides() {
  const container = qs('#guidesContainer');
  container.innerHTML = '';
  SERVER_CONFIG.guides.forEach((guide) => {
    container.appendChild(createGuideCard(guide));
  });
}

function createVipCard(plan) {
  const card = document.createElement('article');
  card.className = 'vip-card reveal visible';
  card.setAttribute('data-vip-id', plan.id);

  const benefits = plan.benefits.map((item) => `<li>${item}</li>`).join('');

  card.innerHTML = `
    <div class="vip-header">
      <div>
        <span class="vip-tier" style="background:${plan.color}22; color:${plan.color}; border:1px solid ${plan.color}55;">${plan.name}</span>
        <h3>${plan.name}</h3>
      </div>
      <div class="vip-price" style="color:${plan.color};">${plan.price}</div>
    </div>

    <div class="vip-meta-row">
      <span class="vip-meta-chip">Duração: <strong>${plan.duration || 'Não informado'}</strong></span>
      <span class="vip-meta-chip">Ideal para: <strong>${plan.perfectFor || 'Todos os perfis'}</strong></span>
    </div>

    <p>${plan.description}</p>

    <h4>Destaques</h4>
    <ul class="list-check">${benefits}</ul>

    <div class="kit-image clickable-media" data-image="${plan.image}" data-title="${plan.name}">
      <img src="${plan.image}" alt="${plan.imageAlt}" onerror="this.remove(); this.parentElement.innerHTML='Coloque aqui a imagem do kit ${plan.name} em /images/kits/'" />
      <span class="media-overlay">Clique para ampliar</span>
    </div>

    <div class="vip-actions">
      <button type="button" class="btn btn-primary vip-open-details" data-vip-id="${plan.id}">Ver detalhes</button>
      <button type="button" class="small-button vip-copy-code" data-code="${plan.id.toUpperCase()}2026">Código demo: ${plan.id.toUpperCase()}2026</button>
    </div>
  `;

  card.addEventListener('click', (event) => {
    const ignored = event.target.closest('.clickable-media, .vip-copy-code');
    if (!ignored) openVipModal(plan.id);
  });

  return card;
}

function renderVipPlans() {
  const container = qs('#vipContainer');
  container.innerHTML = '';
  SERVER_CONFIG.vipPlans.forEach((plan) => container.appendChild(createVipCard(plan)));
}

function renderList(target, items) {
  const element = qs(target);
  element.innerHTML = items.map((item) => `<li>${item}</li>`).join('');
}

function formatComparisonValue(value) {
  if (value === true) return '<span class="table-positive">Sim</span>';
  if (value === false) return '<span class="table-negative">Não</span>';
  return value || '-';
}

function renderComparisonTable() {
  const head = qs('#comparisonHead');
  const body = qs('#comparisonBody');
  const plans = SERVER_CONFIG.vipPlans;

  head.innerHTML = `
    <tr>
      <th>Benefício</th>
      ${plans.map((plan) => `<th>${plan.name}</th>`).join('')}
    </tr>
  `;

  body.innerHTML = SERVER_CONFIG.comparisonFeatures
    .map(
      (feature) => `
        <tr>
          <td>${feature.name}</td>
          ${plans.map((plan) => `<td>${formatComparisonValue(feature.values[plan.id])}</td>`).join('')}
        </tr>
      `
    )
    .join('');
}

function updateNickFields() {
  const savedNick = getSavedNick();
  const playerNickInput = qs('#playerNick');
  const redeemNickInput = qs('#redeemNick');
  const accessGateInput = qs('#accessGateNick');
  const nickStatus = qs('#nickStatus');

  if (playerNickInput) playerNickInput.value = savedNick;
  if (redeemNickInput) redeemNickInput.value = savedNick;
  if (accessGateInput) accessGateInput.value = savedNick;

  if (!nickStatus) return;

  if (savedNick) {
    nickStatus.textContent = `Nick salvo: ${savedNick}`;
    nickStatus.className = 'nick-status success';
  } else {
    nickStatus.textContent = 'Nenhum nick salvo ainda.';
    nickStatus.className = 'nick-status info';
  }
}

function openAccessGate() {
  const gate = qs('#accessGate');
  const input = qs('#accessGateNick');
  gate.classList.add('open');
  gate.setAttribute('aria-hidden', 'false');
  document.body.classList.add('site-locked');
  document.body.style.overflow = 'hidden';
  if (input) {
    input.value = getSavedNick();
    setTimeout(() => input.focus(), 50);
  }
}

function closeAccessGate() {
  const gate = qs('#accessGate');
  gate.classList.remove('open');
  gate.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('site-locked');
  document.body.style.overflow = '';
}

function ensureInitialAccess() {
  const savedNick = getSavedNick();
  if (savedNick) {
    closeAccessGate();
  } else {
    openAccessGate();
  }
}

function setupAccessGate() {
  const form = qs('#accessGateForm');
  const input = qs('#accessGateNick');
  const message = qs('#accessGateMessage');
  if (!form || !input || !message) return;

  input.addEventListener('input', () => {
    input.value = sanitizeNick(input.value);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nick = sanitizeNick(input.value.trim());

    if (!nick) {
      message.textContent = 'Digite um nick válido com até 16 caracteres.';
      message.className = 'nick-status info';
      return;
    }

    saveNick(nick);
    updateNickFields();
    message.textContent = `Nick ${nick} salvo. Portal liberado.`;
    message.className = 'nick-status success';
    closeAccessGate();
  });
}

function setupPlayerNickForm() {
  const form = qs('#playerNickForm');
  const input = qs('#playerNick');
  const clearButton = qs('#clearNick');
  const nickStatus = qs('#nickStatus');

  if (!form || !input || !clearButton || !nickStatus) return;

  input.addEventListener('input', () => {
    input.value = sanitizeNick(input.value);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nick = sanitizeNick(input.value.trim());

    if (!nick) {
      nickStatus.textContent = 'Digite um nick válido com até 16 caracteres.';
      nickStatus.className = 'nick-status info';
      return;
    }

    saveNick(nick);
    updateNickFields();
  });

  clearButton.addEventListener('click', () => {
    removeNick();
    updateNickFields();
    openAccessGate();
  });
}

function setupRedeemForm() {
  const form = qs('#redeemForm');
  const codeInput = qs('#vipCode');
  const nickInput = qs('#redeemNick');
  const message = qs('#redeemMessage');

  if (!form || !codeInput || !nickInput || !message) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nick = sanitizeNick(nickInput.value.trim());
    const code = codeInput.value.trim().toUpperCase();

    if (!nick) {
      message.textContent = 'Digite o nick do player antes de resgatar.';
      message.className = 'redeem-message error';
      return;
    }

    if (!code) {
      message.textContent = 'Digite um código antes de resgatar.';
      message.className = 'redeem-message error';
      return;
    }

    saveNick(nick);
    updateNickFields();

    const result = SERVER_CONFIG.validCodes[code];

    if (result) {
      message.textContent = `${result} Nick informado: ${nick}.`;
      message.className = 'redeem-message success';
    } else {
      message.textContent = `Código inválido ou expirado para o nick ${nick}.`;
      message.className = 'redeem-message error';
    }

    /**
     * Integração real futura:
     * fetch('/api/redeem', {
     *   method: 'POST',
     *   headers: { 'Content-Type': 'application/json' },
     *   body: JSON.stringify({ nick, code })
     * })
     */
  });
}

function resolveRoute(route) {
  const viewExists = qs(`.page-view[data-view="${route}"]`);
  return viewExists ? route : 'inicio';
}

function setActiveView(route, updateHash = false) {
  const resolvedRoute = resolveRoute(route);

  qsa('.page-view').forEach((view) => {
    view.classList.toggle('active', view.dataset.view === resolvedRoute);
  });

  qsa('.route-link').forEach((link) => {
    const isActive = link.dataset.route === resolvedRoute;
    link.classList.toggle('active-route', isActive);
  });

  if (updateHash && window.location.hash !== `#${resolvedRoute}`) {
    history.pushState(null, '', `#${resolvedRoute}`);
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setupRouting() {
  qsa('.route-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const route = link.dataset.route || 'inicio';
      setActiveView(route, true);
      qs('#navMenu')?.classList.remove('open');
    });
  });

  window.addEventListener('popstate', () => {
    const route = window.location.hash.replace('#', '') || 'inicio';
    setActiveView(route, false);
  });

  const initialRoute = window.location.hash.replace('#', '') || 'inicio';
  setActiveView(initialRoute, false);
}

function openImageModal(src, title) {
  const modal = qs('#imageModal');
  qs('#imageModalTitle').textContent = title || 'Visualizar imagem';
  qs('#imageModalPreview').src = src;
  qs('#imageModalPreview').alt = title || 'Visualização';
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeImageModal() {
  const modal = qs('#imageModal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  qs('#imageModalPreview').src = '';
  document.body.style.overflow = '';
}

function getVipPlanById(id) {
  return SERVER_CONFIG.vipPlans.find((plan) => plan.id === id);
}

function buildVipModalHtml(plan) {
  const savedNick = getSavedNick();
  const benefits = plan.benefits.map((item) => `<li>${item}</li>`).join('');
  const kitItems = plan.kitItems.map((item) => `<li>${item}</li>`).join('');
  const specialItems = plan.specialItems.map((item) => `<li>${item}</li>`).join('');

  return `
    <div class="modal-grid">
      <div class="modal-vip-image clickable-media" data-image="${plan.image}" data-title="${plan.name}">
        <img src="${plan.image}" alt="${plan.imageAlt}" />
      </div>
      <div>
        <span class="vip-tier" style="background:${plan.color}22; color:${plan.color}; border:1px solid ${plan.color}55;">${plan.name}</span>
        <h3 style="margin-top:12px;">${plan.name}</h3>
        <div class="modal-chip-row">
          <span class="modal-chip">Preço: <strong>${plan.price}</strong></span>
          <span class="modal-chip">Duração: <strong>${plan.duration || 'Não informado'}</strong></span>
          <span class="modal-chip">Nick atual: <strong>${savedNick || 'não definido'}</strong></span>
          <span class="modal-chip">Código demo: <strong>${plan.id.toUpperCase()}2026</strong></span>
        </div>
        <p>${plan.description}</p>

        <div class="helper-box">
          <strong>Perfeito para</strong>
          <span>${plan.perfectFor || 'Todos os jogadores do servidor.'}</span>
        </div>

        <div class="modal-block">
          <h4>Destaques</h4>
          <ul class="modal-list">${benefits}</ul>
        </div>

        <div class="modal-block">
          <h4>Itens do kit</h4>
          <ul class="modal-list">${kitItems}</ul>
        </div>

        <div class="modal-block">
          <h4>Máquinas ou itens especiais</h4>
          <ul class="modal-list">${specialItems}</ul>
        </div>

        <div class="helper-box">
          <strong>Kit ativação</strong>
          <span>${plan.activationKit}</span>
        </div>

        <div class="helper-box">
          <strong>Seu nick para compra/resgate</strong>
          <div class="field-group" style="margin-top:10px;">
            <input type="text" id="vipModalNickInput" value="${savedNick}" maxlength="16" placeholder="Digite seu nick" />
          </div>
          <div class="vip-actions">
            <button type="button" class="btn btn-primary" id="saveVipModalNick">Salvar nick</button>
            <button type="button" class="small-button" id="copyVipCodeButton">Copiar código demo</button>
          </div>
          <p class="redeem-message info" id="vipModalMessage"></p>
        </div>
      </div>
    </div>
  `;
}

function openVipModal(vipId) {
  const plan = getVipPlanById(vipId);
  if (!plan) return;
  currentVipPlan = plan;

  const modal = qs('#vipModal');
  const content = qs('#vipModalContent');
  content.innerHTML = buildVipModalHtml(plan);

  const nickInput = qs('#vipModalNickInput', content);
  const message = qs('#vipModalMessage', content);
  const saveButton = qs('#saveVipModalNick', content);
  const copyButton = qs('#copyVipCodeButton', content);

  nickInput.addEventListener('input', () => {
    nickInput.value = sanitizeNick(nickInput.value);
  });

  saveButton.addEventListener('click', () => {
    const nick = sanitizeNick(nickInput.value.trim());
    if (!nick) {
      message.textContent = 'Digite um nick válido antes de salvar.';
      message.className = 'redeem-message error';
      return;
    }
    saveNick(nick);
    updateNickFields();
    message.textContent = `Nick ${nick} salvo com sucesso.`;
    message.className = 'redeem-message success';
    openVipModal(plan.id);
  });

  copyButton.addEventListener('click', async () => {
    const code = `${plan.id.toUpperCase()}2026`;
    try {
      await navigator.clipboard.writeText(code);
      message.textContent = `Código ${code} copiado.`;
      message.className = 'redeem-message success';
    } catch {
      message.textContent = `Copie manualmente: ${code}`;
      message.className = 'redeem-message info';
    }
  });

  qsa('.clickable-media', content).forEach((element) => {
    element.addEventListener('click', () => openImageModal(element.dataset.image, element.dataset.title));
  });

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeVipModal() {
  const modal = qs('#vipModal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  currentVipPlan = null;
  document.body.style.overflow = '';
}

function setupMediaClick() {
  qsa('.clickable-media').forEach((element) => {
    element.addEventListener('click', (event) => {
      event.stopPropagation();
      openImageModal(element.dataset.image, element.dataset.title);
    });
  });
}

function setupVipActions() {
  qsa('.vip-open-details').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      openVipModal(button.dataset.vipId);
    });
  });

  qsa('.vip-copy-code').forEach((button) => {
    button.addEventListener('click', async (event) => {
      event.stopPropagation();
      const code = button.dataset.code;
      try {
        await navigator.clipboard.writeText(code);
        button.textContent = 'Código copiado!';
        setTimeout(() => {
          button.textContent = `Código demo: ${code}`;
        }, 1600);
      } catch {
        button.textContent = code;
      }
    });
  });
}

function setupModals() {
  qsa('[data-close-modal]').forEach((element) => element.addEventListener('click', closeImageModal));
  qsa('[data-close-vip-modal]').forEach((element) => element.addEventListener('click', closeVipModal));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeImageModal();
      closeVipModal();
    }
  });
}

function setupMobileMenu() {
  const toggle = qs('#menuToggle');
  const nav = qs('#navMenu');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

function init() {
  setTextContent();
  renderGuides();
  renderVipPlans();
  renderList('#generalBenefits', SERVER_CONFIG.generalBenefits);
  renderList('#serverAdvantages', SERVER_CONFIG.serverAdvantages);
  renderComparisonTable();
  updateNickFields();
  setupAccessGate();
  setupPlayerNickForm();
  setupRedeemForm();
  setupRouting();
  setupMobileMenu();
  setupMediaClick();
  setupVipActions();
  setupModals();
  ensureInitialAccess();
}

document.addEventListener('DOMContentLoaded', init);

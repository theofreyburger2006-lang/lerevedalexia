/**
 * LE RÊVE D'ALEXIA – main.js
 * Gestion du rendu des pages et du mode édition intégré.
 */

(() => {
  'use strict';

  /* ─────────────────────────────────────────────────────────────────
     1. ÉTAT GLOBAL
  ───────────────────────────────────────────────────────────────── */
  const STORAGE_KEY = 'reve_alexia_content';
  let content       = null;   // contenu actif (localStorage ou default)
  let adminMode     = false;
  let editingSection = null;  // { pageKey, sectionIndex }

  // Page actuelle (via data-page sur <body>)
  const PAGE_KEY = document.body.dataset.page || 'index';

  /* ─────────────────────────────────────────────────────────────────
     2. DONNÉES : chargement et sauvegarde
  ───────────────────────────────────────────────────────────────── */
  function loadContent() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        content = JSON.parse(stored);
        return;
      }
    } catch (_) {}
    // Copie profonde du contenu par défaut
    content = JSON.parse(JSON.stringify(window.SITE_CONTENT));
  }

  function saveContent(silent) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
      if (!silent) showToast('Modifications sauvegardées !', 'success');
    } catch (e) {
      showToast('Erreur lors de la sauvegarde', 'error');
    }
  }

  function resetToDefault() {
    if (confirm('Réinitialiser tout le contenu aux valeurs par défaut ? Cette action est irréversible.')) {
      localStorage.removeItem(STORAGE_KEY);
      location.reload();
    }
  }

  /* ─────────────────────────────────────────────────────────────────
     3. RENDU – NAVIGATION
  ───────────────────────────────────────────────────────────────── */
  function renderNav() {
    const nav   = content.nav || [];
    const desktopNav = document.getElementById('main-nav');
    const mobileNav  = document.getElementById('mobile-nav');
    if (!desktopNav) return;

    // Déterminer le chemin courant
    const currentPage = location.pathname.split('/').pop() || 'index.html';

    desktopNav.innerHTML = nav.map(item => {
      if (item.children && item.children.length) {
        const dropLinks = item.children.map(c =>
          `<a href="${c.href}">${c.label}</a>`
        ).join('');
        return `<div class="nav-item">
          <a class="nav-link${currentPage === item.href ? ' active' : ''}" href="${item.href || '#'}" tabindex="0">
            ${item.label} <span class="nav-caret">▾</span>
          </a>
          <div class="dropdown">${dropLinks}</div>
        </div>`;
      }
      return `<div class="nav-item">
        <a class="nav-link${item.highlight ? ' highlight' : ''}${currentPage === item.href ? ' active' : ''}" href="${item.href}">${item.label}</a>
      </div>`;
    }).join('');

    // Mobile nav
    if (!mobileNav) return;
    mobileNav.innerHTML = nav.map((item, i) => {
      if (item.children && item.children.length) {
        const subs = item.children.map(c =>
          `<a href="${c.href}">${c.label}</a>`
        ).join('');
        return `<div class="mobile-nav-item">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <a class="mobile-nav-link${item.highlight ? ' highlight' : ''}" href="${item.href || '#'}">${item.label}</a>
            <button class="mobile-expand-btn" data-idx="${i}" aria-label="Ouvrir">▾</button>
          </div>
          <div class="mobile-sub" id="mob-sub-${i}">${subs}</div>
        </div>`;
      }
      return `<div class="mobile-nav-item">
        <a class="mobile-nav-link${item.highlight ? ' highlight' : ''}" href="${item.href}">${item.label}</a>
      </div>`;
    }).join('');

    // Toggles sous-menus mobile
    mobileNav.querySelectorAll('.mobile-expand-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sub = document.getElementById(`mob-sub-${btn.dataset.idx}`);
        if (sub) sub.classList.toggle('open');
        btn.textContent = sub && sub.classList.contains('open') ? '▴' : '▾';
      });
    });
  }

  /* ─────────────────────────────────────────────────────────────────
     4. RENDU – SECTIONS
  ───────────────────────────────────────────────────────────────── */
  function renderPage() {
    const main = document.getElementById('page-content');
    if (!main) return;
    const pageData = content.pages[PAGE_KEY];
    if (!pageData) {
      main.innerHTML = `<div class="section"><div class="container"><p>Page introuvable.</p></div></div>`;
      return;
    }
    document.title = `${pageData.title} – ${content.meta.title}`;
    main.innerHTML = pageData.sections.map((sec, i) => wrapSection(sec, i)).join('') +
      `<button class="add-section-btn" id="add-section-btn">＋ Ajouter une section</button>`;

    // Ajouter section
    const addBtn = document.getElementById('add-section-btn');
    if (addBtn) addBtn.addEventListener('click', openAddSectionModal);

    attachSectionControls();
    highlightHash();
  }

  function wrapSection(sec, index) {
    return `<div class="section-wrapper" data-section-id="${sec.id}" data-index="${index}">
      ${sectionControls(index)}
      ${renderSection(sec)}
    </div>`;
  }

  function renderSection(sec) {
    const bg  = sec.bgColor  || '#FFFFFF';
    const txt = sec.textColor || null;
    const style = `background:${bg};${txt ? `color:${txt};` : ''}`;

    switch (sec.type) {
      case 'hero':     return renderHero(sec, style);
      case 'text':     return renderText(sec, style);
      case 'two-col':  return renderTwoCol(sec, style);
      case 'cards':    return renderCards(sec, style);
      case 'banner':   return renderBanner(sec, style);
      case 'timeline': return renderTimeline(sec, style);
      case 'gallery':  return renderGallery(sec, style);
      case 'contact':  return renderContact(sec, style);
      default:         return renderText(sec, style);
    }
  }

  function renderHero(sec, style) {
    const btn1 = sec.buttonLabel
      ? `<a href="${sec.buttonHref || '#'}" class="btn btn-primary">${sec.buttonLabel}</a>` : '';
    const btn2 = sec.buttonLabel2
      ? `<a href="${sec.buttonHref2 || '#'}" class="btn btn-outline">${sec.buttonLabel2}</a>` : '';
    return `<section class="section section-hero" style="${style}" id="${sec.id}">
      <div class="hero-inner">
        ${sec.title    ? `<h1 class="hero-title">${sec.title}</h1>` : ''}
        ${sec.subtitle ? `<p class="hero-subtitle">${sec.subtitle}</p>` : ''}
        ${sec.content  ? `<p class="hero-content">${sec.content}</p>` : ''}
        ${btn1 || btn2 ? `<div class="hero-actions">${btn1}${btn2}</div>` : ''}
      </div>
    </section>`;
  }

  function renderText(sec, style) {
    return `<section class="section section-text" style="${style}" id="${sec.id}">
      <div class="container">
        ${sec.title ? `<h2 class="section-title">${sec.title}</h2>` : ''}
        <div class="content">${sec.content || ''}</div>
      </div>
    </section>`;
  }

  function renderTwoCol(sec, style) {
    const imgHtml = sec.image
      ? `<div class="col-image"><img src="${sec.image}" alt="${sec.imageAlt || ''}"></div>`
      : `<div class="col-image"><div class="col-image-placeholder">📷</div></div>`;
    return `<section class="section section-two-col" style="${style}" id="${sec.id}">
      <div class="container">
        <div class="two-col-inner">
          <div>
            ${sec.title ? `<h2 class="section-title">${sec.title}</h2>` : ''}
            <div class="content">${sec.content || ''}</div>
          </div>
          ${imgHtml}
        </div>
      </div>
    </section>`;
  }

  function renderCards(sec, style) {
    const items = (sec.items || []).map(item => `
      <div class="card">
        ${item.icon  ? `<div class="card-icon">${item.icon}</div>` : ''}
        ${item.title ? `<div class="card-title">${item.title}</div>` : ''}
        ${item.content ? `<div class="card-content"><p>${item.content}</p></div>` : ''}
      </div>`).join('');
    return `<section class="section section-cards" style="${style}" id="${sec.id}">
      <div class="container">
        ${sec.title ? `<h2 class="section-title centered">${sec.title}</h2>` : ''}
        <div class="cards-grid">${items}</div>
      </div>
    </section>`;
  }

  function renderBanner(sec, style) {
    const btn = sec.buttonLabel
      ? `<a href="${sec.buttonHref || '#'}" class="btn btn-purple">${sec.buttonLabel}</a>` : '';
    return `<section class="section section-banner" style="${style}" id="${sec.id}">
      <div class="container">
        ${sec.title   ? `<h2 class="banner-title">${sec.title}</h2>` : ''}
        ${sec.content ? `<div class="banner-content"><p>${sec.content}</p></div>` : ''}
        ${btn}
      </div>
    </section>`;
  }

  function renderTimeline(sec, style) {
    const items = (sec.items || []).map(item => `
      <div class="timeline-item">
        <div class="timeline-year">${item.year || ''}</div>
        <div class="timeline-dot"></div>
        <div class="timeline-body">
          ${item.title   ? `<div class="timeline-title">${item.title}</div>` : ''}
          ${item.content ? `<div class="timeline-content">${item.content}</div>` : ''}
        </div>
      </div>`).join('');
    return `<section class="section section-timeline" style="${style}" id="${sec.id}">
      <div class="container">
        ${sec.title ? `<h2 class="section-title">${sec.title}</h2>` : ''}
        <div class="timeline">${items}</div>
      </div>
    </section>`;
  }

  function renderGallery(sec, style) {
    const items = sec.items || [];
    const gridHtml = items.length
      ? `<div class="gallery-grid">${items.map(i =>
          `<div class="gallery-item"><img src="${i.src}" alt="${i.alt || ''}"></div>`
        ).join('')}</div>`
      : `<div class="gallery-empty">
           <div class="icon">🖼️</div>
           <p>Aucune photo pour l'instant.</p>
           ${adminMode ? '<p>Cliquez sur "Modifier" pour ajouter des photos.</p>' : ''}
         </div>`;
    return `<section class="section section-gallery" style="${style}" id="${sec.id}">
      <div class="container">
        ${sec.title ? `<h2 class="section-title">${sec.title}</h2>` : ''}
        ${gridHtml}
      </div>
    </section>`;
  }

  function renderContact(sec, style) {
    const meta = content.meta || {};
    return `<section class="section section-contact" style="${style}" id="${sec.id}">
      <div class="container">
        ${sec.title ? `<h2 class="section-title">${sec.title}</h2>` : ''}
        <div class="contact-grid">
          <div class="contact-info">
            <h3>Informations</h3>
            ${meta.email ? `<p>📧 <a href="mailto:${meta.email}">${meta.email}</a></p>` : ''}
            ${meta.phone ? `<p>📞 ${meta.phone}</p>` : ''}
            ${meta.facebook ? `<p>📘 <a href="${meta.facebook}" target="_blank">Page Facebook</a></p>` : ''}
            <br>
            <p style="font-size:.88rem;color:var(--text-muted)">
              Pour une demande de soutien, merci de nous faire parvenir une demande complète.
            </p>
          </div>
          <div class="contact-form">
            <form onsubmit="return false">
              <div class="form-group"><label>Nom et prénom</label><input type="text" placeholder="Marie Dupont"></div>
              <div class="form-group"><label>E-mail</label><input type="email" placeholder="marie@exemple.fr"></div>
              <div class="form-group"><label>Objet</label>
                <select>
                  <option>Demande de renseignements</option>
                  <option>Demande de soutien</option>
                  <option>Faire un don</option>
                  <option>Organiser un événement</option>
                  <option>Autre</option>
                </select>
              </div>
              <div class="form-group"><label>Message</label><textarea placeholder="Votre message..."></textarea></div>
              <button type="submit" class="btn btn-primary">Envoyer le message</button>
            </form>
          </div>
        </div>
      </div>
    </section>`;
  }

  /* ─────────────────────────────────────────────────────────────────
     5. RENDU – FOOTER
  ───────────────────────────────────────────────────────────────── */
  function renderFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer || !content.footer) return;
    const f = content.footer;
    const meta = content.meta;
    const links = (f.links || []).map(l => `<li><a href="${l.href}">${l.label}</a></li>`).join('');
    footer.innerHTML = `<div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-logo">Le Rêve d'<span>Alexia</span></div>
          <p class="footer-desc">${f.description || ''}</p>
        </div>
        <div class="footer-col">
          <h4>Navigation</h4>
          <ul>${links}</ul>
        </div>
        <div class="footer-col">
          <h4>Contact</h4>
          <ul>
            ${meta.email ? `<li><a href="mailto:${meta.email}">📧 ${meta.email}</a></li>` : ''}
            ${meta.phone ? `<li><a href="tel:${meta.phone}">📞 ${meta.phone}</a></li>` : ''}
            ${meta.facebook ? `<li><a href="${meta.facebook}" target="_blank">📘 Facebook</a></li>` : ''}
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>${f.copyright || ''}</span>
        <span>Site réalisé pour l'association Le Rêve d'Alexia</span>
      </div>
    </div>`;
  }

  /* ─────────────────────────────────────────────────────────────────
     6. MODE ÉDITION – CONTRÔLES DE SECTION
  ───────────────────────────────────────────────────────────────── */
  function sectionControls(index) {
    return `<div class="section-controls">
      <button class="sc-btn" title="Modifier" data-action="edit" data-index="${index}">✏️</button>
      <button class="sc-btn" title="Monter" data-action="up" data-index="${index}">⬆️</button>
      <button class="sc-btn" title="Descendre" data-action="down" data-index="${index}">⬇️</button>
      <button class="sc-btn danger" title="Supprimer" data-action="delete" data-index="${index}">🗑️</button>
    </div>`;
  }

  function attachSectionControls() {
    document.querySelectorAll('.sc-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const action = btn.dataset.action;
        const index  = parseInt(btn.dataset.index);
        const sections = content.pages[PAGE_KEY].sections;
        if (action === 'edit')   openEditModal(index);
        if (action === 'delete') deleteSection(index);
        if (action === 'up'   && index > 0) {
          [sections[index-1], sections[index]] = [sections[index], sections[index-1]];
          saveContent(true);
          renderPage();
          showToast('Section déplacée vers le haut');
        }
        if (action === 'down' && index < sections.length - 1) {
          [sections[index], sections[index+1]] = [sections[index+1], sections[index]];
          saveContent(true);
          renderPage();
          showToast('Section déplacée vers le bas');
        }
      });
    });
  }

  function deleteSection(index) {
    if (!confirm('Supprimer cette section ?')) return;
    content.pages[PAGE_KEY].sections.splice(index, 1);
    saveContent(true);
    renderPage();
    showToast('Section supprimée');
  }

  /* ─────────────────────────────────────────────────────────────────
     7. MODAL ÉDITION
  ───────────────────────────────────────────────────────────────── */
  const SECTION_TYPES = [
    { value: 'hero',     label: 'Grande bannière', icon: '🌟' },
    { value: 'text',     label: 'Texte',           icon: '📝' },
    { value: 'two-col',  label: 'Deux colonnes',   icon: '⬜⬜' },
    { value: 'cards',    label: 'Cartes',          icon: '🃏' },
    { value: 'banner',   label: 'Bandeau',         icon: '📣' },
    { value: 'timeline', label: 'Chronologie',     icon: '📅' },
    { value: 'gallery',  label: 'Galerie',         icon: '🖼️' },
  ];

  function openEditModal(index) {
    const sec = content.pages[PAGE_KEY].sections[index];
    editingSection = { index };
    const modal = buildModal(`Modifier la section`, buildEditForm(sec), () => saveSection(index));
    document.getElementById('modal-overlay').innerHTML = modal;
    document.getElementById('modal-overlay').classList.add('open');
    // Sélection du type actuel
    document.querySelectorAll('.type-card').forEach(c => {
      c.classList.toggle('selected', c.dataset.type === sec.type);
      c.addEventListener('click', () => {
        document.querySelectorAll('.type-card').forEach(x => x.classList.remove('selected'));
        c.classList.add('selected');
        // Re-render items editor when type changes
        const newType = c.dataset.type;
        const wrapper = document.getElementById('items-editor-wrapper');
        if (wrapper) {
          const fakeSec = { type: newType, items: sec.type === newType ? (sec.items || []) : [] };
          wrapper.outerHTML = renderItemsEditor(fakeSec);
          setupItemsEditor(newType);
        }
      });
    });
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('modal-cancel').addEventListener('click', closeModal);
    document.getElementById('modal-overlay').addEventListener('click', e => { if (e.target.id === 'modal-overlay') closeModal(); });
    document.getElementById('modal-save').addEventListener('click', () => saveSection(index));
    setupItemsEditor(sec.type);
  }

  function openAddSectionModal() {
    const modal = buildModal('Nouvelle section', buildNewSectionForm(), insertNewSection);
    document.getElementById('modal-overlay').innerHTML = modal;
    document.getElementById('modal-overlay').classList.add('open');
    document.querySelectorAll('.type-card')[0]?.classList.add('selected');
    document.querySelectorAll('.type-card').forEach(c => {
      c.addEventListener('click', () => {
        document.querySelectorAll('.type-card').forEach(x => x.classList.remove('selected'));
        c.classList.add('selected');
      });
    });
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('modal-cancel').addEventListener('click', closeModal);
    document.getElementById('modal-overlay').addEventListener('click', e => { if (e.target.id === 'modal-overlay') closeModal(); });
    document.getElementById('modal-save').addEventListener('click', insertNewSection);
  }

  function buildModal(title, bodyHtml, onSave) {
    return `<div id="modal">
      <div class="modal-header">
        <h3>${title}</h3>
        <button class="modal-close" id="modal-close">×</button>
      </div>
      <div class="modal-body">${bodyHtml}</div>
      <div class="modal-footer">
        <button class="btn" style="background:var(--bg-gray)" id="modal-cancel">Annuler</button>
        <button class="btn btn-purple" id="modal-save">Enregistrer</button>
      </div>
    </div>`;
  }

  function buildTypeSelector(current) {
    return `<div>
      <label class="field-label">Type de section</label>
      <div class="section-type-grid">
        ${SECTION_TYPES.map(t => `
          <div class="type-card ${current === t.value ? 'selected' : ''}" data-type="${t.value}">
            <div class="type-icon">${t.icon}</div>
            <div>${t.label}</div>
          </div>`).join('')}
      </div>
    </div>`;
  }

  function buildEditForm(sec) {
    return `
      ${buildTypeSelector(sec.type)}
      <br>
      <div class="form-group">
        <label class="field-label">Titre</label>
        <input id="f-title" class="input-field" value="${esc(sec.title || '')}">
      </div>
      <div class="form-group">
        <label class="field-label">Sous-titre <span class="field-hint">(hero uniquement)</span></label>
        <input id="f-subtitle" class="input-field" value="${esc(sec.subtitle || '')}">
      </div>
      <div class="form-group">
        <label class="field-label">Contenu <span class="field-hint">(HTML accepté)</span></label>
        <textarea id="f-content" class="input-field">${sec.content || ''}</textarea>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="field-label">Couleur de fond</label>
          <input id="f-bg" type="color" class="input-field" value="${sec.bgColor || '#ffffff'}">
        </div>
        <div class="form-group">
          <label class="field-label">Couleur du texte</label>
          <input id="f-color" type="color" class="input-field" value="${sec.textColor || '#111827'}">
        </div>
      </div>
      <div class="form-group">
        <label class="field-label">URL de l'image <span class="field-hint">(optionnel)</span></label>
        <input id="f-image" class="input-field" placeholder="https://..." value="${esc(sec.image || '')}">
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="field-label">Label du bouton</label>
          <input id="f-btnlabel" class="input-field" value="${esc(sec.buttonLabel || '')}">
        </div>
        <div class="form-group">
          <label class="field-label">URL du bouton</label>
          <input id="f-btnhref" class="input-field" value="${esc(sec.buttonHref || '')}">
        </div>
      </div>
      ${renderItemsEditor(sec)}`;
  }

  /* ── Éditeur d'items (timeline / cards / gallery) ── */
  function renderItemsEditor(sec) {
    const type = sec.type;
    if (!['timeline', 'cards', 'gallery'].includes(type)) {
      return '<div id="items-editor-wrapper"></div>';
    }
    const items = sec.items || [];
    const label = type === 'timeline' ? 'événements' : type === 'cards' ? 'cartes' : 'photos';
    const rows = items.map((item, i) => itemRowHtml(type, item, i)).join('');
    return `<div id="items-editor-wrapper">
      <hr style="border:none;border-top:1px solid var(--border);margin:1.5rem 0">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem">
        <label class="field-label" style="margin:0;font-size:1rem">Éléments (${label})</label>
        <button type="button" class="btn btn-purple" id="add-item-btn" style="padding:.4rem .9rem;font-size:.85rem">＋ Ajouter</button>
      </div>
      <div id="items-editor">${rows}</div>
    </div>`;
  }

  function itemRowHtml(type, item, i) {
    const wrap = (inner) => `<div class="item-row" data-item-type="${type}" data-item-idx="${i}" style="background:var(--bg-gray);padding:1rem;border-radius:var(--radius-sm);margin-bottom:.75rem;position:relative">
      <button type="button" class="remove-item-btn sc-btn danger" style="position:absolute;top:.6rem;right:.6rem" title="Supprimer cet élément">🗑️</button>
      ${inner}
    </div>`;
    if (type === 'timeline') return wrap(`
      <div class="form-row" style="margin-bottom:.6rem">
        <div><label class="field-label" style="font-size:.8rem">Date / Année</label>
          <input class="input-field item-f-year" value="${esc(item.year||'')}" placeholder="ex: 2025"></div>
        <div><label class="field-label" style="font-size:.8rem">Titre</label>
          <input class="input-field item-f-title" value="${esc(item.title||'')}" placeholder="Titre de l'événement"></div>
      </div>
      <label class="field-label" style="font-size:.8rem">Description</label>
      <textarea class="input-field item-f-content" rows="2">${item.content||''}</textarea>`);
    if (type === 'cards') return wrap(`
      <div class="form-row" style="margin-bottom:.6rem">
        <div><label class="field-label" style="font-size:.8rem">Icône (emoji)</label>
          <input class="input-field item-f-icon" value="${esc(item.icon||'')}" placeholder="🎯"></div>
        <div><label class="field-label" style="font-size:.8rem">Titre</label>
          <input class="input-field item-f-title" value="${esc(item.title||'')}" placeholder="Titre de la carte"></div>
      </div>
      <label class="field-label" style="font-size:.8rem">Contenu</label>
      <textarea class="input-field item-f-content" rows="2">${item.content||''}</textarea>`);
    // gallery
    return wrap(`
      <div class="form-group"><label class="field-label" style="font-size:.8rem">URL de la photo</label>
        <input class="input-field item-f-src" value="${esc(item.src||'')}" placeholder="https://..."></div>
      <div class="form-group"><label class="field-label" style="font-size:.8rem">Description (alt)</label>
        <input class="input-field item-f-alt" value="${esc(item.alt||'')}" placeholder="Description de la photo"></div>`);
  }

  function setupItemsEditor(type) {
    const editor = document.getElementById('items-editor');
    if (!editor) return;
    // Attach remove listeners on existing rows
    editor.querySelectorAll('.remove-item-btn').forEach(btn => {
      btn.addEventListener('click', () => btn.closest('.item-row').remove());
    });
    // Add-item button
    const addBtn = document.getElementById('add-item-btn');
    if (addBtn) addBtn.addEventListener('click', () => {
      const emptyItem = type === 'timeline' ? { year:'', title:'', content:'' }
        : type === 'cards' ? { icon:'', title:'', content:'' }
        : { src:'', alt:'' };
      const idx = editor.querySelectorAll('.item-row').length;
      const div = document.createElement('div');
      div.innerHTML = itemRowHtml(type, emptyItem, idx);
      const row = div.firstElementChild;
      row.querySelector('.remove-item-btn').addEventListener('click', () => row.remove());
      editor.appendChild(row);
      row.scrollIntoView({ behavior:'smooth', block:'nearest' });
    });
  }

  function collectItems(type) {
    const rows = document.querySelectorAll('#items-editor .item-row');
    if (!rows.length && !document.getElementById('items-editor')) return null;
    return Array.from(rows).map(row => {
      if (type === 'timeline') return {
        year:    row.querySelector('.item-f-year')?.value    || '',
        title:   row.querySelector('.item-f-title')?.value   || '',
        content: row.querySelector('.item-f-content')?.value || ''
      };
      if (type === 'cards') return {
        icon:    row.querySelector('.item-f-icon')?.value    || '',
        title:   row.querySelector('.item-f-title')?.value   || '',
        content: row.querySelector('.item-f-content')?.value || ''
      };
      return {
        src: row.querySelector('.item-f-src')?.value || '',
        alt: row.querySelector('.item-f-alt')?.value || ''
      };
    });
  }

  function buildNewSectionForm() {
    return `
      ${buildTypeSelector('')}
      <br>
      <div class="form-group">
        <label class="field-label">Titre</label>
        <input id="f-title" class="input-field" placeholder="Titre de la section">
      </div>
      <div class="form-group">
        <label class="field-label">Contenu <span class="field-hint">(HTML accepté)</span></label>
        <textarea id="f-content" class="input-field" placeholder="<p>Votre texte ici…</p>"></textarea>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="field-label">Couleur de fond</label>
          <input id="f-bg" type="color" class="input-field" value="#ffffff">
        </div>
        <div class="form-group">
          <label class="field-label">Couleur du texte</label>
          <input id="f-color" type="color" class="input-field" value="#111827">
        </div>
      </div>`;
  }

  function getSelectedType() {
    return document.querySelector('.type-card.selected')?.dataset.type || 'text';
  }

  function saveSection(index) {
    const sec = content.pages[PAGE_KEY].sections[index];
    sec.type       = getSelectedType();
    sec.title      = document.getElementById('f-title')?.value    || sec.title;
    sec.subtitle   = document.getElementById('f-subtitle')?.value || sec.subtitle;
    sec.content    = document.getElementById('f-content')?.value !== undefined
      ? document.getElementById('f-content').value : sec.content;
    sec.bgColor    = document.getElementById('f-bg')?.value       || sec.bgColor;
    sec.textColor  = document.getElementById('f-color')?.value    || sec.textColor;
    sec.image      = document.getElementById('f-image')?.value    !== undefined
      ? document.getElementById('f-image').value : sec.image;
    sec.buttonLabel= document.getElementById('f-btnlabel')?.value !== undefined
      ? document.getElementById('f-btnlabel').value : sec.buttonLabel;
    sec.buttonHref = document.getElementById('f-btnhref')?.value  !== undefined
      ? document.getElementById('f-btnhref').value : sec.buttonHref;
    const items = collectItems(sec.type);
    if (items !== null) sec.items = items;
    saveContent(true);
    closeModal();
    renderPage();
    showToast('Section mise à jour !', 'success');
  }

  function insertNewSection() {
    const type  = getSelectedType();
    const title = document.getElementById('f-title')?.value  || '';
    const cont  = document.getElementById('f-content')?.value || '';
    const bg    = document.getElementById('f-bg')?.value     || '#ffffff';
    const col   = document.getElementById('f-color')?.value  || '#111827';
    const newSec = {
      id:        'sec-' + Date.now(),
      type,
      title,
      content:   cont,
      bgColor:   bg,
      textColor: col,
      items:     []
    };
    content.pages[PAGE_KEY].sections.push(newSec);
    saveContent(true);
    closeModal();
    renderPage();
    showToast('Section ajoutée !', 'success');
    // Scroll vers la nouvelle section
    setTimeout(() => {
      const last = document.querySelector('.section-wrapper:last-of-type');
      if (last) last.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }

  function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    if (overlay) { overlay.classList.remove('open'); overlay.innerHTML = ''; }
    editingSection = null;
  }

  /* ─────────────────────────────────────────────────────────────────
     8. ADMIN – AUTHENTIFICATION & BARRE
  ───────────────────────────────────────────────────────────────── */
  function setupAdminUI() {
    // Bouton flottant
    const toggle = document.getElementById('admin-toggle');
    if (toggle) toggle.addEventListener('click', handleAdminClick);

    // Barre admin
    const bar = document.getElementById('admin-bar');
    if (bar) {
      bar.querySelector('#admin-save')?.addEventListener('click', () => saveContent(false));
      bar.querySelector('#admin-export')?.addEventListener('click', exportContent);
      bar.querySelector('#admin-reset')?.addEventListener('click', resetToDefault);
      bar.querySelector('#admin-quit')?.addEventListener('click', quitAdminMode);
    }
  }

  function handleAdminClick() {
    if (adminMode) { quitAdminMode(); return; }
    const pwd = prompt('Mot de passe administrateur :');
    if (!pwd) return;
    if (pwd === content.meta.adminPassword) {
      enterAdminMode();
    } else {
      showToast('Mot de passe incorrect', 'error');
    }
  }

  function enterAdminMode() {
    adminMode = true;
    document.body.classList.add('admin-mode');
    document.getElementById('admin-bar')?.classList.add('visible');
    document.getElementById('admin-toggle').textContent = '🔓';
    document.getElementById('admin-toggle').title = 'Quitter le mode édition';
    renderPage(); // Réafficher avec les contrôles
    showToast('Mode édition activé !', 'success');
  }

  function quitAdminMode() {
    adminMode = false;
    document.body.classList.remove('admin-mode');
    document.getElementById('admin-bar')?.classList.remove('visible');
    document.getElementById('admin-toggle').textContent = '🔒';
    document.getElementById('admin-toggle').title = 'Mode édition';
    renderPage();
  }

  /* ─────────────────────────────────────────────────────────────────
     9. EXPORT content.js
  ───────────────────────────────────────────────────────────────── */
  function exportContent() {
    const json = JSON.stringify(content, null, 2);
    const jsContent = `/**\n * CONTENU DU SITE - LE RÊVE D'ALEXIA\n * Généré le ${new Date().toLocaleString('fr-FR')}\n */\n\nwindow.SITE_CONTENT = ${json};\n`;
    const blob = new Blob([jsContent], { type: 'text/javascript' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = 'content.js';
    a.click();
    URL.revokeObjectURL(url);
    showToast('content.js exporté ! Remplacez le fichier dans votre dépôt GitHub.', 'success');
  }

  /* ─────────────────────────────────────────────────────────────────
     10. UTILITAIRES
  ───────────────────────────────────────────────────────────────── */
  let toastTimer = null;
  function showToast(msg, type = '') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.className   = 'show ' + type;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.className = ''; }, 3200);
  }

  function esc(str) {
    return String(str).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  function highlightHash() {
    if (!location.hash) return;
    const el = document.querySelector(location.hash);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200);
  }

  /* ─────────────────────────────────────────────────────────────────
     11. BURGER MENU MOBILE
  ───────────────────────────────────────────────────────────────── */
  function setupBurger() {
    const burger = document.getElementById('nav-burger');
    const mobileNav = document.getElementById('mobile-nav');
    if (!burger || !mobileNav) return;
    burger.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
      burger.querySelectorAll('span').forEach((s, i) => {
        if (open) {
          if (i === 0) { s.style.transform = 'rotate(45deg) translate(5px,5px)'; }
          if (i === 1) { s.style.opacity = '0'; }
          if (i === 2) { s.style.transform = 'rotate(-45deg) translate(5px,-5px)'; }
        } else {
          s.style.transform = ''; s.style.opacity = '';
        }
      });
    });
  }

  /* ─────────────────────────────────────────────────────────────────
     12. INIT
  ───────────────────────────────────────────────────────────────── */
  function init() {
    loadContent();
    renderNav();
    renderPage();
    renderFooter();
    setupAdminUI();
    setupBurger();
  }

  document.addEventListener('DOMContentLoaded', init);

})();

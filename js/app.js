/* ==========================================================================
   اقرأ وتحدّى — Main Application Controller
   Orchestrates home card grid, filters, theme & language switches, team dock
   queueing, solo & team sessions, winner podium, certificates, and PWA SW.
   ========================================================================== */

(function () {
  const store = window.IqraStore;
  store.load();

  const appState = {
    view: 'home',         // 'home' | 'play' | 'teacher'
    filter: 'all',        // 'all' | 'solo' | 'group' | 'fav'
    activeTeamSlot: 1,    // 1 or 2 when queueing from bottom dock
    teamQueues: { 1: [], 2: [] },
    session: null,
  };

  const els = {
    main: document.getElementById('main-view'),
    shell: document.getElementById('app-shell'),
    dock: document.getElementById('team-dock'),
    modalBackdrop: document.getElementById('modal-backdrop'),
    modalBody: document.getElementById('modal-body'),
    toast: document.getElementById('toast'),
  };

  function t() {
    return window.IQRA_I18N[store.state.lang] || window.IQRA_I18N.ar;
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2500);
  }

  function spawnConfetti(count = 24) {
    const colors = ['#f9c954', '#f28e82', '#8bd4f4', '#89e0c1', '#c9b5f8', '#f393ab'];
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'confetti-piece';
      p.style.left = `${Math.random() * 100}vw`;
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = `${1.8 + Math.random() * 1.4}s`;
      p.style.animationDelay = `${Math.random() * 0.25}s`;
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 3500);
    }
  }

  function applyThemeAndLang() {
    const s = store.state;
    document.documentElement.setAttribute('data-theme', s.theme);
    const dir = t().dir;
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', s.lang);
    document.body.setAttribute('data-dir', dir);

    // Header chrome sync
    const brand = document.getElementById('brand-name');
    if (brand) brand.textContent = t().appName;
    const surTop = document.getElementById('surprise-label-top');
    if (surTop) surTop.textContent = t().surprise;
    const themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) themeBtn.textContent = s.theme === 'dark' ? '☀️' : '🌙';
    const soundBtn = document.getElementById('btn-sound-toggle');
    if (soundBtn) {
      soundBtn.textContent = s.soundOn ? '🔊' : '🔇';
      soundBtn.classList.toggle('is-muted', !s.soundOn);
    }
    const langBtn = document.getElementById('btn-lang-toggle');
    if (langBtn) langBtn.textContent = s.lang === 'ar' ? 'FR' : 'عربي';

    document.getElementById('nav-home').textContent = t().navHome;
    document.getElementById('nav-how').textContent = t().navHow;
    document.getElementById('nav-teacher').textContent = t().navTeacher;
  }

  function openModal(html) {
    els.modalBody.innerHTML = html;
    els.modalBackdrop.classList.remove('hidden');
  }

  function closeModal() {
    els.modalBackdrop.classList.add('hidden');
    els.modalBody.innerHTML = '';
  }

  els.modalBackdrop.addEventListener('click', (e) => {
    if (e.target === els.modalBackdrop) closeModal();
  });
  document.getElementById('modal-close-btn').addEventListener('click', closeModal);

  function updateDock() {
    const s = store.state;
    const showDock = appState.view === 'home' && (appState.filter === 'group' || appState.filter === 'all');
    els.dock.classList.toggle('hidden', !showDock);
    els.shell.classList.toggle('no-dock', !showDock);

    if (!showDock) return;

    const target = s.teamTargetCount || 3;
    const t1Count = appState.teamQueues[1].length;
    const t2Count = appState.teamQueues[2].length;

    const b1 = document.getElementById('dock-t1-btn');
    const b2 = document.getElementById('dock-t2-btn');
    b1.classList.toggle('is-active', appState.activeTeamSlot === 1);
    b2.classList.toggle('is-active', appState.activeTeamSlot === 2);

    document.getElementById('dock-t1-name').textContent = s.team1Name;
    document.getElementById('dock-t2-name').textContent = s.team2Name;
    document.getElementById('dock-t1-count').textContent = `${t1Count}/${target}`;
    document.getElementById('dock-t2-count').textContent = `${t2Count}/${target}`;

    document.getElementById('dock-surprise-label').textContent = t().surprise;
    const startBtn = document.getElementById('dock-start-btn');
    const isReady = t1Count > 0 && t2Count > 0;
    startBtn.classList.toggle('is-ready', isReady);
    startBtn.innerHTML = isReady
      ? `${t().startBattle} ←`
      : `${t().setupTeams} ←`;

    const hint = document.getElementById('dock-hint');
    const activeName = appState.activeTeamSlot === 1 ? s.team1Name : s.team2Name;
    hint.textContent = s.lang === 'ar'
      ? `اضغط (+) على البطاقات لإضافتها إلى: ${activeName}`
      : `Touche (+) sur une carte pour : ${activeName}`;
  }

  function renderHome() {
    appState.view = 'home';
    const s = store.state;
    const lang = s.lang;
    const mistakesCount = store.getMistakeItems(lang).length;

    // Nav active state
    document.querySelectorAll('.sub-nav-btn[data-nav]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-nav') === 'home');
    });

    const diamondSvg = `
      <svg class="hero-diamond" viewBox="0 0 24 24" aria-hidden="true">
        <polygon points="12,1 23,12 12,23 1,12" fill="#237d6f" stroke="#2e1c21" stroke-width="1.5"/>
        <polygon points="12,5 19,12 12,19 5,12" fill="#b53139"/>
        <polygon points="12,8.5 15.5,12 12,15.5 8.5,12" fill="#f9c954"/>
      </svg>`;

    const filteredCats = window.IQRA_CATEGORIES.filter(cat => {
      if (appState.filter === 'fav') return s.favorites.includes(cat.id);
      if (appState.filter === 'solo') return cat.modeTags.includes('solo');
      if (appState.filter === 'group') return cat.modeTags.includes('group');
      return true;
    });

    const cardsHtml = filteredCats.length ? filteredCats.map(cat => {
      const isFav = s.favorites.includes(cat.id);
      const inT1 = appState.teamQueues[1].includes(cat.id);
      const inT2 = appState.teamQueues[2].includes(cat.id);
      const both = inT1 && inT2;
      const selClass = both ? 'is-selected-both' : inT1 ? 'is-selected-t1' : inT2 ? 'is-selected-t2' : '';
      const addClass = both ? 'added-both' : inT1 ? 'added-t1' : inT2 ? 'added-t2' : '';
      const addSymbol = (inT1 || inT2) ? '✓' : '+';
      const showAddBtn = appState.filter === 'group' || appState.filter === 'all';
      const showPlayPill = appState.filter === 'solo' || appState.filter === 'fav';
      const countLabel = cat.id === 'mistakes'
        ? `${mistakesCount} ${lang === 'ar' ? 'بطاقة' : 'cartes'}`
        : `${store.getCategoryItems(cat.id, lang).length} ${lang === 'ar' ? 'تحدّي' : 'défis'}`;

      return `
        <article class="skill-card ${cat.cssClass} ${selClass}" data-cat-id="${cat.id}" role="button" tabindex="0">
          <div class="card-stage">
            <button type="button" class="card-corner-btn fav-btn ${isFav ? 'is-fav' : ''}" data-action="fav" data-cat="${cat.id}" aria-label="المفضلة">
              ${isFav ? '♥' : '♡'}
            </button>
            <button type="button" class="card-corner-btn info-btn" data-action="info" data-cat="${cat.id}" aria-label="معلومات">
              i
            </button>
            <img class="card-sticker" src="${cat.sticker}" alt="${esc(cat.title[lang])}" loading="lazy" />
            ${cat.id === 'mistakes' && mistakesCount > 0
              ? `<span class="card-meta-badge danger">${mistakesCount} ⚠</span>`
              : `<span class="card-meta-badge">${countLabel}</span>`}
            ${both
              ? `<span class="card-team-tag both">${lang === 'ar' ? 'الفريقين' : '2 éq.'}</span>`
              : inT1
                ? `<span class="card-team-tag t1">${lang === 'ar' ? 'ف1' : 'É1'}</span>`
                : inT2
                  ? `<span class="card-team-tag t2">${lang === 'ar' ? 'ف2' : 'É2'}</span>`
                  : ''}
          </div>
          <div class="card-footer">
            <div class="card-title-row">
              <div class="card-title-group">
                <div class="card-title">${esc(cat.title[lang])}</div>
                <div class="card-sub">${esc(cat.subtitle[lang])}</div>
              </div>
              ${showAddBtn && cat.id !== 'mistakes' ? `
                <button type="button" class="card-add-btn ${addClass}" data-action="queue" data-cat="${cat.id}" aria-label="إضافة للتحدي">${addSymbol}</button>
              ` : ''}
            </div>
            ${showPlayPill ? `
              <button type="button" class="card-play-pill" data-action="play-solo" data-cat="${cat.id}">
                ${t().playNow} ←
              </button>
            ` : ''}
          </div>
        </article>
      `;
    }).join('') : `
      <div class="empty-state">
        <div style="font-size:2.4rem;">💛</div>
        <h3>${t().filters.fav}</h3>
        <p>${t().emptyFav}</p>
      </div>
    `;

    els.main.innerHTML = `
      <section class="view-panel">
        <div class="hero-title-row">
          ${diamondSvg}
          <h1>${t().heroTitle}</h1>
          ${diamondSvg}
        </div>

        <div class="stats-strip">
          <span class="stat-chip">⭐ ${t().stars}: <strong>${s.stars}</strong></span>
          <span class="stat-chip">✅ ${t().mastered}: <strong>${s.masteredIds.length}</strong></span>
          <span class="stat-chip" id="mistakes-shortcut" style="cursor:pointer;">🔁 ${lang === 'ar' ? 'أخطائي' : 'Erreurs'}: <strong>${mistakesCount}</strong></span>
          <span class="offline-pill"><span class="offline-dot"></span> ${t().offlineReady}</span>
        </div>

        <div class="filter-bar-wrap">
          <div class="filter-pill-bar" role="tablist">
            <button type="button" class="filter-pill ${appState.filter === 'all' ? 'active' : ''}" data-filter="all">${t().filters.all}</button>
            <button type="button" class="filter-pill ${appState.filter === 'group' ? 'active' : ''}" data-filter="group">${t().filters.group}</button>
            <button type="button" class="filter-pill ${appState.filter === 'solo' ? 'active' : ''}" data-filter="solo">${t().filters.solo}</button>
            <button type="button" class="filter-pill ${appState.filter === 'fav' ? 'active' : ''}" data-filter="fav">♡ ${t().filters.fav}</button>
          </div>
        </div>

        <div class="cards-grid">${cardsHtml}</div>
      </section>
    `;

    // Wire filters
    els.main.querySelectorAll('[data-filter]').forEach(btn => {
      btn.onclick = () => {
        window.IqraAudio.playSfx('tap');
        appState.filter = btn.getAttribute('data-filter');
        renderHome();
      };
    });

    // Shortcut to mistakes review
    const msBtn = els.main.querySelector('#mistakes-shortcut');
    if (msBtn) msBtn.onclick = () => startSoloCategory('mistakes');

    // Card button delegation
    els.main.querySelectorAll('.skill-card').forEach(card => {
      const catId = card.getAttribute('data-cat-id');

      card.addEventListener('click', (e) => {
        const actionEl = e.target.closest('[data-action]');
        if (actionEl) {
          e.stopPropagation();
          const action = actionEl.getAttribute('data-action');
          if (action === 'fav') {
            const added = store.toggleFavorite(catId);
            window.IqraAudio.playSfx('fav');
            showToast(added
              ? (lang === 'ar' ? 'أُضيفت إلى المفضلة ♥' : 'Ajouté aux favoris ♥')
              : (lang === 'ar' ? 'أُزيلت من المفضلة' : 'Retiré des favoris'));
            renderHome();
            return;
          }
          if (action === 'info') {
            window.IqraAudio.playSfx('tap');
            openCategoryInfo(catId);
            return;
          }
          if (action === 'queue') {
            toggleTeamQueue(catId);
            return;
          }
          if (action === 'play-solo') {
            startSoloCategory(catId);
            return;
          }
        }
        // Tapping the card surface launches Solo play! (or toggles queue in strict group mode if wanted)
        if (appState.filter === 'group' && catId !== 'mistakes') {
          toggleTeamQueue(catId);
        } else {
          startSoloCategory(catId);
        }
      });
    });

    updateDock();
  }

  function toggleTeamQueue(catId) {
    const slot = appState.activeTeamSlot;
    const q = appState.teamQueues[slot];
    const target = store.state.teamTargetCount || 3;
    const idx = q.indexOf(catId);
    if (idx !== -1) {
      q.splice(idx, 1);
      window.IqraAudio.playSfx('tap');
    } else {
      if (q.length >= target) {
        // Switch automatically to other team if not full!
        const other = slot === 1 ? 2 : 1;
        if (appState.teamQueues[other].length < target && !appState.teamQueues[other].includes(catId)) {
          appState.activeTeamSlot = other;
          appState.teamQueues[other].push(catId);
          window.IqraAudio.playSfx('add');
          showToast(store.state.lang === 'ar'
            ? `أُضيفت تلقائياً إلى ${other === 1 ? store.state.team1Name : store.state.team2Name}`
            : `Ajoutée à l'équipe ${other}`);
        } else {
          showToast(store.state.lang === 'ar'
            ? `اكتمل عدد البطاقات (${target}/${target})! اضغط «ابدأ التحدي»`
            : `Limite atteinte (${target}/${target}) !`);
        }
      } else {
        q.push(catId);
        window.IqraAudio.playSfx('add');
        // Auto-flip to team 2 when team 1 finishes filling
        if (q.length === target && appState.teamQueues[slot === 1 ? 2 : 1].length < target) {
          appState.activeTeamSlot = slot === 1 ? 2 : 1;
        }
      }
    }
    renderHome();
  }

  function surpriseFillTeams(autoStartIfSolo = false) {
    const pool = window.IQRA_CATEGORIES.filter(c => c.id !== 'mistakes').map(c => c.id);
    if (autoStartIfSolo && appState.filter === 'solo') {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      window.IqraAudio.playSfx('add');
      startSoloCategory(pick);
      return;
    }
    const target = store.state.teamTargetCount || 3;
    const shuffled1 = window.IqraGameplay.shuffle(pool);
    const shuffled2 = window.IqraGameplay.shuffle(pool);
    appState.teamQueues[1] = shuffled1.slice(0, target);
    appState.teamQueues[2] = shuffled2.slice(0, target);
    window.IqraAudio.playSfx('add');
    showToast(store.state.lang === 'ar' ? 'تم اختيار تحديات عشوائية للفريقين 🎲' : 'Défis choisis au hasard 🎲');
    if (appState.view !== 'home') {
      appState.filter = 'group';
    }
    renderHome();
  }

  function openCategoryInfo(catId) {
    const cat = window.IQRA_CATEGORIES.find(c => c.id === catId);
    if (!cat) return;
    const lang = store.state.lang;
    openModal(`
      <img class="modal-sticker-head" src="${cat.sticker}" alt="${esc(cat.title[lang])}" />
      <h2 class="modal-title">${esc(cat.title[lang])}</h2>
      <p class="modal-desc">${esc(cat.description[lang])}</p>
      <div class="rule-box">
        <h4>${lang === 'ar' ? 'كيف نلعب هذه المهارة؟' : 'Comment jouer ?'}</h4>
        <ul>${cat.rules[lang].map(r => `<li>${esc(r)}</li>`).join('')}</ul>
      </div>
      <div class="form-row">
        <button type="button" class="next-cta-btn mint" id="modal-play-now">${t().playNow} ←</button>
        ${cat.id !== 'mistakes' ? `<button type="button" class="next-cta-btn" id="modal-add-team">+ ${lang === 'ar' ? 'للفريق' : 'Équipe'}</button>` : ''}
      </div>
    `);
    document.getElementById('modal-play-now').onclick = () => {
      closeModal();
      startSoloCategory(cat.id);
    };
    const addTeamBtn = document.getElementById('modal-add-team');
    if (addTeamBtn) {
      addTeamBtn.onclick = () => {
        closeModal();
        if (!appState.teamQueues[appState.activeTeamSlot].includes(cat.id)) {
          toggleTeamQueue(cat.id);
        }
      };
    }
  }

  function openHowToPlay() {
    const lang = store.state.lang;
    openModal(`
      <h2 class="modal-title">📖 ${t().navHow}</h2>
      <p class="modal-desc">${lang === 'ar'
        ? 'رحلة تعليمية ممتعة لتعلم القراءة من الصفر عبر البطاقات التفاعلية والتحديات الجماعية.'
        : 'Apprends à lire étape par étape grâce aux cartes ludiques et défis en équipe.'}</p>
      <div class="rule-box">
        <h4>${lang === 'ar' ? 'التسلسل البيداغوجي للمنهج' : 'Parcours progressif'}</h4>
        <ul>
          <li>1. ${lang === 'ar' ? 'الحروف والأصوات: حركات قصيرة، سكون، ومدود.' : 'Lettres et voyelles.'}</li>
          <li>2. ${lang === 'ar' ? 'بدون نقاط: تمييز الحروف المتشابهة.' : 'Lettres visuellement proches.'}</li>
          <li>3. ${lang === 'ar' ? 'حروف مبعثرة: بناء الكلمة بالترتيب.' : 'Reconstruire les mots.'}</li>
          <li>4. ${lang === 'ar' ? 'وش هالصوت؟: وعي صوتي بالاستماع.' : 'Écoute et reconnaissance.'}</li>
          <li>5. ${lang === 'ar' ? 'دمج المقاطع: قراءة متصلة مع تظليل.' : 'Fusion de syllabes.'}</li>
          <li>6. ${lang === 'ar' ? 'الدخيل: صائد الحرف المختلف.' : 'Chasse à l’intrus.'}</li>
          <li>7. ${lang === 'ar' ? 'الجمل والفقرات: قراءة سريعة وفهم.' : 'Phrases et compréhension.'}</li>
          <li>8. ${lang === 'ar' ? 'أخطائي: مراجعة ذكية تلقائية.' : 'Révision automatique.'}</li>
        </ul>
      </div>
      <div class="rule-box">
        <h4>${lang === 'ar' ? 'نصيحة للأهل والمعلمين' : 'Astuce'}</h4>
        <p>${lang === 'ar'
          ? 'يمكنكم إضافة كلمات صفّكم الخاصة وأسماء فرق التلاميذ وتصدير التقدم بصيغة JSON من «لوحة المعلم». التطبيق يعمل كاملاً بدون إنترنت!'
          : 'Ajoutez vos propres mots et équipes depuis l’Espace Prof. Fonctionne 100% hors ligne !'}</p>
      </div>
      <button type="button" class="next-cta-btn mint" id="how-ok-btn">${lang === 'ar' ? 'فهمت، لنبدأ!' : 'Compris !'}</button>
    `);
    document.getElementById('how-ok-btn').onclick = closeModal;
  }

  function openTeamSetupModal() {
    const s = store.state;
    const presets = (s.customTeamPresets || []).map(p =>
      `<button type="button" class="panel-tab" data-preset="${esc(p)}" style="font-size:0.74rem;padding:4px 9px;">${esc(p)}</button>`
    ).join('');

    openModal(`
      <h2 class="modal-title">🏆 ${t().setupTeams}</h2>
      <p class="modal-desc">${s.lang === 'ar' ? 'خصّص أسماء الفريقين وعدد البطاقات والمؤقت قبل بدء التحدي!' : 'Personnalise les équipes, le nombre de cartes et le chrono.'}</p>

      <div class="form-row">
        <div class="form-group">
          <label class="form-label" style="color:var(--coral);">${s.lang === 'ar' ? 'اسم الفريق الأول' : 'Équipe 1'}</label>
          <input class="form-input" id="setup-t1" value="${esc(s.team1Name)}" />
        </div>
        <div class="form-group">
          <label class="form-label" style="color:var(--sky);">${s.lang === 'ar' ? 'اسم الفريق الثاني' : 'Équipe 2'}</label>
          <input class="form-input" id="setup-t2" value="${esc(s.team2Name)}" />
        </div>
      </div>

      ${presets ? `<div style="margin-bottom:10px;display:flex;gap:5px;flex-wrap:wrap;">${presets}</div>` : ''}

      <div class="form-row">
        <div class="form-group">
          <label class="form-label">${s.lang === 'ar' ? 'بطاقات لكل فريق' : 'Cartes / équipe'}</label>
          <select class="form-select" id="setup-count">
            ${[2, 3, 4, 5, 6].map(n => `<option value="${n}" ${s.teamTargetCount === n ? 'selected' : ''}>${n}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">${s.lang === 'ar' ? 'مؤقت الإجابة' : 'Chrono'}</label>
          <select class="form-select" id="setup-timer">
            <option value="15" ${s.teamTimerSec === 15 ? 'selected' : ''}>15s</option>
            <option value="25" ${s.teamTimerSec === 25 ? 'selected' : ''}>25s</option>
            <option value="40" ${s.teamTimerSec === 40 ? 'selected' : ''}>40s</option>
            <option value="0" ${s.teamTimerSec === 0 ? 'selected' : ''}>${s.lang === 'ar' ? 'بدون مؤقت' : 'Sans chrono'}</option>
          </select>
        </div>
      </div>

      <button type="button" class="next-cta-btn mint" id="setup-save-start">🚀 ${t().startBattle}</button>
    `);

    let targetInput = document.getElementById('setup-t1');
    document.getElementById('setup-t1').addEventListener('focus', (e) => { targetInput = e.target; });
    document.getElementById('setup-t2').addEventListener('focus', (e) => { targetInput = e.target; });
    els.modalBody.querySelectorAll('[data-preset]').forEach(btn => {
      btn.onclick = () => { targetInput.value = btn.getAttribute('data-preset'); };
    });

    document.getElementById('setup-save-start').onclick = () => {
      s.team1Name = document.getElementById('setup-t1').value.trim() || t().team1Default;
      s.team2Name = document.getElementById('setup-t2').value.trim() || t().team2Default;
      s.teamTargetCount = Number(document.getElementById('setup-count').value) || 3;
      s.teamTimerSec = Number(document.getElementById('setup-timer').value);
      store.save();
      closeModal();

      if (appState.teamQueues[1].length === 0 || appState.teamQueues[2].length === 0) {
        surpriseFillTeams(false);
      }
      startTeamBattle();
    };
  }

  function startSoloCategory(catId) {
    const lang = store.state.lang;
    const rawItems = store.getCategoryItems(catId, lang);
    if (!rawItems.length) {
      showToast(catId === 'mistakes' ? t().emptyMistakes : 'لا توجد بطاقات متاحة حالياً');
      return;
    }
    const queue = window.IqraGameplay.shuffle(rawItems).map(it => ({ ...it, _catId: it._catId || catId }));
    appState.session = {
      mode: 'solo',
      catId,
      queue,
      index: 0,
      correctCount: 0,
      wrongCount: 0,
      answered: false,
      autoPlayedIds: [],
      builtIndices: [],
      scores: { 1: 0, 2: 0 },
      turn: 1,
      timerSec: 0,
    };
    enterPlayView();
  }

  function startTeamBattle() {
    const lang = store.state.lang;
    const q1Cats = appState.teamQueues[1];
    const q2Cats = appState.teamQueues[2];
    const maxLen = Math.max(q1Cats.length, q2Cats.length);
    const queue = [];

    for (let i = 0; i < maxLen; i++) {
      if (q1Cats[i]) {
        const pool = store.getCategoryItems(q1Cats[i], lang);
        if (pool.length) {
          const pick = pool[Math.floor(Math.random() * pool.length)];
          queue.push({ ...pick, _catId: q1Cats[i], _forTeam: 1 });
        }
      }
      if (q2Cats[i]) {
        const pool = store.getCategoryItems(q2Cats[i], lang);
        if (pool.length) {
          const pick = pool[Math.floor(Math.random() * pool.length)];
          queue.push({ ...pick, _catId: q2Cats[i], _forTeam: 2 });
        }
      }
    }

    if (!queue.length) {
      showToast(lang === 'ar' ? 'اختر بطاقة واحدة على الأقل لكل فريق!' : 'Choisis des cartes pour les équipes !');
      return;
    }

    appState.session = {
      mode: 'team',
      queue,
      index: 0,
      correctCount: 0,
      wrongCount: 0,
      answered: false,
      autoPlayedIds: [],
      builtIndices: [],
      scores: { 1: 0, 2: 0 },
      turn: 1,
      timerSec: store.state.teamTimerSec,
    };
    enterPlayView();
  }

  function enterPlayView() {
    appState.view = 'play';
    updateDock();
    window.IqraGameplay.prepareItem(appState.session);
    window.IqraGameplay.render(els.main, appState.session, {
      onExit: () => renderHome(),
      onToggleSound: () => {
        store.state.soundOn = !store.state.soundOn;
        store.save();
        applyThemeAndLang();
      },
      onStatsChanged: () => {},
      onSpawnMiniConfetti: () => spawnConfetti(12),
      onFinish: (sess) => showResultsModal(sess),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showResultsModal(sess) {
    const s = store.state;
    const isTeam = sess.mode === 'team';
    window.IqraAudio.playSfx('fanfare');
    spawnConfetti(45);

    let winnerName = s.lang === 'ar' ? 'بطل القراءة' : 'Champion';
    let summaryText = '';
    const badges = [];

    if (isTeam) {
      const s1 = sess.scores[1];
      const s2 = sess.scores[2];
      if (s1 > s2) winnerName = s.team1Name;
      else if (s2 > s1) winnerName = s.team2Name;
      else winnerName = s.lang === 'ar' ? 'تعادل رائع بين الفريقين!' : 'Égalité parfaite !';

      summaryText = `${s.team1Name}: ${s1} | ${s.team2Name}: ${s2}`;
      badges.push(s1 === s2 ? '🤝 روح رياضية عالية' : '👑 كأس الأبطال');
      badges.push('🎤 قارئ متميز');
    } else {
      const pct = Math.round((sess.correctCount / Math.max(1, sess.queue.length)) * 100);
      summaryText = `${sess.correctCount} / ${sess.queue.length} (${pct}%)`;
      if (pct === 100) badges.push('💎 إتقان كامل 100%');
      else if (pct >= 70) badges.push('🌟 نجم القراءة');
      else badges.push('💪 مثابر ويتطور');
    }

    store.addHistory({ summary: `${winnerName} — ${summaryText}`, mode: sess.mode });

    const today = new Date().toLocaleDateString(s.lang === 'ar' ? 'ar' : 'fr');

    openModal(`
      <div class="podium-wrap">
        <img class="podium-trophy" src="assets/stickers/trophy.svg" alt="Trophy" />
        <h2 class="modal-title">${esc(winnerName)}</h2>
        <p class="modal-desc" style="font-size:1.05rem;font-weight:900;color:var(--gold);">${esc(summaryText)}</p>

        <div class="badge-row">
          ${badges.map(b => `<span class="earn-badge">${esc(b)}</span>`).join('')}
        </div>

        <div class="certificate-box certificate-print-area">
          <div style="font-size:0.78rem;font-weight:800;color:#b53139;">✦ ${t().appName} ✦</div>
          <h2>${s.lang === 'ar' ? 'شهادة تقدير وتشجيع' : 'Certificat de Bravo'}</h2>
          <p class="cert-meta">${s.lang === 'ar' ? 'تُمنح بكل فخر إلى:' : 'Décerné avec fierté à :'}</p>
          <div class="cert-winner">${esc(winnerName)}</div>
          <p class="cert-meta">${s.lang === 'ar' ? 'لتميزه في تحديات القراءة والوعي الصوتي' : 'Pour son talent en lecture'}</p>
          <p class="cert-meta" style="margin-top:6px;">${esc(summaryText)} • ${esc(today)}</p>
        </div>

        <div class="form-row" style="margin-top:12px;">
          <button type="button" class="next-cta-btn" id="res-share-btn">📤 ${s.lang === 'ar' ? 'مشاركة النتيجة' : 'Partager'}</button>
          <button type="button" class="next-cta-btn secondary" id="res-print-btn">🖨 ${s.lang === 'ar' ? 'طباعة الشهادة' : 'Imprimer'}</button>
        </div>
        <button type="button" class="next-cta-btn mint" id="res-home-btn" style="margin-top:8px;">
          ${s.lang === 'ar' ? 'العودة للبطاقات' : 'Retour aux cartes'}
        </button>
      </div>
    `);

    document.getElementById('res-print-btn').onclick = () => window.print();
    document.getElementById('res-share-btn').onclick = async () => {
      const shareMsg = `🏆 ${t().appName}\n${winnerName}\n${summaryText}\n${badges.join(' • ')}`;
      if (navigator.share) {
        try {
          await navigator.share({ title: t().appName, text: shareMsg });
          return;
        } catch {}
      }
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareMsg);
        showToast(s.lang === 'ar' ? 'تم نسخ ملخص النتيجة للمشاركة ✓' : 'Résultat copié ✓');
      } else {
        showToast(shareMsg);
      }
    };
    document.getElementById('res-home-btn').onclick = () => {
      closeModal();
      renderHome();
    };
  }

  function openTeacherView() {
    window.IqraGameplay.stopTimer();
    window.IqraAudio.stopSpeech();
    appState.view = 'teacher';
    updateDock();
    document.querySelectorAll('.sub-nav-btn[data-nav]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-nav') === 'teacher');
    });
    window.IqraTeacher.render(els.main, {
      onExit: () => renderHome(),
      onToast: showToast,
      onDataImported: () => {
        applyThemeAndLang();
        renderHome();
      }
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* Bind Global Controls */
  document.getElementById('brand-home-trigger').onclick = () => renderHome();
  document.getElementById('btn-theme-toggle').onclick = () => {
    store.state.theme = store.state.theme === 'dark' ? 'light' : 'dark';
    store.save();
    window.IqraAudio.playSfx('tap');
    applyThemeAndLang();
  };
  document.getElementById('btn-sound-toggle').onclick = () => {
    store.state.soundOn = !store.state.soundOn;
    store.save();
    applyThemeAndLang();
    if (store.state.soundOn) window.IqraAudio.playSfx('tap');
  };
  document.getElementById('btn-lang-toggle').onclick = () => {
    store.state.lang = store.state.lang === 'ar' ? 'fr' : 'ar';
    store.save();
    window.IqraAudio.playSfx('tap');
    applyThemeAndLang();
    if (appState.view === 'home') renderHome();
    else if (appState.view === 'teacher') openTeacherView();
  };
  document.getElementById('btn-surprise-top').onclick = () => surpriseFillTeams(true);

  document.getElementById('nav-home').onclick = () => renderHome();
  document.getElementById('nav-how').onclick = () => {
    window.IqraAudio.playSfx('tap');
    openHowToPlay();
  };
  document.getElementById('nav-teacher').onclick = () => {
    window.IqraAudio.playSfx('tap');
    openTeacherView();
  };

  /* Bottom Team Dock Bindings */
  document.getElementById('dock-t1-btn').onclick = () => {
    appState.activeTeamSlot = 1;
    window.IqraAudio.playSfx('tap');
    updateDock();
  };
  document.getElementById('dock-t2-btn').onclick = () => {
    appState.activeTeamSlot = 2;
    window.IqraAudio.playSfx('tap');
    updateDock();
  };
  document.getElementById('dock-surprise-btn').onclick = () => surpriseFillTeams(false);
  document.getElementById('dock-reset-btn').onclick = () => {
    appState.teamQueues = { 1: [], 2: [] };
    appState.activeTeamSlot = 1;
    window.IqraAudio.playSfx('tap');
    showToast(store.state.lang === 'ar' ? 'تم تفريغ اختيارات الفريقين' : 'Sélections réinitialisées');
    renderHome();
  };
  document.getElementById('dock-start-btn').onclick = () => {
    const ready = appState.teamQueues[1].length > 0 && appState.teamQueues[2].length > 0;
    if (ready) startTeamBattle();
    else openTeamSetupModal();
  };

  /* Register Offline Service Worker */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  /* Boot */
  applyThemeAndLang();
  renderHome();
})();

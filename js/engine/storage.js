/* ==========================================================================
   اقرأ وتحدّى — Offline-First Storage Engine (LocalStorage + JSON Export/Import)
   Persists progress, stars, favorites, mistakes deck, custom teacher items,
   team names, theme, and language preference.
   ========================================================================== */

const STORAGE_KEY = 'iqra_w_tahadda_state_v1';

const DEFAULT_STATE = {
  theme: 'dark',           // Default dark plum theme (Image 1)
  lang: 'ar',              // 'ar' or 'fr'
  soundOn: true,
  favorites: ['letters', 'sound', 'blending'],
  stars: 0,
  masteredIds: [],
  mistakes: [],            // [{ id, catId, lang, count, lastAt }]
  history: [],             // Recent team/solo results
  team1Name: 'الفريق الأول',
  team2Name: 'الفريق الثاني',
  teamTargetCount: 3,      // Cards per team
  teamTimerSec: 25,
  customItems: {
    ar: { letters: [], dotless: [], scrambled: [], sound: [], blending: [], odd: [], sentences: [] },
    fr: { letters: [], dotless: [], scrambled: [], sound: [], blending: [], odd: [], sentences: [] }
  },
  customTeamPresets: ['أبطال الفجر', 'نجوم القراءة', 'صقور الضاد', 'ورود المعرفة']
};

window.IqraStore = {
  state: null,

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        this.state = JSON.parse(JSON.stringify(DEFAULT_STATE));
        return this.state;
      }
      const parsed = JSON.parse(raw);
      this.state = {
        ...JSON.parse(JSON.stringify(DEFAULT_STATE)),
        ...parsed,
        customItems: {
          ar: { ...DEFAULT_STATE.customItems.ar, ...(parsed.customItems?.ar || {}) },
          fr: { ...DEFAULT_STATE.customItems.fr, ...(parsed.customItems?.fr || {}) }
        }
      };
    } catch {
      this.state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
    return this.state;
  },

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (err) {
      console.warn('Storage quota reached:', err);
    }
  },

  toggleFavorite(catId) {
    const idx = this.state.favorites.indexOf(catId);
    if (idx === -1) this.state.favorites.push(catId);
    else this.state.favorites.splice(idx, 1);
    this.save();
    return idx === -1;
  },

  addStar(itemId) {
    this.state.stars += 1;
    if (itemId && !this.state.masteredIds.includes(itemId)) {
      this.state.masteredIds.push(itemId);
    }
    this.save();
  },

  recordMistake(itemId, catId, lang = 'ar') {
    if (!itemId || !catId) return;
    const existing = this.state.mistakes.find(m => m.id === itemId && m.lang === lang);
    if (existing) {
      existing.count += 1;
      existing.lastAt = Date.now();
    } else {
      this.state.mistakes.push({ id: itemId, catId, lang, count: 1, lastAt: Date.now() });
    }
    this.save();
  },

  resolveMistake(itemId, lang = 'ar') {
    this.state.mistakes = this.state.mistakes.filter(m => !(m.id === itemId && m.lang === lang));
    this.save();
  },

  getMistakeItems(lang = 'ar') {
    const items = [];
    for (const m of this.state.mistakes) {
      if (m.lang !== lang) continue;
      const pool = this.getCategoryItems(m.catId, lang);
      const found = pool.find(i => i.id === m.id);
      if (found) items.push({ ...found, _catId: m.catId, _mistakeCount: m.count });
    }
    return items;
  },

  getCategoryItems(catId, lang = 'ar') {
    if (catId === 'mistakes') return this.getMistakeItems(lang);
    const base = window.IQRA_ITEMS[lang]?.[catId] || [];
    const custom = this.state.customItems?.[lang]?.[catId] || [];
    return [...base, ...custom];
  },

  addCustomWord(lang, catId, itemObj) {
    if (!this.state.customItems[lang]) this.state.customItems[lang] = {};
    if (!this.state.customItems[lang][catId]) this.state.customItems[lang][catId] = [];
    this.state.customItems[lang][catId].push(itemObj);
    this.save();
  },

  removeCustomWord(lang, catId, id) {
    if (!this.state.customItems?.[lang]?.[catId]) return;
    this.state.customItems[lang][catId] = this.state.customItems[lang][catId].filter(i => i.id !== id);
    this.save();
  },

  addHistory(entry) {
    this.state.history.unshift({ ...entry, date: new Date().toISOString() });
    if (this.state.history.length > 20) this.state.history.pop();
    this.save();
  },

  exportJSON() {
    return JSON.stringify(this.state, null, 2);
  },

  importJSON(jsonStr) {
    const parsed = JSON.parse(jsonStr);
    if (!parsed || typeof parsed !== 'object') throw new Error('صيغة JSON غير صالحة');
    this.state = {
      ...JSON.parse(JSON.stringify(DEFAULT_STATE)),
      ...parsed,
      customItems: {
        ar: { ...DEFAULT_STATE.customItems.ar, ...(parsed.customItems?.ar || {}) },
        fr: { ...DEFAULT_STATE.customItems.fr, ...(parsed.customItems?.fr || {}) }
      }
    };
    this.save();
    return this.state;
  },

  resetProgress() {
    this.state.stars = 0;
    this.state.masteredIds = [];
    this.state.mistakes = [];
    this.state.history = [];
    this.save();
  }
};

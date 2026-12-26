/* ==========================================================================
   اقرأ وتحدّى — Teacher / Parent Dashboard View
   Add custom words/questions, manage team name presets, export/import JSON,
   and view recent progress/history — all offline!
   ========================================================================== */

window.IqraTeacher = {
  activeTab: 'words',

  esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  render(container, callbacks) {
    const store = window.IqraStore;
    const state = store.state;
    const lang = state.lang;

    const customList = [];
    Object.keys(state.customItems[lang] || {}).forEach(catId => {
      (state.customItems[lang][catId] || []).forEach(it => {
        customList.push({ ...it, catId });
      });
    });

    let tabBody = '';
    if (this.activeTab === 'words') {
      tabBody = `
        <div class="rule-box">
          <h4>➕ إضافة كلمة / سؤال مخصص (${lang === 'ar' ? 'العربية' : 'Français'})</h4>
          <div class="form-group">
            <label class="form-label">الفئة التعليمية</label>
            <select class="form-select" id="tc-cat">
              <option value="dotless">بدون نقاط</option>
              <option value="scrambled">حروف مبعثرة</option>
              <option value="sound">وش هالصوت؟</option>
              <option value="blending">دمج المقاطع</option>
              <option value="sentences">الجمل والفقرات</option>
            </select>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">الكلمة / الجملة الصحيحة</label>
              <input class="form-input" id="tc-word" placeholder="مثال: زَهْرَةٌ" />
            </div>
            <div class="form-group">
              <label class="form-label">التلميح (اختياري)</label>
              <input class="form-input" id="tc-hint" placeholder="تنمو في الحديقة 🌸" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">خيارات أخرى (مفصولة بفاصلة ،) أو مقاطع للدمج/الترتيب</label>
            <input class="form-input" id="tc-opts" placeholder="مثال: شَجَرَةٌ, نَجْمَةٌ, قَمَرٌ أو مقاطع: زَهْـ, رَ, ةٌ" />
          </div>
          <button type="button" class="next-cta-btn mint" id="tc-add-word-btn">حفظ البطاقة المخصصة ✓</button>
        </div>

        <h4 style="font-size:0.92rem;margin:10px 0 6px;color:var(--gold);">البطاقات المضافة (${customList.length})</h4>
        <div class="custom-list">
          ${customList.length ? customList.map(it => `
            <div class="custom-item-row">
              <div>
                <strong>${this.esc(it.fullWord || it.answer || it.sentence)}</strong>
                <span style="font-size:0.74rem;color:var(--text-muted);display:block;">${this.esc(it.catId)} — ${this.esc(it.hint || '')}</span>
              </div>
              <button type="button" class="danger-mini-btn" data-del-cat="${this.esc(it.catId)}" data-del-id="${this.esc(it.id)}">حذف</button>
            </div>
          `).join('') : '<div style="text-align:center;color:var(--text-muted);font-size:0.84rem;padding:12px;">لا توجد بطاقات مخصصة بعد. يمكنك إضافة كلمات صفك من الأعلى!</div>'}
        </div>
      `;
    } else if (this.activeTab === 'teams') {
      tabBody = `
        <div class="rule-box">
          <h4>👥 قوائم أسماء الفرق الجاهزة</h4>
          <div class="form-row">
            <input class="form-input" id="tc-preset-name" placeholder="مثال: نجوم الصف" />
            <button type="button" class="next-cta-btn" id="tc-add-preset-btn" style="height:44px;">إضافة اسم +</button>
          </div>
          <div class="custom-list">
            ${(state.customTeamPresets || []).map((name, i) => `
              <div class="custom-item-row">
                <strong>🏅 ${this.esc(name)}</strong>
                <button type="button" class="danger-mini-btn" data-del-preset="${i}">حذف</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (this.activeTab === 'data') {
      const jsonText = store.exportJSON();
      tabBody = `
        <div class="rule-box">
          <h4>📦 تصدير / استيراد البيانات (JSON)</h4>
          <p style="font-size:0.82rem;color:var(--text-secondary);margin-bottom:8px;">
            احتفظ بنسخة احتياطية من التقدم والبطاقات المخصصة وأسماء الفرق أو انقلها لهاتف آخر دون إنترنت.
          </p>
          <textarea class="form-textarea" id="tc-json-box">${this.esc(jsonText)}</textarea>
          <div class="form-row" style="margin-top:8px;">
            <button type="button" class="next-cta-btn" id="tc-download-json">⬇ تحميل ملف JSON</button>
            <button type="button" class="next-cta-btn mint" id="tc-import-json">⬆ استيراد JSON</button>
          </div>
        </div>

        <div class="rule-box">
          <h4>📊 سجل الجولات الأخيرة (${state.history.length})</h4>
          ${state.history.length ? state.history.slice(0, 8).map(h => `
            <div class="custom-item-row" style="margin-bottom:6px;">
              <div>
                <strong>${this.esc(h.summary)}</strong>
                <span style="display:block;font-size:0.72rem;color:var(--text-muted);">${new Date(h.date).toLocaleDateString('ar')}</span>
              </div>
            </div>
          `).join('') : '<div style="font-size:0.82rem;color:var(--text-muted);">لم تُسجّل جولات بعد.</div>'}
          <button type="button" class="next-cta-btn secondary" id="tc-reset-progress" style="margin-top:10px;color:#ff8f8f;">مسح التقدم والنجوم</button>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="view-panel">
        <div class="play-topbar">
          <button type="button" class="back-btn" id="tc-back-btn">→ رجوع للرئيسية</button>
          <span class="play-progress-pill">لوحة المعلم / ولي الأمر</span>
        </div>

        <div class="challenge-card">
          <div class="panel-tabs">
            <button type="button" class="panel-tab ${this.activeTab === 'words' ? 'active' : ''}" data-tab="words">📝 كلمات مخصصة</button>
            <button type="button" class="panel-tab ${this.activeTab === 'teams' ? 'active' : ''}" data-tab="teams">👥 الفرق</button>
            <button type="button" class="panel-tab ${this.activeTab === 'data' ? 'active' : ''}" data-tab="data">💾 JSON والسجل</button>
          </div>
          ${tabBody}
        </div>
      </div>
    `;

    container.querySelector('#tc-back-btn').onclick = () => callbacks.onExit();
    container.querySelectorAll('[data-tab]').forEach(b => {
      b.onclick = () => {
        window.IqraAudio.playSfx('tap');
        this.activeTab = b.getAttribute('data-tab');
        this.render(container, callbacks);
      };
    });

    // Add Custom Word
    const addWordBtn = container.querySelector('#tc-add-word-btn');
    if (addWordBtn) {
      addWordBtn.onclick = () => {
        const catId = container.querySelector('#tc-cat').value;
        const word = container.querySelector('#tc-word').value.trim();
        const hint = container.querySelector('#tc-hint').value.trim();
        const rawOpts = container.querySelector('#tc-opts').value.trim();
        if (!word) {
          callbacks.onToast('اكتب الكلمة أو الجملة أولاً!');
          return;
        }
        const parts = rawOpts ? rawOpts.split(/[,،]+/).map(s => s.trim()).filter(Boolean) : [];
        const id = `custom_${catId}_${Date.now()}`;
        let item = null;

        if (catId === 'dotless') {
          const opts = Array.from(new Set([word, ...parts])).slice(0, 4);
          while (opts.length < 4) opts.push(['بَيْت', 'قَمَر', 'شَمْس', 'جَمَل'][opts.length]);
          item = { id, type: 'dotless', prompt: 'أكمل النقاط الناقصة لقراءة الكلمة:', skeleton: word.replace(/[بتثجخزذشضظغفقني]/g, 'ـ'), fullWord: word, speakText: word, options: opts, answer: word, hint };
        } else if (catId === 'scrambled') {
          const tiles = parts.length >= 2 ? parts : Array.from(word.replace(/\s+/g, ''));
          item = { id, type: 'scrambled', prompt: 'رتّب البطاقات لتكوين الكلمة:', tiles, answerOrder: tiles, fullWord: word, speakText: word, hint };
        } else if (catId === 'sound') {
          const opts = Array.from(new Set([word, ...parts])).slice(0, 4);
          while (opts.length < 4) opts.push(['وَرْدٌ', 'نَهْرٌ', 'فِيلٌ', 'بَحْرٌ'][opts.length]);
          item = { id, type: 'sound', prompt: 'استمع جيداً واختر الكلمة المطابقة:', displayCue: '🎧 ؟؟', speakText: word, options: opts, answer: word, hint };
        } else if (catId === 'blending') {
          const syls = parts.length >= 2 ? parts : [word.slice(0, 2), word.slice(2)];
          item = { id, type: 'blending', prompt: 'ادمج المقاطع الصوتية واقرأ الكلمة:', syllables: syls, fullWord: word, speakText: word, options: [word, 'كِتَابٌ', 'قَلَمٌ', 'سَمَكٌ'].slice(0, 4), answer: word, hint };
        } else if (catId === 'sentences') {
          const opts = Array.from(new Set([parts[0] || word, ...parts.slice(1)])).slice(0, 4);
          while (opts.length < 4) opts.push(['الْحَدِيقَة', 'الْمَدْرَسَة', 'الْبَيْت', 'الْبَحْر'][opts.length]);
          item = { id, type: 'sentence', prompt: 'اقرأ الجملة ثم أجب:', sentence: word, speakText: word, question: hint || 'ما الفكرة الصحيحة في الجملة؟', options: opts, answer: opts[0], hint: '' };
        }

        store.addCustomWord(lang, catId, item);
        window.IqraAudio.playSfx('correct');
        callbacks.onToast('تمت إضافة البطاقة المخصصة بنجاح ✓');
        this.render(container, callbacks);
      };
    }

    // Delete Custom Word
    container.querySelectorAll('[data-del-id]').forEach(btn => {
      btn.onclick = () => {
        store.removeCustomWord(lang, btn.getAttribute('data-del-cat'), btn.getAttribute('data-del-id'));
        this.render(container, callbacks);
      };
    });

    // Team presets
    const addPresetBtn = container.querySelector('#tc-add-preset-btn');
    if (addPresetBtn) {
      addPresetBtn.onclick = () => {
        const val = container.querySelector('#tc-preset-name').value.trim();
        if (!val) return;
        state.customTeamPresets.push(val);
        store.save();
        callbacks.onToast('تمت إضافة اسم الفريق ✓');
        this.render(container, callbacks);
      };
    }
    container.querySelectorAll('[data-del-preset]').forEach(btn => {
      btn.onclick = () => {
        state.customTeamPresets.splice(Number(btn.getAttribute('data-del-preset')), 1);
        store.save();
        this.render(container, callbacks);
      };
    });

    // Export JSON file download
    const dlBtn = container.querySelector('#tc-download-json');
    if (dlBtn) {
      dlBtn.onclick = () => {
        const blob = new Blob([store.exportJSON()], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'iqra-w-tahadda-backup.json';
        a.click();
        URL.revokeObjectURL(url);
        callbacks.onToast('تم تنزيل نسخة JSON الاحتياطية');
      };
    }

    // Import JSON
    const impBtn = container.querySelector('#tc-import-json');
    if (impBtn) {
      impBtn.onclick = () => {
        try {
          store.importJSON(container.querySelector('#tc-json-box').value);
          callbacks.onToast('تم استيراد البيانات بنجاح ✓');
          callbacks.onDataImported();
        } catch (err) {
          callbacks.onToast('خطأ في صيغة JSON: ' + err.message);
        }
      };
    }

    const resetBtn = container.querySelector('#tc-reset-progress');
    if (resetBtn) {
      resetBtn.onclick = () => {
        store.resetProgress();
        callbacks.onToast('تم مسح النجوم وسجل الأخطاء');
        this.render(container, callbacks);
      };
    }
  }
};

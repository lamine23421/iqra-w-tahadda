/* ==========================================================================
   اقرأ وتحدّى — Interactive Gameplay Renderer (Solo & Team Battle Arena)
   Handles all 8 reading skill mechanics with slow audio, syllable/word
   highlighting, scramble tile builder, timer ring, and smart review tracking.
   ========================================================================== */

window.IqraGameplay = {
  timerId: null,

  stopTimer() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  },

  esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  render(container, session, callbacks) {
    this.stopTimer();
    const state = window.IqraStore.state;
    const t = window.IQRA_I18N[state.lang];
    const item = session.queue[session.index];
    const cat = window.IQRA_CATEGORIES.find(c => c.id === item._catId) || window.IQRA_CATEGORIES[0];
    const total = session.queue.length;
    const pct = Math.round(((session.index) / total) * 100);
    const isTeam = session.mode === 'team';
    const curTeam = session.turn === 1 ? state.team1Name : state.team2Name;

    let teamHeaderHtml = '';
    if (isTeam) {
      teamHeaderHtml = `
        <div class="team-turn-bar">
          <div class="score-pill t1 ${session.turn === 1 ? 'active-turn' : ''}">
            <span class="dock-team-name">${this.esc(state.team1Name)}</span>
            <span class="score-num">${session.scores[1]}</span>
          </div>
          <div class="timer-ring" id="arena-timer">${session.timerSec > 0 ? session.timerSec : '∞'}</div>
          <div class="score-pill t2 ${session.turn === 2 ? 'active-turn' : ''}">
            <span class="dock-team-name">${this.esc(state.team2Name)}</span>
            <span class="score-num">${session.scores[2]}</span>
          </div>
        </div>
        <div style="text-align:center;margin-bottom:10px;font-size:0.86rem;font-weight:900;color:${session.turn === 1 ? 'var(--coral)' : 'var(--sky)'};">
          🎯 ${state.lang === 'ar' ? `دور: ${this.esc(curTeam)}` : `Tour : ${this.esc(curTeam)}`}
        </div>
      `;
    }

    // Build category-specific interactive stage
    let stageHtml = '';
    let interactionHtml = '';

    if (item.type === 'letter') {
      const variantsHtml = (item.variants || []).map(v => `
        <button type="button" class="vowel-chip" data-speak="${this.esc(v.text)}">
          ${this.esc(v.text)}
          <span>${this.esc(v.label)}</span>
        </button>
      `).join('');

      stageHtml = `
        <div class="reading-stage">
          <div class="big-arabic">${this.esc(item.letter)}</div>
          <div style="font-size:0.88rem;font-weight:800;color:var(--gold);margin-bottom:4px;">
            ${this.esc(item.letterName || '')} — ${this.esc(item.targetLabel || '')}
          </div>
          <div class="vowel-chips">${variantsHtml}</div>
        </div>
      `;

      const opts = session.shuffledOpts;
      interactionHtml = `
        <div class="options-grid">
          ${opts.map(o => `<button type="button" class="option-btn" data-opt="${this.esc(o)}">${this.esc(o)}</button>`).join('')}
        </div>
      `;
    } else if (item.type === 'dotless') {
      stageHtml = `
        <div class="reading-stage">
          <div class="big-arabic dotless-missing" id="dotless-display">${this.esc(item.skeleton)}</div>
          <div style="font-size:0.84rem;color:var(--text-secondary);font-weight:700;margin-top:6px;">
            ${state.lang === 'ar' ? 'أين النقاط الناقصة؟ 🤔' : 'Complète la lettre manquante 🤔'}
          </div>
        </div>
      `;
      interactionHtml = `
        <div class="options-grid">
          ${session.shuffledOpts.map(o => `<button type="button" class="option-btn" data-opt="${this.esc(o)}">${this.esc(o)}</button>`).join('')}
        </div>
      `;
    } else if (item.type === 'scrambled') {
      const slots = session.builtIndices.map((poolIdx, pos) => {
        const val = session.shuffledTiles[poolIdx];
        return `<button type="button" class="tile-btn in-slot" data-slot-pos="${pos}">${this.esc(val)}</button>`;
      }).join('');
      const poolHtml = session.shuffledTiles.map((val, i) => {
        const used = session.builtIndices.includes(i);
        return `<button type="button" class="tile-btn" data-pool-idx="${i}" ${used ? 'disabled' : ''}>${this.esc(val)}</button>`;
      }).join('');

      stageHtml = `
        <div class="reading-stage">
          <div class="builder-slots" id="builder-slots">
            ${slots || `<span style="color:var(--text-muted);font-weight:700;font-size:0.9rem;">${state.lang === 'ar' ? 'اضغط الحروف بالترتيب لتكوين الكلمة هنا' : 'Touche les tuiles dans l’ordre ici'}</span>`}
          </div>
          <div class="builder-pool" id="builder-pool">${poolHtml}</div>
          <div style="display:flex;justify-content:center;gap:8px;">
            <button type="button" class="back-btn" id="clear-tiles-btn">↺ ${state.lang === 'ar' ? 'إعادة الترتيب' : 'Réinitialiser'}</button>
            <button type="button" class="audio-btn primary" id="check-scramble-btn" ${session.builtIndices.length !== item.answerOrder.length ? 'disabled style="opacity:0.45;"' : ''}>
              ✓ ${state.lang === 'ar' ? 'تحقق' : 'Vérifier'}
            </button>
          </div>
        </div>
      `;
    } else if (item.type === 'sound') {
      stageHtml = `
        <div class="reading-stage">
          <div class="big-arabic" style="font-size:3rem;">${this.esc(item.displayCue || '🎧 ؟؟')}</div>
          <div style="font-size:0.86rem;font-weight:700;color:var(--text-secondary);margin-top:6px;">
            ${state.lang === 'ar' ? 'اضغط «اسمع النطق» واختر الكلمة المطابقة' : 'Appuie sur Écouter puis choisis le mot'}
          </div>
        </div>
      `;
      interactionHtml = `
        <div class="options-grid">
          ${session.shuffledOpts.map(o => `<button type="button" class="option-btn" data-opt="${this.esc(o)}">${this.esc(o)}</button>`).join('')}
        </div>
      `;
    } else if (item.type === 'blending') {
      const syls = item.syllables.map((s, idx) => `
        <button type="button" class="syl-chip" data-syl-idx="${idx}" data-speak="${this.esc(s.replace(/ـ/g, ''))}">${this.esc(s)}</button>
        ${idx < item.syllables.length - 1 ? '<span class="syl-plus">+</span>' : ''}
      `).join('');
      stageHtml = `
        <div class="reading-stage">
          <div class="syllable-row" id="syllable-row">${syls}</div>
          <div style="font-size:0.8rem;color:var(--text-muted);font-weight:700;margin-top:6px;">
            ${state.lang === 'ar' ? 'اضغط على أي مقطع لسماعه منفرداً' : 'Touche une syllabe pour l’écouter'}
          </div>
        </div>
      `;
      interactionHtml = `
        <div class="options-grid">
          ${session.shuffledOpts.map(o => `<button type="button" class="option-btn" data-opt="${this.esc(o)}">${this.esc(o)}</button>`).join('')}
        </div>
      `;
    } else if (item.type === 'odd') {
      stageHtml = `
        <div class="reading-stage">
          <div style="display:inline-flex;align-items:center;gap:6px;padding:8px 18px;border-radius:999px;background:var(--gold);color:var(--gold-ink);border:2.5px solid #2b181d;font-weight:900;font-size:1.05rem;">
            🔍 ${this.esc(item.targetBadge || 'الدخيل')}
          </div>
        </div>
      `;
      interactionHtml = `
        <div class="options-grid">
          ${session.shuffledOpts.map(o => `<button type="button" class="option-btn" data-opt="${this.esc(o)}">${this.esc(o)}</button>`).join('')}
        </div>
      `;
    } else if (item.type === 'sentence') {
      const words = item.sentence.split(/\s+/);
      stageHtml = `
        <div class="reading-stage">
          <div class="big-arabic is-sentence" id="sentence-words">
            ${words.map((w, i) => `<span class="word-sentence-word" data-word-idx="${i}">${this.esc(w)}</span>`).join(' ')}
          </div>
          <div style="margin-top:12px;padding-top:10px;border-top:1.5px dashed var(--border-main);font-size:1rem;font-weight:900;color:var(--gold);">
            ❓ ${this.esc(item.question)}
          </div>
        </div>
      `;
      interactionHtml = `
        <div class="options-grid">
          ${session.shuffledOpts.map(o => `<button type="button" class="option-btn ui-font" data-opt="${this.esc(o)}">${this.esc(o)}</button>`).join('')}
        </div>
      `;
    }

    container.innerHTML = `
      <div class="view-panel">
        <div class="play-topbar">
          <button type="button" class="back-btn" id="play-back-btn">→ ${t.back}</button>
          <span class="play-progress-pill">${session.index + 1} / ${total}</span>
          <button type="button" class="back-btn" id="play-sound-toggle">${state.soundOn ? '🔊' : '🔇'}</button>
        </div>

        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>

        ${teamHeaderHtml}

        <div class="challenge-card">
          <div class="challenge-card-header">
            <span class="challenge-cat-badge">
              <img src="${cat.sticker}" alt="" style="width:20px;height:20px;object-fit:contain;" />
              ${this.esc(cat.title[state.lang])}
            </span>
            ${item._mistakeCount ? `<span class="card-meta-badge danger" style="position:static;">مراجعة ×${item._mistakeCount}</span>` : ''}
          </div>

          <p class="prompt-text">${this.esc(item.prompt)}</p>

          ${stageHtml}

          <div class="audio-controls">
            <button type="button" class="audio-btn primary" id="btn-listen">🔊 ${t.listen}</button>
            <button type="button" class="audio-btn slow" id="btn-listen-slow">${t.listenSlow}</button>
            ${item.hint ? `<button type="button" class="audio-btn hint" id="btn-hint">💡 ${t.hint}</button>` : ''}
          </div>

          <div id="hint-box" style="display:none;text-align:center;margin-bottom:12px;padding:8px 12px;border-radius:12px;background:rgba(201,181,248,0.16);border:1.5px solid var(--lavender);font-size:0.86rem;font-weight:700;">
            💡 ${this.esc(item.hint || '')}
          </div>

          ${interactionHtml}

          <div id="feedback-area"></div>
        </div>
      </div>
    `;

    // Wire Back & Sound Toggle
    container.querySelector('#play-back-btn').onclick = () => {
      this.stopTimer();
      window.IqraAudio.stopSpeech();
      callbacks.onExit();
    };
    container.querySelector('#play-sound-toggle').onclick = () => {
      callbacks.onToggleSound();
      container.querySelector('#play-sound-toggle').textContent = window.IqraStore.state.soundOn ? '🔊' : '🔇';
    };

    // Audio playback handlers (with highlight animations for blending & sentences!)
    const playCurrentAudio = (slow = false) => {
      if (item.type === 'blending') {
        const chips = container.querySelectorAll('.syl-chip');
        window.IqraAudio.speakSequence(item.syllables, {
          slow,
          lang: state.lang,
          onStep: (idx) => {
            chips.forEach((c, ci) => c.classList.toggle('active-syl', ci === idx));
          },
          onDone: () => {
            setTimeout(() => {
              window.IqraAudio.speak(item.fullWord, { audioPath: item.audio, slow, lang: state.lang });
            }, 180);
          }
        });
      } else if (item.type === 'sentence') {
        const words = item.sentence.split(/\s+/);
        const spans = container.querySelectorAll('.word-sentence-word');
        window.IqraAudio.speakSequence(words, {
          slow,
          lang: state.lang,
          onStep: (idx) => {
            spans.forEach((s, si) => s.classList.toggle('active-word', si === idx));
          }
        });
      } else {
        window.IqraAudio.speak(item.speakText || item.fullWord || item.answer, {
          audioPath: item.audio,
          slow,
          lang: state.lang
        });
      }
    };

    container.querySelector('#btn-listen').onclick = () => {
      window.IqraAudio.playSfx('tap');
      playCurrentAudio(false);
    };
    container.querySelector('#btn-listen-slow').onclick = () => {
      window.IqraAudio.playSfx('tap');
      playCurrentAudio(true);
    };

    const hintBtn = container.querySelector('#btn-hint');
    if (hintBtn) {
      hintBtn.onclick = () => {
        window.IqraAudio.playSfx('tap');
        const box = container.querySelector('#hint-box');
        box.style.display = box.style.display === 'none' ? 'block' : 'none';
      };
    }

    // Vowel/syllable individual tap-to-speak
    container.querySelectorAll('[data-speak]').forEach(el => {
      el.onclick = () => {
        container.querySelectorAll('.vowel-chip').forEach(c => c.classList.remove('active'));
        if (el.classList.contains('vowel-chip')) el.classList.add('active');
        window.IqraAudio.playSfx('tap');
        window.IqraAudio.speak(el.getAttribute('data-speak'), { lang: state.lang, slow: true });
      };
    });

    // Resolve Answer Logic
    const showFeedback = (isCorrect, extraText = '') => {
      if (session.answered) return;
      session.answered = true;
      this.stopTimer();

      if (isCorrect) {
        window.IqraAudio.playSfx('correct');
        window.IqraStore.addStar(item.id);
        if (item._catId) window.IqraStore.resolveMistake(item.id, state.lang);
        session.correctCount += 1;
        if (isTeam) session.scores[session.turn] += 1;
        callbacks.onSpawnMiniConfetti();
        if (item.type === 'dotless') {
          const disp = container.querySelector('#dotless-display');
          if (disp) {
            disp.textContent = item.fullWord;
            disp.classList.remove('dotless-missing');
          }
          window.IqraAudio.speak(item.fullWord, { audioPath: item.audio, lang: state.lang });
        }
      } else {
        window.IqraAudio.playSfx('wrong');
        window.IqraStore.recordMistake(item.id, item._catId || cat.id, state.lang);
        session.wrongCount += 1;
      }

      const isLast = session.index >= total - 1;
      const fb = container.querySelector('#feedback-area');
      const explain = extraText || item.explain || (item.fullWord && isCorrect ? `الكلمة: ${item.fullWord}` : '');
      fb.innerHTML = `
        <div class="feedback-banner ${isCorrect ? 'ok' : 'bad'}">
          <div>${isCorrect ? t.correctMsg : t.wrongMsg}</div>
          ${!isCorrect && item.answer ? `<div style="font-size:0.9rem;">${state.lang === 'ar' ? 'الإجابة الصحيحة:' : 'Réponse :'} <strong>${this.esc(item.answer)}</strong></div>` : ''}
          ${explain ? `<div style="font-size:0.84rem;color:var(--text-secondary);">${this.esc(explain)}</div>` : ''}
          <button type="button" class="next-cta-btn ${isCorrect ? 'mint' : ''}" id="next-q-btn">
            ${isLast ? t.finish : t.next}
          </button>
        </div>
      `;
      fb.querySelector('#next-q-btn').onclick = () => {
        window.IqraAudio.playSfx('tap');
        window.IqraAudio.stopSpeech();
        if (isLast) {
          callbacks.onFinish(session);
        } else {
          session.index += 1;
          if (isTeam) session.turn = session.turn === 1 ? 2 : 1;
          session.answered = false;
          session.builtIndices = [];
          this.prepareItem(session);
          this.render(container, session, callbacks);
        }
      };
      callbacks.onStatsChanged();
    };

    // Multiple Choice Buttons
    container.querySelectorAll('.option-btn').forEach(btn => {
      btn.onclick = () => {
        if (session.answered) return;
        const chosen = btn.getAttribute('data-opt');
        const ok = chosen === item.answer;
        btn.classList.add(ok ? 'is-correct' : 'is-wrong');
        if (!ok) {
          container.querySelectorAll('.option-btn').forEach(b => {
            if (b.getAttribute('data-opt') === item.answer) b.classList.add('is-correct');
          });
        }
        showFeedback(ok);
      };
    });

    // Scramble Tile Builder handlers
    if (item.type === 'scrambled') {
      container.querySelectorAll('[data-pool-idx]').forEach(btn => {
        btn.onclick = () => {
          if (session.answered) return;
          const idx = Number(btn.getAttribute('data-pool-idx'));
          if (session.builtIndices.includes(idx)) return;
          window.IqraAudio.playSfx('tap');
          session.builtIndices.push(idx);
          window.IqraAudio.speak(session.shuffledTiles[idx].replace(/ـ/g, ''), { lang: state.lang, slow: true });
          this.render(container, session, callbacks);
        };
      });
      container.querySelectorAll('[data-slot-pos]').forEach(btn => {
        btn.onclick = () => {
          if (session.answered) return;
          const pos = Number(btn.getAttribute('data-slot-pos'));
          window.IqraAudio.playSfx('tap');
          session.builtIndices.splice(pos, 1);
          this.render(container, session, callbacks);
        };
      });
      const clearBtn = container.querySelector('#clear-tiles-btn');
      if (clearBtn) {
        clearBtn.onclick = () => {
          if (session.answered) return;
          session.builtIndices = [];
          this.render(container, session, callbacks);
        };
      }
      const checkBtn = container.querySelector('#check-scramble-btn');
      if (checkBtn) {
        checkBtn.onclick = () => {
          if (session.answered || session.builtIndices.length !== item.answerOrder.length) return;
          const attempt = session.builtIndices.map(i => session.shuffledTiles[i]);
          const ok = attempt.join('|') === item.answerOrder.join('|');
          if (ok) {
            window.IqraAudio.speak(item.fullWord, { audioPath: item.audio, lang: state.lang });
          }
          showFeedback(ok, `الكلمة الصحيحة: ${item.fullWord}`);
        };
      }
    }

    // Countdown timer for Team Battle mode
    if (isTeam && session.timerSec > 0 && !session.answered) {
      let left = session.timerSec;
      const ring = container.querySelector('#arena-timer');
      this.timerId = setInterval(() => {
        if (session.answered) {
          this.stopTimer();
          return;
        }
        left -= 1;
        if (ring) {
          ring.textContent = left;
          ring.classList.toggle('urgent', left <= 6);
        }
        if (left <= 5 && left > 0) window.IqraAudio.playSfx('tick');
        if (left <= 0) {
          this.stopTimer();
          showFeedback(false, state.lang === 'ar' ? 'انتهى الوقت! ⏰' : 'Temps écoulé ! ⏰');
        }
      }, 1000);
    }

    // Auto-play audio for "What is this sound?" questions
    if (item.type === 'sound' && !session.answered && !session.autoPlayedIds.includes(item.id)) {
      session.autoPlayedIds.push(item.id);
      setTimeout(() => playCurrentAudio(false), 260);
    }
  },

  prepareItem(session) {
    const item = session.queue[session.index];
    if (!item) return;
    if (item.options) session.shuffledOpts = this.shuffle(item.options);
    if (item.tiles) session.shuffledTiles = this.shuffle(item.tiles);
    session.builtIndices = [];
  }
};

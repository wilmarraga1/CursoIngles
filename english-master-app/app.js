// LinguaPulse — Lógica Principal del Aplicativo de Inglés
(function () {
  const STORAGE_KEY = "linguapulse_state_v1";

  const defaultState = {
    completedDays: [],
    currentDay: 1,
    xp: 0,
    streak: 1,
    lastActiveDate: new Date().toISOString().slice(0, 10),
    favorites: [],
    customWords: [],
    favoriteSongs: [],
    customSongs: [],
    customVideos: [],
    videoProgress: {}, // { videoId: { steps: [bool,bool,bool,bool], notes: [{en, es}], completed: bool } }
    srsData: {} // { wordKey: { level: 0..4, nextReview: timestamp } }
  };

  const DEFAULT_VIDEOS = [
    {
      id: "vid_fb_1",
      title: "Video-Lección de Inglés (Facebook)",
      platform: "Facebook",
      url: "https://www.facebook.com/share/v/1LAC6t3W8d/",
      goal: "Seguir el orden exacto del video aplicando escucha activa, repetición en voz alta (shadowing) y captura de frases clave en tu diccionario."
    }
  ];

  let state = loadState();
  let selectedCourseDay = state.currentDay;
  let selectedTrainingDay = state.currentDay;
  let currentTrainingMode = "flashcards";
  let onlyFavsFilter = false;
  let selectedSongId = "s1";
  let selectedVideoId = "vid_fb_1";
  let selectedDecadeFilter = "all";
  let subtitleMode = "es"; // 'es' (default), 'en', 'dual'

  // Build unified dictionary (Base + Course Vocab + Custom Words)
  function getAllDictionaryWords() {
    const map = new Map();

    // 1. Base dictionary
    (window.DICTIONARY_BASE || []).forEach((w) => {
      map.set(w.en.toLowerCase(), { ...w });
    });

    // 2. Course vocab
    (window.COURSE_DATA || []).forEach((lesson) => {
      lesson.vocab.forEach((v, idx) => {
        const key = v.en.toLowerCase();
        if (!map.has(key)) {
          map.set(key, {
            id: `c_${lesson.day}_${idx}`,
            en: v.en,
            ipa: "",
            pron: v.pron,
            es: v.es,
            cat: `Día ${lesson.day}: ${lesson.moduleName.split(":")[1]?.trim() || "Curso"}`,
            pos: "Vocabulario del curso",
            level: lesson.level,
            exEn: v.exEn,
            exEs: v.exEs
          });
        }
      });
    });

    // 3. Custom user words
    state.customWords.forEach((w) => {
      map.set(w.en.toLowerCase(), { ...w, isCustom: true });
    });

    return Array.from(map.values());
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      const merged = { ...defaultState, ...parsed };
      // Update daily streak
      const today = new Date().toISOString().slice(0, 10);
      if (merged.lastActiveDate !== today) {
        const last = new Date(merged.lastActiveDate);
        const now = new Date(today);
        const diffDays = Math.round((now - last) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          merged.streak += 1;
        } else if (diffDays > 1) {
          merged.streak = 1;
        }
        merged.lastActiveDate = today;
      }
      return merged;
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateSidebarStats();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  // ==================== WEB SPEECH API (AUDIO NATIVO) ====================
  function speak(text) {
    if (!("speechSynthesis" in window)) {
      showToast("Tu navegador no soporta síntesis de voz.");
      return;
    }
    window.speechSynthesis.cancel();
    // Clean slashes or parenthetical notes for cleaner speech
    const cleanText = text.replace(/\(.*?\)/g, "").replace(/\//g, ", ").trim();
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = "en-US";
    const rateEl = document.getElementById("speech-rate");
    utter.rate = rateEl ? parseFloat(rateEl.value) : 1.0;

    const voices = window.speechSynthesis.getVoices();
    const enVoice =
      voices.find((v) => v.lang === "en-US" && v.name.includes("Google")) ||
      voices.find((v) => v.lang === "en-US") ||
      voices.find((v) => v.lang.startsWith("en"));
    if (enVoice) utter.voice = enVoice;

    window.speechSynthesis.speak(utter);
  }

  window.lpSpeak = speak;

  // ==================== NAVIGATION ====================
  const viewTitles = {
    dashboard: "Inicio y Plan Diario",
    course: "Curso Completo (30 Días)",
    training: "Entrenamiento Diario",
    dictionary: "Diccionario Interactivo",
    music: "Música en Inglés (80s & 90s)",
    videos: "Video-Lecciones (Aprendizaje Activo)",
    methodology: "Metodología del Curso"
  };

  function switchView(viewName) {
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.querySelectorAll(".nav-item").forEach((b) => b.classList.remove("active"));

    const targetView = document.getElementById(`view-${viewName}`);
    const targetNav = document.querySelector(`.nav-item[data-view="${viewName}"]`);
    if (targetView) targetView.classList.add("active");
    if (targetNav) targetNav.classList.add("active");

    document.getElementById("topbar-title").textContent = viewTitles[viewName] || "LinguaPulse";
    document.getElementById("sidebar").classList.remove("open");

    if (viewName === "dashboard") renderDashboard();
    if (viewName === "course") renderCourseView();
    if (viewName === "training") renderTrainingView();
    if (viewName === "dictionary") renderDictionary();
    if (viewName === "music") renderMusicView();
    if (viewName === "videos") renderVideosView();
  }

  function updateSidebarStats() {
    const pct = Math.round((state.completedDays.length / window.COURSE_DATA.length) * 100);
    document.getElementById("sidebar-streak").textContent =
      state.streak === 1 ? "1 día" : `${state.streak} días`;
    document.getElementById("sidebar-xp").textContent = `${state.xp} XP`;
    document.getElementById("sidebar-progress-pct").textContent = `${pct}%`;
    document.getElementById("sidebar-progress-fill").style.width = `${pct}%`;
  }

  function markDayComplete(dayNum) {
    if (!state.completedDays.includes(dayNum)) {
      state.completedDays.push(dayNum);
      state.completedDays.sort((a, b) => a - b);
      state.xp += 50;
      if (dayNum === state.currentDay && dayNum < window.COURSE_DATA.length) {
        state.currentDay = dayNum + 1;
      }
      saveState();
      showToast(`🎉 ¡Día ${dayNum} completado! +50 XP`);
    } else {
      showToast(`✅ El Día ${dayNum} ya está completado.`);
    }
  }

  // ==================== VIEW 1: DASHBOARD ====================
  function renderDashboard() {
    const todayLesson =
      window.COURSE_DATA.find((l) => l.day === state.currentDay) || window.COURSE_DATA[0];

    document.getElementById("hero-day-badge").textContent =
      `DÍA ${todayLesson.day} DE ${window.COURSE_DATA.length} • ${todayLesson.moduleName.toUpperCase()}`;
    document.getElementById("hero-lesson-title").textContent = todayLesson.title;
    document.getElementById("hero-lesson-desc").textContent = todayLesson.objective;

    document.getElementById("btn-start-today-lesson").onclick = () => {
      selectedCourseDay = todayLesson.day;
      switchView("course");
    };
    document.getElementById("btn-start-today-training").onclick = () => {
      selectedTrainingDay = todayLesson.day;
      switchView("training");
    };

    // Metrics
    document.getElementById("dash-completed-days").textContent =
      `${state.completedDays.length} / ${window.COURSE_DATA.length}`;
    const now = Date.now();
    const srsDue = Object.values(state.srsData).filter((s) => s.nextReview <= now).length;
    document.getElementById("dash-srs-due").textContent = srsDue;
    document.getElementById("dash-fav-words").textContent = state.favorites.length;

    let levelLabel = "A0 → A1";
    if (state.completedDays.length >= 24) levelLabel = "A2 Inicial";
    else if (state.completedDays.length >= 12) levelLabel = "A1 Intermedio";
    else if (state.completedDays.length >= 6) levelLabel = "A1 Básico";
    document.getElementById("dash-level").textContent = levelLabel;

    // Word of the Day (deterministic by day of year)
    const allWords = window.DICTIONARY_BASE;
    const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % allWords.length;
    const wotd = allWords[dayIndex];
    document.getElementById("btn-wotd-audio").onclick = () => speak(wotd.en);
    document.getElementById("wotd-container").innerHTML = `
      <div class="wotd-word">${escapeHtml(wotd.en)}</div>
      <div class="wotd-pron">${escapeHtml(wotd.ipa)} • "${escapeHtml(wotd.pron)}"</div>
      <div class="wotd-es">${escapeHtml(wotd.es)}</div>
      <div class="wotd-ex">
        <div><strong>${escapeHtml(wotd.exEn)}</strong></div>
        <div class="muted">${escapeHtml(wotd.exEs)}</div>
      </div>
    `;

    // 30-Day Calendar
    const cal = document.getElementById("dashboard-calendar");
    cal.innerHTML = window.COURSE_DATA.map((l) => {
      const isDone = state.completedDays.includes(l.day);
      const isCurr = l.day === state.currentDay;
      const cls = isDone ? "completed" : isCurr ? "current" : "";
      const icon = isDone ? "✅" : isCurr ? "📍" : "📘";
      return `
        <button class="day-tile ${cls}" data-day="${l.day}">
          <div class="day-tile-num">
            <span>Día ${l.day}</span>
            <span>${icon}</span>
          </div>
          <div class="day-tile-title">${escapeHtml(l.title)}</div>
        </button>
      `;
    }).join("");

    cal.querySelectorAll(".day-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        selectedCourseDay = parseInt(tile.dataset.day, 10);
        switchView("course");
      });
    });
  }

  // ==================== VIEW 2: COURSE ====================
  function renderCourseView() {
    const listEl = document.getElementById("course-modules-list");
    const modules = {};
    window.COURSE_DATA.forEach((l) => {
      if (!modules[l.module]) modules[l.module] = { name: l.moduleName, lessons: [] };
      modules[l.module].lessons.push(l);
    });

    listEl.innerHTML = Object.values(modules)
      .map(
        (m) => `
        <div class="module-group">
          <div class="module-title">${escapeHtml(m.name)}</div>
          ${m.lessons
            .map((l) => {
              const isDone = state.completedDays.includes(l.day);
              const isActive = l.day === selectedCourseDay;
              return `
                <button class="lesson-list-item ${isDone ? "done" : ""} ${isActive ? "active" : ""}" data-day="${l.day}">
                  <span class="lesson-status-dot">${isDone ? "✓" : l.day}</span>
                  <span>Día ${l.day}: ${escapeHtml(l.title)}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      `
      )
      .join("");

    listEl.querySelectorAll(".lesson-list-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedCourseDay = parseInt(btn.dataset.day, 10);
        renderCourseView();
      });
    });

    renderLessonDetail(selectedCourseDay);
  }

  function renderLessonDetail(dayNum) {
    const lesson = window.COURSE_DATA.find((l) => l.day === dayNum) || window.COURSE_DATA[0];
    const isDone = state.completedDays.includes(lesson.day);
    const panel = document.getElementById("lesson-detail-panel");

    panel.innerHTML = `
      <div class="lesson-banner">
        <div>
          <div class="lesson-meta-tags">
            <span class="tag">DÍA ${lesson.day}</span>
            <span class="tag green">NIVEL ${lesson.level}</span>
            ${isDone ? '<span class="tag green">✅ COMPLETADO</span>' : ""}
          </div>
          <h2>${escapeHtml(lesson.title)}</h2>
          <p class="muted" style="margin-top:4px">${escapeHtml(lesson.objective)}</p>
        </div>
        <button class="btn btn-accent" id="btn-lesson-go-train">🎯 Entrenar Día ${lesson.day}</button>
      </div>

      <div class="lesson-section">
        <h3>📘 Gramática Clave: ${escapeHtml(lesson.grammarTitle)}</h3>
        <div class="grammar-box">${lesson.grammarExplanation}</div>
      </div>

      <div class="lesson-section">
        <h3>⚠️ Trampa Común para Hispanohablantes</h3>
        <div class="pitfall-box">${escapeHtml(lesson.pitfall)}</div>
      </div>

      <div class="lesson-section">
        <h3>🗣️ Vocabulario y Bloques Léxicos del Día</h3>
        <div class="vocab-table">
          ${lesson.vocab
            .map(
              (v) => `
            <div class="vocab-card">
              <div>
                <div class="vocab-en">${escapeHtml(v.en)}</div>
                <div class="vocab-pron">"${escapeHtml(v.pron)}"</div>
                <div class="vocab-es">${escapeHtml(v.es)}</div>
                <div style="font-size:0.8rem;margin-top:6px;color:#334155">
                  <em>${escapeHtml(v.exEn)}</em><br/>
                  <span class="muted">${escapeHtml(v.exEs)}</span>
                </div>
              </div>
              <button class="btn-icon" onclick="lpSpeak('${escapeHtml(v.en).replace(/'/g, "\\'")}')" title="Escuchar">🔊</button>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="lesson-section">
        <h3>💬 Mini-Diálogo en Contexto</h3>
        <div class="dialogue-box">
          ${lesson.dialogue
            .map(
              (d) => `
            <div class="dialogue-line">
              <div>
                <div class="dialogue-speaker">${escapeHtml(d.speaker)}</div>
                <div class="dialogue-en">${escapeHtml(d.en)}</div>
                <div class="dialogue-es">${escapeHtml(d.es)}</div>
              </div>
              <button class="btn-icon" onclick="lpSpeak('${escapeHtml(d.en).replace(/'/g, "\\'")}')" title="Escuchar frase">🔊</button>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="lesson-footer-actions">
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${lesson.day > 1 ? `<button class="btn btn-outline" id="btn-prev-day">← Día ${lesson.day - 1}</button>` : ""}
          ${lesson.day < window.COURSE_DATA.length ? `<button class="btn btn-outline" id="btn-next-day">Día ${lesson.day + 1} →</button>` : ""}
        </div>
        <button class="btn ${isDone ? "btn-outline" : "btn-primary"}" id="btn-complete-day">
          ${isDone ? "✅ Día Completado" : "✓ Marcar Día como Completado (+50 XP)"}
        </button>
      </div>
    `;

    document.getElementById("btn-lesson-go-train").onclick = () => {
      selectedTrainingDay = lesson.day;
      switchView("training");
    };
    document.getElementById("btn-complete-day").onclick = () => {
      markDayComplete(lesson.day);
      renderCourseView();
    };
    const prevBtn = document.getElementById("btn-prev-day");
    if (prevBtn) prevBtn.onclick = () => { selectedCourseDay = lesson.day - 1; renderCourseView(); };
    const nextBtn = document.getElementById("btn-next-day");
    if (nextBtn) nextBtn.onclick = () => { selectedCourseDay = lesson.day + 1; renderCourseView(); };
  }

  // ==================== VIEW 3: DAILY TRAINING ====================
  function renderTrainingView() {
    const select = document.getElementById("training-day-select");
    select.innerHTML = window.COURSE_DATA.map(
      (l) =>
        `<option value="${l.day}" ${l.day === selectedTrainingDay ? "selected" : ""}>Día ${l.day}: ${escapeHtml(l.title)}</option>`
    ).join("");

    select.onchange = (e) => {
      selectedTrainingDay = parseInt(e.target.value, 10);
      renderTrainingStage();
    };

    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.mode === currentTrainingMode);
      tab.onclick = () => {
        currentTrainingMode = tab.dataset.mode;
        document.querySelectorAll(".mode-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        renderTrainingStage();
      };
    });

    renderTrainingStage();
  }

  function renderTrainingStage() {
    const lesson =
      window.COURSE_DATA.find((l) => l.day === selectedTrainingDay) || window.COURSE_DATA[0];

    if (currentTrainingMode === "flashcards") startFlashcards(lesson);
    else if (currentTrainingMode === "quiz") startQuiz(lesson);
    else if (currentTrainingMode === "cloze") startCloze(lesson);
    else if (currentTrainingMode === "builder") startBuilder(lesson);
  }

  // MODE 1: Flashcards SRS
  function startFlashcards(lesson) {
    const stage = document.getElementById("training-stage");
    const cards = [...lesson.vocab];
    let idx = 0;
    let flipped = false;

    function draw() {
      if (idx >= cards.length) {
        stage.innerHTML = `
          <div style="font-size:3rem;margin-bottom:10px">🎉</div>
          <h3>¡Sesión de Tarjetas SRS Completada!</h3>
          <p class="muted" style="margin:8px 0 20px">Repasaste las ${cards.length} tarjetas del Día ${lesson.day}. Tu memoria a largo plazo se acaba de fortalecer.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
            <button class="btn btn-outline" id="btn-fc-restart">🔁 Repasar otra vez</button>
            <button class="btn btn-primary" id="btn-fc-next-mode">Ir al Quiz Rápido →</button>
            <button class="btn btn-accent" id="btn-fc-complete">✓ Completar Día ${lesson.day}</button>
          </div>
        `;
        document.getElementById("btn-fc-restart").onclick = () => { idx = 0; flipped = false; draw(); };
        document.getElementById("btn-fc-next-mode").onclick = () => {
          currentTrainingMode = "quiz";
          renderTrainingView();
        };
        document.getElementById("btn-fc-complete").onclick = () => {
          markDayComplete(lesson.day);
          renderTrainingStage();
        };
        return;
      }

      const card = cards[idx];
      stage.innerHTML = `
        <div class="quiz-progress">Tarjeta ${idx + 1} de ${cards.length} • Día ${lesson.day}</div>
        <div class="flashcard-wrap">
          <div class="flashcard" id="fc-card">
            <div class="flashcard-hint">${flipped ? "Significado y ejemplo" : "Toca la tarjeta para ver la respuesta"}</div>
            <div class="flashcard-main">${escapeHtml(card.en)}</div>
            <div class="flashcard-sub">"${escapeHtml(card.pron)}"</div>
            <button class="btn-icon" id="fc-audio" style="margin-top:12px" title="Escuchar">🔊</button>
            ${
              flipped
                ? `<div class="flashcard-answer">
                    <div style="font-size:1.3rem;font-weight:700;color:#059669;margin-bottom:6px">${escapeHtml(card.es)}</div>
                    <div style="font-size:0.9rem"><strong>${escapeHtml(card.exEn)}</strong></div>
                    <div class="muted" style="font-size:0.84rem">${escapeHtml(card.exEs)}</div>
                  </div>`
                : ""
            }
          </div>
        </div>
        ${
          flipped
            ? `<div style="margin-bottom:8px;font-size:0.84rem" class="muted">¿Qué tan bien recordaste esta palabra?</div>
               <div class="srs-buttons">
                 <button class="srs-btn srs-again" data-q="0">Otra vez (Hoy)</button>
                 <button class="srs-btn srs-hard" data-q="1">Difícil (1 día)</button>
                 <button class="srs-btn srs-good" data-q="2">Bien (3 días)</button>
                 <button class="srs-btn srs-easy" data-q="3">Fácil (7 días)</button>
               </div>`
            : `<button class="btn btn-primary" id="fc-reveal">👁️ Mostrar Respuesta</button>`
        }
      `;

      document.getElementById("fc-audio").onclick = (e) => {
        e.stopPropagation();
        speak(card.en);
      };
      document.getElementById("fc-card").onclick = () => {
        flipped = !flipped;
        draw();
      };
      const rev = document.getElementById("fc-reveal");
      if (rev) rev.onclick = () => { flipped = true; draw(); };

      stage.querySelectorAll(".srs-btn").forEach((btn) => {
        btn.onclick = () => {
          const q = parseInt(btn.dataset.q, 10);
          const intervalsDays = [0, 1, 3, 7];
          const nextMs = Date.now() + intervalsDays[q] * 24 * 60 * 60 * 1000;
          state.srsData[card.en.toLowerCase()] = { level: q, nextReview: nextMs };
          state.xp += 5;
          saveState();
          if (q === 0) cards.push(card); // Re-queue if user missed it
          idx++;
          flipped = false;
          draw();
        };
      });
    }

    draw();
  }

  // MODE 2: Quick Quiz
  function startQuiz(lesson) {
    const stage = document.getElementById("training-stage");
    const allVocabPool = window.COURSE_DATA.flatMap((l) => l.vocab);
    const questions = lesson.vocab.map((item) => {
      const distractors = allVocabPool
        .filter((v) => v.es !== item.es)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map((v) => v.es);
      const options = [item.es, ...distractors].sort(() => Math.random() - 0.5);
      return { item, options };
    });

    let idx = 0;
    let score = 0;
    let answered = false;

    function draw() {
      if (idx >= questions.length) {
        const pct = Math.round((score / questions.length) * 100);
        stage.innerHTML = `
          <div style="font-size:3rem;margin-bottom:10px">${pct >= 70 ? "🏆" : "💪"}</div>
          <h3>Resultado del Quiz: ${score} / ${questions.length} (${pct}%)</h3>
          <p class="muted" style="margin:8px 0 20px">${pct >= 70 ? "¡Excelente dominio del vocabulario del Día " + lesson.day + "!" : "Buen intento. Repasa las tarjetas y vuelve a intentarlo."}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
            <button class="btn btn-outline" id="btn-qz-retry">🔁 Reintentar</button>
            <button class="btn btn-primary" id="btn-qz-cloze">Pasar a Escritura Activa →</button>
            ${pct >= 70 ? `<button class="btn btn-accent" id="btn-qz-complete">✓ Completar Día ${lesson.day}</button>` : ""}
          </div>
        `;
        document.getElementById("btn-qz-retry").onclick = () => startQuiz(lesson);
        document.getElementById("btn-qz-cloze").onclick = () => {
          currentTrainingMode = "cloze";
          renderTrainingView();
        };
        const comp = document.getElementById("btn-qz-complete");
        if (comp) comp.onclick = () => { markDayComplete(lesson.day); renderTrainingStage(); };
        return;
      }

      const q = questions[idx];
      answered = false;
      stage.innerHTML = `
        <div class="quiz-box">
          <div class="quiz-progress">Pregunta ${idx + 1} de ${questions.length} • Aciertos: ${score}</div>
          <div style="margin-bottom:8px">
            <button class="btn-icon" id="qz-audio" title="Escuchar pronunciación">🔊</button>
          </div>
          <div class="quiz-prompt">¿Qué significa "${escapeHtml(q.item.en)}"?</div>
          <div class="quiz-options">
            ${q.options
              .map(
                (opt) => `<button class="quiz-opt" data-val="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`
              )
              .join("")}
          </div>
          <div id="qz-feedback"></div>
        </div>
      `;

      document.getElementById("qz-audio").onclick = () => speak(q.item.en);

      stage.querySelectorAll(".quiz-opt").forEach((btn) => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          const chosen = btn.dataset.val;
          const isOk = chosen === q.item.es;
          if (isOk) {
            score++;
            state.xp += 10;
            saveState();
            btn.classList.add("correct");
          } else {
            btn.classList.add("wrong");
            stage.querySelectorAll(".quiz-opt").forEach((b) => {
              if (b.dataset.val === q.item.es) b.classList.add("correct");
            });
          }
          stage.querySelectorAll(".quiz-opt").forEach((b) => (b.disabled = true));
          speak(q.item.en);

          document.getElementById("qz-feedback").innerHTML = `
            <div class="feedback-banner ${isOk ? "ok" : "err"}">
              ${isOk ? "✅ ¡Correcto! +10 XP" : `❌ La respuesta correcta era: "${escapeHtml(q.item.es)}"`}
            </div>
            <button class="btn btn-primary" id="qz-next">Siguiente →</button>
          `;
          document.getElementById("qz-next").onclick = () => {
            idx++;
            draw();
          };
        };
      });
    }

    draw();
  }

  // MODE 3: Active Recall (Cloze Deletion)
  function startCloze(lesson) {
    const stage = document.getElementById("training-stage");
    const items = lesson.cloze || [];
    let idx = 0;
    let score = 0;

    function draw() {
      if (idx >= items.length) {
        stage.innerHTML = `
          <div style="font-size:3rem;margin-bottom:10px">✍️</div>
          <h3>¡Escritura Activa Completada! (${score}/${items.length})</h3>
          <p class="muted" style="margin:8px 0 20px">Producir palabras desde cero es el método más efectivo para fijar el inglés.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
            <button class="btn btn-outline" id="btn-cl-retry">🔁 Practicar de nuevo</button>
            <button class="btn btn-primary" id="btn-cl-builder">Ordenar Frases →</button>
            <button class="btn btn-accent" id="btn-cl-complete">✓ Completar Día ${lesson.day}</button>
          </div>
        `;
        document.getElementById("btn-cl-retry").onclick = () => startCloze(lesson);
        document.getElementById("btn-cl-builder").onclick = () => {
          currentTrainingMode = "builder";
          renderTrainingView();
        };
        document.getElementById("btn-cl-complete").onclick = () => {
          markDayComplete(lesson.day);
          renderTrainingStage();
        };
        return;
      }

      const item = items[idx];
      stage.innerHTML = `
        <div class="quiz-box">
          <div class="quiz-progress">Ejercicio ${idx + 1} de ${items.length} • Recuerdo Activo</div>
          <p class="muted" style="margin-bottom:6px">Completa la frase en inglés para decir:</p>
          <div style="font-size:1.1rem;font-weight:700;color:#4f46e5;margin-bottom:14px">"${escapeHtml(item.promptEs)}"</div>
          <div class="quiz-prompt">${escapeHtml(item.sentenceWithBlank)}</div>
          <div class="muted" style="font-size:0.84rem">💡 Pista: ${escapeHtml(item.hint)}</div>
          <div class="cloze-input-row">
            <input type="text" id="cloze-input" class="cloze-input" placeholder="Escribe la palabra..." autocomplete="off" />
            <button class="btn btn-primary" id="cloze-check">Comprobar</button>
          </div>
          <div id="cloze-feedback"></div>
        </div>
      `;

      const input = document.getElementById("cloze-input");
      const checkBtn = document.getElementById("cloze-check");
      input.focus();

      function check() {
        const val = input.value.trim().toLowerCase();
        const expected = item.answer.trim().toLowerCase();
        const isOk = val === expected;
        if (isOk) {
          score++;
          state.xp += 15;
          saveState();
        }
        const fullSentence = item.sentenceWithBlank.replace("___", item.answer);
        speak(fullSentence);
        input.disabled = true;
        checkBtn.disabled = true;

        document.getElementById("cloze-feedback").innerHTML = `
          <div class="feedback-banner ${isOk ? "ok" : "err"}">
            ${isOk ? `✅ ¡Excelente! "${escapeHtml(fullSentence)}" (+15 XP)` : `❌ Era "${escapeHtml(item.answer)}". Frase completa: "${escapeHtml(fullSentence)}"`}
          </div>
          <button class="btn btn-primary" id="cloze-next">Siguiente →</button>
        `;
        document.getElementById("cloze-next").onclick = () => {
          idx++;
          draw();
        };
      }

      checkBtn.onclick = check;
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") check();
      });
    }

    draw();
  }

  // MODE 4: Sentence Builder
  function startBuilder(lesson) {
    const stage = document.getElementById("training-stage");
    const items = lesson.builder || [];
    let idx = 0;

    function draw() {
      if (idx >= items.length) {
        stage.innerHTML = `
          <div style="font-size:3rem;margin-bottom:10px">🧩</div>
          <h3>¡Constructor de Frases Completado!</h3>
          <p class="muted" style="margin:8px 0 20px">Ya dominas la estructura de oraciones del Día ${lesson.day}.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
            <button class="btn btn-outline" id="btn-bd-retry">🔁 Repetir</button>
            <button class="btn btn-accent" id="btn-bd-complete">✓ Completar Día ${lesson.day} (+50 XP)</button>
          </div>
        `;
        document.getElementById("btn-bd-retry").onclick = () => startBuilder(lesson);
        document.getElementById("btn-bd-complete").onclick = () => {
          markDayComplete(lesson.day);
          renderTrainingStage();
        };
        return;
      }

      const item = items[idx];
      const words = item.sentence.split(" ");
      let bank = words.map((w, i) => ({ id: i, text: w })).sort(() => Math.random() - 0.5);
      let chosen = [];

      function renderBuilderState() {
        stage.innerHTML = `
          <div class="quiz-box">
            <div class="quiz-progress">Frase ${idx + 1} de ${items.length} • Constructor de Oraciones</div>
            <p class="muted">Ordena las palabras en inglés para decir:</p>
            <div style="font-size:1.2rem;font-weight:800;color:#4f46e5;margin:10px 0">"${escapeHtml(item.promptEs)}"</div>
            <div class="builder-zone" id="builder-zone">
              ${
                chosen.length === 0
                  ? '<span class="muted">Toca las palabras de abajo para formar la oración...</span>'
                  : chosen
                      .map(
                        (c) => `<button class="word-chip selected" data-rm="${c.id}">${escapeHtml(c.text)}</button>`
                      )
                      .join("")
              }
            </div>
            <div class="word-bank" id="word-bank">
              ${bank
                .map(
                  (b) => `<button class="word-chip" data-add="${b.id}">${escapeHtml(b.text)}</button>`
                )
                .join("")}
            </div>
            <div style="display:flex;gap:10px;justify-content:center">
              <button class="btn btn-outline" id="bd-clear">Limpiar</button>
              <button class="btn btn-primary" id="bd-check" ${bank.length > 0 ? "disabled" : ""}>Comprobar Oración</button>
            </div>
            <div id="bd-feedback"></div>
          </div>
        `;

        stage.querySelectorAll("[data-add]").forEach((btn) => {
          btn.onclick = () => {
            const id = parseInt(btn.dataset.add, 10);
            const found = bank.find((b) => b.id === id);
            bank = bank.filter((b) => b.id !== id);
            chosen.push(found);
            renderBuilderState();
          };
        });

        stage.querySelectorAll("[data-rm]").forEach((btn) => {
          btn.onclick = () => {
            const id = parseInt(btn.dataset.rm, 10);
            const found = chosen.find((c) => c.id === id);
            chosen = chosen.filter((c) => c.id !== id);
            bank.push(found);
            renderBuilderState();
          };
        });

        document.getElementById("bd-clear").onclick = () => {
          bank = [...bank, ...chosen].sort(() => Math.random() - 0.5);
          chosen = [];
          renderBuilderState();
        };

        document.getElementById("bd-check").onclick = () => {
          const built = chosen.map((c) => c.text).join(" ");
          const isOk = built.toLowerCase() === item.sentence.toLowerCase();
          speak(item.sentence);
          if (isOk) {
            state.xp += 15;
            saveState();
          }
          document.getElementById("bd-feedback").innerHTML = `
            <div class="feedback-banner ${isOk ? "ok" : "err"}">
              ${isOk ? `✅ ¡Perfecto! "${escapeHtml(item.sentence)}" (+15 XP)` : `❌ El orden correcto era: "${escapeHtml(item.sentence)}"`}
            </div>
            <button class="btn btn-primary" id="bd-next">Siguiente →</button>
          `;
          document.getElementById("bd-next").onclick = () => {
            idx++;
            draw();
          };
        };
      }

      renderBuilderState();
    }

    draw();
  }

  // ==================== VIEW 4: DICTIONARY ====================
  function populateDictCategories() {
    const words = getAllDictionaryWords();
    const cats = Array.from(new Set(words.map((w) => w.cat))).sort();
    const sel = document.getElementById("dict-category-filter");
    const prevVal = sel.value;
    sel.innerHTML =
      `<option value="all">Todas las categorías (${cats.length})</option>` +
      cats.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
    if (cats.includes(prevVal)) sel.value = prevVal;
  }

  function renderDictionary() {
    populateDictCategories();
    const allWords = getAllDictionaryWords();
    const q = document.getElementById("dict-search").value.trim().toLowerCase();
    const cat = document.getElementById("dict-category-filter").value;
    const lvl = document.getElementById("dict-level-filter").value;

    const filtered = allWords.filter((w) => {
      const matchesQ =
        !q ||
        w.en.toLowerCase().includes(q) ||
        w.es.toLowerCase().includes(q) ||
        (w.cat && w.cat.toLowerCase().includes(q));
      const matchesCat = cat === "all" || w.cat === cat;
      const matchesLvl =
        lvl === "all" ||
        (lvl === "Personal" ? w.isCustom : w.level === lvl);
      const matchesFav = !onlyFavsFilter || state.favorites.includes(w.en.toLowerCase());
      return matchesQ && matchesCat && matchesLvl && matchesFav;
    });

    document.getElementById("dict-count").textContent =
      `Mostrando ${filtered.length} de ${allWords.length} palabras disponibles`;

    const grid = document.getElementById("dict-grid");
    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="card" style="grid-column:1/-1;text-align:center;padding:36px">
          <div style="font-size:2rem;margin-bottom:8px">🔎</div>
          <h3>No se encontraron palabras</h3>
          <p class="muted">Prueba con otro término o añádela tú mismo con el botón "+ Añadir Palabra".</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((w) => {
        const key = w.en.toLowerCase();
        const isFav = state.favorites.includes(key);
        return `
          <div class="dict-card">
            <div class="dict-card-top">
              <div>
                <div class="dict-en">${escapeHtml(w.en)}</div>
                <div class="dict-ipa">${w.ipa ? escapeHtml(w.ipa) + " • " : ""}"${escapeHtml(w.pron || "escuchar audio")}"</div>
              </div>
              <div class="dict-actions">
                <button class="btn-icon" onclick="lpSpeak('${escapeHtml(w.en).replace(/'/g, "\\'")}')" title="Escuchar pronunciación">🔊</button>
                <button class="btn-icon dict-fav-btn" data-key="${escapeHtml(key)}" title="Guardar en favoritas">${isFav ? "⭐" : "☆"}</button>
              </div>
            </div>
            <div class="dict-es">${escapeHtml(w.es)}</div>
            <div class="dict-meta">
              <span class="tag">${escapeHtml(w.level || "A1")}</span>
              <span class="tag green">${escapeHtml(w.cat)}</span>
            </div>
            ${
              w.exEn
                ? `<div class="dict-ex">
                    <div><strong>${escapeHtml(w.exEn)}</strong></div>
                    <div class="muted">${escapeHtml(w.exEs || "")}</div>
                  </div>`
                : ""
            }
          </div>
        `;
      })
      .join("");

    grid.querySelectorAll(".dict-fav-btn").forEach((btn) => {
      btn.onclick = () => {
        const key = btn.dataset.key;
        if (state.favorites.includes(key)) {
          state.favorites = state.favorites.filter((k) => k !== key);
          showToast("Quitada de favoritas");
        } else {
          state.favorites.push(key);
          showToast("⭐ Guardada en favoritas");
        }
        saveState();
        renderDictionary();
      };
    });
  }

  // ==================== VIEW 5: MUSIC 80s & 90s ====================
  function getAllSongs() {
    return [...(state.customSongs || []), ...(window.SONGS_DATA || [])];
  }

  function extractYoutubeId(input) {
    const str = String(input || "").trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(str)) return str;
    const match = str.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : null;
  }

  function renderMusicView() {
    const allSongs = getAllSongs();
    const favs = state.favoriteSongs || [];

    const filtered = allSongs.filter((s) => {
      if (selectedDecadeFilter === "all") return true;
      if (selectedDecadeFilter === "fav") return favs.includes(s.id);
      return s.decade === selectedDecadeFilter;
    });

    document.querySelectorAll(".music-filters .mode-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.decade === selectedDecadeFilter);
      btn.onclick = () => {
        selectedDecadeFilter = btn.dataset.decade;
        renderMusicView();
      };
    });

    const playlistEl = document.getElementById("music-playlist");
    if (filtered.length === 0) {
      playlistEl.innerHTML = `<div class="muted" style="padding:16px;text-align:center">No hay canciones en este filtro todavía.</div>`;
    } else {
      if (!filtered.some((s) => s.id === selectedSongId)) {
        selectedSongId = filtered[0].id;
      }
      playlistEl.innerHTML = filtered
        .map((s) => {
          const isFav = favs.includes(s.id);
          const isActive = s.id === selectedSongId;
          return `
            <button class="song-item ${isActive ? "active" : ""}" data-song-id="${escapeHtml(s.id)}">
              <div>
                <div class="song-item-title">${isFav ? "⭐ " : ""}${escapeHtml(s.title)}</div>
                <div class="song-item-artist">${escapeHtml(s.artist)} • ${escapeHtml(s.year || s.decade)}</div>
              </div>
              <span class="song-decade-pill">${escapeHtml(s.decade)}</span>
            </button>
          `;
        })
        .join("");

      playlistEl.querySelectorAll(".song-item").forEach((btn) => {
        btn.onclick = () => {
          selectedSongId = btn.dataset.songId;
          renderMusicView();
        };
      });
    }

    const activeSong = allSongs.find((s) => s.id === selectedSongId) || allSongs[0];
    if (activeSong) renderMusicStage(activeSong);
  }

  function renderMusicStage(song) {
    const stage = document.getElementById("music-stage");
    const isFav = (state.favoriteSongs || []).includes(song.id);
    const ytLang =
      subtitleMode === "en"
        ? song.enLang || "en"
        : song.esLang || "es";
    const embedUrl = `https://www.youtube.com/embed/${encodeURIComponent(song.youtubeId)}?cc_load_policy=1&cc_lang_pref=${encodeURIComponent(ytLang)}&hl=${encodeURIComponent(ytLang)}&rel=0`;

    const phrases = song.keyPhrases || [];
    const phrasesHtml =
      phrases.length > 0
        ? phrases
            .map((p) => {
              let body = "";
              if (subtitleMode === "es") {
                body = `
                  <div class="phrase-primary">🇪🇸 ${escapeHtml(p.es)}</div>
                  <div class="phrase-note">💡 ${escapeHtml(p.note)} — <em>Cambia a "Inglés" o "Dual" para ver el texto original</em></div>
                `;
              } else if (subtitleMode === "en") {
                body = `
                  <div class="phrase-primary">🇺🇸 ${escapeHtml(p.en)}</div>
                  <div class="phrase-note">🗣️ "${escapeHtml(p.pron)}" • ${escapeHtml(p.note)}</div>
                `;
              } else {
                body = `
                  <div class="phrase-primary">🇺🇸 ${escapeHtml(p.en)} <span style="font-size:0.8rem;color:#4f46e5;font-weight:600">("${escapeHtml(p.pron)}")</span></div>
                  <div class="phrase-secondary">🇪🇸 ${escapeHtml(p.es)}</div>
                  <div class="phrase-note">💡 ${escapeHtml(p.note)}</div>
                `;
              }
              return `
                <div class="phrase-card">
                  <div>${body}</div>
                  <button class="btn-icon" onclick="lpSpeak('${escapeHtml(p.en).replace(/'/g, "\\'")}')" title="Escuchar pronunciación en inglés">🔊</button>
                </div>
              `;
            })
            .join("")
        : `<p class="muted">Canción añadida por ti. Activa los subtítulos (CC) en el reproductor para alternar entre Español e Inglés.</p>`;

    stage.innerHTML = `
      <div class="lesson-banner" style="margin-bottom:16px">
        <div>
          <div class="lesson-meta-tags">
            <span class="tag">${escapeHtml(song.decade)}</span>
            <span class="tag green">NIVEL ${escapeHtml(song.level || "A1–A2")}</span>
            <span class="tag">${escapeHtml(song.genre || "Música en Inglés")}</span>
          </div>
          <h2>${escapeHtml(song.title)} — ${escapeHtml(song.artist)}</h2>
          <p class="muted" style="margin-top:4px">🎯 Enfoque de aprendizaje: ${escapeHtml(song.grammarFocus || "Comprensión auditiva con música en inglés")}</p>
        </div>
        <button class="btn btn-outline ${isFav ? "active" : ""}" id="btn-song-fav">
          ${isFav ? "⭐ En Favoritas" : "☆ Guardar Favorita"}
        </button>
      </div>

      <div class="subtitle-bar">
        <div style="font-weight:700;font-size:0.9rem">💬 Idioma de Subtítulos:</div>
        <div class="subtitle-toggles">
          <button class="sub-btn ${subtitleMode === "es" ? "active" : ""}" data-sub="es">🇪🇸 Español (Por defecto)</button>
          <button class="sub-btn ${subtitleMode === "en" ? "active" : ""}" data-sub="en">🇺🇸 Inglés</button>
          <button class="sub-btn ${subtitleMode === "dual" ? "active" : ""}" data-sub="dual">🌐 Dual (EN + ES)</button>
        </div>
      </div>

      <div class="video-container">
        <iframe
          src="${embedUrl}"
          title="${escapeHtml(song.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>

      <div style="font-size:0.82rem;color:#64748b;margin-bottom:18px">
        💡 <strong>Consejo:</strong> El reproductor solicita subtítulos en <strong>${subtitleMode === "en" ? "Inglés" : "Español"}</strong> automáticamente. Si deseas activar traducción automática de YouTube en cualquier momento, toca el ícono <strong>CC</strong> o ⚙️ dentro del video.
      </div>

      <div class="lesson-section" style="margin-bottom:0">
        <h3>🎧 Frases Clave de la Canción (${subtitleMode === "es" ? "Subtítulo en Español" : subtitleMode === "en" ? "Subtítulo en Inglés" : "Subtítulo Dual EN + ES"})</h3>
        <div class="phrase-list">${phrasesHtml}</div>
      </div>
    `;

    stage.querySelectorAll(".sub-btn").forEach((btn) => {
      btn.onclick = () => {
        subtitleMode = btn.dataset.sub;
        renderMusicStage(song);
        showToast(
          subtitleMode === "es"
            ? "🇪🇸 Subtítulos cambiados a Español"
            : subtitleMode === "en"
            ? "🇺🇸 Subtítulos cambiados a Inglés"
            : "🌐 Modo Dual activado (Inglés + Español)"
        );
      };
    });

    document.getElementById("btn-song-fav").onclick = () => {
      if (!state.favoriteSongs) state.favoriteSongs = [];
      if (state.favoriteSongs.includes(song.id)) {
        state.favoriteSongs = state.favoriteSongs.filter((id) => id !== song.id);
        showToast("Canción quitada de favoritas");
      } else {
        state.favoriteSongs.push(song.id);
        showToast("⭐ Canción guardada en favoritas");
      }
      saveState();
      renderMusicView();
    };
  }

  // ==================== VIEW 6: VIDEO LESSONS ====================
  function getAllVideos() {
    return [...DEFAULT_VIDEOS, ...(state.customVideos || [])];
  }

  function getVideoProg(videoId) {
    if (!state.videoProgress) state.videoProgress = {};
    if (!state.videoProgress[videoId]) {
      state.videoProgress[videoId] = {
        steps: [false, false, false, false],
        notes: [],
        completed: false
      };
    }
    return state.videoProgress[videoId];
  }

  function getVideoEmbedUrl(url) {
    const ytId = extractYoutubeId(url);
    if (ytId) {
      return {
        platform: "YouTube",
        embed: `https://www.youtube.com/embed/${encodeURIComponent(ytId)}?cc_load_policy=1&cc_lang_pref=es&hl=es&rel=0`
      };
    }
    return {
      platform: "Facebook",
      embed: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&width=720`
    };
  }

  function renderVideosView() {
    const allVideos = getAllVideos();
    const playlistEl = document.getElementById("videos-playlist");

    if (!allVideos.some((v) => v.id === selectedVideoId)) {
      selectedVideoId = allVideos[0].id;
    }

    playlistEl.innerHTML = allVideos
      .map((v) => {
        const prog = getVideoProg(v.id);
        const isActive = v.id === selectedVideoId;
        return `
          <button class="song-item ${isActive ? "active" : ""}" data-video-id="${escapeHtml(v.id)}">
            <div>
              <div class="song-item-title">${prog.completed ? "✅ " : "🎬 "}${escapeHtml(v.title)}</div>
              <div class="song-item-artist">${escapeHtml(v.platform || "Video")} • ${(prog.notes || []).length} frases guardadas</div>
            </div>
            <span class="song-decade-pill">${escapeHtml(v.platform || "Video")}</span>
          </button>
        `;
      })
      .join("");

    playlistEl.querySelectorAll(".song-item").forEach((btn) => {
      btn.onclick = () => {
        selectedVideoId = btn.dataset.videoId;
        renderVideosView();
      };
    });

    const activeVideo = allVideos.find((v) => v.id === selectedVideoId) || allVideos[0];
    if (activeVideo) renderVideoStage(activeVideo);
  }

  function renderVideoStage(video) {
    const stage = document.getElementById("videos-stage");
    const prog = getVideoProg(video.id);
    const { platform, embed } = getVideoEmbedUrl(video.url);

    const studySteps = [
      "Paso 1 — Escucha activa (Inmersión): Mira el video completo siguiendo su orden natural para captar la idea general.",
      "Paso 2 — Pausa y captura: Detén el video en cada expresión nueva y anótala abajo en tu cuaderno del video.",
      "Paso 3 — Shadowing (Voz alta): Repite cada frase en voz alta imitando el ritmo y la pronunciación (usa el botón 🔊).",
      "Paso 4 — Consolidación: Guarda las frases en tu Diccionario y repásalas mañana para fijarlas en tu memoria."
    ];

    stage.innerHTML = `
      <div class="lesson-banner" style="margin-bottom:16px">
        <div>
          <div class="lesson-meta-tags">
            <span class="tag">${escapeHtml(platform)}</span>
            <span class="tag green">APRENDIZAJE ACTIVO</span>
            ${prog.completed ? '<span class="tag green">✅ COMPLETADO</span>' : ""}
          </div>
          <h2>${escapeHtml(video.title)}</h2>
          <p class="muted" style="margin-top:4px">🎯 ${escapeHtml(video.goal || "Estudio guiado con video real en inglés.")}</p>
        </div>
        <a href="${escapeHtml(video.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="text-decoration:none">
          Abrir en ${escapeHtml(platform)} ↗
        </a>
      </div>

      <div class="video-container">
        <iframe
          src="${embed}"
          title="${escapeHtml(video.title)}"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      </div>

      <div style="font-size:0.82rem;color:#64748b;margin-bottom:18px">
        💡 Si el reproductor de Facebook solicita inicio de sesión o no carga embebido, usa el botón <strong>"Abrir en ${escapeHtml(platform)} ↗"</strong> arriba y mantén esta pantalla abierta para completar los 4 pasos y guardar tus frases.
      </div>

      <div class="lesson-section">
        <h3>📋 Ruta de Aprendizaje del Video (Sigue este orden)</h3>
        <div class="phrase-list">
          ${studySteps
            .map(
              (text, idx) => `
            <label class="phrase-card" style="cursor:pointer;justify-content:flex-start">
              <input type="checkbox" class="vid-step-cb" data-step="${idx}" ${prog.steps[idx] ? "checked" : ""} style="width:18px;height:18px;accent-color:#4f46e5;flex-shrink:0" />
              <span style="font-size:0.92rem;${prog.steps[idx] ? "text-decoration:line-through;color:#64748b" : "font-weight:600"}">${escapeHtml(text)}</span>
            </label>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="lesson-section">
        <h3>✍️ Frases y Vocabulario Extraídos del Video</h3>
        <form id="form-video-note" style="display:grid;grid-template-columns:1fr 1fr auto;gap:8px;margin-bottom:14px">
          <input type="text" id="vid-note-en" required placeholder="Frase o palabra en inglés..." style="padding:10px 12px;border-radius:9px;border:1px solid var(--border);font-family:inherit" />
          <input type="text" id="vid-note-es" required placeholder="Significado en español..." style="padding:10px 12px;border-radius:9px;border:1px solid var(--border);font-family:inherit" />
          <button type="submit" class="btn btn-primary">+ Guardar</button>
        </form>
        <div class="phrase-list">
          ${
            (prog.notes || []).length === 0
              ? '<div class="muted" style="font-size:0.88rem">Aún no has guardado frases de este video. Anota la primera arriba y se añadirá también a tu Diccionario.</div>'
              : prog.notes
                  .map(
                    (n, i) => `
                  <div class="phrase-card">
                    <div>
                      <div class="phrase-primary">🇺🇸 ${escapeHtml(n.en)}</div>
                      <div class="phrase-secondary">🇪🇸 ${escapeHtml(n.es)}</div>
                    </div>
                    <div style="display:flex;gap:6px">
                      <button class="btn-icon" onclick="lpSpeak('${escapeHtml(n.en).replace(/'/g, "\\'")}')" title="Escuchar pronunciación">🔊</button>
                      <button class="btn-icon vid-del-note" data-idx="${i}" title="Eliminar">✕</button>
                    </div>
                  </div>
                `
                  )
                  .join("")
          }
        </div>
      </div>

      <div class="lesson-footer-actions">
        <span class="muted">Pasos completados: ${prog.steps.filter(Boolean).length} / 4</span>
        <button class="btn ${prog.completed ? "btn-outline" : "btn-accent"}" id="btn-complete-video">
          ${prog.completed ? "✅ Video-Lección Completada" : "✓ Marcar Video Completado (+50 XP)"}
        </button>
      </div>
    `;

    stage.querySelectorAll(".vid-step-cb").forEach((cb) => {
      cb.onchange = () => {
        const idx = parseInt(cb.dataset.step, 10);
        prog.steps[idx] = cb.checked;
        saveState();
        renderVideoStage(video);
      };
    });

    document.getElementById("form-video-note").onsubmit = (e) => {
      e.preventDefault();
      const en = document.getElementById("vid-note-en").value.trim();
      const es = document.getElementById("vid-note-es").value.trim();
      if (!en || !es) return;
      prog.notes.unshift({ en, es });
      // Also add to personal dictionary automatically
      state.customWords.unshift({
        id: "uv_" + Date.now(),
        en,
        es,
        pron: "audio",
        cat: "Video-Lecciones",
        level: "Personal",
        exEn: "",
        exEs: "",
        isCustom: true
      });
      state.xp += 10;
      saveState();
      showToast(`✅ "${en}" guardada en tu cuaderno y diccionario (+10 XP)`);
      renderVideosView();
    };

    stage.querySelectorAll(".vid-del-note").forEach((btn) => {
      btn.onclick = () => {
        const i = parseInt(btn.dataset.idx, 10);
        prog.notes.splice(i, 1);
        saveState();
        renderVideosView();
      };
    });

    document.getElementById("btn-complete-video").onclick = () => {
      if (!prog.completed) {
        prog.completed = true;
        prog.steps = [true, true, true, true];
        state.xp += 50;
        saveState();
        showToast("🎉 ¡Video-Lección completada! +50 XP");
        renderVideosView();
      }
    };
  }

  // ==================== EVENT LISTENERS & INIT ====================
  function init() {
    // Nav clicks
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Mobile menu
    document.getElementById("menu-toggle").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
    });

    // Dictionary filters
    document.getElementById("dict-search").addEventListener("input", renderDictionary);
    document.getElementById("dict-clear-search").addEventListener("click", () => {
      document.getElementById("dict-search").value = "";
      renderDictionary();
    });
    document.getElementById("dict-category-filter").addEventListener("change", renderDictionary);
    document.getElementById("dict-level-filter").addEventListener("change", renderDictionary);
    document.getElementById("dict-fav-filter").addEventListener("click", (e) => {
      onlyFavsFilter = !onlyFavsFilter;
      e.currentTarget.classList.toggle("active", onlyFavsFilter);
      renderDictionary();
    });

    // Add Custom Word Modal
    const modal = document.getElementById("modal-add-word");
    const closeModal = () => modal.classList.remove("open");
    document.getElementById("btn-open-add-word").onclick = () => modal.classList.add("open");
    document.getElementById("btn-close-modal").onclick = closeModal;
    document.getElementById("btn-cancel-modal").onclick = closeModal;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    document.getElementById("form-add-word").addEventListener("submit", (e) => {
      e.preventDefault();
      const en = document.getElementById("new-word-en").value.trim();
      const es = document.getElementById("new-word-es").value.trim();
      const pron = document.getElementById("new-word-pron").value.trim();
      const cat = document.getElementById("new-word-cat").value.trim() || "Personal";
      const exEn = document.getElementById("new-word-ex-en").value.trim();
      const exEs = document.getElementById("new-word-ex-es").value.trim();

      if (!en || !es) return;
      state.customWords.unshift({
        id: "u_" + Date.now(),
        en,
        es,
        pron: pron || "audio",
        cat,
        level: "Personal",
        exEn,
        exEs,
        isCustom: true
      });
      saveState();
      e.target.reset();
      closeModal();
      showToast(`✅ "${en}" añadida a tu diccionario`);
      renderDictionary();
    });

    // Add Custom Song Modal
    const songModal = document.getElementById("modal-add-song");
    const closeSongModal = () => songModal.classList.remove("open");
    document.getElementById("btn-open-add-song").onclick = () => songModal.classList.add("open");
    document.getElementById("btn-close-song-modal").onclick = closeSongModal;
    document.getElementById("btn-cancel-song-modal").onclick = closeSongModal;
    songModal.addEventListener("click", (e) => {
      if (e.target === songModal) closeSongModal();
    });

    document.getElementById("form-add-song").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("new-song-title").value.trim();
      const artist = document.getElementById("new-song-artist").value.trim();
      const decade = document.getElementById("new-song-decade").value;
      const urlRaw = document.getElementById("new-song-url").value.trim();
      const ytId = extractYoutubeId(urlRaw);

      if (!ytId) {
        showToast("❌ Enlace o ID de YouTube no válido");
        return;
      }
      if (!state.customSongs) state.customSongs = [];
      const newSong = {
        id: "us_" + Date.now(),
        title,
        artist,
        year: decade,
        decade,
        level: "A1–A2",
        genre: "Personal",
        youtubeId: ytId,
        grammarFocus: "Canción en inglés añadida por ti para práctica auditiva.",
        keyPhrases: []
      };
      state.customSongs.unshift(newSong);
      selectedSongId = newSong.id;
      saveState();
      e.target.reset();
      closeSongModal();
      showToast(`🎵 "${title}" añadida a tu playlist`);
      renderMusicView();
    });

    // Add Custom Learning Video Modal
    const videoModal = document.getElementById("modal-add-video");
    const closeVideoModal = () => videoModal.classList.remove("open");
    document.getElementById("btn-open-add-video").onclick = () => videoModal.classList.add("open");
    document.getElementById("btn-close-video-modal").onclick = closeVideoModal;
    document.getElementById("btn-cancel-video-modal").onclick = closeVideoModal;
    videoModal.addEventListener("click", (e) => {
      if (e.target === videoModal) closeVideoModal();
    });

    document.getElementById("form-add-video").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("new-video-title").value.trim();
      const url = document.getElementById("new-video-url").value.trim();
      const goal = document.getElementById("new-video-goal").value.trim();
      if (!title || !url) return;
      if (!state.customVideos) state.customVideos = [];
      const platform = extractYoutubeId(url) ? "YouTube" : "Facebook";
      const newVid = {
        id: "uvid_" + Date.now(),
        title,
        platform,
        url,
        goal: goal || "Escucha activa, shadowing y extracción de vocabulario."
      };
      state.customVideos.push(newVid);
      selectedVideoId = newVid.id;
      saveState();
      e.target.reset();
      closeVideoModal();
      showToast(`🎬 "${title}" añadida a Video-Lecciones`);
      renderVideosView();
    });

    // Reset progress
    document.getElementById("btn-reset-progress").onclick = () => {
      if (confirm("¿Seguro que deseas reiniciar tu progreso, racha y XP?")) {
        localStorage.removeItem(STORAGE_KEY);
        state = { ...defaultState };
        selectedCourseDay = 1;
        selectedTrainingDay = 1;
        updateSidebarStats();
        switchView("dashboard");
        showToast("Progreso reiniciado.");
      }
    };

    // Load voices for Speech API
    if ("speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
    }

    updateSidebarStats();
    renderDashboard();
  }

  document.addEventListener("DOMContentLoaded", init);
})();

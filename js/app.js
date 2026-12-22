import { VOCAB_CATEGORIES, VOCAB_LIST } from './data/vocab.js';
import { GRAMMAR_CATEGORIES, GRAMMAR_LESSONS } from './data/grammar.js';
import { LISTENING_EXERCISES, SPEAKING_EXERCISES, WRITING_EXERCISES } from './data/skills.js';
import { EXAM_SETS } from './data/exams.js';
import {
  loadState,
  saveState,
  addXp,
  reviewVocabCard,
  exportBackupJson,
  importBackupJson,
  resetAllData
} from './storage.js';
import {
  speakText,
  stopSpeaking,
  isRecognitionSupported,
  startSpeechRecognition,
  calculatePronunciationMatch
} from './speech.js';

let state = loadState();
let currentTab = 'home';

// Sub-view states
let vocabState = { category: 'all', mode: 'flashcard', index: 0, flipped: false };
let grammarState = { category: 'all', activeLessonId: null, answers: {} };
let skillsState = { subTab: 'listening', listenAns: {}, speakResult: {}, recordingId: null };
let examState = { activeExamId: null, qIndex: 0, answers: [], remainingSec: 0, timerId: null, finished: false };

const mainEl = document.getElementById('app-main');
const streakEl = document.getElementById('streak-count');
const settingsModal = document.getElementById('settings-modal');
const settingsBody = document.getElementById('settings-body');
const toastEl = document.getElementById('toast');

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toastEl.classList.add('hidden'), 2400);
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.settings.theme);
}

function updateHeader() {
  streakEl.textContent = state.streak;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function switchTab(tab) {
  stopSpeaking();
  if (examState.timerId) {
    clearInterval(examState.timerId);
    examState.timerId = null;
  }
  currentTab = tab;
  document.querySelectorAll('.tab-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  render();
  mainEl.scrollTop = 0;
}

function render() {
  updateHeader();
  if (currentTab === 'home') renderHome();
  else if (currentTab === 'vocab') renderVocab();
  else if (currentTab === 'grammar') renderGrammar();
  else if (currentTab === 'skills') renderSkills();
  else if (currentTab === 'exams') renderExams();
}

// ==================== 1. HOME ====================
function renderHome() {
  const masteredCount = Object.values(state.vocabSrs).filter((v) => v.reps >= 1).length;
  const grammarCount = Object.keys(state.grammarDone).length;
  const dailyPct = Math.min(100, Math.round((state.dailyXp / state.dailyGoalXp) * 100));
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;

  mainEl.innerHTML = `
    <div class="card hero-card">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <div class="muted" style="font-size:0.8rem;">เป้าหมายวันนี้</div>
          <h2 style="margin:2px 0 6px; font-size:1.35rem;">${state.dailyXp} / ${state.dailyGoalXp} XP</h2>
        </div>
        <div style="text-align:right;">
          <div style="font-size:1.4rem; font-weight:800;">${dailyPct}%</div>
          <div class="muted" style="font-size:0.75rem;">XP สะสม: ${state.xp}</div>
        </div>
      </div>
      <div class="progress-track" style="background:rgba(255,255,255,0.25); margin-top:6px;">
        <div class="progress-fill" style="width:${dailyPct}%; background:#34d399;"></div>
      </div>
      <p class="muted" style="margin:10px 0 0; font-size:0.8rem;">
        ${dailyPct >= 100 ? '🎉 ยอดเยี่ยม! คุณทำเป้าหมายวันนี้ครบแล้ว' : '💡 แนะนำสำหรับระดับ A1-A2: วันละ 15 นาที (ศัพท์ 5 คำ + แกรมม่า 1 บท)'}
      </p>
    </div>

    ${!isStandalone ? `
    <div class="card" style="border-color: var(--primary); background: var(--surface-2);">
      <div style="font-weight:700; font-size:0.9rem; margin-bottom:4px;">📱 วิธีติดตั้งลงหน้าจอ iPhone (iOS)</div>
      <div class="muted" style="font-size:0.8rem;">
        เปิดผ่าน <b>Safari</b> → กดปุ่ม <b>แชร์ (Share ⬆️)</b> ด้านล่าง → เลือก <b>"เพิ่มไปยังหน้าจอโฮม" (Add to Home Screen)</b> เพื่อใช้งานแบบเต็มจอและออฟไลน์ได้ทันที
      </div>
    </div>` : ''}

    <div class="grid-2" style="margin-bottom:14px;">
      <div class="stat-box">
        <div class="stat-value">${masteredCount}<span class="muted" style="font-size:0.85rem;">/${VOCAB_LIST.length}</span></div>
        <div class="stat-label">🗂️ คำศัพท์ที่จำได้</div>
      </div>
      <div class="stat-box">
        <div class="stat-value">${grammarCount}<span class="muted" style="font-size:0.85rem;">/${GRAMMAR_LESSONS.length}</span></div>
        <div class="stat-label">📘 บทเรียนแกรมม่า</div>
      </div>
    </div>

    <div class="section-title"><span>🧭 เส้นทางเรียนตามลำดับ (แนะนำสำหรับคุณ)</span></div>

    <div class="list-item" data-go="vocab" data-cat="foundation">
      <div>
        <span class="badge badge-a1">ขั้นที่ 1 • A1-A2</span>
        <div style="font-weight:700; margin-top:4px;">สะสมคำศัพท์พื้นฐาน & ฟังเสียงอ่าน</div>
        <div class="muted">เริ่มจากคำศัพท์ชีวิตประจำวัน พร้อมระบบทบทวนอัตโนมัติ</div>
      </div>
      <span>→</span>
    </div>

    <div class="list-item" data-go="grammar" data-cat="foundation">
      <div>
        <span class="badge badge-a1">ขั้นที่ 2 • ปูพื้นฐาน</span>
        <div style="font-weight:700; margin-top:4px;">แก้จุดอ่อน Grammar ทีละเรื่อง</div>
        <div class="muted">สรุปภาษาไทยเข้าใจง่าย + จุดที่คนไทยมักพลาด + ควิซ</div>
      </div>
      <span>→</span>
    </div>

    <div class="list-item" data-go="skills">
      <div>
        <span class="badge badge-toeic">ขั้นที่ 3 • ฟัง-พูด-เขียน</span>
        <div style="font-weight:700; margin-top:4px;">ฝึกฟังช้าๆ, พูดใส่ไมค์, และเขียนประโยค</div>
        <div class="muted">ปรับความเร็วเสียง 0.7x ได้ เหมาะสำหรับคนเริ่มต้น</div>
      </div>
      <span>→</span>
    </div>

    <div class="list-item" data-go="exams">
      <div>
        <span class="badge badge-ielts">ขั้นที่ 4 • TOEIC & IELTS</span>
        <div style="font-weight:700; margin-top:4px;">ทดสอบวัดระดับ & จำลองสอบจริง</div>
        <div class="muted">มีจับเวลาและเฉลยอธิบายละเอียดทุกข้อ</div>
      </div>
      <span>→</span>
    </div>
  `;

  mainEl.querySelectorAll('[data-go]').forEach((el) => {
    el.addEventListener('click', () => {
      const target = el.dataset.go;
      if (target === 'vocab' && el.dataset.cat) vocabState.category = el.dataset.cat;
      if (target === 'grammar' && el.dataset.cat) grammarState.category = el.dataset.cat;
      switchTab(target);
    });
  });
}

// ==================== 2. VOCABULARY ====================
function getFilteredVocab() {
  if (vocabState.category === 'all') return VOCAB_LIST;
  return VOCAB_LIST.filter((v) => v.category === vocabState.category);
}

function renderVocab() {
  const list = getFilteredVocab();
  if (vocabState.index >= list.length) vocabState.index = 0;

  const chipsHtml = VOCAB_CATEGORIES.map(
    (c) => `<button class="chip ${vocabState.category === c.id ? 'active' : ''}" data-vcat="${c.id}">${c.label}</button>`
  ).join('');

  const modeHtml = `
    <div class="grid-2" style="margin-bottom:12px;">
      <button class="btn btn-sm ${vocabState.mode === 'flashcard' ? 'btn-primary' : 'btn-outline'}" data-vmode="flashcard">🗂️ Flashcard ทบทวน</button>
      <button class="btn btn-sm ${vocabState.mode === 'list' ? 'btn-primary' : 'btn-outline'}" data-vmode="list">📖 ดูรายการทั้งหมด (${list.length})</button>
    </div>
  `;

  let bodyHtml = '';
  if (vocabState.mode === 'flashcard') {
    const card = list[vocabState.index];
    const srsInfo = state.vocabSrs[card.id];
    const statusBadge = srsInfo
      ? srsInfo.reps > 0
        ? `<span class="badge badge-a1">จำได้แล้ว (${srsInfo.reps} รอบ)</span>`
        : `<span class="badge badge-warn">กำลังทบทวน</span>`
      : `<span class="badge badge-toeic">คำใหม่</span>`;

    bodyHtml = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <span class="muted">คำที่ ${vocabState.index + 1} / ${list.length}</span>
        ${statusBadge}
      </div>

      <div class="flashcard-wrap">
        <div class="flashcard ${vocabState.flipped ? 'flipped' : ''}" id="vocab-card">
          <div class="flashcard-face">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="badge badge-ielts">${card.level} • ${card.pos}</span>
              <button class="btn btn-sm btn-secondary" id="btn-speak-word">🔊 ฟังเสียง</button>
            </div>
            <div style="text-align:center; padding: 20px 0;">
              <div class="word-big">${escapeHtml(card.word)}</div>
              <div class="ipa-text">${escapeHtml(card.ipa)}</div>
            </div>
            <div class="muted" style="text-align:center; font-size:0.8rem;">👆 แตะที่การ์ดเพื่อดูคำแปลและตัวอย่าง</div>
          </div>

          <div class="flashcard-face flashcard-back">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-weight:700;">${escapeHtml(card.word)}</span>
              <button class="btn btn-sm btn-secondary" id="btn-speak-ex">🔊 ฟังประโยค</button>
            </div>
            <div>
              <div style="font-size:1.3rem; font-weight:800; color:var(--primary); margin-bottom:8px;">${escapeHtml(card.thai)}</div>
              <div style="background:var(--bg); padding:10px; border-radius:10px; font-size:0.88rem;">
                <div style="font-weight:600;">"${escapeHtml(card.example)}"</div>
                <div class="muted" style="margin-top:4px;">${escapeHtml(card.exampleTh)}</div>
              </div>
            </div>
            <div class="muted" style="text-align:center; font-size:0.78rem;">ประเมินความจำด้านล่างเพื่อรับ XP</div>
          </div>
        </div>
      </div>

      <div class="srs-row">
        <button class="btn btn-sm btn-danger" data-srs="again">ลืม<br><small>5 นาที</small></button>
        <button class="btn btn-sm btn-warning" data-srs="hard">ยาก<br><small>1 วัน</small></button>
        <button class="btn btn-sm btn-primary" data-srs="good">จำได้<br><small>3 วัน</small></button>
        <button class="btn btn-sm btn-success" data-srs="easy">ง่าย<br><small>4 วัน+</small></button>
      </div>
      <div style="display:flex; justify-content:space-between; margin-top:10px;">
        <button class="btn btn-sm btn-outline" id="btn-prev-card">← ก่อนหน้า</button>
        <button class="btn btn-sm btn-outline" id="btn-next-card">ถัดไป →</button>
      </div>
    `;
  } else {
    bodyHtml = list
      .map(
        (v) => `
      <div class="card" style="padding:12px; margin-bottom:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <span style="font-weight:800; font-size:1.05rem;">${escapeHtml(v.word)}</span>
            <span class="ipa-text" style="font-size:0.8rem; margin-left:6px;">${escapeHtml(v.ipa)}</span>
            <span class="badge badge-a1" style="margin-left:4px;">${v.pos}</span>
          </div>
          <button class="btn btn-sm btn-secondary" data-say="${escapeHtml(v.word)}">🔊</button>
        </div>
        <div style="font-weight:700; color:var(--primary); margin-top:4px;">${escapeHtml(v.thai)}</div>
        <div class="muted" style="font-size:0.82rem; margin-top:4px;">"${escapeHtml(v.example)}"</div>
      </div>`
      )
      .join('');
  }

  mainEl.innerHTML = `<div class="chip-row">${chipsHtml}</div>${modeHtml}${bodyHtml}`;

  mainEl.querySelectorAll('[data-vcat]').forEach((b) =>
    b.addEventListener('click', () => {
      vocabState.category = b.dataset.vcat;
      vocabState.index = 0;
      vocabState.flipped = false;
      renderVocab();
    })
  );
  mainEl.querySelectorAll('[data-vmode]').forEach((b) =>
    b.addEventListener('click', () => {
      vocabState.mode = b.dataset.vmode;
      renderVocab();
    })
  );

  const cardEl = document.getElementById('vocab-card');
  if (cardEl) {
    const currentWord = list[vocabState.index];
    cardEl.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      vocabState.flipped = !vocabState.flipped;
      cardEl.classList.toggle('flipped', vocabState.flipped);
    });
    document.getElementById('btn-speak-word').addEventListener('click', () => {
      speakText(currentWord.word, state.settings.speechRate);
    });
    document.getElementById('btn-speak-ex').addEventListener('click', () => {
      speakText(currentWord.example, state.settings.speechRate);
    });
    mainEl.querySelectorAll('[data-srs]').forEach((b) =>
      b.addEventListener('click', () => {
        reviewVocabCard(state, currentWord.id, b.dataset.srs);
        vocabState.flipped = false;
        vocabState.index = (vocabState.index + 1) % list.length;
        showToast('+5 XP บันทึกความจำแล้ว');
        render();
      })
    );
    document.getElementById('btn-prev-card').addEventListener('click', () => {
      vocabState.flipped = false;
      vocabState.index = (vocabState.index - 1 + list.length) % list.length;
      renderVocab();
    });
    document.getElementById('btn-next-card').addEventListener('click', () => {
      vocabState.flipped = false;
      vocabState.index = (vocabState.index + 1) % list.length;
      renderVocab();
    });
  }

  mainEl.querySelectorAll('[data-say]').forEach((b) =>
    b.addEventListener('click', () => speakText(b.dataset.say, state.settings.speechRate))
  );
}

// ==================== 3. GRAMMAR ====================
function renderGrammar() {
  if (grammarState.activeLessonId) {
    const lesson = GRAMMAR_LESSONS.find((g) => g.id === grammarState.activeLessonId);
    if (lesson) {
      renderGrammarDetail(lesson);
      return;
    }
  }

  const chipsHtml = GRAMMAR_CATEGORIES.map(
    (c) => `<button class="chip ${grammarState.category === c.id ? 'active' : ''}" data-gcat="${c.id}">${c.label}</button>`
  ).join('');

  const filtered =
    grammarState.category === 'all'
      ? GRAMMAR_LESSONS
      : GRAMMAR_LESSONS.filter((g) => g.category === grammarState.category);

  const listHtml = filtered
    .map((g) => {
      const done = state.grammarDone[g.id];
      return `
      <div class="list-item" data-glesson="${g.id}">
        <div>
          <span class="badge badge-toeic">${g.level}</span>
          ${done ? `<span class="badge badge-a1" style="margin-left:4px;">✅ ${done.score}/${done.total}</span>` : ''}
          <div style="font-weight:700; margin-top:4px;">${escapeHtml(g.title)}</div>
          <div class="muted" style="font-size:0.8rem;">${escapeHtml(g.summary)}</div>
        </div>
        <span>→</span>
      </div>`;
    })
    .join('');

  mainEl.innerHTML = `<div class="chip-row">${chipsHtml}</div>${listHtml}`;

  mainEl.querySelectorAll('[data-gcat]').forEach((b) =>
    b.addEventListener('click', () => {
      grammarState.category = b.dataset.gcat;
      renderGrammar();
    })
  );
  mainEl.querySelectorAll('[data-glesson]').forEach((el) =>
    el.addEventListener('click', () => {
      grammarState.activeLessonId = el.dataset.glesson;
      grammarState.answers = {};
      renderGrammar();
      mainEl.scrollTop = 0;
    })
  );
}

function renderGrammarDetail(lesson) {
  const quizHtml = lesson.quiz
    .map((q, qi) => {
      const chosen = grammarState.answers[qi];
      const answered = chosen !== undefined;
      return `
      <div class="card" style="margin-top:12px;">
        <div style="font-weight:700; margin-bottom:10px;">ข้อ ${qi + 1}: ${escapeHtml(q.q)}</div>
        ${q.options
          .map((opt, oi) => {
            let cls = 'quiz-option';
            if (answered) {
              if (oi === q.answer) cls += ' correct';
              else if (oi === chosen) cls += ' wrong';
            }
            return `<button class="${cls}" data-gq="${qi}" data-go="${oi}" ${answered ? 'disabled' : ''}>${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}</button>`;
          })
          .join('')}
        ${answered ? `<div class="explain-box"><b>เฉลย:</b> ${escapeHtml(q.explain)}</div>` : ''}
      </div>`;
    })
    .join('');

  mainEl.innerHTML = `
    <button class="btn btn-sm btn-outline" id="btn-back-grammar" style="margin-bottom:10px;">← กลับหน้ารวมแกรมม่า</button>
    <div class="card">
      <span class="badge badge-toeic">${lesson.level}</span>
      <h2 style="margin:6px 0 8px; font-size:1.15rem;">${escapeHtml(lesson.title)}</h2>
      <p class="muted" style="margin-top:0;">${escapeHtml(lesson.summary)}</p>
      <div class="formula-box">📌 สูตรจำ: ${escapeHtml(lesson.formula)}</div>
      <ul style="padding-left:18px; margin:10px 0; font-size:0.9rem;">
        ${lesson.points.map((p) => `<li style="margin-bottom:6px;">${escapeHtml(p)}</li>`).join('')}
      </ul>
      <div class="explain-box" style="border-left-color:var(--warning); background:var(--warning-soft);">
        <b>⚠️ จุดที่คนไทยมักพลาด:</b> ${escapeHtml(lesson.mistake)}
      </div>
    </div>
    <div class="section-title"><span>🎯 แบบฝึกหัดท้ายบท (${lesson.quiz.length} ข้อ)</span></div>
    ${quizHtml}
  `;

  document.getElementById('btn-back-grammar').addEventListener('click', () => {
    grammarState.activeLessonId = null;
    renderGrammar();
  });

  mainEl.querySelectorAll('[data-gq]').forEach((b) =>
    b.addEventListener('click', () => {
      const qi = Number(b.dataset.gq);
      const oi = Number(b.dataset.go);
      grammarState.answers[qi] = oi;

      if (Object.keys(grammarState.answers).length === lesson.quiz.length) {
        let score = 0;
        lesson.quiz.forEach((q, idx) => {
          if (grammarState.answers[idx] === q.answer) score++;
        });
        state.grammarDone[lesson.id] = { score, total: lesson.quiz.length };
        addXp(state, 15);
        showToast(`จบบทเรียน! ได้ ${score}/${lesson.quiz.length} (+15 XP)`);
        updateHeader();
      }
      renderGrammar();
    })
  );
}

// ==================== 4. SKILLS (LISTEN / SPEAK / WRITE) ====================
function renderSkills() {
  const subTabs = `
    <div class="chip-row">
      <button class="chip ${skillsState.subTab === 'listening' ? 'active' : ''}" data-stab="listening">🎧 ฝึกฟัง</button>
      <button class="chip ${skillsState.subTab === 'speaking' ? 'active' : ''}" data-stab="speaking">🗣️ ฝึกพูด</button>
      <button class="chip ${skillsState.subTab === 'writing' ? 'active' : ''}" data-stab="writing">✍️ ฝึกเขียน</button>
    </div>
  `;

  let body = '';
  if (skillsState.subTab === 'listening') {
    body = `
      <div class="card" style="padding:12px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:0.85rem; font-weight:700;">🎚️ ความเร็วเสียง:</span>
          <div class="speed-row">
            ${[0.7, 0.85, 1.0]
              .map(
                (r) => `<button class="btn btn-sm ${state.settings.speechRate === r ? 'btn-primary' : 'btn-outline'}" data-rate="${r}">${r}x</button>`
              )
              .join('')}
          </div>
        </div>
      </div>
    ` +
      LISTENING_EXERCISES.map((ex) => {
        const chosen = skillsState.listenAns[ex.id];
        const answered = chosen !== undefined;
        return `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <span class="badge badge-toeic">${ex.category}</span>
            ${state.listeningDone[ex.id] ? '<span class="badge badge-a1">✅ ผ่านแล้ว</span>' : ''}
          </div>
          <div style="font-weight:700; margin-bottom:8px;">${escapeHtml(ex.title)}</div>
          <div style="display:flex; gap:8px; margin-bottom:12px;">
            <button class="btn btn-primary btn-sm" data-play="${ex.id}">▶️ เล่นเสียง</button>
            <button class="btn btn-outline btn-sm" data-stop="1">⏹️ หยุด</button>
          </div>
          <div style="font-weight:600; font-size:0.9rem; margin-bottom:8px;">${escapeHtml(ex.question)}</div>
          ${ex.options
            .map((opt, oi) => {
              let cls = 'quiz-option';
              if (answered) {
                if (oi === ex.answer) cls += ' correct';
                else if (oi === chosen) cls += ' wrong';
              }
              return `<button class="${cls}" data-lq="${ex.id}" data-lo="${oi}" ${answered ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
            })
            .join('')}
          ${
            answered
              ? `<div class="explain-box">
                  <div><b>เฉลย:</b> ${escapeHtml(ex.explain)}</div>
                  <div style="margin-top:6px;"><b>Script:</b> "${escapeHtml(ex.audioText)}"</div>
                  <div class="muted" style="margin-top:4px;"><b>แปล:</b> ${escapeHtml(ex.thaiScript)}</div>
                </div>`
              : ''
          }
        </div>`;
      }).join('');
  } else if (skillsState.subTab === 'speaking') {
    const recSupported = isRecognitionSupported();
    body = `
      ${
        !recSupported
          ? `<div class="card" style="background:var(--warning-soft);">⚠️ เบราว์เซอร์นี้ไม่รองรับไมค์ตรวจคำอัตโนมัติ (แนะนำเปิดผ่าน Safari บน iPhone หรือ Chrome) แต่คุณยังกดฟังและฝึกพูดตามได้ครับ</div>`
          : ''
      }
      ${SPEAKING_EXERCISES.map((ex) => {
        const res = skillsState.speakResult[ex.id];
        const isRec = skillsState.recordingId === ex.id;
        return `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="badge badge-ielts">${ex.category}</span>
            ${state.speakingDone[ex.id] ? `<span class="badge badge-a1">คะแนนล่าสุด ${state.speakingDone[ex.id]}%</span>` : ''}
          </div>
          <div style="font-weight:700; margin:6px 0;">${escapeHtml(ex.title)}</div>
          <div class="muted" style="font-size:0.82rem; margin-bottom:8px;">${escapeHtml(ex.prompt)}</div>
          <div style="background:var(--surface-2); padding:12px; border-radius:12px; font-weight:600; margin-bottom:8px;">
            "${escapeHtml(ex.targetSentence)}"
            <div class="muted" style="font-weight:400; font-size:0.8rem; margin-top:4px;">${escapeHtml(ex.thaiHint)}</div>
          </div>
          <div class="muted" style="font-size:0.8rem; margin-bottom:10px;">💡 ${escapeHtml(ex.tip)}</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-sm btn-secondary" data-say-sp="${ex.id}">🔊 ฟังตัวอย่าง</button>
            <button class="btn btn-sm ${isRec ? 'btn-danger' : 'btn-primary'}" data-rec="${ex.id}">
              ${isRec ? '🎙️ กำลังฟัง... พูดเลย' : '🎙️ กดเพื่อพูดตาม'}
            </button>
            <button class="btn btn-sm btn-outline" data-sp-done="${ex.id}">✓ ฝึกพูดแล้ว</button>
          </div>
          ${
            res
              ? `<div class="explain-box" style="margin-top:10px;">
                  <div><b>สิ่งที่ระบบได้ยิน:</b> "${escapeHtml(res.transcript)}"</div>
                  <div style="margin-top:4px;"><b>ความตรงกับประโยค:</b> ${res.score}% ${res.score >= 70 ? '🎉 ดีมาก!' : '💪 ลองพูดช้าๆ ชัดๆ อีกครั้ง'}</div>
                </div>`
              : ''
          }
        </div>`;
      }).join('')}
    `;
  } else {
    body = WRITING_EXERCISES.map((ex) => {
      const draft = state.writingDrafts[ex.id] || '';
      const words = draft.trim() ? draft.trim().split(/\s+/).length : 0;
      const lower = draft.toLowerCase();
      const matchedKw = ex.keywords.filter((k) => lower.includes(k.toLowerCase()));
      return `
      <div class="card">
        <span class="badge badge-ielts">${ex.category}</span>
        <div style="font-weight:700; margin:6px 0;">${escapeHtml(ex.title)}</div>
        <div class="muted" style="font-size:0.85rem; margin-bottom:8px;">${escapeHtml(ex.instruction)}</div>
        <div class="muted" style="font-size:0.8rem; margin-bottom:8px;">💡 ${escapeHtml(ex.thaiTip)}</div>

        <textarea class="textarea" data-winput="${ex.id}" placeholder="พิมพ์คำตอบภาษาอังกฤษของคุณที่นี่...">${escapeHtml(draft)}</textarea>
        <div style="display:flex; justify-content:space-between; align-items:center; margin:8px 0; font-size:0.8rem;">
          <span class="muted">จำนวนคำ: <b>${words}</b> คำ</span>
          <span class="muted">คำแนะนำที่ใช้แล้ว: <b>${matchedKw.length}/${ex.keywords.length}</b> (${ex.keywords.join(', ')})</span>
        </div>

        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-sm btn-primary" data-wsave="${ex.id}">💾 บันทึก (+10 XP)</button>
          <button class="btn btn-sm btn-secondary" data-wmodel="${ex.id}">👁️ ดูคำตอบตัวอย่าง</button>
          <button class="btn btn-sm btn-outline" data-wai="${ex.id}">✨ ให้ AI ตรวจ</button>
        </div>
        <div id="w-feedback-${ex.id}" class="hidden"></div>
      </div>`;
    }).join('');
  }

  mainEl.innerHTML = `${subTabs}${body}`;

  mainEl.querySelectorAll('[data-stab]').forEach((b) =>
    b.addEventListener('click', () => {
      stopSpeaking();
      skillsState.subTab = b.dataset.stab;
      renderSkills();
    })
  );

  // Listening handlers
  mainEl.querySelectorAll('[data-rate]').forEach((b) =>
    b.addEventListener('click', () => {
      state.settings.speechRate = Number(b.dataset.rate);
      saveState(state);
      renderSkills();
    })
  );
  mainEl.querySelectorAll('[data-play]').forEach((b) =>
    b.addEventListener('click', () => {
      const ex = LISTENING_EXERCISES.find((x) => x.id === b.dataset.play);
      if (ex) speakText(ex.audioText, state.settings.speechRate);
    })
  );
  mainEl.querySelectorAll('[data-stop]').forEach((b) => b.addEventListener('click', stopSpeaking));
  mainEl.querySelectorAll('[data-lq]').forEach((b) =>
    b.addEventListener('click', () => {
      const id = b.dataset.lq;
      const oi = Number(b.dataset.lo);
      const ex = LISTENING_EXERCISES.find((x) => x.id === id);
      skillsState.listenAns[id] = oi;
      if (ex && oi === ex.answer && !state.listeningDone[id]) {
        state.listeningDone[id] = true;
        addXp(state, 10);
        showToast('ฟังถูกต้อง! +10 XP');
        updateHeader();
      }
      renderSkills();
    })
  );

  // Speaking handlers
  mainEl.querySelectorAll('[data-say-sp]').forEach((b) =>
    b.addEventListener('click', () => {
      const ex = SPEAKING_EXERCISES.find((x) => x.id === b.dataset.saySp);
      if (ex) speakText(ex.targetSentence, state.settings.speechRate);
    })
  );
  mainEl.querySelectorAll('[data-sp-done]').forEach((b) =>
    b.addEventListener('click', () => {
      const id = b.dataset.spDone;
      if (!state.speakingDone[id]) state.speakingDone[id] = 100;
      addXp(state, 8);
      showToast('บันทึกการฝึกพูดแล้ว +8 XP');
      render();
    })
  );
  mainEl.querySelectorAll('[data-rec]').forEach((b) =>
    b.addEventListener('click', () => {
      const id = b.dataset.rec;
      const ex = SPEAKING_EXERCISES.find((x) => x.id === id);
      if (!ex) return;
      skillsState.recordingId = id;
      renderSkills();
      startSpeechRecognition({
        onResult: (transcript) => {
          const score = calculatePronunciationMatch(ex.targetSentence, transcript);
          skillsState.speakResult[id] = { transcript, score };
          state.speakingDone[id] = Math.max(state.speakingDone[id] || 0, score);
          addXp(state, 10);
          showToast(`ความตรง ${score}% (+10 XP)`);
        },
        onError: (err) => {
          showToast(`ไมค์: ${err}`);
        },
        onEnd: () => {
          skillsState.recordingId = null;
          render();
        }
      });
    })
  );

  // Writing handlers
  mainEl.querySelectorAll('[data-winput]').forEach((ta) =>
    ta.addEventListener('input', () => {
      state.writingDrafts[ta.dataset.winput] = ta.value;
      saveState(state);
    })
  );
  mainEl.querySelectorAll('[data-wsave]').forEach((b) =>
    b.addEventListener('click', () => {
      const id = b.dataset.wsave;
      const text = (state.writingDrafts[id] || '').trim();
      if (text.length < 10) {
        showToast('กรุณาเขียนอย่างน้อย 2-3 ประโยคก่อนบันทึก');
        return;
      }
      addXp(state, 10);
      showToast('บันทึกงานเขียนแล้ว +10 XP');
      updateHeader();
    })
  );
  mainEl.querySelectorAll('[data-wmodel]').forEach((b) =>
    b.addEventListener('click', () => {
      const id = b.dataset.wmodel;
      const ex = WRITING_EXERCISES.find((x) => x.id === id);
      const box = document.getElementById(`w-feedback-${id}`);
      box.className = 'explain-box';
      box.innerHTML = `<b>📝 ตัวอย่างคำตอบที่ดี:</b><div style="white-space:pre-line; margin-top:6px;">${escapeHtml(ex.modelAnswer)}</div>`;
    })
  );
  mainEl.querySelectorAll('[data-wai]').forEach((b) =>
    b.addEventListener('click', async () => {
      const id = b.dataset.wai;
      const ex = WRITING_EXERCISES.find((x) => x.id === id);
      const draft = (state.writingDrafts[id] || '').trim();
      const box = document.getElementById(`w-feedback-${id}`);
      if (!draft) {
        showToast('กรุณาพิมพ์ข้อความก่อนให้ AI ตรวจ');
        return;
      }
      if (!state.settings.geminiApiKey) {
        box.className = 'explain-box';
        box.innerHTML = `💡 ถ้าต้องการให้ AI ช่วยตรวจแกรมม่าและเกลาประโยคแบบละเอียด ให้ใส่ <b>Gemini API Key</b> (ฟรีสำหรับใช้ส่วนตัว) ในเมนู <b>⚙️ ตั้งค่า</b> มุมขวาบนครับ (หรือกด "ดูคำตอบตัวอย่าง" เพื่อเทียบเองได้ฟรีแบบออฟไลน์)`;
        return;
      }
      box.className = 'explain-box';
      box.textContent = '⏳ กำลังให้ AI ตรวจงานเขียน...';
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(state.settings.geminiApiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: `คุณเป็นครูสอนภาษาอังกฤษใจดีสำหรับผู้เรียนระดับ A1-A2 ชาวไทย ช่วยตรวจงานเขียนนี้ตามโจทย์: "${ex.instruction}"\n\nงานเขียนของผู้เรียน:\n"${draft}"\n\nตอบเป็นภาษาไทยสั้นกระชับ 3 ส่วน: 1) จุดที่เขียนได้ดี 2) แก้ไขแกรมม่า/คำศัพท์ (ถ้ามี) 3) ประโยคที่เกลาให้เป็นธรรมชาติมากขึ้น`
                    }
                  ]
                }
              ]
            })
          }
        );
        const data = await res.json();
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'ไม่สามารถเชื่อมต่อ AI ได้ กรุณาตรวจสอบ API Key';
        box.innerHTML = `<b>✨ ผลตรวจจาก AI:</b><div style="white-space:pre-line; margin-top:6px;">${escapeHtml(reply)}</div>`;
      } catch {
        box.textContent = '❌ เกิดข้อผิดพลาดในการเชื่อมต่ออินเทอร์เน็ต หรือ API Key ไม่ถูกต้อง';
      }
    })
  );
}

// ==================== 5. EXAMS ====================
function formatTimer(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function renderExams() {
  if (examState.activeExamId) {
    const exam = EXAM_SETS.find((e) => e.id === examState.activeExamId);
    if (exam) {
      if (examState.finished) renderExamResult(exam);
      else renderExamQuestion(exam);
      return;
    }
  }

  const setsHtml = EXAM_SETS.map(
    (ex) => `
    <div class="card">
      <span class="badge ${ex.badgeClass}">${ex.badge}</span>
      <h3 style="margin:6px 0 4px; font-size:1.05rem;">${escapeHtml(ex.title)}</h3>
      <p class="muted" style="margin:0 0 12px;">${escapeHtml(ex.description)}</p>
      <button class="btn btn-primary btn-full" data-start-exam="${ex.id}">เริ่มทำข้อสอบ (${ex.questions.length} ข้อ)</button>
    </div>`
  ).join('');

  const historyHtml =
    state.examHistory.length > 0
      ? `<div class="section-title"><span>📊 ประวัติคะแนนล่าสุด</span></div>` +
        state.examHistory
          .slice(0, 5)
          .map(
            (h) => `
          <div class="list-item" style="cursor:default;">
            <div>
              <div style="font-weight:700; font-size:0.9rem;">${escapeHtml(h.title)}</div>
              <div class="muted" style="font-size:0.75rem;">${escapeHtml(h.date)}</div>
            </div>
            <span class="badge badge-a1" style="font-size:0.85rem;">${h.score}/${h.total}</span>
          </div>`
          )
          .join('')
      : '';

  mainEl.innerHTML = `${setsHtml}${historyHtml}`;

  mainEl.querySelectorAll('[data-start-exam]').forEach((b) =>
    b.addEventListener('click', () => {
      const ex = EXAM_SETS.find((x) => x.id === b.dataset.startExam);
      if (!ex) return;
      examState = {
        activeExamId: ex.id,
        qIndex: 0,
        answers: new Array(ex.questions.length).fill(null),
        remainingSec: ex.durationSec,
        finished: false,
        timerId: null
      };
      examState.timerId = setInterval(() => {
        examState.remainingSec--;
        const tEl = document.getElementById('exam-timer');
        if (tEl) tEl.textContent = formatTimer(Math.max(0, examState.remainingSec));
        if (examState.remainingSec <= 0) {
          finishExam(ex);
        }
      }, 1000);
      renderExams();
    })
  );
}

function finishExam(exam) {
  if (examState.timerId) {
    clearInterval(examState.timerId);
    examState.timerId = null;
  }
  stopSpeaking();
  examState.finished = true;
  let score = 0;
  exam.questions.forEach((q, idx) => {
    if (examState.answers[idx] === q.answer) score++;
  });
  state.examHistory.unshift({
    id: exam.id,
    title: exam.title,
    score,
    total: exam.questions.length,
    date: new Date().toLocaleDateString('th-TH', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
  });
  state.examHistory = state.examHistory.slice(0, 20);
  addXp(state, 20 + score * 3);
  renderExams();
}

function renderExamQuestion(exam) {
  const q = exam.questions[examState.qIndex];
  const selected = examState.answers[examState.qIndex];

  mainEl.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
      <button class="btn btn-sm btn-outline" id="btn-quit-exam">✕ ออก</button>
      <span class="badge badge-warn" id="exam-timer">⏱️ ${formatTimer(examState.remainingSec)}</span>
      <span class="muted">ข้อ ${examState.qIndex + 1}/${exam.questions.length}</span>
    </div>

    <div class="progress-track" style="margin-bottom:14px;">
      <div class="progress-fill" style="width:${((examState.qIndex + 1) / exam.questions.length) * 100}%;"></div>
    </div>

    <div class="card">
      ${
        q.passage
          ? `<div style="background:var(--bg); padding:12px; border-radius:10px; font-size:0.88rem; margin-bottom:12px; border:1px solid var(--border);">${escapeHtml(q.passage)}</div>`
          : ''
      }
      ${
        q.audioText
          ? `<div style="margin-bottom:12px;">
              <button class="btn btn-secondary btn-full" id="btn-exam-audio">🔊 กดฟังเสียงข้อสอบ</button>
            </div>`
          : ''
      }
      <div style="font-weight:700; font-size:1rem; margin-bottom:12px;">${escapeHtml(q.q)}</div>
      ${q.options
        .map(
          (opt, oi) =>
            `<button class="quiz-option ${selected === oi ? 'selected' : ''}" data-eopt="${oi}">${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}</button>`
        )
        .join('')}
    </div>

    <div style="display:flex; justify-content:space-between; gap:10px;">
      <button class="btn btn-outline" id="btn-eprev" ${examState.qIndex === 0 ? 'disabled' : ''}>← ย้อนกลับ</button>
      ${
        examState.qIndex < exam.questions.length - 1
          ? `<button class="btn btn-primary" id="btn-enext" style="flex:1;">ข้อถัดไป →</button>`
          : `<button class="btn btn-success" id="btn-esubmit" style="flex:1;">ส่งคำตอบ ✓</button>`
      }
    </div>
  `;

  document.getElementById('btn-quit-exam').addEventListener('click', () => {
    clearInterval(examState.timerId);
    examState.activeExamId = null;
    renderExams();
  });
  document.getElementById('btn-exam-audio')?.addEventListener('click', () => {
    speakText(q.audioText, state.settings.speechRate);
  });
  mainEl.querySelectorAll('[data-eopt]').forEach((b) =>
    b.addEventListener('click', () => {
      examState.answers[examState.qIndex] = Number(b.dataset.eopt);
      renderExams();
    })
  );
  document.getElementById('btn-eprev')?.addEventListener('click', () => {
    examState.qIndex--;
    renderExams();
  });
  document.getElementById('btn-enext')?.addEventListener('click', () => {
    examState.qIndex++;
    renderExams();
  });
  document.getElementById('btn-esubmit')?.addEventListener('click', () => finishExam(exam));
}

function renderExamResult(exam) {
  let score = 0;
  exam.questions.forEach((q, idx) => {
    if (examState.answers[idx] === q.answer) score++;
  });
  const pct = Math.round((score / exam.questions.length) * 100);

  const reviewHtml = exam.questions
    .map((q, idx) => {
      const userAns = examState.answers[idx];
      const ok = userAns === q.answer;
      return `
      <div class="card">
        <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
          <b>ข้อ ${idx + 1}</b>
          <span class="badge ${ok ? 'badge-a1' : 'badge-warn'}">${ok ? '✓ ถูก' : '✕ ผิด'}</span>
        </div>
        <div style="font-size:0.9rem; margin-bottom:6px;">${escapeHtml(q.q)}</div>
        <div class="muted" style="font-size:0.82rem;">คุณตอบ: ${userAns !== null ? escapeHtml(q.options[userAns]) : 'ไม่ได้ตอบ'} | เฉลย: <b>${escapeHtml(q.options[q.answer])}</b></div>
        <div class="explain-box">${escapeHtml(q.explain)}</div>
      </div>`;
    })
    .join('');

  mainEl.innerHTML = `
    <div class="card hero-card" style="text-align:center;">
      <div style="font-size:2rem;">${pct >= 70 ? '🎉' : '💪'}</div>
      <h2 style="margin:4px 0;">ได้คะแนน ${score} / ${exam.questions.length} (${pct}%)</h2>
      <p class="muted" style="margin:0;">${pct >= 70 ? 'พื้นฐานดีมาก! พร้อมขยับไปบทถัดไปได้เลย' : 'ทบทวนเฉลยด้านล่างแล้วลองใหม่อีกครั้งนะครับ'}</p>
    </div>
    <button class="btn btn-primary btn-full" id="btn-exam-done" style="margin-bottom:14px;">กลับหน้ารวมข้อสอบ</button>
    ${reviewHtml}
  `;

  document.getElementById('btn-exam-done').addEventListener('click', () => {
    examState.activeExamId = null;
    renderExams();
  });
}

// ==================== SETTINGS & BACKUP ====================
function openSettings() {
  settingsBody.innerHTML = `
    <div class="card" style="margin-bottom:12px;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <div style="font-weight:700;">🌙 โหมดมืด (Dark Mode)</div>
          <div class="muted" style="font-size:0.78rem;">สบายตาเวลาอ่านตอนกลางคืน</div>
        </div>
        <button class="btn btn-sm ${state.settings.theme === 'dark' ? 'btn-primary' : 'btn-outline'}" id="btn-toggle-theme">
          ${state.settings.theme === 'dark' ? 'เปิดอยู่' : 'ปิดอยู่'}
        </button>
      </div>
    </div>

    <div class="card" style="margin-bottom:12px;">
      <div style="font-weight:700; margin-bottom:6px;">✨ Gemini API Key (ไม่บังคับ)</div>
      <div class="muted" style="font-size:0.78rem; margin-bottom:8px;">ใส่เฉพาะกรณีต้องการให้ AI ช่วยตรวจและเกลา Writing (คีย์เก็บไว้ในเครื่องคุณเท่านั้น)</div>
      <input class="input" type="password" id="input-gemini-key" placeholder="AIza..." value="${escapeHtml(state.settings.geminiApiKey)}" />
      <button class="btn btn-sm btn-primary" id="btn-save-key" style="margin-top:8px;">บันทึก API Key</button>
    </div>

    <div class="card" style="margin-bottom:12px;">
      <div style="font-weight:700; margin-bottom:6px;">💾 สำรองและกู้คืนข้อมูลส่วนตัว</div>
      <div class="muted" style="font-size:0.78rem; margin-bottom:10px;">ข้อมูลทั้งหมดเก็บอยู่ในเครื่อง iPhone ของคุณ แนะนำให้ส่งออกไฟล์เก็บไว้เป็นระยะ</div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button class="btn btn-sm btn-secondary" id="btn-export">⬇️ ส่งออก (.json)</button>
        <label class="btn btn-sm btn-outline" style="cursor:pointer;">
          ⬆️ นำเข้าไฟล์สำรอง
          <input type="file" id="input-import" accept=".json,application/json" class="hidden" />
        </label>
      </div>
    </div>

    <button class="btn btn-sm btn-danger btn-full" id="btn-reset-all">🗑️ ล้างข้อมูลการเรียนทั้งหมด</button>
  `;

  settingsModal.classList.remove('hidden');

  document.getElementById('btn-toggle-theme').addEventListener('click', () => {
    state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
    saveState(state);
    applyTheme();
    openSettings();
  });

  document.getElementById('btn-save-key').addEventListener('click', () => {
    state.settings.geminiApiKey = document.getElementById('input-gemini-key').value.trim();
    saveState(state);
    showToast('บันทึก API Key เรียบร้อย');
  });

  document.getElementById('btn-export').addEventListener('click', () => {
    const blob = new Blob([exportBackupJson(state)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `engstep-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('ดาวน์โหลดไฟล์สำรองแล้ว');
  });

  document.getElementById('input-import').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      state = importBackupJson(text);
      applyTheme();
      settingsModal.classList.add('hidden');
      render();
      showToast('กู้คืนข้อมูลสำเร็จ!');
    } catch (err) {
      showToast(err.message || 'ไม่สามารถอ่านไฟล์ได้');
    }
  });

  document.getElementById('btn-reset-all').addEventListener('click', () => {
    if (confirm('ยืนยันล้างคะแนนและประวัติการเรียนทั้งหมดใช่ไหม?')) {
      state = resetAllData();
      settingsModal.classList.add('hidden');
      render();
      showToast('รีเซ็ตข้อมูลเรียบร้อย');
    }
  });
}

// ==================== INIT ====================
document.querySelectorAll('.tab-item').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});
document.getElementById('btn-settings').addEventListener('click', openSettings);
document.getElementById('btn-close-settings').addEventListener('click', () => {
  settingsModal.classList.add('hidden');
});
settingsModal.addEventListener('click', (e) => {
  if (e.target === settingsModal) settingsModal.classList.add('hidden');
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

applyTheme();
render();

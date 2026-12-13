// MA1101 Calculus I — Ultimate UAS Study Hub Controller
// Hash Routing · Command Palette (Ctrl+K) · State Persistence · KaTeX Auto-Render

import { DATA_CH3_4 } from './data-ch3-4.js';
import { DATA_CH5 } from './data-ch5.js';
import { DATA_CH6 } from './data-ch6.js';
import { DECISION_MATRICES, FLASHCARDS, DIAGNOSTIC_QUIZ, MOCK_EXAMS } from './data-quizzes.js';
import { mountRiemannVisualizer, mountVolumeVisualizer, mountCoolingVisualizer } from './visualizers.js';

const ALL_SECTIONS = [...DATA_CH3_4, ...DATA_CH5, ...DATA_CH6];
const SECTION_BY_ID = new Map(ALL_SECTIONS.map((s) => [s.id, s]));

const CHAPTER_GROUPS = [
  { chapter: 3, title: 'Ch. 3 · Antiderivatives & ODEs', sections: ALL_SECTIONS.filter((s) => s.chapter === 3) },
  { chapter: 4, title: 'Ch. 4 · The Definite Integral', sections: ALL_SECTIONS.filter((s) => s.chapter === 4) },
  { chapter: 5, title: 'Ch. 5 · Applications of Integral', sections: ALL_SECTIONS.filter((s) => s.chapter === 5) },
  { chapter: 6, title: 'Ch. 6 · Transcendentals & ODEs', sections: ALL_SECTIONS.filter((s) => s.chapter === 6) }
];

// Build flat formula index for Cram Sheet, Panic Sheet & Search
const ALL_FORMULAS = ALL_SECTIONS.flatMap((sec) =>
  sec.formulas.map((f) => ({
    ...f,
    sectionId: sec.id,
    sectionNumber: sec.number,
    sectionTitle: sec.title,
    chapter: sec.chapter,
    chapterTitle: sec.chapterTitle
  }))
);

// ============================================================================
// Persistent State (localStorage)
// ============================================================================
const STORAGE_KEYS = {
  mastered: 'ma1101_mastered',
  bookmarks: 'ma1101_bookmarks',
  theme: 'ma1101_theme',
  quizBest: 'ma1101_quiz_best',
  flashcardsKnown: 'ma1101_flashcards_known',
  mockScores: 'ma1101_mock_scores',
  scratchpads: 'ma1101_scratchpads'
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota / privacy mode errors gracefully
  }
}

const state = {
  mastered: new Set(readJSON(STORAGE_KEYS.mastered, [])),
  bookmarks: new Set(readJSON(STORAGE_KEYS.bookmarks, [])),
  quizBest: readJSON(STORAGE_KEYS.quizBest, null),
  flashcardsKnown: new Set(readJSON(STORAGE_KEYS.flashcardsKnown, [])),
  mockScores: readJSON(STORAGE_KEYS.mockScores, {}),
  scratchpads: readJSON(STORAGE_KEYS.scratchpads, {}),
  lastStudySection: 'ch-3-8',
  cramChapterFilter: 'all',
  practiceTab: 'mock', // 'mock' | 'flashcards' | 'quiz'
  activeMockId: 'mock-a',
  flashcardIndex: 0,
  flashcardFlipped: false,
  quizAnswers: {},
  activeRedraws: [],
  timerInterval: null,
  timerSecondsLeft: 90 * 60,
  timerRunning: false
};

// ============================================================================
// KaTeX Rendering Helper
// ============================================================================
let katexWaitQueue = [];

function renderMath(element) {
  if (!element) return;
  if (typeof window.renderMathInElement === 'function') {
    try {
      window.renderMathInElement(element, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false,
        strict: 'ignore'
      });
    } catch (err) {
      console.warn('KaTeX render warning:', err);
    }
  } else {
    katexWaitQueue.push(element);
  }
}

function flushKatexQueue() {
  if (typeof window.renderMathInElement !== 'function') return;
  const items = katexWaitQueue.splice(0);
  items.forEach((el) => {
    if (document.contains(el)) renderMath(el);
  });
}

// ============================================================================
// Toast Feedback
// ============================================================================
function showToast(message) {
  const region = document.getElementById('toast-region');
  if (!region) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  region.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 2400);
}

// ============================================================================
// Theme Management (Default Dark + Light Toggle)
// ============================================================================
function applyTheme(theme) {
  const valid = theme === 'light' ? 'light' : 'dark';
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) meta.content = valid;
  document.documentElement.dataset.theme = valid;
  try {
    localStorage.setItem(STORAGE_KEYS.theme, valid);
  } catch {
    // ignore
  }
  state.activeRedraws.forEach((fn) => fn());
}

function toggleTheme() {
  const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  showToast(`Switched to ${next === 'dark' ? 'Academic Obsidian (Dark)' : 'Daylight Paper (Light)'}`);
}

window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEYS.theme && (e.newValue === 'light' || e.newValue === 'dark')) {
    applyTheme(e.newValue);
  }
});

// ============================================================================
// State Mutations
// ============================================================================
function toggleMastered(sectionId) {
  if (state.mastered.has(sectionId)) {
    state.mastered.delete(sectionId);
  } else {
    state.mastered.add(sectionId);
    showToast(`Marked §${SECTION_BY_ID.get(sectionId)?.number} as Mastered!`);
  }
  writeJSON(STORAGE_KEYS.mastered, [...state.mastered]);
  updateSidebarProgress();
  updateSidebarActiveStates(getRoute());
}

function toggleBookmark(formulaId) {
  const added = !state.bookmarks.has(formulaId);
  if (added) {
    state.bookmarks.add(formulaId);
    showToast('Saved formula to My Panic Sheet ★');
  } else {
    state.bookmarks.delete(formulaId);
    showToast('Removed formula from My Panic Sheet');
  }
  writeJSON(STORAGE_KEYS.bookmarks, [...state.bookmarks]);
  updateBookmarkCounters();
  return added;
}

function updateBookmarkCounters() {
  const badge = document.getElementById('sidebar-bookmark-count');
  if (badge) badge.textContent = String(state.bookmarks.size);
}

function updateSidebarProgress() {
  const total = ALL_SECTIONS.length;
  const done = state.mastered.size;
  const pct = Math.round((done / total) * 100);

  const pctEl = document.getElementById('readiness-percent');
  const fillEl = document.getElementById('readiness-bar-fill');
  const trackEl = document.getElementById('readiness-bar-track');
  const countEl = document.getElementById('readiness-count');

  if (pctEl) pctEl.textContent = `${pct}%`;
  if (fillEl) fillEl.style.width = `${pct}%`;
  if (trackEl) trackEl.setAttribute('aria-valuenow', String(pct));
  if (countEl) countEl.textContent = `${done} / ${total} sections mastered`;

  CHAPTER_GROUPS.forEach((grp) => {
    const mini = document.querySelector(`[data-ch-progress="${grp.chapter}"]`);
    if (mini) {
      const chDone = grp.sections.filter((s) => state.mastered.has(s.id)).length;
      mini.textContent = `${chDone}/${grp.sections.length}`;
    }
  });

  document.querySelectorAll('.mastery-check-btn').forEach((btn) => {
    const id = btn.dataset.masteryId;
    const isDone = state.mastered.has(id);
    btn.setAttribute('aria-pressed', String(isDone));
    btn.title = isDone ? 'Mark as not mastered' : 'Mark section mastered';
  });
}

// ============================================================================
// Sidebar Rendering
// ============================================================================
function renderSidebar() {
  const nav = document.getElementById('syllabus-nav');
  if (!nav) return;

  nav.innerHTML = CHAPTER_GROUPS.map((grp) => {
    const chDone = grp.sections.filter((s) => state.mastered.has(s.id)).length;
    return `
      <details class="chapter-group" open>
        <summary class="chapter-summary">
          <svg class="chapter-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>
          <span>${grp.title}</span>
          <span class="chapter-progress-mini" data-ch-progress="${grp.chapter}">${chDone}/${grp.sections.length}</span>
        </summary>
        <ul class="chapter-links">
          ${grp.sections.map((sec) => {
            const done = state.mastered.has(sec.id);
            return `
              <li class="sub-nav-row" data-sec-row="${sec.id}">
                <a href="#${sec.id}" class="sub-nav-link" title="${sec.number} ${sec.title}">
                  <span class="sub-nav-num">${sec.number}</span>
                  <span class="sub-nav-title">${sec.title}</span>
                </a>
                <button type="button" class="mastery-check-btn" data-mastery-id="${sec.id}" aria-pressed="${done}" aria-label="Toggle mastery for section ${sec.number}">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </button>
              </li>
            `;
          }).join('')}
        </ul>
      </details>
    `;
  }).join('');

  nav.addEventListener('click', (e) => {
    const checkBtn = e.target.closest('.mastery-check-btn');
    if (checkBtn) {
      e.preventDefault();
      e.stopPropagation();
      const id = checkBtn.dataset.masteryId;
      toggleMastered(id);
      // Sync big mastery button if currently viewing this section
      const bigBtn = document.querySelector(`[data-big-mastery="${id}"]`);
      if (bigBtn) {
        const isDone = state.mastered.has(id);
        bigBtn.setAttribute('aria-pressed', String(isDone));
        bigBtn.querySelector('span').textContent = isDone ? 'Mastered ✓' : 'Mark as Mastered';
      }
      return;
    }

    if (e.target.closest('.sub-nav-link')) {
      closeMobileSidebar();
    }
  });

  updateSidebarProgress();
  updateBookmarkCounters();
}

function updateSidebarActiveStates(route) {
  document.querySelectorAll('.sub-nav-row').forEach((row) => {
    row.classList.toggle('active', row.dataset.secRow === route);
  });
  document.querySelectorAll('.nav-pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.route === route);
  });

  // Update Top Mode Switcher active indicator
  let activeMode = 'study';
  if (route === 'cram') activeMode = 'cram';
  else if (route === 'practice') activeMode = 'practice';

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.mode === activeMode));
  });
}

// ============================================================================
// Reusable UI Components
// ============================================================================
function starIconSVG() {
  return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
}

function plainLabel(str) {
  return String(str).replace(/\$+/g, '').replace(/\\([a-zA-Z]+)/g, '$1').replace(/"/g, '&quot;');
}

function renderFormulaCardHTML(f, showSectionBadge = false) {
  const starred = state.bookmarks.has(f.id);
  const ariaTitle = plainLabel(f.title);
  return `
    <article class="formula-card" data-formula-card="${f.id}">
      <div class="formula-card-top">
        <div>
          ${showSectionBadge ? `<a href="#${f.sectionId}" class="cram-sec-link">§${f.sectionNumber} · ${f.sectionTitle}</a>` : ''}
          <div class="formula-title">${f.title}</div>
        </div>
        <button type="button" class="star-btn" data-star-id="${f.id}" aria-pressed="${starred}" aria-label="Bookmark ${ariaTitle} to My Panic Sheet" title="Star to My Panic Sheet">
          ${starIconSVG()}
        </button>
      </div>
      <div class="formula-math">$$${f.latex}$$</div>
      <p class="formula-note">${f.note}</p>
    </article>
  `;
}

function renderDecisionMatrixHTML(matrixId) {
  const m = DECISION_MATRICES[matrixId];
  if (!m) return '';
  return `
    <section class="matrix-card" data-matrix="${m.id}">
      <div class="matrix-head">
        <div>
          <span class="badge badge-cyan" style="margin-bottom:6px">Decision Framework</span>
          <h3>${m.title}</h3>
          <p class="muted" style="margin:4px 0 0;font-size:0.84rem">${m.subtitle}</p>
        </div>
      </div>
      <div class="matrix-toggles" role="group" aria-label="Filter ${m.title}">
        ${m.toggles.map((t, i) => `
          <button type="button" class="toggle-pill" data-matrix-filter="${t.id}" aria-pressed="${i === 0 ? 'true' : 'false'}">${t.label}</button>
        `).join('')}
      </div>
      <div tabindex="0" role="region" aria-label="${m.title}" class="table-wrapper">
        <table class="decision-table">
          <thead>
            <tr>${m.columns.map((col) => `<th scope="col">${col}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${m.rows.map((row) => `
              <tr data-row-tag="${row.tag}">
                <th scope="row">${row.method}</th>
                <td data-label="${m.columns[1]}">${row.signal}</td>
                <td data-label="${m.columns[2]}">${row.action}</td>
                <td data-label="${m.columns[3]}">${row.trap}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function wireDecisionMatrices(root) {
  root.querySelectorAll('.matrix-card').forEach((card) => {
    const buttons = card.querySelectorAll('.toggle-pill');
    const rows = card.querySelectorAll('tbody tr');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.matrixFilter;
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        rows.forEach((row) => {
          const match = filter === 'all' || row.dataset.rowTag === filter;
          row.hidden = !match;
          row.classList.toggle('row-highlight', filter !== 'all' && match);
        });
      });
    });
  });
}

function wireBookmarkButtons(root, onUnbookmark) {
  root.querySelectorAll('[data-star-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.starId;
      const isNowStarred = toggleBookmark(id);
      btn.setAttribute('aria-pressed', String(isNowStarred));
      if (!isNowStarred && typeof onUnbookmark === 'function') {
        onUnbookmark(id);
      }
    });
  });
}

// ============================================================================
// View 1: Dashboard / Overview
// ============================================================================
function renderOverview(root) {
  const total = ALL_SECTIONS.length;
  const done = state.mastered.size;
  const pct = Math.round((done / total) * 100);
  const quizBestLabel = state.quizBest !== null ? `${state.quizBest}%` : '—';
  const mockValues = Object.values(state.mockScores);
  const mockBestLabel = mockValues.length ? `${Math.max(...mockValues)}/100` : '—';

  root.innerHTML = `
    <section class="hero-card">
      <div class="hero-eyebrow">
        <span class="badge badge-indigo">MA1101 · Calculus I</span>
        <span class="badge badge-cyan">Varberg, Purcell, Rigdon 9th Ed.</span>
        <span class="badge badge-emerald">21 Sections · Ch. 3.8–6.6</span>
      </div>
      <h1>Ultimate UAS Study Hub</h1>
      <p class="hero-subtitle">
        Zero-placeholder, exam-maxed revision workspace covering every single theorem, formula, decision framework, exam trap, interactive visualizer, and worked essay problem from Antiderivatives through First-Order Linear ODEs.
      </p>
      <div class="hero-actions">
        <a href="#${state.lastStudySection}" class="btn-primary">Continue Studying (§${SECTION_BY_ID.get(state.lastStudySection)?.number})</a>
        <a href="#cram" class="btn-secondary">Open Cram Cheat Sheet</a>
        <a href="#practice" class="btn-secondary">Launch Mock UAS Simulator</a>
        <a href="#decisions" class="btn-secondary">4 Decision Matrices</a>
      </div>
    </section>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">Exam Readiness</div>
        <div class="stat-value" style="color:var(--emerald-text)">${pct}%</div>
        <div class="stat-sub">${done} of ${total} sections mastered</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Panic Sheet Stars</div>
        <div class="stat-value" style="color:var(--amber-text)">${state.bookmarks.size}</div>
        <div class="stat-sub">of ${ALL_FORMULAS.length} core formulas</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Trap Quiz High Score</div>
        <div class="stat-value" style="color:var(--cyan-text)">${quizBestLabel}</div>
        <div class="stat-sub">12 high-yield pitfalls</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Best Mock UAS</div>
        <div class="stat-value" style="color:var(--indigo-text)">${mockBestLabel}</div>
        <div class="stat-sub">3 timed 4-essay finals</div>
      </div>
    </div>

    <div class="section-heading">
      <h2>Complete UAS Syllabus Roadmap (Ch. 3.8 – 6.6)</h2>
      <span class="muted mono" style="font-size:0.78rem">Press ⌘K / Ctrl+K anytime to jump</span>
    </div>

    <div class="chapter-roadmap-grid">
      ${CHAPTER_GROUPS.map((grp) => {
        const chDone = grp.sections.filter((s) => state.mastered.has(s.id)).length;
        return `
          <div class="chapter-card">
            <div class="chapter-card-head">
              <div>
                <span class="badge badge-indigo">Chapter ${grp.chapter}</span>
                <h3>${grp.sections[0].chapterTitle}</h3>
              </div>
              <span class="mono muted" style="font-size:0.8rem">${chDone}/${grp.sections.length}</span>
            </div>
            <div class="chapter-sub-list">
              ${grp.sections.map((sec) => {
                const isDone = state.mastered.has(sec.id);
                return `
                  <a href="#${sec.id}" class="chapter-sub-item">
                    <span class="sub-left">
                      <span class="sub-nav-num">${sec.number}</span>
                      <span class="sub-name">${sec.title}</span>
                    </span>
                    <span class="check-pill ${isDone ? 'done' : ''}">${isDone ? 'Mastered' : sec.examWeight === 'Guaranteed UAS' ? 'High Yield' : 'Study'}</span>
                  </a>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// ============================================================================
// View 2: Sub-Chapter Deep Study View
// ============================================================================
function renderSubchapter(root, sec) {
  state.lastStudySection = sec.id;
  const idx = ALL_SECTIONS.findIndex((s) => s.id === sec.id);
  const prev = idx > 0 ? ALL_SECTIONS[idx - 1] : null;
  const next = idx < ALL_SECTIONS.length - 1 ? ALL_SECTIONS[idx + 1] : null;
  const isMastered = state.mastered.has(sec.id);

  const weightClass = sec.examWeight === 'Guaranteed UAS' ? 'badge-rose' : sec.examWeight === 'High Yield' ? 'badge-amber' : 'badge-indigo';

  root.innerHTML = `
    <header class="subchapter-header">
      <div>
        <div class="breadcrumb">
          <a href="#overview">Syllabus</a>
          <span>/</span>
          <span>Chapter ${sec.chapter}: ${sec.chapterTitle}</span>
          <span class="badge ${weightClass}">${sec.examWeight}</span>
        </div>
        <h1><span class="mono" style="color:var(--indigo-text)">${sec.number}</span> ${sec.title}</h1>
      </div>
      <button type="button" class="mastery-toggle-large" data-big-mastery="${sec.id}" aria-pressed="${isMastered}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        <span>${isMastered ? 'Mastered ✓' : 'Mark as Mastered'}</span>
      </button>
    </header>

    <section class="intuition-card" aria-label="Core intuition">
      <div class="intuition-label">Intuition &amp; Mental Model</div>
      <p>${sec.intuition}</p>
    </section>

    <!-- (A) Core Concept & Formulas -->
    <section class="study-block">
      <div class="block-header">
        <h2 class="block-title"><span class="block-accent-bar accent-indigo"></span>Core Concepts &amp; Essential Formulas</h2>
        <span class="muted" style="font-size:0.78rem">Star ★ any formula for your Panic Sheet</span>
      </div>
      <div class="formula-grid">
        ${sec.formulas.map((f) => renderFormulaCardHTML(f, false)).join('')}
      </div>
    </section>

    <!-- Optional Interactive HTML5 Canvas Visualizer -->
    ${sec.visualizer ? `<div id="sec-visualizer-mount"></div>` : ''}

    <!-- Optional Embedded Decision Matrix -->
    ${sec.decisionMatrixId ? renderDecisionMatrixHTML(sec.decisionMatrixId) : ''}

    <!-- (B) Key Theorems & Conditions -->
    <section class="study-block">
      <div class="block-header">
        <h2 class="block-title"><span class="block-accent-bar accent-indigo"></span>Key Theorems &amp; Exam Conditions</h2>
      </div>
      <div class="theorem-list">
        ${sec.theorems.map((t) => `
          <article class="theorem-card">
            <h3 class="theorem-name">${t.name}</h3>
            <p class="theorem-statement">${t.statement}</p>
            <div class="theorem-meta">
              <div class="theorem-meta-item">
                <strong>Required Conditions</strong>
                <span>${t.conditions}</span>
              </div>
              <div class="theorem-meta-item">
                <strong>Exam Insight</strong>
                <span>${t.insight}</span>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <!-- (C) Exam Traps / Common Mistakes -->
    <section class="study-block">
      <div class="block-header">
        <h2 class="block-title"><span class="block-accent-bar accent-rose"></span>Exam Traps &amp; Common Pitfalls</h2>
      </div>
      <div class="trap-list">
        ${sec.traps.map((tr) => `
          <article class="trap-card">
            <div class="trap-head">
              <span class="badge badge-rose">TRAP</span>
              <strong>${tr.title}</strong>
            </div>
            <div class="trap-grid">
              <div class="trap-wrong">
                <span class="trap-wrong-tag">✕ Common Mistake</span>
                <span>${tr.mistake}</span>
              </div>
              <div class="trap-fix">
                <span class="trap-fix-tag">✓ Exam-Proof Fix</span>
                <span>${tr.fix}</span>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <!-- (D) Active Recall Worked Examples -->
    <section class="study-block">
      <div class="block-header">
        <h2 class="block-title"><span class="block-accent-bar accent-emerald"></span>Active Recall Worked Examples (UAS Level)</h2>
        <span class="badge badge-emerald">Try before revealing!</span>
      </div>
      <div class="example-list">
        ${sec.examples.map((ex, i) => `
          <article class="example-card">
            <div class="example-top">
              <h3 class="example-title">Example ${i + 1}: ${ex.title}</h3>
              <span class="badge badge-emerald">${ex.difficulty}</span>
            </div>
            <div class="example-problem">${ex.problem}</div>
            <div class="recall-stack">
              <details class="recall-details hint-box">
                <summary>Show Hint</summary>
                <div class="recall-body">${ex.hint}</div>
              </details>
              <details class="recall-details solution-box">
                <summary>Reveal Step-by-Step Solution</summary>
                <div class="recall-body">
                  <ol class="solution-steps">
                    ${ex.steps.map((st) => `
                      <li class="solution-step">
                        <span class="step-label">${st.label}</span>
                        <div>${st.detail}</div>
                      </li>
                    `).join('')}
                  </ol>
                  <div class="final-answer-box">
                    <span class="mono" style="font-size:0.75rem;color:var(--emerald-text);display:block;margin-bottom:4px">FINAL ANSWER</span>
                    <div>${ex.finalAnswer}</div>
                  </div>
                </div>
              </details>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <!-- Prev / Next Navigation -->
    <nav class="subchapter-pager" aria-label="Adjacent sub-chapters">
      ${prev ? `
        <a href="#${prev.id}" class="pager-link prev">
          <span class="pager-dir">← Previous</span>
          <span class="pager-title">${prev.number} ${prev.title}</span>
        </a>
      ` : '<div></div>'}
      ${next ? `
        <a href="#${next.id}" class="pager-link next">
          <span class="pager-dir">Next →</span>
          <span class="pager-title">${next.number} ${next.title}</span>
        </a>
      ` : `
        <a href="#practice" class="pager-link next">
          <span class="pager-dir">Ready for the Final? →</span>
          <span class="pager-title">Launch Mock UAS Simulator</span>
        </a>
      `}
    </nav>
  `;

  // Wire mastery button
  const bigBtn = root.querySelector(`[data-big-mastery="${sec.id}"]`);
  if (bigBtn) {
    bigBtn.addEventListener('click', () => {
      toggleMastered(sec.id);
      const nowDone = state.mastered.has(sec.id);
      bigBtn.setAttribute('aria-pressed', String(nowDone));
      bigBtn.querySelector('span').textContent = nowDone ? 'Mastered ✓' : 'Mark as Mastered';
    });
  }

  wireBookmarkButtons(root);
  wireDecisionMatrices(root);
  renderMath(root);

  // Mount interactive visualizer if assigned
  if (sec.visualizer) {
    const mount = root.querySelector('#sec-visualizer-mount');
    if (mount) {
      let redraw = null;
      if (sec.visualizer === 'riemann') redraw = mountRiemannVisualizer(mount, renderMath);
      else if (sec.visualizer === 'volume') redraw = mountVolumeVisualizer(mount, renderMath);
      else if (sec.visualizer === 'cooling') redraw = mountCoolingVisualizer(mount, renderMath);
      if (redraw) state.activeRedraws.push(redraw);
    }
  }
}

// ============================================================================
// View 3: Cram / Cheat Sheet Mode (Ultra-Dense Formula Cards + Print Ready)
// ============================================================================
function renderCramSheet(root) {
  const filter = state.cramChapterFilter;
  const groupsToShow = filter === 'all'
    ? CHAPTER_GROUPS
    : CHAPTER_GROUPS.filter((g) => String(g.chapter) === String(filter));

  root.innerHTML = `
    <header class="subchapter-header">
      <div>
        <div class="breadcrumb">
          <a href="#overview">Home</a><span>/</span><span>Ultra-Dense Formula Reference</span>
        </div>
        <h1>Cram / Cheat Sheet Mode</h1>
        <p class="muted" style="margin:6px 0 0;font-size:0.9rem">All ${ALL_FORMULAS.length} verified formulas from Ch. 3.8 to Ch. 6.6 — scan rapidly, star formulas to your Panic Sheet, or export straight to clean PDF.</p>
      </div>
      <button type="button" id="cram-print-btn" class="btn-primary">Export Cheat Sheet (Print/PDF)</button>
    </header>

    <div class="cram-toolbar">
      <div class="filter-pills" role="group" aria-label="Filter cheat sheet by chapter">
        <button type="button" class="chip ${filter === 'all' ? 'active' : ''}" data-cram-ch="all">All Chapters (${ALL_FORMULAS.length})</button>
        ${CHAPTER_GROUPS.map((g) => `<button type="button" class="chip ${String(filter) === String(g.chapter) ? 'active' : ''}" data-cram-ch="${g.chapter}">Ch. ${g.chapter}</button>`).join('')}
      </div>
      <a href="#panic-sheet" class="btn-secondary">View My Panic Sheet (${state.bookmarks.size} ★)</a>
    </div>

    ${groupsToShow.map((grp) => {
      const formulas = grp.sections.flatMap((s) =>
        s.formulas.map((f) => ({ ...f, sectionId: s.id, sectionNumber: s.number, sectionTitle: s.title }))
      );
      return `
        <section class="cram-chapter-section">
          <h2 class="cram-chapter-heading">
            <span class="badge badge-indigo">Chapter ${grp.chapter}</span>
            <span>${grp.sections[0].chapterTitle}</span>
          </h2>
          <div class="cram-dense-grid">
            ${formulas.map((f) => {
              const starred = state.bookmarks.has(f.id);
              return `
                <article class="cram-card">
                  <div class="cram-card-head">
                    <a href="#${f.sectionId}" class="cram-sec-link">§${f.sectionNumber} · ${f.sectionTitle}</a>
                    <button type="button" class="star-btn" data-star-id="${f.id}" aria-pressed="${starred}" aria-label="Bookmark ${plainLabel(f.title)}">
                      ${starIconSVG()}
                    </button>
                  </div>
                  <div class="cram-card-title">${f.title}</div>
                  <div class="cram-card-math">$$${f.latex}$$</div>
                  <p class="cram-card-note">${f.note}</p>
                </article>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }).join('')}
  `;

  root.querySelector('#cram-print-btn')?.addEventListener('click', () => window.print());
  root.querySelectorAll('[data-cram-ch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cramChapterFilter = btn.dataset.cramCh;
      renderCramSheet(root);
    });
  });

  wireBookmarkButtons(root);
  renderMath(root);
}

// ============================================================================
// View 4: My Panic Sheet (Starred Formulas + Print/PDF)
// ============================================================================
function renderPanicSheet(root) {
  const starredFormulas = ALL_FORMULAS.filter((f) => state.bookmarks.has(f.id));

  root.innerHTML = `
    <header class="subchapter-header">
      <div>
        <div class="breadcrumb">
          <a href="#overview">Home</a><span>/</span><span>Personal Exam Formula Bank</span>
        </div>
        <h1>My Panic Sheet ★</h1>
        <p class="muted" style="margin:6px 0 0;font-size:0.9rem">Your starred high-risk formulas collected in one print-ready sheet for the final 15 minutes before the UAS.</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" id="panic-print-btn" class="btn-primary" ${starredFormulas.length ? '' : 'disabled'}>Export Panic Sheet (PDF)</button>
        ${starredFormulas.length ? `<button type="button" id="panic-clear-btn" class="btn-secondary">Clear All</button>` : ''}
      </div>
    </header>

    ${starredFormulas.length === 0 ? `
      <div class="empty-state">
        <span class="badge badge-amber">0 Formulas Starred</span>
        <h3>Your Panic Sheet is empty</h3>
        <p>Click the star ★ icon on any tricky formula card across Chapters 3.8–6.6 (or in Cram Mode) to pin it here—or pre-load our Top 8 Most-Missed UAS Formulas below.</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <button type="button" id="preload-panic-btn" class="btn-primary">Pre-Load Top 8 UAS Must-Knows</button>
          <a href="#cram" class="btn-secondary">Browse Cram Sheet</a>
        </div>
      </div>
    ` : `
      <div class="formula-grid">
        ${starredFormulas.map((f) => renderFormulaCardHTML(f, true)).join('')}
      </div>
    `}
  `;

  root.querySelector('#panic-print-btn')?.addEventListener('click', () => window.print());
  root.querySelector('#panic-clear-btn')?.addEventListener('click', () => {
    state.bookmarks.clear();
    writeJSON(STORAGE_KEYS.bookmarks, []);
    updateBookmarkCounters();
    renderPanicSheet(root);
    showToast('Cleared My Panic Sheet');
  });
  root.querySelector('#preload-panic-btn')?.addEventListener('click', () => {
    const mustKnows = [
      'f-4-3-leibniz',
      'f-4-6-simpson-err',
      'f-5-2-washer',
      'f-5-3-shell-x',
      'f-5-6-pappus',
      'f-6-2-deriv',
      'f-6-4-fg',
      'f-6-6-if'
    ];
    mustKnows.forEach((id) => state.bookmarks.add(id));
    writeJSON(STORAGE_KEYS.bookmarks, [...state.bookmarks]);
    updateBookmarkCounters();
    renderPanicSheet(root);
    showToast('Loaded Top 8 UAS Must-Know formulas ★');
  });

  wireBookmarkButtons(root, () => renderPanicSheet(root));
  renderMath(root);
}

// ============================================================================
// View 5: Interactive Decision Matrices Hub + Visualizers Showcase
// ============================================================================
function renderDecisionsHub(root) {
  root.innerHTML = `
    <header class="subchapter-header">
      <div>
        <div class="breadcrumb"><a href="#overview">Home</a><span>/</span><span>High-Yield Exam Strategy</span></div>
        <h1>Interactive Decision Matrices</h1>
        <p class="muted" style="margin:6px 0 0;font-size:0.9rem">The four highest-leverage exam selectors: choose the right integration technique, volume slicing method, derivative rule, or ODE solver in under 10 seconds.</p>
      </div>
    </header>

    ${renderDecisionMatrixHTML('integration')}
    ${renderDecisionMatrixHTML('volume')}
    ${renderDecisionMatrixHTML('derivatives')}
    ${renderDecisionMatrixHTML('ode')}
  `;

  wireDecisionMatrices(root);
  renderMath(root);
}

// ============================================================================
// View 6: Practice / Mock UAS Simulator, Flashcards & Trap Quiz
// ============================================================================
function stopExamTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  state.timerRunning = false;
}

function formatTimer(totalSec) {
  const s = Math.max(0, totalSec);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function renderPracticeView(root) {
  stopExamTimer();

  root.innerHTML = `
    <header class="subchapter-header">
      <div>
        <div class="breadcrumb"><a href="#overview">Home</a><span>/</span><span>Active Exam Training</span></div>
        <h1>Practice &amp; Mock UAS Arena</h1>
        <p class="muted" style="margin:6px 0 0;font-size:0.9rem">Simulate real timed 4-essay MA1101 Finals with grading rubrics, drill formula flashcards, or test your trap reflexes.</p>
      </div>
    </header>

    <div class="practice-subnav" role="tablist" aria-label="Practice modes">
      <button type="button" class="subtab-btn" role="tab" data-ptab="mock" aria-selected="${state.practiceTab === 'mock'}">Mock UAS Simulator (3 Sets)</button>
      <button type="button" class="subtab-btn" role="tab" data-ptab="flashcards" aria-selected="${state.practiceTab === 'flashcards'}">Formula Flashcards (${state.flashcardsKnown.size}/${FLASHCARDS.length})</button>
      <button type="button" class="subtab-btn" role="tab" data-ptab="quiz" aria-selected="${state.practiceTab === 'quiz'}">Exam Trap Quiz (${state.quizBest !== null ? `Best ${state.quizBest}%` : '12 Qs'})</button>
    </div>

    <div id="practice-stage"></div>
  `;

  root.querySelectorAll('[data-ptab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.practiceTab = btn.dataset.ptab;
      renderPracticeView(root);
    });
  });

  const stage = root.querySelector('#practice-stage');
  if (state.practiceTab === 'mock') renderMockSimulator(stage);
  else if (state.practiceTab === 'flashcards') renderFlashcards(stage);
  else renderDiagnosticQuiz(stage);
}

function renderMockSimulator(stage) {
  const exam = MOCK_EXAMS.find((m) => m.id === state.activeMockId) || MOCK_EXAMS[0];
  state.timerSecondsLeft = exam.durationMinutes * 60;
  const best = state.mockScores[exam.id];

  stage.innerHTML = `
    <div class="filter-pills" style="margin-bottom:16px" role="group" aria-label="Choose Mock UAS Exam Set">
      ${MOCK_EXAMS.map((m) => `
        <button type="button" class="chip ${m.id === exam.id ? 'active' : ''}" data-mock-id="${m.id}">
          ${m.title.split('—')[0].trim()} · ${m.difficulty}
        </button>
      `).join('')}
    </div>

    <div class="exam-bar">
      <div>
        <strong style="display:block;font-size:0.95rem">${exam.title}</strong>
        <span class="muted" style="font-size:0.78rem">${exam.description}</span>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <span id="mock-timer" class="timer-display">${formatTimer(state.timerSecondsLeft)}</span>
        <button type="button" id="timer-toggle-btn" class="btn-primary" style="padding:7px 12px">Start Timer</button>
        <button type="button" id="timer-reset-btn" class="btn-secondary" style="padding:7px 10px">Reset</button>
        <span class="badge badge-emerald" id="mock-live-score">Score: 0 / 100${best !== undefined ? ` (Best: ${best})` : ''}</span>
      </div>
    </div>

    ${exam.questions.map((q, idx) => {
      const savedScratch = state.scratchpads[q.id] || '';
      return `
        <article class="mock-question-card" data-mock-q="${q.id}">
          <div class="example-top">
            <h3 class="example-title" style="color:var(--indigo-text)">Problem ${idx + 1} (${q.points} Points)</h3>
            <span class="badge badge-cyan">${q.chapters}</span>
          </div>
          <div class="example-problem">${q.prompt}</div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
            <button type="button" class="btn-secondary" data-scratch-toggle="${q.id}">Toggle Scratchpad</button>
          </div>
          <div id="scratch-wrap-${q.id}" hidden>
            <label for="scratch-${q.id}" class="muted mono" style="font-size:0.74rem">Scratchpad (auto-saved locally):</label>
            <textarea id="scratch-${q.id}" class="scratchpad-area" placeholder="Draft your setup, bounds, substitutions, and final answer here...">${savedScratch}</textarea>
          </div>

          <div class="recall-stack" style="margin-top:10px">
            <details class="recall-details solution-box">
              <summary>Reveal Full Solution &amp; Self-Grading Rubric (${q.points} pts)</summary>
              <div class="recall-body">
                <ol class="solution-steps">
                  ${q.solutionSteps.map((st) => `
                    <li class="solution-step">
                      <span class="step-label">${st.label}</span>
                      <div>${st.detail}</div>
                    </li>
                  `).join('')}
                </ol>
                <div class="final-answer-box">
                  <span class="mono" style="font-size:0.74rem;color:var(--emerald-text);display:block;margin-bottom:4px">OFFICIAL ANSWER</span>
                  <div>${q.finalAnswer}</div>
                </div>
                <div style="margin-top:14px">
                  <strong style="font-size:0.8rem;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-secondary)">Self-Grade Rubric Checklist</strong>
                  <div class="rubric-list">
                    ${q.rubric.map((r, rIdx) => `
                      <label class="rubric-item">
                        <input type="checkbox" class="rubric-check" data-pts="${r.pts}" id="rub-${q.id}-${rIdx}">
                        <span><strong class="mono" style="color:var(--emerald-text)">+${r.pts} pts</strong> — ${r.text}</span>
                      </label>
                    `).join('')}
                  </div>
                </div>
              </div>
            </details>
          </div>
        </article>
      `;
    }).join('')}
  `;

  stage.querySelectorAll('[data-mock-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopExamTimer();
      state.activeMockId = btn.dataset.mockId;
      renderMockSimulator(stage);
    });
  });

  // Timer controls
  const timerEl = stage.querySelector('#mock-timer');
  const toggleBtn = stage.querySelector('#timer-toggle-btn');
  const resetBtn = stage.querySelector('#timer-reset-btn');

  function refreshTimerDisplay() {
    if (!timerEl) return;
    timerEl.textContent = formatTimer(state.timerSecondsLeft);
    timerEl.classList.toggle('warning', state.timerSecondsLeft <= 900 && state.timerSecondsLeft > 300);
    timerEl.classList.toggle('danger', state.timerSecondsLeft <= 300);
  }

  toggleBtn?.addEventListener('click', () => {
    if (state.timerRunning) {
      stopExamTimer();
      toggleBtn.textContent = 'Resume Timer';
    } else {
      state.timerRunning = true;
      toggleBtn.textContent = 'Pause Timer';
      state.timerInterval = setInterval(() => {
        if (state.timerSecondsLeft > 0) {
          state.timerSecondsLeft -= 1;
          refreshTimerDisplay();
        } else {
          stopExamTimer();
          toggleBtn.textContent = 'Time Up!';
          showToast('Mock UAS time is up! Reveal solutions to self-grade.');
        }
      }, 1000);
    }
  });

  resetBtn?.addEventListener('click', () => {
    stopExamTimer();
    state.timerSecondsLeft = exam.durationMinutes * 60;
    refreshTimerDisplay();
    toggleBtn.textContent = 'Start Timer';
  });

  // Scratchpad toggles & autosave
  stage.querySelectorAll('[data-scratch-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.scratchToggle;
      const wrap = stage.querySelector(`#scratch-wrap-${qid}`);
      if (wrap) wrap.hidden = !wrap.hidden;
    });
  });

  stage.querySelectorAll('.scratchpad-area').forEach((ta) => {
    ta.addEventListener('input', () => {
      const qid = ta.id.replace('scratch-', '');
      state.scratchpads[qid] = ta.value;
      writeJSON(STORAGE_KEYS.scratchpads, state.scratchpads);
    });
  });

  // Rubric live scoring
  const scoreBadge = stage.querySelector('#mock-live-score');
  const checks = stage.querySelectorAll('.rubric-check');
  checks.forEach((chk) => {
    chk.addEventListener('change', () => {
      let total = 0;
      checks.forEach((c) => {
        if (c.checked) total += parseInt(c.dataset.pts, 10);
      });
      const prevBest = state.mockScores[exam.id] || 0;
      if (total > prevBest) {
        state.mockScores[exam.id] = total;
        writeJSON(STORAGE_KEYS.mockScores, state.mockScores);
      }
      const latestBest = state.mockScores[exam.id] || 0;
      if (scoreBadge) {
        scoreBadge.textContent = `Score: ${total} / 100 (Best: ${latestBest})`;
      }
    });
  });

  renderMath(stage);
}

function renderFlashcards(stage) {
  const card = FLASHCARDS[state.flashcardIndex];
  const isKnown = state.flashcardsKnown.has(card.id);

  stage.innerHTML = `
    <div class="flashcard-stage">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <span class="badge badge-indigo">Card ${state.flashcardIndex + 1} / ${FLASHCARDS.length} · §${card.section}</span>
        <span class="badge ${isKnown ? 'badge-emerald' : 'badge-amber'}">${isKnown ? 'Known ✓' : 'Needs Review'}</span>
      </div>

      <div class="flashcard-box" id="fc-box" tabindex="0" role="button" aria-label="Flip flashcard">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="mono muted" style="font-size:0.75rem">${state.flashcardFlipped ? 'ANSWER / FORMULA' : 'PROMPT — RECALL FIRST'}</span>
          <span class="muted" style="font-size:0.75rem">Click or press Space to flip</span>
        </div>
        <div class="flashcard-content">
          ${state.flashcardFlipped ? card.back : card.front}
        </div>
        <div style="text-align:center" class="muted mono" style="font-size:0.75rem">
          ${state.flashcardsKnown.size} of ${FLASHCARDS.length} mastered
        </div>
      </div>

      <div class="flashcard-controls">
        <button type="button" id="fc-prev" class="btn-secondary">← Previous</button>
        <button type="button" id="fc-flip" class="btn-primary">${state.flashcardFlipped ? 'Show Prompt' : 'Flip Answer'}</button>
        <button type="button" id="fc-known" class="btn-secondary ${isKnown ? '' : 'btn-emerald'}">${isKnown ? 'Unmark Known' : 'Got It ✓'}</button>
        <button type="button" id="fc-next" class="btn-secondary">Next →</button>
      </div>
    </div>
  `;

  const flip = () => {
    state.flashcardFlipped = !state.flashcardFlipped;
    renderFlashcards(stage);
  };

  stage.querySelector('#fc-box')?.addEventListener('click', flip);
  stage.querySelector('#fc-box')?.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      flip();
    }
  });
  stage.querySelector('#fc-flip')?.addEventListener('click', flip);
  stage.querySelector('#fc-prev')?.addEventListener('click', () => {
    state.flashcardIndex = (state.flashcardIndex - 1 + FLASHCARDS.length) % FLASHCARDS.length;
    state.flashcardFlipped = false;
    renderFlashcards(stage);
  });
  stage.querySelector('#fc-next')?.addEventListener('click', () => {
    state.flashcardIndex = (state.flashcardIndex + 1) % FLASHCARDS.length;
    state.flashcardFlipped = false;
    renderFlashcards(stage);
  });
  stage.querySelector('#fc-known')?.addEventListener('click', () => {
    if (state.flashcardsKnown.has(card.id)) state.flashcardsKnown.delete(card.id);
    else state.flashcardsKnown.add(card.id);
    writeJSON(STORAGE_KEYS.flashcardsKnown, [...state.flashcardsKnown]);
    const tabBtn = document.querySelector('[data-ptab="flashcards"]');
    if (tabBtn) tabBtn.textContent = `Formula Flashcards (${state.flashcardsKnown.size}/${FLASHCARDS.length})`;
    renderFlashcards(stage);
  });

  renderMath(stage);
}

function renderDiagnosticQuiz(stage) {
  const answeredCount = Object.keys(state.quizAnswers).length;
  const correctCount = DIAGNOSTIC_QUIZ.filter((q) => state.quizAnswers[q.id] === q.answer).length;
  const pct = answeredCount === DIAGNOSTIC_QUIZ.length ? Math.round((correctCount / DIAGNOSTIC_QUIZ.length) * 100) : null;

  if (pct !== null && (state.quizBest === null || pct > state.quizBest)) {
    state.quizBest = pct;
    writeJSON(STORAGE_KEYS.quizBest, pct);
    const tabBtn = document.querySelector('[data-ptab="quiz"]');
    if (tabBtn) tabBtn.textContent = `Exam Trap Quiz (Best ${pct}%)`;
  }

  stage.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:16px">
      <div>
        <strong>MA1101 Exam-Trap Diagnostic (${answeredCount}/${DIAGNOSTIC_QUIZ.length} answered)</strong>
        <span class="badge badge-emerald" style="margin-left:8px">${correctCount} Correct</span>
        ${state.quizBest !== null ? `<span class="badge badge-cyan" style="margin-left:6px">High Score: ${state.quizBest}%</span>` : ''}
      </div>
      <button type="button" id="quiz-reset-btn" class="btn-secondary">Reset Quiz</button>
    </div>

    ${DIAGNOSTIC_QUIZ.map((q, idx) => {
      const picked = state.quizAnswers[q.id];
      const hasAnswered = picked !== undefined;
      return `
        <article class="quiz-card">
          <div class="example-top">
            <strong>Q${idx + 1}. ${q.question}</strong>
            <span class="badge badge-indigo">§${q.section}</span>
          </div>
          <div class="quiz-options">
            ${q.options.map((opt, oIdx) => {
              let cls = 'quiz-opt-btn';
              if (hasAnswered) {
                if (oIdx === q.answer) cls += ' correct';
                else if (oIdx === picked) cls += ' wrong';
              }
              return `
                <button type="button" class="${cls}" data-qid="${q.id}" data-opt="${oIdx}" ${hasAnswered ? 'disabled' : ''}>
                  <span class="mono" style="margin-right:8px;opacity:0.7">${String.fromCharCode(65 + oIdx)}.</span> ${opt}
                </button>
              `;
            }).join('')}
          </div>
          ${hasAnswered ? `
            <div class="quiz-explanation">
              <strong style="color:${picked === q.answer ? 'var(--emerald-text)' : 'var(--rose-text)'}">
                ${picked === q.answer ? '✓ Correct!' : '✕ Watch the trap!'}
              </strong>
              ${q.explanation}
            </div>
          ` : ''}
        </article>
      `;
    }).join('')}
  `;

  stage.querySelectorAll('.quiz-opt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.qid;
      const opt = parseInt(btn.dataset.opt, 10);
      state.quizAnswers[qid] = opt;
      renderDiagnosticQuiz(stage);
    });
  });

  stage.querySelector('#quiz-reset-btn')?.addEventListener('click', () => {
    state.quizAnswers = {};
    renderDiagnosticQuiz(stage);
  });

  renderMath(stage);
}

// ============================================================================
// Command Palette Search (Ctrl+K / Cmd+K) using Native <dialog>
// ============================================================================
const SEARCH_INDEX = (() => {
  const items = [];
  ALL_SECTIONS.forEach((sec) => {
    items.push({
      type: 'section',
      badge: `§${sec.number}`,
      title: `${sec.number} ${sec.title}`,
      subtitle: `Chapter ${sec.chapter}: ${sec.chapterTitle} · ${sec.examWeight}`,
      keywords: `${sec.number} ${sec.title} ${sec.intuition}`.toLowerCase(),
      route: sec.id
    });
    sec.formulas.forEach((f) => {
      items.push({
        type: 'formula',
        badge: `Formula · §${sec.number}`,
        title: f.title,
        subtitle: f.note,
        keywords: `${sec.number} ${f.title} ${f.latex} ${f.note} ${(f.tags || []).join(' ')}`.toLowerCase(),
        route: sec.id
      });
    });
    sec.theorems.forEach((t) => {
      items.push({
        type: 'theorem',
        badge: `Theorem · §${sec.number}`,
        title: t.name,
        subtitle: t.statement,
        keywords: `${sec.number} ${t.name} ${t.statement} ${t.conditions}`.toLowerCase(),
        route: sec.id
      });
    });
    sec.traps.forEach((tr) => {
      items.push({
        type: 'trap',
        badge: `Trap · §${sec.number}`,
        title: tr.title,
        subtitle: tr.fix,
        keywords: `${sec.number} ${tr.title} ${tr.mistake} ${tr.fix}`.toLowerCase(),
        route: sec.id
      });
    });
  });

  Object.values(DECISION_MATRICES).forEach((m) => {
    items.push({
      type: 'section',
      badge: 'Decision Matrix',
      title: m.title,
      subtitle: m.subtitle,
      keywords: `${m.title} ${m.subtitle} decision matrix`.toLowerCase(),
      route: 'decisions'
    });
  });

  return items;
})();

function initCommandPalette() {
  const dialog = document.getElementById('command-palette');
  const input = document.getElementById('cmd-input');
  const resultsEl = document.getElementById('cmd-results');
  const filtersEl = document.getElementById('cmd-filters');
  const closeBtn = document.getElementById('cmd-close-btn');
  const triggerBtn = document.getElementById('search-trigger-btn');
  const kbdEl = document.getElementById('search-kbd');

  if (kbdEl && !/Mac|iPhone|iPad/.test(navigator.platform || '')) {
    kbdEl.textContent = 'Ctrl K';
  }

  let activeFilter = 'all';
  let currentMatches = [];
  let selectedIdx = 0;

  // Light-dismiss fallback when native <dialog closedby="any"> is unsupported
  if (dialog && !('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    });
  }

  function renderResults() {
    const q = (input.value || '').trim().toLowerCase();
    const terms = q ? q.split(/\s+/) : [];

    currentMatches = SEARCH_INDEX.filter((item) => {
      if (activeFilter !== 'all' && item.type !== activeFilter) return false;
      if (!terms.length) return true;
      return terms.every((t) => item.keywords.includes(t));
    }).slice(0, 28);

    selectedIdx = 0;

    if (!currentMatches.length) {
      resultsEl.innerHTML = `<div style="padding:28px;text-align:center" class="muted">No matches found for "${input.value}". Try "Simpson", "Pappus", "FTC", or "6.6".</div>`;
      return;
    }

    resultsEl.innerHTML = currentMatches.map((item, i) => `
      <button type="button" class="cmd-item ${i === 0 ? 'selected' : ''}" role="option" aria-selected="${i === 0}" data-cmd-idx="${i}">
        <div>
          <div class="cmd-item-title">${item.title}</div>
          <div class="cmd-item-sub">${item.subtitle.replace(/\$+/g, '')}</div>
        </div>
        <span class="badge ${item.type === 'trap' ? 'badge-rose' : item.type === 'formula' ? 'badge-indigo' : item.type === 'theorem' ? 'badge-cyan' : 'badge-emerald'}">${item.badge}</span>
      </button>
    `).join('');

    renderMath(resultsEl);
  }

  function openSelected() {
    const item = currentMatches[selectedIdx];
    if (!item) return;
    dialog.close();
    window.location.hash = `#${item.route}`;
  }

  function openPalette() {
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    input.value = '';
    renderResults();
    requestAnimationFrame(() => input.focus());
  }

  triggerBtn?.addEventListener('click', openPalette);
  closeBtn?.addEventListener('click', () => dialog?.close());

  input?.addEventListener('input', renderResults);

  input?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (currentMatches.length) {
        selectedIdx = (selectedIdx + 1) % currentMatches.length;
        updateHighlight();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (currentMatches.length) {
        selectedIdx = (selectedIdx - 1 + currentMatches.length) % currentMatches.length;
        updateHighlight();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      openSelected();
    }
  });

  function updateHighlight() {
    resultsEl.querySelectorAll('.cmd-item').forEach((el, i) => {
      const sel = i === selectedIdx;
      el.classList.toggle('selected', sel);
      el.setAttribute('aria-selected', String(sel));
      if (sel) el.scrollIntoView({ block: 'nearest' });
    });
  }

  resultsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('.cmd-item');
    if (!btn) return;
    selectedIdx = parseInt(btn.dataset.cmdIdx, 10);
    openSelected();
  });

  filtersEl?.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    activeFilter = chip.dataset.filter;
    filtersEl.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === chip));
    renderResults();
    input.focus();
  });

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dialog?.open) dialog.close();
      else openPalette();
    }
  });
}

// ============================================================================
// Responsive Sidebar Controls
// ============================================================================
function closeMobileSidebar() {
  document.body.classList.remove('mobile-nav-open');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (backdrop) backdrop.hidden = true;
}

function toggleSidebar() {
  const isMobile = window.matchMedia('(max-width: 980px)').matches;
  const backdrop = document.getElementById('sidebar-backdrop');
  if (isMobile) {
    const opening = !document.body.classList.contains('mobile-nav-open');
    document.body.classList.toggle('mobile-nav-open', opening);
    if (backdrop) backdrop.hidden = !opening;
  } else {
    document.body.classList.toggle('sidebar-collapsed');
    // Re-draw canvases after sidebar transition
    setTimeout(() => state.activeRedraws.forEach((fn) => fn()), 250);
  }
}

// ============================================================================
// Hash Router
// ============================================================================
function getRoute() {
  const raw = window.location.hash.replace(/^#/, '').trim();
  return raw || 'overview';
}

function renderCurrentRoute() {
  const route = getRoute();
  const root = document.getElementById('view-root');
  if (!root) return;

  stopExamTimer();
  state.activeRedraws = [];

  if (SECTION_BY_ID.has(route)) {
    renderSubchapter(root, SECTION_BY_ID.get(route));
  } else if (route === 'cram') {
    renderCramSheet(root);
  } else if (route === 'practice') {
    renderPracticeView(root);
  } else if (route === 'panic-sheet') {
    renderPanicSheet(root);
  } else if (route === 'decisions') {
    renderDecisionsHub(root);
  } else {
    renderOverview(root);
  }

  updateSidebarActiveStates(route);
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// ============================================================================
// Bootstrap
// ============================================================================
function init() {
  renderSidebar();
  initCommandPalette();

  document.getElementById('sidebar-toggle-btn')?.addEventListener('click', toggleSidebar);
  document.getElementById('sidebar-close-btn')?.addEventListener('click', closeMobileSidebar);
  document.getElementById('sidebar-backdrop')?.addEventListener('click', closeMobileSidebar);
  document.getElementById('theme-toggle-btn')?.addEventListener('click', toggleTheme);

  document.getElementById('print-btn')?.addEventListener('click', () => {
    window.print();
  });

  document.getElementById('reset-progress-btn')?.addEventListener('click', () => {
    if (state.mastered.size === 0) return;
    if (window.confirm('Reset all 21 section mastery checkmarks?')) {
      state.mastered.clear();
      writeJSON(STORAGE_KEYS.mastered, []);
      updateSidebarProgress();
      renderCurrentRoute();
      showToast('Mastery progress reset');
    }
  });

  // Top Bar Mode Switcher
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      if (mode === 'study') {
        window.location.hash = `#${state.lastStudySection || 'ch-3-8'}`;
      } else if (mode === 'cram') {
        window.location.hash = '#cram';
      } else if (mode === 'practice') {
        window.location.hash = '#practice';
      }
    });
  });

  // Close mobile sidebar when clicking quick links
  document.querySelectorAll('.nav-pill, #brand-home').forEach((a) => {
    a.addEventListener('click', closeMobileSidebar);
  });

  // Redraw canvases cleanly on window resize
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      state.activeRedraws.forEach((fn) => fn());
    }, 100);
  });

  window.addEventListener('hashchange', renderCurrentRoute);
  renderCurrentRoute();

  // Wait briefly if deferred KaTeX auto-render loads right after module execution
  window.addEventListener('load', flushKatexQueue);
  if (document.readyState === 'complete') flushKatexQueue();
  else {
    const poll = setInterval(() => {
      if (typeof window.renderMathInElement === 'function') {
        flushKatexQueue();
        clearInterval(poll);
      }
    }, 80);
    setTimeout(() => clearInterval(poll), 6000);
  }
}

init();

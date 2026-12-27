/* =========================================================
   BioFlash · 细胞与分子遗传学术语学习站
   Vanilla JS single-page app. No build step, no external UI deps.
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Icons ---------- */

  const ICONS = {
    home: '<path d="M3.5 10.8 12 3.8l8.5 7"/><path d="M5.5 9.7v10h13v-10"/><path d="M9.5 19.7v-5.8h5v5.8"/>',
    library: '<path d="M12 6.5C10.4 5 8.5 4.4 6 4.4H3.5v13.7H6c2.5 0 4.4.6 6 2.1 1.6-1.5 3.5-2.1 6-2.1h2.5V4.4H18c-2.5 0-4.4.6-6 2.1Z"/><path d="M12 6.5v13.9"/>',
    cards: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/>',
    quiz: '<rect x="5" y="5" width="14" height="16" rx="2.5"/><path d="M9 5V3.8h6V5"/><path d="m8.7 12.7 2.1 2.1 4.5-4.8"/>',
    match: '<path d="M4 7h3c5 0 5 10 10 10h3"/><path d="M4 17h3c1.6 0 2.8-1 3.7-2.4"/><path d="M14.3 9.4C15.2 8 16.3 7 18 7h2"/><path d="m17 4 3 3-3 3"/><path d="m17 14 3 3-3 3"/>',
    star: '<path d="m12 3.6 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.6Z"/>',
    mistakes: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.7v5"/><circle cx="12" cy="16.3" r=".9" fill="currentColor" stroke="none"/>',
    stats: '<path d="M5 20v-8M11 20V4M17 20v-6M3 20h18"/>',
    search: '<circle cx="11" cy="11" r="7.2"/><path d="m20 20-3.7-3.7"/>',
    settings: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/>',
    moon: '<path d="M20.4 14.2A8.7 8.7 0 0 1 9.8 3.6 8.8 8.8 0 1 0 20.4 14.2Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    chevronLeft: '<path d="m14.5 6-6 6 6 6"/>',
    chevronRight: '<path d="m9.5 6 6 6-6 6"/>',
    chevronDown: '<path d="m6 9.5 6 6 6-6"/>',
    arrowRight: '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19.5 12h-15M10.5 6l-6 6 6 6"/>',
    arrowUpRight: '<path d="M7 17 17 7M9 7h8v8"/>',
    volume: '<path d="M4.5 9.5h3l4-3.5v12l-4-3.5h-3v-5Z"/><path d="M15 8.5a5 5 0 0 1 0 7M17.7 6a8.5 8.5 0 0 1 0 12"/>',
    flame: '<path d="M12 22c4.2 0 7-2.8 7-6.7 0-2.8-1.5-5.1-3.6-6.9-.4 1.9-1.5 3-3 3.7.3-2.9-.9-6-4.1-8.1.2 3.5-3.3 6.3-3.3 11.2C5 19.2 7.8 22 12 22Z"/><path d="M9.2 18.1c0 1.4 1.1 2.4 2.5 2.4s2.5-1 2.5-2.4c0-1.2-.8-2.1-1.7-2.9-.4.8-1.2 1.2-1.9 1.5-.9.3-1.4.7-1.4 1.4Z"/>',
    check: '<path d="m5 12.5 4.4 4.4L19 7.2"/>',
    circleCheck: '<circle cx="12" cy="12" r="8.5"/><path d="m8.2 12.2 2.6 2.6 5-5.4"/>',
    circleX: '<circle cx="12" cy="12" r="8.5"/><path d="m9 9 6 6M15 9l-6 6"/>',
    shuffle: '<path d="M4 7h3c5 0 5 10 10 10h3"/><path d="M4 17h3c1.6 0 2.8-1 3.7-2.4"/><path d="M14.3 9.4C15.2 8 16.3 7 18 7h2"/><path d="m17 4 3 3-3 3"/><path d="m17 14 3 3-3 3"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    sparkles: '<path d="m12 3 1.5 4.4L18 9l-4.5 1.6L12 15l-1.5-4.4L6 9l4.5-1.6L12 3Z"/><path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z"/><path d="m5 14 .6 1.7 1.7.6-1.7.6L5 18.6l-.6-1.7-1.7-.6 1.7-.6L5 14Z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 6H5v2a3 3 0 0 0 3 3M16 6h3v2a3 3 0 0 1-3 3"/><path d="M12 13v4M8.5 20h7M9.5 17h5v3h-5z"/>',
    trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l.8 12.2h9.4L17.5 7M10 11v4.5M14 11v4.5"/>',
    download: '<path d="M12 3.5v11M7.5 10.5 12 15l4.5-4.5M4 19.5h16"/>',
    upload: '<path d="M12 15.5v-11M7.5 8.5 12 4l4.5 4.5M4 19.5h16"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".9" fill="currentColor" stroke="none"/>',
    lightbulb: '<path d="M9 18h6M10 21h4"/><path d="M8.3 14.6a6.3 6.3 0 1 1 7.4 0c-.8.6-1.2 1.2-1.2 2.4h-5c0-1.2-.4-1.8-1.2-2.4Z"/>',
    mouse: '<rect x="6.5" y="3" width="11" height="18" rx="5.5"/><path d="M12 7v3.5"/>',
    keyboard: '<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6 10h.01M9.5 10h.01M13 10h.01M16.5 10h.01M6.5 14h11"/>',
    bookOpen: '<path d="M12 6.5C10.4 5 8.5 4.4 6 4.4H3.5v13.7H6c2.5 0 4.4.6 6 2.1 1.6-1.5 3.5-2.1 6-2.1h2.5V4.4H18c-2.5 0-4.4.6-6 2.1Z"/><path d="M12 6.5v13.9"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    rotateCcw: '<path d="M4 9a8.5 8.5 0 1 1 1.3 8.6"/><path d="M4 4v5h5"/>',
    play: '<path d="m9 6 9 6-9 6V6Z"/>',
    plusCircle: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>',
    playCircle: '<circle cx="12" cy="12" r="8.5"/><path d="m10 8.5 5 3.5-5 3.5v-7Z"/>',
    eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.7"/>',
    leaf: '<path d="M19.5 4.5C12 4 5.5 6.5 5.5 12.3c0 2.4 1.6 4.1 3.8 4.1 5.7 0 8.5-5.5 10.2-11.9Z"/><path d="M4 20c3-6.5 7.1-9 12-11.7"/>',
    shield: '<path d="M12 3 5 6v5c0 4.4 2.9 7.8 7 9 4.1-1.2 7-4.6 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
    refresh: '<path d="M20 11a8.2 8.2 0 0 0-14.7-4L4 9M4 4v5h5M4 13a8.2 8.2 0 0 0 14.7 4L20 15M20 20v-5h-5"/>'
  };

  function icon(name, size = 20, extraClass = '') {
    const content = ICONS[name] || ICONS.info;
    return '<svg class="icon ' + extraClass + '" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + content + '</svg>';
  }

  /* ---------- Data ---------- */

  const RAW_DATA = window.BIOFLASH_DATA;
  const RAW_TRANSLATIONS = window.BIOFLASH_TRANSLATIONS && window.BIOFLASH_TRANSLATIONS.definitions
    ? window.BIOFLASH_TRANSLATIONS.definitions
    : {};
  const RAW_LEXICON = window.BIOFLASH_LEXICON && window.BIOFLASH_LEXICON.words
    ? window.BIOFLASH_LEXICON.words
    : {};
  const RAW_TERM_TRANSLATIONS = window.BIOFLASH_TERM_TRANSLATIONS && window.BIOFLASH_TERM_TRANSLATIONS.terms
    ? window.BIOFLASH_TERM_TRANSLATIONS.terms
    : {};
  const BY_ID = new Map();
  let DATA = [];
  let CORE = [];
  let EXTRA = [];

  if (!Array.isArray(RAW_DATA) || RAW_DATA.length === 0) {
    const root = document.getElementById('viewRoot');
    if (root) {
      root.innerHTML = '<div class="empty-state"><div class="empty-icon">!</div><h3>术语数据没有加载成功</h3><p>请确认 index.html、data.js 和 app.js 位于同一个文件夹中，然后重新打开页面。</p></div>';
    }
    return;
  }

  /* Fold text for search, keeping a character map so highlights still point
     into the untouched original wording. */
  function foldText(value) {
    const canonical = String(value)
      .replace(/[\u2018\u2019\u0060\u00b4]/g, "'")
      .replace(/[\u2013\u2014\u2212]/g, '-')
      .replace(/\u00a0/g, ' ');
    let folded = '';
    const map = [];
    for (let index = 0; index < canonical.length; index += 1) {
      const chunk = canonical[index].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      for (let j = 0; j < chunk.length; j += 1) {
        folded += chunk[j];
        map.push(index);
      }
    }
    map.push(canonical.length);
    return { text: folded, map };
  }

  function foldQuery(value) {
    return foldText(String(value || '').trim()).text.replace(/\s+/g, ' ');
  }

  /* Keep this tokenizer identical to scripts/translate_words.mjs. */
  const DEFINITION_WORD_RE = /[\p{L}\p{N}\u2070-\u209f\u2032\u2033]+(?:[’'\-–/+][\p{L}\p{N}\u2070-\u209f\u2032\u2033]+)*(?:\+)?/gu;

  function normalizeWordKey(word) {
    return String(word).toLowerCase().replace(/[’‘]/g, "'");
  }

  function tokenizeDefinition(text) {
    const tokens = [];
    const regex = new RegExp(DEFINITION_WORD_RE.source, DEFINITION_WORD_RE.flags);
    let last = 0;
    let match;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > last) tokens.push({ type: 'text', text: text.slice(last, match.index) });
      tokens.push({ type: 'word', text: match[0], key: normalizeWordKey(match[0]) });
      last = match.index + match[0].length;
    }
    if (last < text.length) tokens.push({ type: 'text', text: text.slice(last) });
    return tokens;
  }

  DATA = RAW_DATA.map(function (entry, index) {
    const searchTerm = foldText(entry.term).text;
    const searchDef = foldText(entry.definition).text;
    const termZh = typeof RAW_TERM_TRANSLATIONS[entry.id] === 'string' ? RAW_TERM_TRANSLATIONS[entry.id].trim() : '';
    const definitionZh = typeof RAW_TRANSLATIONS[entry.id] === 'string' ? RAW_TRANSLATIONS[entry.id].trim() : '';
    const searchZh = foldText(definitionZh).text;
    const enriched = Object.assign({}, entry, {
      index: index,
      termZh: termZh,
      definitionZh: definitionZh,
      definitionTokens: tokenizeDefinition(entry.definition),
      searchTerm: searchTerm,
      searchDef: searchDef,
      searchZh: searchZh,
      searchAll: searchTerm + ' ' + searchDef + ' ' + searchZh
    });
    Object.freeze(enriched);
    BY_ID.set(entry.id, enriched);
    return enriched;
  });
  CORE = DATA.filter(function (entry) { return entry.kind === 'core'; });
  EXTRA = DATA.filter(function (entry) { return entry.kind === 'extra'; });
  const TOTAL = DATA.length;
  const LETTERS = ['#'].concat('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''));
  const PAGE_SIZE = 24;
  const FOCUS_PAGE_SIZE = 20;
  const STORAGE_KEY = 'bioflash:v1';

  /* ---------- Small utilities ---------- */

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function escapeHTML(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function pad2(value) {
    return String(value).padStart(2, '0');
  }

  function dateKey(date) {
    const d = date || new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function addDays(date, delta) {
    const d = new Date(date.getTime());
    d.setDate(d.getDate() + delta);
    return d;
  }

  function formatDuration(ms) {
    const totalSeconds = Math.max(0, Math.round(ms / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return pad2(minutes) + ':' + pad2(seconds);
  }

  function shuffleArray(items) {
    for (let i = items.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = items[i];
      items[i] = items[j];
      items[j] = temp;
    }
    return items;
  }

  function kindLabel(kind) {
    return kind === 'core' ? '核心' : '拓展';
  }

  function weekdayLabel(date, short) {
    const names = short ? ['日', '一', '二', '三', '四', '五', '六'] : ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    return names[date.getDay()];
  }

  function percentOf(part, total) {
    if (!total || part <= 0) return 0;
    const raw = (part / total) * 100;
    return raw >= 10 ? Math.round(raw) : Math.round(raw * 10) / 10;
  }

  let announceTimer = 0;
  function announce(text) {
    const region = document.getElementById('srAnnouncer');
    if (!region) return;
    window.clearTimeout(announceTimer);
    region.textContent = '';
    announceTimer = window.setTimeout(function () {
      region.textContent = text;
    }, 40);
  }

  /* ---------- Persistent state ---------- */

  function defaultProgress() {
    return {
      seen: false,
      mastered: false,
      streak: 0,
      correct: 0,
      wrong: 0,
      starred: false,
      starredAt: 0,
      needsReview: false,
      lastSeen: 0,
      lastMode: null,
      lastResult: null
    };
  }

  function defaultState() {
    return {
      version: 1,
      progress: {},
      activity: {},
      settings: {
        theme: 'system',
        dailyGoal: 20,
        ttsSpeed: 1,
        autoReadTerms: true,
        autoReadAnswers: false
      }
    };
  }

  function safeCount(value) {
    const number = Number(value);
    return Number.isFinite(number) && number > 0 ? Math.floor(Math.min(number, 100000000)) : 0;
  }

  function safeTimestamp(value) {
    const number = Number(value);
    return Number.isFinite(number) && number > 0 ? Math.min(Math.floor(number), Date.now() + 86400000) : 0;
  }

  function cleanMode(value) {
    return ['flashcard', 'quiz', 'match'].indexOf(value) >= 0 ? value : null;
  }

  function cleanResult(value) {
    return ['got', 'again', 'correct', 'wrong'].indexOf(value) >= 0 ? value : null;
  }

  function sanitizeState(raw) {
    const clean = defaultState();
    if (!raw || typeof raw !== 'object') return clean;

    const settings = raw.settings && typeof raw.settings === 'object' ? raw.settings : {};
    if (['light', 'dark', 'system'].indexOf(settings.theme) >= 0) clean.settings.theme = settings.theme;
    if ([10, 20, 30, 50].indexOf(Number(settings.dailyGoal)) >= 0) clean.settings.dailyGoal = Number(settings.dailyGoal);
    if ([0.8, 1].indexOf(Number(settings.ttsSpeed)) >= 0) clean.settings.ttsSpeed = Number(settings.ttsSpeed);
    if (typeof settings.autoReadTerms === 'boolean') clean.settings.autoReadTerms = settings.autoReadTerms;
    else if (typeof settings.autoPronounce === 'boolean') clean.settings.autoReadTerms = settings.autoPronounce;
    if (typeof settings.autoReadAnswers === 'boolean') clean.settings.autoReadAnswers = settings.autoReadAnswers;

    const sourceProgress = raw.progress && typeof raw.progress === 'object' ? raw.progress : {};
    Object.keys(sourceProgress).forEach(function (id) {
      const item = sourceProgress[id];
      if (!BY_ID.has(id) || !item || typeof item !== 'object') return;
      const p = defaultProgress();
      p.seen = item.seen === true;
      p.mastered = item.mastered === true;
      p.needsReview = item.needsReview === true;
      p.starred = item.starred === true;
      p.streak = safeCount(item.streak);
      p.correct = safeCount(item.correct);
      p.wrong = safeCount(item.wrong);
      p.starredAt = p.starred ? safeTimestamp(item.starredAt) : 0;
      p.lastSeen = safeTimestamp(item.lastSeen);
      p.lastMode = cleanMode(item.lastMode);
      p.lastResult = cleanResult(item.lastResult);
      if (p.mastered) p.seen = true;
      if (p.needsReview && p.mastered) p.needsReview = false;
      const meaningful = p.seen || p.mastered || p.needsReview || p.starred || p.correct || p.wrong || p.streak;
      if (meaningful) clean.progress[id] = p;
    });

    const sourceActivity = raw.activity && typeof raw.activity === 'object' ? raw.activity : {};
    Object.keys(sourceActivity).forEach(function (day) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return;
      const item = sourceActivity[day];
      if (!item || typeof item !== 'object') return;
      const modes = item.modeReviews && typeof item.modeReviews === 'object' ? item.modeReviews : {};
      const entry = {
        reviews: safeCount(item.reviews),
        correct: safeCount(item.correct),
        wrong: safeCount(item.wrong),
        newLearned: safeCount(item.newLearned),
        modeReviews: {
          flashcard: safeCount(modes.flashcard),
          quiz: safeCount(modes.quiz),
          match: safeCount(modes.match)
        }
      };
      if (entry.reviews || entry.correct || entry.wrong || entry.newLearned) clean.activity[day] = entry;
    });
    return clean;
  }

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return sanitizeState(JSON.parse(raw));
    } catch (error) {
      return defaultState();
    }
  }

  let storageWarned = false;
  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      if (!storageWarned) {
        storageWarned = true;
        toast('浏览器没有允许保存本地进度，本次学习记录可能无法保留。', 'error', 5000);
      }
    }
  }

  let state = loadState();

  function progressOf(id) {
    if (!state.progress[id]) state.progress[id] = defaultProgress();
    return state.progress[id];
  }

  function statusOf(progress) {
    if (!progress || !progress.seen) return 'new';
    if (progress.mastered) return 'mastered';
    return 'learning';
  }

  function zeroActivity() {
    return {
      reviews: 0,
      correct: 0,
      wrong: 0,
      newLearned: 0,
      modeReviews: { flashcard: 0, quiz: 0, match: 0 }
    };
  }

  function ensureActivity(key) {
    if (!state.activity[key]) state.activity[key] = zeroActivity();
    const activity = state.activity[key];
    if (!activity.modeReviews) activity.modeReviews = { flashcard: 0, quiz: 0, match: 0 };
    return activity;
  }

  function todayActivity() {
    return state.activity[dateKey()] || zeroActivity();
  }

  function computeStreak() {
    let cursor = new Date();
    if (!state.activity[dateKey(cursor)] || !state.activity[dateKey(cursor)].reviews) cursor = addDays(cursor, -1);
    let count = 0;
    while (state.activity[dateKey(cursor)] && state.activity[dateKey(cursor)].reviews > 0) {
      count += 1;
      cursor = addDays(cursor, -1);
    }
    return count;
  }

  function computeLongestStreak() {
    const keys = Object.keys(state.activity).filter(function (key) {
      return state.activity[key] && state.activity[key].reviews > 0;
    }).sort();
    let best = 0;
    let run = 0;
    let previous = null;
    keys.forEach(function (key) {
      if (previous && dateKey(addDays(new Date(previous + 'T12:00:00'), 1)) === key) run += 1;
      else run = 1;
      if (run > best) best = run;
      previous = key;
    });
    return best;
  }

  function computeStats() {
    let mastered = 0;
    let learning = 0;
    let fresh = 0;
    let starred = 0;
    let needsReview = 0;
    let correct = 0;
    let wrong = 0;
    const byKind = {
      core: { total: CORE.length, mastered: 0 },
      extra: { total: EXTRA.length, mastered: 0 }
    };
    DATA.forEach(function (entry) {
      const p = state.progress[entry.id];
      if (p && p.starred) starred += 1;
      if (p && p.seen && p.needsReview) needsReview += 1;
      if (p) {
        correct += p.correct || 0;
        wrong += p.wrong || 0;
      }
      const status = statusOf(p);
      if (status === 'mastered') {
        mastered += 1;
        if (byKind[entry.kind]) byKind[entry.kind].mastered += 1;
      } else if (status === 'learning') {
        learning += 1;
      } else {
        fresh += 1;
      }
    });
    const attempts = correct + wrong;
    const streak = computeStreak();
    return {
      total: TOTAL,
      mastered: mastered,
      learning: learning,
      fresh: fresh,
      starred: starred,
      needsReview: needsReview,
      correct: correct,
      wrong: wrong,
      accuracy: attempts ? Math.round((correct / attempts) * 100) : null,
      streak: streak,
      longest: computeLongestStreak(),
      byKind: byKind
    };
  }

  function recordOutcome(id, outcome, mode) {
    const entry = BY_ID.get(id);
    if (!entry) return;
    const p = progressOf(id);
    const wasNew = !p.seen;
    p.seen = true;
    p.lastSeen = Date.now();
    p.lastMode = mode;
    let correct = false;
    if (outcome === 'got') {
      p.mastered = true;
      p.needsReview = false;
      p.streak += 1;
      p.correct += 1;
      p.lastResult = 'got';
      correct = true;
    } else if (outcome === 'again') {
      p.mastered = false;
      p.needsReview = true;
      p.streak = 0;
      p.wrong += 1;
      p.lastResult = 'again';
    } else if (outcome === 'correct') {
      p.streak += 1;
      p.correct += 1;
      p.needsReview = false;
      if (p.streak >= 2) p.mastered = true;
      p.lastResult = 'correct';
      correct = true;
    } else if (outcome === 'wrong') {
      p.streak = 0;
      p.mastered = false;
      p.wrong += 1;
      p.needsReview = true;
      p.lastResult = 'wrong';
    }
    const activity = ensureActivity(dateKey());
    activity.reviews += 1;
    activity.modeReviews[mode] = (activity.modeReviews[mode] || 0) + 1;
    if (wasNew) activity.newLearned += 1;
    if (correct) activity.correct += 1;
    else activity.wrong += 1;
    saveState();
    refreshChrome();
  }

  /* ---------- Application state ---------- */

  const ui = {
    route: null,
    routeKey: null,
    library: { query: '', kind: 'all', status: 'all', letter: 'all', sort: 'az', page: 1 },
    focusPages: { starred: 1, mistakes: 1 },
    flashSetup: { source: 'smart', direction: 'term', count: 20, shuffle: true },
    flashSession: null,
    quizSetup: { source: 'smart', count: 10, types: { termToDef: true, defToTerm: true, spelling: false } },
    quizSession: null,
    matchSetup: { source: 'all', pairs: 6 },
    matchSession: null,
    search: { query: '', index: 0, results: [] },
    quizTick: null,
    matchTick: null,
    matchTimeout: null,
    settingsLayer: null,
    searchLayer: null,
    wordLookup: null
  };

  /* ---------- Toasts ---------- */

  function toast(message, type = 'info', duration = 3200) {
    const region = document.getElementById('toastRegion');
    if (!region) return;
    while (region.children.length >= 3) region.removeChild(region.firstElementChild);
    const el = document.createElement('div');
    el.className = 'toast' + (type === 'success' ? ' is-success' : type === 'error' ? ' is-error' : '');
    const glyph = type === 'success' ? 'circleCheck' : type === 'error' ? 'circleX' : 'info';
    const iconWrap = document.createElement('span');
    iconWrap.innerHTML = icon(glyph, 17);
    const text = document.createElement('span');
    text.textContent = message;
    el.appendChild(iconWrap.firstChild);
    el.appendChild(text);
    region.appendChild(el);
    window.setTimeout(function () {
      el.classList.add('is-leaving');
      window.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 260);
    }, duration);
  }

  /* ---------- Google Translate pronunciation (no navigation) ---------- */

  const TTS_FIELDS = {
    term: {
      lang: 'en',
      prefix: '正在朗读术语：',
      text: function (entry) { return entry.term; }
    },
    definition: {
      lang: 'en',
      prefix: '正在朗读英文释义：',
      text: function (entry) { return entry.definition; }
    },
    definitionZh: {
      lang: 'zh-CN',
      prefix: '正在朗读中文参考翻译：',
      text: function (entry) { return entry.definitionZh; }
    },
    termZh: {
      lang: 'zh-CN',
      prefix: '正在朗读术语中文参考名：',
      text: function (entry) { return entry.termZh; }
    }
  };

  function ttsFieldSpec(field) {
    return TTS_FIELDS[field] || TTS_FIELDS.term;
  }

  const tts = {
    token: 0,
    activeId: null,
    activeKey: null,
    activeField: null,
    activeText: '',
    state: 'idle',
    audio: null,
    announceOnPlay: true,

    url: function (text, hostIndex, lang) {
      const host = hostIndex === 0 ? 'https://translate.googleapis.com' : 'https://translate.google.com';
      const params = new URLSearchParams();
      params.set('ie', 'UTF-8');
      params.set('client', 'gtx');
      params.set('tl', lang || 'en');
      params.set('q', text);
      return host + '/translate_tts?' + params.toString();
    },

    stop: function () {
      this.token += 1;
      if (this.audio) {
        try { this.audio.pause(); } catch (error) {}
        this.audio = null;
      }
      this.activeId = null;
      this.activeKey = null;
      this.activeField = null;
      this.activeText = '';
      this.state = 'idle';
      document.documentElement.dataset.ttsState = 'idle';
      this.sync();
    },

    start: function (text, key, lang, prefix) {
      const clean = String(text || '').trim();
      if (!clean) return;
      if (this.audio) {
        try { this.audio.pause(); } catch (error) {}
        this.audio = null;
      }
      this.token += 1;
      const token = this.token;
      this.activeId = null;
      this.activeField = null;
      this.activeKey = key;
      this.activeText = clean;
      this.state = 'loading';
      this.announceOnPlay = true;
      document.documentElement.dataset.ttsState = 'loading';
      this.sync();
      this.playText(clean, key, lang || 'en', prefix || '正在朗读：', token, 0);
    },

    speak: function (entry, field) {
      const requestedField = field || 'term';
      const spec = ttsFieldSpec(requestedField);
      if (!entry) return;
      const text = String(spec.text(entry) || '').trim();
      if (!text) {
        toast('这条内容暂时没有可朗读的文本。', 'info', 2000);
        return;
      }
      this.start(text, entry.id + ':' + requestedField, spec.lang, spec.prefix);
    },

    speakWord: function (word, key) {
      this.start(word, key, 'en', '正在朗读单词：');
    },

    playText: function (text, key, lang, prefix, token, hostIndex) {
      if (token !== this.token) return;
      let audio;
      try {
        audio = new Audio();
      } catch (error) {
        this.fail(token);
        return;
      }
      this.audio = audio;
      audio.preload = 'auto';
      try {
        audio.playbackRate = state.settings.ttsSpeed || 1;
        audio.preservesPitch = true;
        audio.webkitPreservesPitch = true;
      } catch (error) {}
      let settled = false;

      const failAttempt = () => {
        if (settled || token !== this.token) return;
        settled = true;
        if (hostIndex === 0) {
          this.playText(text, key, lang, prefix, token, 1);
        } else {
          this.fail(token);
        }
      };

      audio.addEventListener('playing', () => {
        if (token !== this.token) return;
        this.state = 'playing';
        document.documentElement.dataset.ttsState = 'playing';
        this.sync();
        if (this.announceOnPlay) {
          announce(prefix + text);
        }
      });

      audio.addEventListener('ended', () => {
        if (token !== this.token || settled) return;
        settled = true;
        this.finish(token);
      });

      audio.addEventListener('error', failAttempt);

      try {
        audio.src = this.url(text, hostIndex, lang);
        const promise = audio.play();
        if (promise && typeof promise.catch === 'function') {
          promise.catch((error) => {
            if (token !== this.token) return;
            if (error && error.name === 'AbortError') return;
            if (error && error.name === 'NotAllowedError') {
              // Autoplay was blocked (usually only for automatic playback). A direct click will always work.
              if (!settled) {
                settled = true;
                this.finish(token);
              }
              return;
            }
            failAttempt();
          });
        }
      } catch (error) {
        failAttempt();
      }
    },

    finish: function (token) {
      if (token !== this.token) return;
      this.token += 1;
      this.activeId = null;
      this.activeKey = null;
      this.activeField = null;
      this.activeText = '';
      this.state = 'idle';
      this.audio = null;
      document.documentElement.dataset.ttsState = 'idle';
      this.sync();
    },

    fail: function (token) {
      if (token !== this.token) return;
      this.token += 1;
      this.activeId = null;
      this.activeKey = null;
      this.activeField = null;
      this.activeText = '';
      this.state = 'idle';
      this.audio = null;
      document.documentElement.dataset.ttsState = 'idle';
      this.sync();
      announce('朗读播放失败，请检查网络后重试');
      toast('谷歌翻译朗读暂时不可用，请检查网络后再点一次。', 'error', 4500);
    },

    sync: function () {
      const currentKey = this.activeKey;
      const active = this.state === 'loading' || this.state === 'playing';
      $$('[data-speak-id], [data-speak-key]').forEach(function (el) {
        const key = el.dataset.speakKey || (el.dataset.speakId + ':' + (el.dataset.speakField || 'term'));
        const on = Boolean(currentKey) && key === currentKey;
        el.classList.toggle('is-speaking', on && active);
        el.classList.toggle('is-playing', on && active && document.documentElement.dataset.ttsState === 'playing');
        if (active && on) el.setAttribute('aria-busy', 'true');
        else el.removeAttribute('aria-busy');
      });
    }
  };

  /* ---------- Theme & chrome ---------- */

  const mqDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function isDarkResolved() {
    const pref = state.settings.theme;
    return pref === 'dark' || (pref === 'system' && Boolean(mqDark && mqDark.matches));
  }

  function applyTheme() {
    const dark = isDarkResolved();
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#10111a' : '#f3f1e9');
    const toggle = document.getElementById('themeToggle');
    if (toggle) {
      toggle.innerHTML = icon(dark ? 'sun' : 'moon', 20);
      toggle.setAttribute('aria-label', dark ? '切换到浅色主题' : '切换到深色主题');
      toggle.setAttribute('title', dark ? '切换到浅色主题' : '切换到深色主题');
    }
  }

  function setTheme(value) {
    if (['light', 'dark', 'system'].indexOf(value) < 0) return;
    state.settings.theme = value;
    saveState();
    applyTheme();
    syncSettingControls();
  }

  function toggleTheme() {
    setTheme(isDarkResolved() ? 'light' : 'dark');
    toast(isDarkResolved() ? '已切换到深色主题' : '已切换到浅色主题', 'info', 1800);
  }

  if (mqDark) {
    const handleSchemeChange = function () {
      if (state.settings.theme === 'system') applyTheme();
    };
    if (typeof mqDark.addEventListener === 'function') mqDark.addEventListener('change', handleSchemeChange);
    else if (typeof mqDark.addListener === 'function') mqDark.addListener(handleSchemeChange);
  }

  const NAV_SECTIONS = [
    {
      label: '学习',
      items: [
        { key: 'home', label: '概览', iconName: 'home', route: '#/home' },
        { key: 'library', label: '词库', iconName: 'library', route: '#/library', badge: 'total' }
      ]
    },
    {
      label: '练习',
      items: [
        { key: 'flashcards', label: '闪卡', iconName: 'cards', route: '#/flashcards' },
        { key: 'quiz', label: '测验', iconName: 'quiz', route: '#/quiz' },
        { key: 'match', label: '配对挑战', iconName: 'match', route: '#/match' }
      ]
    },
    {
      label: '我的',
      items: [
        { key: 'starred', label: '收藏夹', iconName: 'star', route: '#/focus/starred', badge: 'starred' },
        { key: 'mistakes', label: '错题本', iconName: 'mistakes', route: '#/focus/mistakes', badge: 'mistakes' },
        { key: 'stats', label: '学习统计', iconName: 'stats', route: '#/stats' }
      ]
    }
  ];

  const BOTTOM_NAV = [
    { key: 'home', label: '首页', iconName: 'home', route: '#/home' },
    { key: 'library', label: '词库', iconName: 'library', route: '#/library' },
    { key: 'flashcards', label: '闪卡', iconName: 'cards', route: '#/flashcards' },
    { key: 'quiz', label: '测验', iconName: 'quiz', route: '#/quiz' },
    { key: 'match', label: '配对', iconName: 'match', route: '#/match' }
  ];

  function buildNavigation() {
    const sidebarNav = document.getElementById('sidebarNav');
    if (sidebarNav) {
      sidebarNav.innerHTML = NAV_SECTIONS.map(function (section) {
        return '<div class="nav-section">' + section.label + '</div>' + section.items.map(function (item) {
          const badge = item.badge ? '<span class="nav-badge" data-nav-badge="' + item.badge + '">0</span>' : '';
          return '<button class="nav-item" type="button" data-action="navigate" data-route="' + item.route + '" data-nav="' + item.key + '">' + icon(item.iconName, 19) + '<span>' + item.label + '</span>' + badge + '</button>';
        }).join('');
      }).join('');
    }
    const bottomNav = document.getElementById('bottomNav');
    if (bottomNav) {
      bottomNav.innerHTML = BOTTOM_NAV.map(function (item) {
        return '<button type="button" data-action="navigate" data-route="' + item.route + '" data-nav="' + item.key + '">' + icon(item.iconName, 21) + '<span>' + item.label + '</span></button>';
      }).join('');
    }
  }

  function syncNavActive(key) {
    $$('[data-nav]').forEach(function (button) {
      const active = button.dataset.nav === key;
      button.classList.toggle('is-active', active);
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
  }

  function refreshChrome() {
    const stats = computeStats();
    const today = todayActivity();
    const goal = state.settings.dailyGoal;
    const pct = Math.min(100, Math.round((today.reviews / goal) * 100));
    const ring = document.getElementById('goalRing');
    const ringText = document.getElementById('goalRingText');
    const goalCount = document.getElementById('sidebarGoalCount');
    const goalHint = document.getElementById('sidebarGoalHint');
    if (ring) ring.style.setProperty('--progress', String(pct));
    if (ringText) ringText.textContent = pct + '%';
    if (goalCount) goalCount.textContent = today.reviews + ' / ' + goal;
    if (goalHint) goalHint.textContent = today.reviews >= goal ? '今日目标已达成' : '还差 ' + (goal - today.reviews) + ' 次练习';
    const topStreak = document.getElementById('topStreak');
    if (topStreak) topStreak.textContent = String(stats.streak);
    const goalButton = document.getElementById('sidebarGoal');
    if (goalButton) goalButton.setAttribute('aria-label', '今日已练习 ' + today.reviews + ' 次，目标 ' + goal + ' 次。查看学习统计');
    $$('[data-nav-badge]').forEach(function (badge) {
      const which = badge.dataset.navBadge;
      let value = 0;
      if (which === 'total') value = TOTAL;
      else if (which === 'starred') value = stats.starred;
      else if (which === 'mistakes') value = stats.needsReview;
      badge.textContent = String(value);
      badge.classList.toggle('is-zero', value === 0 && which !== 'total');
    });
  }

  function syncSettingControls() {
    const layer = ui.settingsLayer && ui.settingsLayer.el;
    if (!layer) return;
    $$('[data-setting="theme"]', layer).forEach(function (button) {
      const active = button.dataset.value === state.settings.theme;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    $$('[data-setting="goal"]', layer).forEach(function (button) {
      const active = Number(button.dataset.value) === state.settings.dailyGoal;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    $$('[data-setting="speed"]', layer).forEach(function (button) {
      const active = Number(button.dataset.value) === state.settings.ttsSpeed;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    syncAutoSwitches();
  }

  function syncAutoSwitches() {
    $$('[data-auto-switch]').forEach(function (button) {
      const kind = button.dataset.autoSwitch === 'answers' ? 'autoReadAnswers' : 'autoReadTerms';
      button.setAttribute('aria-checked', String(state.settings[kind] === true));
    });
  }

  /* ---------- Modal layers ---------- */

  const modalStack = [];

  function openModalLayer(html, options) {
    const opts = options || {};
    closeWordPopover();
    const modalRoot = document.getElementById('modalRoot');
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop' + (modalStack.length ? ' is-stacked' : '');
    backdrop.innerHTML = html;
    modalRoot.appendChild(backdrop);
    const layer = {
      el: backdrop,
      kind: opts.kind || 'generic',
      dismissible: opts.dismissible !== false,
      previousFocus: document.activeElement,
      onClose: opts.onClose || null
    };
    modalStack.push(layer);
    document.body.classList.add('modal-open');
    backdrop.addEventListener('mousedown', function (event) {
      if (event.target === backdrop && layer.dismissible) closeModalLayer(layer);
    });
    window.requestAnimationFrame(function () {
      const target = backdrop.querySelector('[data-autofocus]') || backdrop.querySelector('button, input, select, a[href], [tabindex]');
      if (target) target.focus({ preventScroll: true });
    });
    return layer;
  }

  function closeModalLayer(layer) {
    const target = layer || modalStack[modalStack.length - 1];
    if (!target) return;
    const index = modalStack.indexOf(target);
    if (index < 0) return;
    modalStack.splice(index, 1);
    target.el.remove();
    if (!modalStack.length) document.body.classList.remove('modal-open');
    if (target.onClose) {
      try { target.onClose(); } catch (error) {}
    }
    if (!modalStack.length && target.previousFocus && document.contains(target.previousFocus)) {
      target.previousFocus.focus({ preventScroll: true });
    }
  }

  function closeAllModals() {
    while (modalStack.length) closeModalLayer(modalStack[modalStack.length - 1]);
  }

  function topModal() {
    return modalStack[modalStack.length - 1] || null;
  }

  function trapFocus(event, backdrop) {
    const focusables = $$('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', backdrop).filter(function (el) {
      return el.offsetParent !== null || el === document.activeElement;
    });
    if (!focusables.length) {
      event.preventDefault();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && (document.activeElement === first || !backdrop.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !backdrop.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ---------- Sidebar (mobile drawer) ---------- */

  let sidebarReturnFocus = null;
  function openSidebar() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (!sidebar || !backdrop) return;
    sidebarReturnFocus = document.activeElement;
    sidebar.classList.add('is-open');
    backdrop.classList.add('is-open');
    document.body.classList.add('menu-open');
    const close = document.getElementById('mobileClose');
    window.setTimeout(function () { if (close) close.focus({ preventScroll: true }); }, 80);
  }

  function closeSidebar(returnFocus) {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (!sidebar || !backdrop) return;
    const wasOpen = sidebar.classList.contains('is-open');
    sidebar.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    if (wasOpen && returnFocus !== false) {
      const target = sidebarReturnFocus && document.contains(sidebarReturnFocus) ? sidebarReturnFocus : document.getElementById('mobileMenuBtn');
      if (target) window.setTimeout(function () { target.focus({ preventScroll: true }); }, 40);
    }
  }

  /* ---------- Routing ---------- */

  let lastRenderedHash = null;

  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, '').replace(/\/+$/, '');
    const parts = raw.split('/').filter(Boolean);
    if (parts.length === 0) return { name: 'home', key: 'home' };
    if (parts[0] === 'focus') {
      if (parts[1] === 'mistakes') return { name: 'focus', tab: 'mistakes', key: 'mistakes' };
      if (parts[1] === 'starred') return { name: 'focus', tab: 'starred', key: 'starred' };
      return { name: 'home', key: 'home' };
    }
    if (['home', 'library', 'flashcards', 'quiz', 'match', 'stats'].indexOf(parts[0]) >= 0) {
      return { name: parts[0], key: parts[0] };
    }
    return { name: 'home', key: 'home' };
  }

  const PAGE_TITLES = {
    home: 'BioFlash · 细胞与分子遗传学术语学习站',
    library: '词库 · BioFlash',
    flashcards: '闪卡 · BioFlash',
    quiz: '测验 · BioFlash',
    match: '配对挑战 · BioFlash',
    starred: '收藏夹 · BioFlash',
    mistakes: '错题本 · BioFlash',
    stats: '学习统计 · BioFlash'
  };

  function clearViewTimers() {
    cancelPendingFlashFlip();
    if (ui.quizTick) {
      window.clearInterval(ui.quizTick);
      ui.quizTick = null;
    }
    if (ui.matchTick) {
      window.clearInterval(ui.matchTick);
      ui.matchTick = null;
    }
    if (ui.matchTimeout) {
      window.clearTimeout(ui.matchTimeout);
      ui.matchTimeout = null;
    }
  }

  function navigate(hash, options) {
    const opts = options || {};
    if (opts.sync) {
      if (location.hash !== hash) history.pushState(null, '', hash);
      renderRoute({ preserveScroll: opts.preserveScroll === true });
      return;
    }
    if (location.hash === hash) {
      renderRoute({ preserveScroll: opts.preserveScroll === true });
    } else {
      location.hash = hash;
    }
  }

  function handleLocationChange() {
    if (location.hash === lastRenderedHash) return;
    renderRoute({ fromHistory: true });
  }

  function renderRoute(options) {
    const opts = options || {};
    let route = parseRoute();
    const canonical = route.name === 'focus' ? '#/focus/' + route.tab : '#/' + route.name;
    if (!location.hash) {
      history.replaceState(null, '', canonical);
    } else if (location.hash !== canonical) {
      history.replaceState(null, '', canonical);
    }
    lastRenderedHash = location.hash;
    clearViewTimers();
    tts.stop();
    closeWordPopover();
    closeAllModals();
    closeSidebar(false);
    ui.route = route;
    ui.routeKey = route.key;
    if (route.name !== 'flashcards') ui.flashSession = null;
    if (route.name !== 'quiz') ui.quizSession = null;
    if (route.name !== 'match') ui.matchSession = null;
    document.title = PAGE_TITLES[route.key] || PAGE_TITLES.home;
    syncNavActive(route.key);
    paintCurrentView();
    if (!opts.preserveScroll) window.scrollTo(0, 0);
    if (route.name === 'quiz' && ui.quizSession && !ui.quizSession.done) startQuizTicker(ui.quizSession);
    if (route.name === 'match' && ui.matchSession && !ui.matchSession.done) startMatchTicker(ui.matchSession);
  }

  function paintCurrentView() {
    if (!ui.route) return;
    renderView(ui.route);
    refreshChrome();
    tts.sync();
    syncSessionChrome();
  }

  function syncSessionChrome() {
    const route = ui.route;
    const inSession = Boolean(route && (
      (route.name === 'flashcards' && ui.flashSession && !ui.flashSession.done) ||
      (route.name === 'quiz' && ui.quizSession && !ui.quizSession.done) ||
      (route.name === 'match' && ui.matchSession && !ui.matchSession.done)
    ));
    document.body.classList.toggle('session-active', inSession);
  }

  function renderView(route) {
    const root = document.getElementById('viewRoot');
    if (!root) return;
    if (route.name === 'home') root.innerHTML = renderHomeView();
    else if (route.name === 'library') renderLibraryView(root);
    else if (route.name === 'flashcards') root.innerHTML = ui.flashSession ? renderFlashcardSession() : renderFlashcardsSetup();
    else if (route.name === 'quiz') root.innerHTML = ui.quizSession ? renderQuizSession() : renderQuizSetup();
    else if (route.name === 'match') root.innerHTML = ui.matchSession ? renderMatchSession() : renderMatchSetup();
    else if (route.name === 'focus') {
      root.innerHTML = renderFocusView(route);
      renderFocusResults(route.tab);
    }
    else if (route.name === 'stats') root.innerHTML = renderStatsView();
    else root.innerHTML = renderHomeView();
    tts.sync();
  }

  /* ---------- Search highlighting & shared data helpers ---------- */

  function highlight(text, query) {
    const needle = foldQuery(query);
    if (!needle) return escapeHTML(text);
    const folded = foldText(text);
    let output = '';
    let cursor = 0;
    let from = 0;
    while (from <= folded.text.length - needle.length) {
      const pos = folded.text.indexOf(needle, from);
      if (pos < 0) break;
      const start = folded.map[pos];
      const end = folded.map[pos + needle.length - 1] + 1;
      if (start < cursor || end <= start) {
        from = pos + 1;
        continue;
      }
      output += escapeHTML(text.slice(cursor, start)) + '<mark>' + escapeHTML(text.slice(start, end)) + '</mark>';
      cursor = end;
      from = pos + needle.length;
    }
    output += escapeHTML(text.slice(cursor));
    return output;
  }

  function translationLineHTML(text, options) {
    if (!text) return '';
    const opts = options || {};
    const query = opts.query || '';
    const tone = opts.tone === 'dark' ? ' on-dark' : '';
    const extra = opts.className ? ' ' + opts.className : '';
    const content = query ? highlight(text, query) : escapeHTML(text);
    const field = opts.field || 'definitionZh';
    const title = opts.title || '朗读中文参考翻译';
    const speaker = opts.entryId
      ? '<button class="translation-speak" type="button" data-speak-id="' + opts.entryId + '" data-speak-field="' + field + '" title="' + title + '" aria-label="' + title + '">' + icon('volume', 13) + '</button>'
      : '';
    return '<div class="translation-line' + tone + extra + '">' +
      '<span class="translation-mark" aria-hidden="true">中</span>' +
      '<span class="translation-text">' + content + '</span>' + speaker +
    '</div>';
  }

  function answerDefinitionHTML(entry, options) {
    const opts = options || {};
    const wrapper = opts.wrapper || 'answer-definition';
    const query = opts.query || '';
    const tone = opts.tone === 'dark' ? ' on-dark' : '';
    const speakerSize = opts.speakerSize || 17;
    const showZh = opts.showZh !== false;
    const tokens = entry.definitionTokens || tokenizeDefinition(entry.definition);
    let wordsHTML = '';
    tokens.forEach(function (token, tokenIndex) {
      if (token.type === 'word') {
        const wordHTML = query ? highlight(token.text, query) : escapeHTML(token.text);
        wordsHTML += '<button class="definition-word" type="button" lang="en" tabindex="-1" data-lookup-word="' + escapeHTML(token.text) + '" data-lookup-id="' + entry.id + '" data-speak-key="word:' + entry.id + ':' + tokenIndex + '" title="点击听发音并查看词义">' + wordHTML + '</button>';
      } else {
        wordsHTML += query ? highlight(token.text, query) : escapeHTML(token.text);
      }
    });
    return '<div class="' + wrapper + tone + '">' +
      '<div class="answer-row">' +
        '<span class="answer-text" lang="en">' + wordsHTML + '</span>' +
        '<button class="answer-speak" type="button" data-speak-id="' + entry.id + '" data-speak-field="definition" title="朗读完整英文释义" aria-label="朗读完整英文释义">' + icon('volume', speakerSize) + '</button>' +
      '</div>' +
      (showZh ? translationLineHTML(entry.definitionZh, { entryId: entry.id, query: query, tone: opts.tone }) : '') +
    '</div>';
  }

  function answerTermHTML(entry, options) {
    const opts = options || {};
    const wrapper = opts.wrapper || 'term-answer';
    const query = opts.query || '';
    const content = query ? highlight(entry.term, query) : escapeHTML(entry.term);
    return '<div class="' + wrapper + '">' +
      '<button class="term-answer-button" type="button" data-speak-id="' + entry.id + '" data-speak-field="term" title="点击听 Google 翻译发音" aria-label="朗读术语：' + escapeHTML(entry.term) + '">' +
        '<span>' + content + '</span><span class="wave" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '</button>' +
    '</div>';
  }

  function reviewItemHTML(entry, options) {
    const opts = options || {};
    return '<div class="review-row">' +
      '<div class="review-term-line"><button class="review-term" type="button" data-speak-id="' + entry.id + '" data-speak-field="term" title="点击听 Google 翻译发音">' + (opts.query ? highlight(entry.term, opts.query) : escapeHTML(entry.term)) + '<span class="wave" aria-hidden="true"><i></i><i></i><i></i></span></button></div>' +
      answerDefinitionHTML(entry, { wrapper: 'review-answer', speakerSize: 15 }) +
    '</div>';
  }

  function closeWordPopover() {
    const popover = document.getElementById('wordPopover');
    if (popover) {
      popover.hidden = true;
      popover.innerHTML = '';
      popover.classList.remove('is-visible');
      popover.removeAttribute('style');
    }
    ui.wordLookup = null;
  }

  function positionWordPopover() {
    const popover = document.getElementById('wordPopover');
    const lookup = ui.wordLookup;
    if (!popover || popover.hidden || !lookup) return;
    if (window.matchMedia('(max-width: 640px)').matches) {
      popover.style.left = '';
      popover.style.top = '';
      popover.style.bottom = '';
      return;
    }
    const anchor = lookup.anchor;
    if (!anchor || !document.contains(anchor)) {
      closeWordPopover();
      return;
    }
    const rect = anchor.getBoundingClientRect();
    const margin = 12;
    const width = popover.offsetWidth;
    const height = popover.offsetHeight;
    let left = rect.left + rect.width / 2 - width / 2;
    left = Math.max(margin, Math.min(left, window.innerWidth - width - margin));
    let top = rect.bottom + 10;
    if (top + height > window.innerHeight - margin) {
      top = rect.top - height - 10;
      if (top < margin) top = margin;
    }
    popover.style.left = Math.round(left) + 'px';
    popover.style.top = Math.round(top) + 'px';
    popover.style.bottom = 'auto';
  }

  function openWordPopover(anchor, entry, word) {
    const popover = document.getElementById('wordPopover');
    if (!popover) return;
    const key = normalizeWordKey(word);
    const translation = RAW_LEXICON[key] || '暂无单词参考翻译';
    const speakKey = anchor.dataset.speakKey || ('word:' + entry.id + ':' + key);
    popover.innerHTML =
      '<div class="word-popover-head"><span class="word-popover-kicker">WORD · 逐词点读</span><button class="word-popover-close" type="button" data-action="close-word" aria-label="关闭单词词义卡片" title="关闭">' + icon('x', 16) + '</button></div>' +
      '<div class="word-popover-wordline"><strong class="word-popover-word" lang="en">' + escapeHTML(word) + '</strong><button class="word-popover-replay" type="button" data-action="replay-word" title="再听一次" aria-label="再听一次 ' + escapeHTML(word) + '">' + icon('volume', 15) + '</button></div>' +
      '<div class="word-popover-zh"><span class="translation-mark" aria-hidden="true">中</span><span class="word-popover-translation">' + escapeHTML(translation) + '</span></div>' +
      '<p class="word-popover-hint">已用 Google 翻译朗读该词 · 词义为参考翻译</p>';
    popover.hidden = false;
    ui.wordLookup = { entryId: entry.id, word: word, key: key, translation: translation, speakKey: speakKey, anchor: anchor };
    window.requestAnimationFrame(function () {
      if (!ui.wordLookup) return;
      popover.classList.add('is-visible');
      positionWordPopover();
    });
  }

  function handleWordLookup(el) {
    const word = el.dataset.lookupWord;
    const entry = BY_ID.get(el.dataset.lookupId);
    if (!word || !entry) return;
    openWordPopover(el, entry, word);
    const speakKey = el.dataset.speakKey || ('word:' + entry.id + ':' + normalizeWordKey(word));
    tts.speakWord(word, speakKey);
    if (el && typeof el.blur === 'function') el.blur();
  }

  const SOURCE_META = {
    smart: { label: '智能推荐', short: '智能', iconName: 'sparkles', desc: '待巩固 → 学习中 → 新词' },
    all: { label: '全部词库', short: '全部', iconName: 'library', desc: '覆盖全部术语，不加筛选' },
    core: { label: '核心词', short: '核心', iconName: 'bookOpen', desc: '课程要求掌握的核心概念' },
    extra: { label: '拓展词', short: '拓展', iconName: 'layers', desc: '延伸与补充的拓展概念' },
    new: { label: '新词', short: '新词', iconName: 'plusCircle', desc: '还没有练习过的新术语' },
    starred: { label: '我的收藏', short: '收藏', iconName: 'star', desc: '你标记过的重点术语' },
    mistakes: { label: '错题本', short: '错题', iconName: 'mistakes', desc: '答错或标记“还不熟”的术语' },
    unmastered: { label: '尚未掌握', short: '未掌握', iconName: 'target', desc: '所有还没掌握的词，含新词' }
  };

  const SOURCE_ORDER = ['smart', 'all', 'core', 'extra', 'new', 'starred', 'mistakes', 'unmastered'];

  function sourcePool(source) {
    if (source === 'all') return DATA;
    if (source === 'core') return CORE;
    if (source === 'extra') return EXTRA;
    if (source === 'new') {
      return DATA.filter(function (entry) { return statusOf(state.progress[entry.id]) === 'new'; });
    }
    if (source === 'starred') {
      return DATA.filter(function (entry) { const p = state.progress[entry.id]; return Boolean(p && p.starred); });
    }
    if (source === 'mistakes') {
      return DATA.filter(function (entry) { const p = state.progress[entry.id]; return Boolean(p && p.seen && p.needsReview); });
    }
    if (source === 'unmastered') {
      return DATA.filter(function (entry) { return statusOf(state.progress[entry.id]) !== 'mastered'; });
    }
    if (source === 'smart') {
      const review = [];
      const learning = [];
      const fresh = [];
      DATA.forEach(function (entry) {
        const p = state.progress[entry.id];
        if (p && p.seen && p.needsReview) review.push(entry);
        else {
          const status = statusOf(p);
          if (status === 'learning') learning.push(entry);
          else if (status === 'new') fresh.push(entry);
        }
      });
      return review.concat(learning, fresh);
    }
    return [];
  }

  function ensureSetupSource(setup, kind) {
    if (sourcePool(setup.source).length > 0) return;
    const order = kind === 'match' ? ['all', 'core', 'extra', 'unmastered', 'new'] : ['smart', 'all', 'core', 'extra', 'unmastered', 'new'];
    for (let i = 0; i < order.length; i += 1) {
      if (sourcePool(order[i]).length > 0) {
        setup.source = order[i];
        return;
      }
    }
    setup.source = 'all';
  }

  function buildStudyPool(source, count, shuffle) {
    let pool;
    if (source === 'smart') {
      const groups = { review: [], learning: [], fresh: [] };
      sourcePool('smart').forEach(function (entry) {
        const p = state.progress[entry.id];
        if (p && p.seen && p.needsReview) groups.review.push(entry);
        else if (statusOf(p) === 'learning') groups.learning.push(entry);
        else groups.fresh.push(entry);
      });
      if (shuffle) {
        shuffleArray(groups.review);
        shuffleArray(groups.learning);
        shuffleArray(groups.fresh);
      }
      pool = groups.review.concat(groups.learning, groups.fresh);
    } else {
      pool = sourcePool(source).slice();
      if (shuffle) shuffleArray(pool);
    }
    return pool.slice(0, Math.max(0, count));
  }

  function termLongClass(term) {
    if (term.length > 46) return ' is-very-long';
    if (term.length > 26) return ' is-long';
    return '';
  }

  function paginationHTML(page, totalPages, key) {
    if (totalPages <= 1) return '';
    const numbers = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i += 1) numbers.push(i);
    } else if (page <= 4) {
      numbers.push(1, 2, 3, 4, 5, 'gap', totalPages);
    } else if (page >= totalPages - 3) {
      numbers.push(1, 'gap', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      numbers.push(1, 'gap', page - 1, page, page + 1, 'gap', totalPages);
    }
    const parts = [];
    parts.push('<button class="page-btn" type="button" data-action="paginate" data-key="' + key + '" data-page="' + (page - 1) + '" aria-label="上一页"' + (page <= 1 ? ' disabled' : '') + '>' + icon('chevronLeft', 15) + '</button>');
    numbers.forEach(function (item) {
      if (item === 'gap') {
        parts.push('<span class="page-gap" aria-hidden="true">…</span>');
      } else {
        const current = item === page;
        parts.push('<button class="page-btn' + (current ? ' is-current' : '') + '" type="button" data-action="paginate" data-key="' + key + '" data-page="' + item + '"' + (current ? ' aria-current="page" disabled' : '') + ' aria-label="第 ' + item + ' 页">' + item + '</button>');
      }
    });
    parts.push('<button class="page-btn" type="button" data-action="paginate" data-key="' + key + '" data-page="' + (page + 1) + '" aria-label="下一页"' + (page >= totalPages ? ' disabled' : '') + '>' + icon('chevronRight', 15) + '</button>');
    return '<nav class="pagination" aria-label="分页导航">' + parts.join('') + '</nav>';
  }

  function renderWeekChartHTML(days, maxCount, large) {
    return '<div class="week-chart' + (large ? ' large' : '') + '">' + days.map(function (day, index) {
      const activity = state.activity[day.key];
      const count = activity ? activity.reviews : 0;
      const height = count > 0 ? Math.max(8, Math.round((count / maxCount) * 100)) : 3;
      const isToday = index === days.length - 1;
      return '<div class="week-col' + (count > 0 ? ' has-data' : '') + (isToday ? ' is-today' : '') + '" title="' + day.key + '：' + count + ' 次练习" aria-label="' + day.dateLabel + '，' + count + ' 次练习">' +
        '<span class="week-count">' + (count > 0 ? count : '') + '</span>' +
        '<div class="week-bar-track"><span class="week-bar" style="height:' + height + '%"></span></div>' +
        '<span class="week-day">' + (isToday ? '今天' : day.label) + '</span>' +
        '</div>';
    }).join('') + '</div>';
  }

  function getLastSevenDays() {
    const days = [];
    const now = new Date();
    for (let i = 6; i >= 0; i -= 1) {
      const date = addDays(now, -i);
      const key = dateKey(date);
      days.push({ date: date, key: key, label: weekdayLabel(date, true), dateLabel: (date.getMonth() + 1) + '月' + date.getDate() + '日' });
    }
    return days;
  }

  function getTermOfDay() {
    const pool = CORE.filter(function (entry) {
      return entry.term.length >= 6 && entry.term.length <= 23 && entry.definition.length >= 48 && entry.definition.length <= 118;
    });
    let hash = 0;
    const key = dateKey();
    for (let i = 0; i < key.length; i += 1) hash = ((hash * 31) + key.charCodeAt(i)) >>> 0;
    return pool[hash % pool.length] || CORE[0] || DATA[0];
  }

  /* ---------- Home ---------- */

  function renderHomeView() {
    const stats = computeStats();
    const today = todayActivity();
    const goal = state.settings.dailyGoal;
    const goalPct = Math.min(100, Math.round((today.reviews / goal) * 100));
    const newGoal = 5;
    const newPct = Math.min(100, Math.round((today.newLearned / newGoal) * 100));
    const term = getTermOfDay();
    const days = getLastSevenDays();
    const maxCount = Math.max.apply(null, [1].concat(days.map(function (d) { return state.activity[d.key] ? state.activity[d.key].reviews : 0; })));
    const weekTotal = days.reduce(function (sum, d) { return sum + (state.activity[d.key] ? state.activity[d.key].reviews : 0); }, 0);
    const overallPct = percentOf(stats.mastered, TOTAL);
    const corePct = percentOf(stats.byKind.core.mastered, stats.byKind.core.total);
    const extraPct = percentOf(stats.byKind.extra.mastered, stats.byKind.extra.total);
    const planGoalDone = today.reviews >= goal;
    const planNewDone = today.newLearned >= newGoal;
    const planReviewDone = stats.needsReview === 0;

    const planGoal = '<div class="plan-item' + (planGoalDone ? ' is-done' : '') + '">' +
      '<span class="plan-check">' + icon('check', 15) + '</span>' +
      '<div class="plan-copy"><div class="plan-title">完成今日练习</div><div class="plan-desc">已练 ' + today.reviews + ' / ' + goal + ' 次' + (planGoalDone ? ' · 今日目标已达成' : '') + '</div></div>' +
      '<div class="plan-side"><div class="plan-mini-progress" aria-hidden="true"><i style="width:' + goalPct + '%"></i></div><button class="plan-go" type="button" data-action="plan-study" data-plan="goal">' + (planGoalDone ? '再练' : '继续') + icon('chevronRight', 13) + '</button></div>' +
      '</div>';
    const planNew = '<div class="plan-item' + (planNewDone ? ' is-done' : '') + '">' +
      '<span class="plan-check">' + icon('check', 15) + '</span>' +
      '<div class="plan-copy"><div class="plan-title">认识 5 个新术语</div><div class="plan-desc">今天已认识 ' + today.newLearned + ' / ' + newGoal + ' 个新词</div></div>' +
      '<div class="plan-side"><div class="plan-mini-progress" aria-hidden="true"><i style="width:' + newPct + '%"></i></div><button class="plan-go" type="button" data-action="plan-study" data-plan="new">去认识' + icon('chevronRight', 13) + '</button></div>' +
      '</div>';
    const planReview = '<div class="plan-item' + (planReviewDone ? ' is-done' : '') + '">' +
      '<span class="plan-check">' + icon('check', 15) + '</span>' +
      '<div class="plan-copy"><div class="plan-title">巩固待复习术语</div><div class="plan-desc">' + (planReviewDone ? '错题本已清零，保持住' : '有 ' + stats.needsReview + ' 个术语等着你重新拿下') + '</div></div>' +
      (planReviewDone ? '<span class="tag mastered">已清零</span>' : '<button class="plan-go" type="button" data-action="plan-study" data-plan="review">去复习' + icon('chevronRight', 13) + '</button>') +
      '</div>';

    const modes = [
      { mode: 'flashcards', color: 'lilac', iconName: 'cards', tag: '主动回忆', title: '闪卡练习', desc: '翻一张卡，先在心里回忆，再翻面确认。', arrow: '开始翻卡' },
      { mode: 'quiz', color: 'lime', iconName: 'quiz', tag: '实时检测', title: '自适应测验', desc: '四选一与拼写挑战，答完立刻看到解析。', arrow: '开始测验' },
      { mode: 'match', color: 'peach', iconName: 'match', tag: '反应力', title: '配对挑战', desc: '把术语和定义一一配对，计时看看手速。', arrow: '开始配对' },
      { mode: 'library', color: 'sky', iconName: 'library', tag: '随身查阅', title: '浏览词库', desc: '搜索、筛选、点读，把 886 个术语尽收眼底。', arrow: '打开词库' }
    ];

    return '<section class="view home-view">' +
      '<div class="hero">' +
        '<div class="hero-pattern" aria-hidden="true"></div>' +
        '<div class="hero-copy">' +
          '<div class="hero-eyebrow">' + icon('sparkles', 13) + ' Cell Biology &amp; Molecular Genetics</div>' +
          '<h1>把每个术语，<br>变成你的<em>基本功</em>。</h1>' +
          '<p class="hero-lead">886 条精确定义，配上闪卡、测验与配对练习。答案里的每个词都能点开听发音、看翻译，整句和中文也有点读。</p>' +
          '<div class="hero-actions">' +
            '<button class="btn lime" type="button" data-action="start-today">' + icon('play', 16) + ' 开始今日闪卡</button>' +
            '<button class="btn hero-secondary" type="button" data-action="navigate" data-route="#/library">' + icon('library', 17) + ' 浏览词库</button>' +
          '</div>' +
          '<div class="hero-metrics">' +
            '<span><strong>' + TOTAL + '</strong> 个术语</span><i aria-hidden="true"></i>' +
            '<span><strong>' + CORE.length + '</strong> 核心</span><i aria-hidden="true"></i>' +
            '<span><strong>' + EXTRA.length + '</strong> 拓展</span><i aria-hidden="true"></i>' +
            '<span>Google 翻译 · 逐词点读 + 整句 + 中文</span>' +
          '</div>' +
        '</div>' +
        '<div class="hero-visual" aria-label="今日术语">' +
          '<span class="mini-deck back" aria-hidden="true"></span>' +
          '<span class="mini-deck mid" aria-hidden="true"></span>' +
          '<article class="mini-term-card">' +
            '<div class="mini-term-top"><span class="mini-kicker">TERM OF THE DAY · 今日术语</span><span class="tag core">' + kindLabel(term.kind) + '</span></div>' +
            '<button class="mini-term-word" type="button" data-speak-id="' + term.id + '" title="点击听 Google 翻译发音" aria-label="朗读术语：' + escapeHTML(term.term) + '">' + escapeHTML(term.term) + '<span class="wave" aria-hidden="true"><i></i><i></i><i></i></span></button>' +
            answerDefinitionHTML(term, { wrapper: 'mini-term-definition', speakerSize: 13 }) +
            '<div class="mini-term-foot"><span>' + icon('volume', 12) + ' 点单词查词义 · 点喇叭读整句</span><span>No. ' + String(term.index + 1).padStart(3, '0') + '</span></div>' +
          '</article>' +
        '</div>' +
      '</div>' +

      '<div class="stat-grid">' +
        '<div class="stat-card">' +
          '<div class="stat-head"><span>今日练习</span><span class="stat-icon lilac">' + icon('target', 18) + '</span></div>' +
          '<div class="stat-value">' + today.reviews + '<small>/ ' + goal + ' 次</small></div>' +
          '<div class="stat-note">' + (planGoalDone ? '今天的目标已经完成' : '还差 ' + (goal - today.reviews) + ' 次，慢慢来') + '</div>' +
          '<div class="progress-track" aria-hidden="true"><span class="progress-fill" style="width:' + goalPct + '%"></span></div>' +
        '</div>' +
        '<div class="stat-card">' +
          '<div class="stat-head"><span>已掌握</span><span class="stat-icon lime">' + icon('trophy', 18) + '</span></div>' +
          '<div class="stat-value">' + stats.mastered + '<small>个术语</small></div>' +
          '<div class="stat-note">占全部词库的 ' + overallPct + '%</div>' +
          '<div class="progress-track" aria-hidden="true"><span class="progress-fill lime" style="width:' + overallPct + '%"></span></div>' +
        '</div>' +
        '<div class="stat-card">' +
          '<div class="stat-head"><span>学习中</span><span class="stat-icon sky">' + icon('bookOpen', 18) + '</span></div>' +
          '<div class="stat-value">' + stats.learning + '<small>个术语</small></div>' +
          '<div class="stat-note">' + (stats.needsReview > 0 ? stats.needsReview + ' 个待巩固，连续答对 2 次即可掌握' : '每次答对，都在把理解变牢固') + '</div>' +
          '<div class="progress-track" aria-hidden="true"><span class="progress-fill" style="width:' + Math.round((stats.learning / TOTAL) * 100) + '%; background:var(--sky)"></span></div>' +
        '</div>' +
        '<div class="stat-card">' +
          '<div class="stat-head"><span>连续学习</span><span class="stat-icon peach">' + icon('flame', 18) + '</span></div>' +
          '<div class="stat-value">' + stats.streak + '<small>天</small></div>' +
          '<div class="stat-note">' + (stats.streak > 0 ? '最长连续 ' + stats.longest + ' 天 · 今天也来过' : '完成一次练习，点亮第一天') + '</div>' +
          '<div class="progress-track" aria-hidden="true"><span class="progress-fill extra" style="width:' + (stats.streak > 0 ? Math.min(100, 28 + stats.streak * 12) : 6) + '%"></span></div>' +
        '</div>' +
      '</div>' +

      '<div class="home-grid">' +
        '<section class="panel pad">' +
          '<div class="panel-head"><div><h2 class="panel-title">今日学习计划</h2><p class="panel-sub">把大目标，拆成今天就能完成的三件小事。</p></div><span class="tag neutral">' + dateKey().slice(5).replace('-', ' / ') + '</span></div>' +
          '<div class="plan-list">' + planGoal + planNew + planReview + '</div>' +
        '</section>' +
        '<section class="panel pad">' +
          '<div class="panel-head"><div><h2 class="panel-title">近 7 天学习节奏</h2><p class="panel-sub">每一次回忆，都会变成柱子向上长一点。</p></div><span class="week-total">本周 ' + weekTotal + ' 次</span></div>' +
          renderWeekChartHTML(days, maxCount, false) +
          '<div class="week-foot"><span>' + icon('flame', 14) + ' 连续 <strong>' + stats.streak + '</strong> 天</span><span>每日目标 <strong>' + goal + '</strong> 次</span></div>' +
        '</section>' +
      '</div>' +

      '<div class="section-head"><div><h2>选择你的学习方式</h2><p>同一个词库，四种不一样的练习节奏。</p></div><span class="section-index">STUDY MODES / 04</span></div>' +
      '<div class="mode-grid">' +
        modes.map(function (mode) {
          return '<button class="mode-card" type="button" data-action="open-mode" data-mode="' + mode.mode + '">' +
            '<div class="mode-top"><span class="mode-icon ' + mode.color + '">' + icon(mode.iconName, 23) + '</span><span class="mode-tag">' + mode.tag + '</span></div>' +
            '<h3>' + mode.title + '</h3><p>' + mode.desc + '</p>' +
            '<span class="mode-arrow">' + mode.arrow + icon('arrowRight', 15) + '</span>' +
            '</button>';
        }).join('') +
      '</div>' +

      '<div class="deck-grid">' +
        '<div class="deck-card">' +
          '<span class="deck-icon core">' + icon('bookOpen', 20) + '</span>' +
          '<div class="deck-copy"><div class="deck-name"><span>Core 核心材料</span><span>' + stats.byKind.core.mastered + ' / ' + CORE.length + ' 已掌握</span></div><div class="progress-track"><span class="progress-fill" style="width:' + corePct + '%"></span></div></div>' +
          '<button class="mini-icon-button" type="button" data-action="deck-start" data-source="core" title="练习核心词" aria-label="练习核心词">' + icon('arrowUpRight', 18) + '</button>' +
        '</div>' +
        '<div class="deck-card">' +
          '<span class="deck-icon extra">' + icon('layers', 20) + '</span>' +
          '<div class="deck-copy"><div class="deck-name"><span>Extra 拓展材料</span><span>' + stats.byKind.extra.mastered + ' / ' + EXTRA.length + ' 已掌握</span></div><div class="progress-track"><span class="progress-fill extra" style="width:' + extraPct + '%"></span></div></div>' +
          '<button class="mini-icon-button" type="button" data-action="deck-start" data-source="extra" title="练习拓展词" aria-label="练习拓展词">' + icon('arrowUpRight', 18) + '</button>' +
        '</div>' +
      '</div>' +
      '<p class="source-note">' + icon('info', 14) + ' 英文术语与释义 100% 来自原始 Glossary；逐词/整句朗读与中文参考翻译由 Google 翻译提供。</p>' +
    '</section>';
  }

  /* ---------- Term rows ---------- */

  function termRowHTML(entry, options) {
    const opts = options || {};
    const query = opts.query || '';
    const p = state.progress[entry.id];
    const status = statusOf(p);
    const starred = Boolean(p && p.starred);
    const needs = Boolean(p && p.seen && p.needsReview);
    const tags = [];
    tags.push('<span class="tag ' + entry.kind + '">' + kindLabel(entry.kind) + '</span>');
    if (needs) tags.push('<span class="tag needs">待巩固</span>');
    else if (status === 'mastered') tags.push('<span class="tag mastered">已掌握</span>');
    else if (status === 'learning') tags.push('<span class="tag learning">学习中</span>');
    tags.push('<span class="tag neutral">' + entry.letter + '</span>');
    const removeButton = opts.allowRemove === true
      ? '<button class="mini-icon-button remove-button" type="button" data-action="remove-mistake" data-id="' + entry.id + '" title="移出错题本" aria-label="将 ' + escapeHTML(entry.term) + ' 移出错题本">' + icon('circleCheck', 18) + '</button>'
      : '';
    return '<article class="term-row" data-entry-id="' + entry.id + '">' +
      '<div class="term-main">' +
        '<div class="term-meta">' + tags.join('') + '</div>' +
        '<button class="term-button" type="button" data-speak-id="' + entry.id + '" title="点击听 Google 翻译发音" aria-label="朗读术语：' + escapeHTML(entry.term) + '">' +
          '<span>' + highlight(entry.term, query) + '</span>' +
          '<span class="wave" aria-hidden="true"><i></i><i></i><i></i></span>' +
        '</button>' +
      '</div>' +
      answerDefinitionHTML(entry, { wrapper: 'term-definition', query: query, speakerSize: 15 }) +
      '<div class="term-actions">' +
        '<button class="mini-icon-button star-button' + (starred ? ' is-starred' : '') + '" type="button" data-action="toggle-star" data-id="' + entry.id + '" aria-pressed="' + String(starred) + '" aria-label="' + (starred ? '取消收藏 ' : '收藏 ') + escapeHTML(entry.term) + '" title="' + (starred ? '取消收藏' : '加入收藏') + '">' + icon('star', 18) + '</button>' +
        removeButton +
      '</div>' +
    '</article>';
  }

  /* ---------- Library ---------- */

  function libraryStatusMatches(entry, status) {
    const p = state.progress[entry.id];
    if (status === 'new') return statusOf(p) === 'new';
    if (status === 'learning') return statusOf(p) === 'learning';
    if (status === 'mastered') return statusOf(p) === 'mastered';
    if (status === 'needsReview') return Boolean(p && p.seen && p.needsReview);
    if (status === 'starred') return Boolean(p && p.starred);
    return true;
  }

  function getLibraryBase() {
    const lib = ui.library;
    const query = foldQuery(lib.query);
    return DATA.filter(function (entry) {
      if (lib.kind !== 'all' && entry.kind !== lib.kind) return false;
      if (!libraryStatusMatches(entry, lib.status)) return false;
      if (query && entry.searchAll.indexOf(query) < 0) return false;
      return true;
    });
  }

  function sortLibraryEntries(entries, sort) {
    const list = entries.slice();
    if (sort === 'za') list.sort(function (a, b) { return b.index - a.index; });
    else if (sort === 'review') {
      const priority = function (entry) {
        const p = state.progress[entry.id];
        if (p && p.seen && p.needsReview) return 0;
        if (statusOf(p) === 'learning') return 1;
        if (statusOf(p) === 'new') return 2;
        return 3;
      };
      list.sort(function (a, b) { return priority(a) - priority(b) || a.index - b.index; });
    } else if (sort === 'recent') {
      list.sort(function (a, b) {
        const ap = state.progress[a.id] ? state.progress[a.id].lastSeen || 0 : 0;
        const bp = state.progress[b.id] ? state.progress[b.id].lastSeen || 0 : 0;
        return bp - ap || a.index - b.index;
      });
    } else {
      list.sort(function (a, b) { return a.index - b.index; });
    }
    return list;
  }

  function getLibraryFiltered() {
    const lib = ui.library;
    let list = getLibraryBase();
    if (lib.letter !== 'all') list = list.filter(function (entry) { return entry.letter === lib.letter; });
    return sortLibraryEntries(list, lib.sort);
  }

  function renderLibraryView(root) {
    const lib = ui.library;
    const kindButtons = [['all', '全部', TOTAL], ['core', '核心', CORE.length], ['extra', '拓展', EXTRA.length]].map(function (item) {
      return '<button type="button" class="' + (lib.kind === item[0] ? 'is-active' : '') + '" data-action="lib-kind" data-value="' + item[0] + '" aria-pressed="' + String(lib.kind === item[0]) + '">' + item[1] + ' ' + item[2] + '</button>';
    }).join('');
    const statusList = [['all', '全部状态'], ['new', '新词'], ['learning', '学习中'], ['mastered', '已掌握'], ['needsReview', '待巩固'], ['starred', '已收藏']];
    const statusButtons = statusList.map(function (item) {
      return '<button type="button" class="filter-chip' + (lib.status === item[0] ? ' is-active' : '') + '" data-action="lib-status" data-value="' + item[0] + '" aria-pressed="' + String(lib.status === item[0]) + '">' + item[1] + '</button>';
    }).join('');
    const sortOptions = [['az', 'A → Z 原序'], ['za', 'Z → A'], ['review', '待巩固优先'], ['recent', '最近学习']].map(function (item) {
      return '<option value="' + item[0] + '"' + (lib.sort === item[0] ? ' selected' : '') + '>' + item[1] + '</option>';
    }).join('');

    root.innerHTML = '<section class="view library-view">' +
      '<header class="page-head">' +
        '<div><div class="eyebrow">' + icon('library', 14) + ' TERM LIBRARY</div><h1>886 个术语，随时可查。</h1><p class="page-lead">英文术语与定义来自原始 Glossary，未做删改；每条答案附中文参考翻译。点击英文答案里的任意单词，听 Google 翻译发音并看中文词义；点右侧喇叭读整句，点中文旁喇叭听翻译。</p></div>' +
        '<div class="page-head-actions"><button class="btn secondary small" type="button" data-action="open-search">' + icon('search', 15) + ' 全局搜索 <kbd class="search-key">Ctrl K</kbd></button></div>' +
      '</header>' +
      '<div class="library-toolbar">' +
        '<label class="library-search">' + icon('search', 20) +
          '<input id="librarySearch" type="search" placeholder="搜索术语、英文释义或中文翻译，例如 mitosis、PCR、有丝分裂…" aria-label="搜索术语、英文释义或中文翻译" autocomplete="off" spellcheck="false" value="' + escapeHTML(lib.query) + '">' +
          '<button class="search-clear" id="libraryClear" type="button" data-action="lib-clear-search" aria-label="清空搜索"' + (lib.query ? '' : ' hidden') + '>' + icon('x', 15) + '</button>' +
          '<span class="search-scope-hint">支持中文翻译搜索</span>' +
        '</label>' +
        '<div class="library-filter-row">' +
          '<div class="segmented" role="group" aria-label="材料类别">' + kindButtons + '</div>' +
          '<div class="status-chips" role="group" aria-label="学习状态">' + statusButtons + '</div>' +
          '<label class="select-wrap"><span class="sr-only">排序方式</span><select id="libSort" aria-label="排序方式">' + sortOptions + '</select>' + icon('chevronDown', 15) + '</label>' +
        '</div>' +
        '<div class="alpha-bar" id="alphaBar" role="group" aria-label="按首字母筛选"></div>' +
      '</div>' +
      '<div id="libraryResults"></div>' +
    '</section>';
    renderLibraryResults();
  }

  function updateAlphaBar(base) {
    const bar = document.getElementById('alphaBar');
    if (!bar) return;
    const counts = {};
    base.forEach(function (entry) { counts[entry.letter] = (counts[entry.letter] || 0) + 1; });
    bar.innerHTML = '<span class="alpha-label">首字母</span>' + LETTERS.map(function (letter) {
      const count = counts[letter] || 0;
      const active = ui.library.letter === letter;
      const label = letter === '#' ? '数字与符号' : letter + ' 开头';
      return '<button class="alpha-btn' + (active ? ' is-active' : '') + '" type="button" data-action="lib-letter" data-letter="' + letter + '" aria-pressed="' + String(active) + '" aria-label="' + label + '，' + count + ' 个术语" title="' + label + ' · ' + count + ' 个"' + (count === 0 ? ' disabled' : '') + '>' + letter + '</button>';
    }).join('');
  }

  function renderLibraryResults() {
    const container = document.getElementById('libraryResults');
    if (!container) return;
    const lib = ui.library;
    const base = getLibraryBase();
    updateAlphaBar(base);
    const filtered = getLibraryFiltered();
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    lib.page = clamp(lib.page, 1, totalPages);
    const start = (lib.page - 1) * PAGE_SIZE;
    const items = filtered.slice(start, start + PAGE_SIZE);
    const clearButton = document.getElementById('libraryClear');
    if (clearButton) clearButton.hidden = !lib.query;
    const filtersActive = Boolean(lib.query || lib.kind !== 'all' || lib.status !== 'all' || lib.letter !== 'all' || lib.sort !== 'az');
    let html = '';
    if (total === 0) {
      html = '<div class="empty-state" style="margin-top:16px">' +
        '<div class="empty-icon">' + icon('search', 26) + '</div>' +
        '<h3>没有找到匹配的术语</h3>' +
        '<p>' + (lib.query ? '没有与“' + escapeHTML(lib.query.trim()) + '”匹配的结果。试试更短的关键词，或切换到「全部状态」。' : '当前筛选条件下没有术语。清空筛选，看看整个词库吧。') + '</p>' +
        '<div class="empty-actions"><button class="btn primary small" type="button" data-action="lib-clear-filters">' + icon('rotateCcw', 15) + ' 清空全部筛选</button><button class="btn secondary small" type="button" data-action="navigate" data-route="#/flashcards">去闪卡学习</button></div>' +
      '</div>';
    } else {
      html = '<div class="library-meta">' +
        '<span>显示第 <strong>' + (start + 1) + '–' + (start + items.length) + '</strong> 个，共 <strong>' + total + '</strong> 个术语</span>' +
        '<div class="library-meta-actions">' +
          '<button class="btn secondary small" type="button" data-action="lib-flash">' + icon('shuffle', 15) + ' 随机闪卡</button>' +
          (filtersActive ? '<button class="btn ghost small" type="button" data-action="lib-clear-filters">' + icon('rotateCcw', 15) + ' 清空筛选</button>' : '') +
        '</div>' +
      '</div>' +
      '<div class="term-list">' + items.map(function (entry) { return termRowHTML(entry, { query: lib.query }); }).join('') + '</div>' +
      paginationHTML(lib.page, totalPages, 'library');
    }
    container.innerHTML = html;
    tts.sync();
  }

  function renderFocusResults(tab) {
    const entries = tab === 'starred'
      ? DATA.filter(function (entry) { return Boolean(state.progress[entry.id] && state.progress[entry.id].starred); }).sort(function (a, b) {
          return ((state.progress[b.id].starredAt || 0) - (state.progress[a.id].starredAt || 0)) || (a.index - b.index);
        })
      : DATA.filter(function (entry) { const p = state.progress[entry.id]; return Boolean(p && p.seen && p.needsReview); }).sort(function (a, b) {
          return ((state.progress[b.id].lastSeen || 0) - (state.progress[a.id].lastSeen || 0)) || (a.index - b.index);
        });
    const total = entries.length;
    const totalPages = Math.max(1, Math.ceil(total / FOCUS_PAGE_SIZE));
    ui.focusPages[tab] = clamp(ui.focusPages[tab] || 1, 1, totalPages);
    const page = ui.focusPages[tab];
    const start = (page - 1) * FOCUS_PAGE_SIZE;
    const items = entries.slice(start, start + FOCUS_PAGE_SIZE);
    let html = '';
    if (total === 0) {
      if (tab === 'starred') {
        html = '<div class="empty-state"><div class="empty-icon" style="color:var(--yellow-ink);background:var(--yellow-soft)">' + icon('star', 27) + '</div><h3>还没有收藏术语</h3><p>在词库或学习时点击星标，把容易混淆、常考或想重点记住的术语集中放在这里。</p><div class="empty-actions"><button class="btn primary" type="button" data-action="navigate" data-route="#/library">' + icon('library', 16) + ' 去词库逛一逛</button><button class="btn secondary" type="button" data-action="navigate" data-route="#/flashcards">开始闪卡</button></div></div>';
      } else {
        html = '<div class="empty-state"><div class="empty-icon" style="color:var(--success);background:var(--success-soft)">' + icon('circleCheck', 27) + '</div><h3>错题本空空的</h3><p>测验中答错的术语，以及闪卡里标记“还不熟”的术语会自动出现在这里。再次答对后，它们会自己离开。</p><div class="empty-actions"><button class="btn primary" type="button" data-action="navigate" data-route="#/quiz">' + icon('quiz', 16) + ' 去做一次测验</button><button class="btn secondary" type="button" data-action="navigate" data-route="#/flashcards">用闪卡复习</button></div></div>';
      }
    } else {
      html = '<div class="term-list">' + items.map(function (entry) {
        return termRowHTML(entry, { allowRemove: tab === 'mistakes' });
      }).join('') + '</div>' + paginationHTML(page, totalPages, tab);
    }
    const container = document.getElementById('focusResults');
    if (container) container.innerHTML = html;
    tts.sync();
  }

  function renderFocusView(route) {
    const tab = route.tab;
    const stats = computeStats();
    const isStarred = tab === 'starred';
    const total = isStarred ? stats.starred : stats.needsReview;
    const heading = isStarred ? '把重点，留在手边。' : '错过的，下次拿回来。';
    const lead = isStarred
      ? '收藏你最容易混淆、最常考或最想记住的术语，集中复习。点击星标可随时移除。'
      : '测验中答错的术语，以及闪卡里标记“还不熟”的术语都会自动进入这里；再次答对或手动移出后，就不再出现在错题本。';
    const banner = '<div class="focus-banner">' +
      '<div class="focus-banner-copy"><span class="focus-banner-icon ' + (isStarred ? 'star' : '') + '">' + icon(isStarred ? 'star' : 'lightbulb', 19) + '</span><div><strong>' + (isStarred ? '我的重点清单' : '这些词值得再看一眼') + '</strong><span>' + (total > 0 ? '目前共 ' + total + ' 个术语，可以整组做成闪卡或测验。' : (isStarred ? '点亮星标后，术语会出现在这里。' : '保持全对，或者用闪卡把“还不熟”变成“记住了”。')) + '</span></div></div>' +
      (total > 0 ? '<div class="focus-banner-actions"><button class="btn primary small" type="button" data-action="focus-flash" data-tab="' + tab + '">' + icon('cards', 15) + ' 闪卡复习</button><button class="btn secondary small" type="button" data-action="focus-quiz" data-tab="' + tab + '">' + icon('quiz', 15) + ' 用这组测验</button></div>' : '') +
      '</div>';
    return '<section class="view focus-view">' +
      '<header class="page-head"><div><div class="eyebrow">' + icon(isStarred ? 'star' : 'mistakes', 14) + ' ' + (isStarred ? 'MY COLLECTION' : 'REVIEW & RETRY') + '</div><h1>' + heading + '</h1><p class="page-lead">' + lead + '</p></div></header>' +
      '<div class="focus-tabs" role="tablist" aria-label="重点集">' +
        '<button class="focus-tab' + (isStarred ? ' is-active' : '') + '" type="button" role="tab" aria-selected="' + String(isStarred) + '" data-action="navigate" data-route="#/focus/starred">' + icon('star', 16) + ' 收藏夹 <span class="focus-tab-count">' + stats.starred + '</span></button>' +
        '<button class="focus-tab' + (!isStarred ? ' is-active' : '') + '" type="button" role="tab" aria-selected="' + String(!isStarred) + '" data-action="navigate" data-route="#/focus/mistakes">' + icon('mistakes', 16) + ' 错题本 <span class="focus-tab-count">' + stats.needsReview + '</span></button>' +
      '</div>' +
      banner +
      '<div id="focusResults"></div>' +
    '</section>';
  }

  /* ---------- Source selector (shared by study setup screens) ---------- */

  function sourceOptionsHTML(action, current) {
    return SOURCE_ORDER.map(function (key) {
      const meta = SOURCE_META[key];
      const count = sourcePool(key).length;
      const selected = current === key;
      return '<button class="source-option" type="button" data-action="' + action + '" data-value="' + key + '" aria-pressed="' + String(selected) + '"' + (count === 0 ? ' disabled' : '') + ' title="' + escapeHTML(meta.desc) + '">' +
        '<span class="source-icon">' + icon(meta.iconName, 18) + '</span>' +
        '<span class="source-copy"><span class="source-name">' + meta.label + '</span><span class="source-desc">' + meta.desc + '</span></span>' +
        '<span class="source-count">' + count + '</span>' +
        '<span class="source-check">' + icon('circleCheck', 15) + '</span>' +
      '</button>';
    }).join('');
  }

  /* ---------- Flashcards: setup ---------- */

  function renderFlashcardsSetup() {
    const setup = ui.flashSetup;
    ensureSetupSource(setup, 'flash');
    const available = sourcePool(setup.source).length;
    const actual = Math.min(setup.count, available);
    const autoTerms = state.settings.autoReadTerms;
    const autoAnswers = state.settings.autoReadAnswers;
    const directionLabels = { term: '看词想义', definition: '看义想词', mixed: '混合方向' };
    const directions = [
      { value: 'term', symbol: 'Aa → 释义', title: '看词想义', desc: '正面显示术语，先回忆它的定义。' },
      { value: 'definition', symbol: '释义 → Aa', title: '看义想词', desc: '正面显示定义，先回忆对应的术语。' },
      { value: 'mixed', symbol: 'Aa ⇄ 释义', title: '混合方向', desc: '两种方向随机出现，更接近真实考试。' }
    ];
    const counts = [10, 20, 30, 50];
    const body = '<section class="view flashcards-view">' +
      '<header class="page-head"><div><div class="eyebrow">' + icon('cards', 14) + ' FLASHCARDS</div><h1>翻开一张，把记忆叫醒。</h1><p class="page-lead">先主动回忆，再翻面核对。正面也显示中文参考：术语面附术语中文名，释义面附中文释义；答案里的每个英文单词都能点开听发音、看词义。是否自动朗读由你决定。</p></div></header>' +
      '<div class="setup-layout"><div class="setup-main">' +
        '<section class="setup-card">' +
          '<div class="setup-step-head"><span class="step-number">01</span><div><h2>选择学习范围</h2><p>优先复习待巩固的词，还是从某个分类开始？</p></div></div>' +
          '<div class="source-grid">' + sourceOptionsHTML('set-flash-source', setup.source) + '</div>' +
        '</section>' +
        '<section class="setup-card">' +
          '<div class="setup-step-head"><span class="step-number">02</span><div><h2>选择卡片方向</h2><p>看词想义更轻松，看义想词更接近考试；混合会同时练到两种回忆。</p></div></div>' +
          '<div class="option-grid three">' + directions.map(function (item) {
            const active = setup.direction === item.value;
            return '<button class="direction-option" type="button" data-action="set-flash-direction" data-value="' + item.value + '" aria-pressed="' + String(active) + '">' +
              '<span class="direction-symbol">' + item.symbol + '</span><span class="direction-title">' + item.title + '</span><span class="direction-desc">' + item.desc + '</span>' +
            '</button>';
          }).join('') + '</div>' +
        '</section>' +
        '<section class="setup-card">' +
          '<div class="setup-step-head"><span class="step-number">03</span><div><h2>本轮设置</h2><p>少量多次比一次刷完更有效，建议每次 10–20 张。</p></div></div>' +
          '<div class="setting-row"><div class="setting-row-copy"><strong>本轮卡片数量</strong><span>实际数量不会超过学习范围里可用的术语数。</span></div><div class="choice-chips" role="group" aria-label="本轮卡片数量">' + counts.map(function (count) {
            return '<button class="choice-chip' + (setup.count === count ? ' is-active' : '') + '" type="button" data-action="set-flash-count" data-value="' + count + '" aria-pressed="' + String(setup.count === count) + '">' + count + ' 张</button>';
          }).join('') + '</div></div>' +
          '<div class="setting-row"><div class="setting-row-copy"><strong>随机打乱顺序</strong><span>关闭后按词库原顺序出卡；智能推荐仍会优先安排待巩固术语。</span></div><button class="switch" type="button" role="switch" aria-checked="' + String(setup.shuffle) + '" data-action="toggle-flash-shuffle" aria-label="随机打乱卡片顺序"></button></div>' +
          '<div class="setting-row"><div class="setting-row-copy"><strong>自动朗读术语</strong><span>术语出现时自动朗读：看词想义正面直接读，看义想词翻面揭示术语后读。</span></div><button class="switch" type="button" role="switch" aria-checked="' + String(autoTerms) + '" data-action="toggle-auto" data-auto-switch="terms" aria-label="自动朗读术语"></button></div>' +
          '<div class="setting-row"><div class="setting-row-copy"><strong>自动朗读答案</strong><span>翻面显示答案后自动朗读：定义题读英文答案，术语题读术语。可与术语朗读独立开关。</span></div><button class="switch" type="button" role="switch" aria-checked="' + String(autoAnswers) + '" data-action="toggle-auto" data-auto-switch="answers" aria-label="自动朗读答案"></button></div>' +
        '</section>' +
      '</div>' +
      '<aside class="setup-side">' +
        '<div class="summary-card">' +
          '<span class="summary-kicker">READY TO REVIEW</span><h2>准备好，翻一张。</h2><p>先回忆，再翻面。每次判断都会更新你的掌握进度。</p>' +
          '<div class="summary-deck" aria-hidden="true"><span class="summary-mini-card back"></span><span class="summary-mini-card front"><span class="summary-mini-label">BIOLOGY · TERM</span><span class="summary-mini-word">Aa</span><span class="summary-mini-lines"></span></span></div>' +
          '<div class="summary-list">' +
            '<div class="summary-line"><span>学习范围</span><strong>' + SOURCE_META[setup.source].label + ' · ' + available + ' 个可用</strong></div>' +
            '<div class="summary-line"><span>卡片方向</span><strong>' + directionLabels[setup.direction] + '</strong></div>' +
            '<div class="summary-line"><span>本轮数量</span><strong>' + actual + ' 张</strong></div>' +
            '<div class="summary-line"><span>自动朗读术语</span><strong>' + (autoTerms ? '开启' : '关闭') + '</strong></div>' +
            '<div class="summary-line"><span>自动朗读答案</span><strong>' + (autoAnswers ? '开启' : '关闭') + '</strong></div>' +
          '</div>' +
          '<button class="btn lime" type="button" data-action="start-flash"' + (actual === 0 ? ' disabled' : '') + '>' + icon('play', 16) + ' 开始闪卡</button>' +
          '<p class="summary-note">' + icon('volume', 13) + ' 正面也附中文参考 · 点单词查词义 · 点喇叭读整句或中文翻译</p>' +
        '</div>' +
        '<div class="summary-tip">' + icon('lightbulb', 17) + '<span><strong>小提示：</strong>空格或点击卡片翻面；按 <kbd>1</kbd> 还不熟，按 <kbd>2</kbd> 记住了。点英文答案里的任意单词可听发音并看词义，每个词都有独立的中文参考翻译；自动朗读开关互不影响。</span></div>' +
      '</aside></div>' +
    '</section>';
    return body;
  }

  function focusFlashCard() {
    window.requestAnimationFrame(function () {
      const card = document.getElementById('flashCard');
      if (card) card.focus({ preventScroll: true });
    });
  }

  function maybeAutoSpeakCard(session) {
    if (!session || session.done || session.flipped) return;
    const card = session.cards[session.index];
    if (!card || !state.settings.autoReadTerms || card.dir !== 'term') return;
    const entry = BY_ID.get(card.id);
    if (entry) tts.speak(entry);
  }

  function startFlashSession(config) {
    const cfg = Object.assign({ source: 'smart', direction: 'term', count: 20, shuffle: true }, config || {});
    const fixedIds = Array.isArray(cfg.ids) ? cfg.ids.slice() : (Array.isArray(cfg.baseIds) ? cfg.baseIds.slice() : null);
    let entries;
    if (fixedIds) {
      entries = fixedIds.map(function (id) { return BY_ID.get(id); }).filter(Boolean);
      if (cfg.shuffle !== false) shuffleArray(entries);
    } else {
      ensureSetupSource(cfg, 'flash');
      entries = buildStudyPool(cfg.source, cfg.count, cfg.shuffle !== false);
    }
    if (!entries.length) {
      toast('这个范围里暂时没有可练习的术语。', 'info');
      return;
    }
    const direction = ['term', 'definition', 'mixed'].indexOf(cfg.direction) >= 0 ? cfg.direction : 'term';
    const cards = entries.map(function (entry) {
      return { id: entry.id, dir: direction === 'mixed' ? (Math.random() < 0.5 ? 'term' : 'definition') : direction };
    });
    if (direction === 'mixed' && cards.length > 1) {
      const hasTerm = cards.some(function (card) { return card.dir === 'term'; });
      const hasDef = cards.some(function (card) { return card.dir === 'definition'; });
      if (!hasTerm) cards[0].dir = 'term';
      if (!hasDef) cards[1].dir = 'definition';
    }
    const normalizedConfig = {
      source: cfg.source || 'smart',
      direction: direction,
      count: entries.length,
      shuffle: cfg.shuffle !== false
    };
    if (fixedIds) normalizedConfig.baseIds = entries.map(function (entry) { return entry.id; });
    const session = {
      cards: cards,
      index: 0,
      flipped: false,
      results: cards.map(function () { return null; }),
      startedAt: Date.now(),
      elapsed: 0,
      done: false,
      config: normalizedConfig
    };
    ui.flashSession = session;
    if (location.hash === '#/flashcards') {
      renderRoute({ preserveScroll: false });
    } else {
      navigate('#/flashcards', { sync: true });
    }
    focusFlashCard();
    maybeAutoSpeakCard(session);
  }

  /* ---------- Flashcards: session ---------- */

  function renderFlashcardSession() {
    const session = ui.flashSession;
    if (!session) return renderFlashcardsSetup();
    if (session.done) return renderFlashSummary(session);
    const card = session.cards[session.index];
    const entry = card ? BY_ID.get(card.id) : null;
    if (!entry) return renderFlashcardsSetup();
    const total = session.cards.length;
    const pct = Math.round((session.index / total) * 100);
    const currentResult = session.results[session.index];
    const rated = Boolean(currentResult);
    const hintText = rated
      ? '本轮已评：' + (currentResult === 'got' ? '记住了' : '还不熟') + ' · 可用 ← → 查看其他卡片'
      : '空格翻面 · ← → 切换卡片 · 1 还不熟 · 2 记住了';
    const longClass = termLongClass(entry.term);
    const isTermFront = card.dir === 'term';
    const termButton = function (small) {
      return '<button class="flash-term' + (small ? ' flash-term-small' : longClass) + '" type="button" data-speak-id="' + entry.id + '" title="点击听 Google 翻译发音" aria-label="朗读术语：' + escapeHTML(entry.term) + '">' +
        '<span>' + escapeHTML(entry.term) + '</span><span class="speak-badge">' + icon('volume', small ? 15 : 19) + '</span>' +
      '</button>';
    };
    const termBlock = '<div class="flash-term-block">' + termButton(false) +
      translationLineHTML(entry.termZh, { entryId: entry.id, field: 'termZh', className: 'term-zh-line', title: '朗读术语中文参考名' }) +
      '</div>';

    let front;
    let back;
    if (isTermFront) {
      front = '<div class="flash-face flash-front" aria-hidden="false">' +
        '<div class="flash-face-top"><span class="flash-label">' + icon('cards', 14) + ' TERM · 术语</span><span class="tag ' + entry.kind + '">' + kindLabel(entry.kind) + '</span></div>' +
        '<div class="flash-body">' + termBlock + '</div>' +
        '<div class="flash-foot"><span>' + icon('mouse', 14) + ' 点击卡片或按空格查看释义</span><span>' + icon('volume', 14) + ' 点击术语可听发音</span></div>' +
      '</div>';
      back = '<div class="flash-face flash-back" aria-hidden="true" inert>' +
        '<div class="flash-face-top"><span class="flash-label">' + icon('bookOpen', 14) + ' MEANING · 释义</span><span class="tag ' + entry.kind + '">' + kindLabel(entry.kind) + '</span></div>' +
        '<div class="flash-body">' + termButton(true) + answerDefinitionHTML(entry, { wrapper: 'flash-definition', tone: 'dark', speakerSize: 17 }) + '</div>' +
        '<div class="flash-foot"><span>' + icon('rotateCcw', 14) + ' 再点一次卡片，可翻回正面</span><span>' + icon('volume', 13) + ' 点单词查词义 · 点喇叭读整句</span></div>' +
      '</div>';
    } else {
      front = '<div class="flash-face flash-front" aria-hidden="false">' +
        '<div class="flash-face-top"><span class="flash-label">' + icon('eye', 14) + ' MEANING · 释义</span><span class="tag ' + entry.kind + '">' + kindLabel(entry.kind) + '</span></div>' +
        '<div class="flash-body"><span class="flash-question-mark">' + icon('lightbulb', 14) + ' 回想对应的英文术语</span>' + answerDefinitionHTML(entry, { wrapper: 'flash-definition', speakerSize: 17 }) + '</div>' +
        '<div class="flash-foot"><span>' + icon('mouse', 14) + ' 点击卡片或按空格揭示术语</span><span>' + icon('volume', 13) + ' 点单词查词义 · 点喇叭读整句</span></div>' +
      '</div>';
      back = '<div class="flash-face flash-back" aria-hidden="true" inert>' +
        '<div class="flash-face-top"><span class="flash-label">' + icon('sparkles', 14) + ' TERM · 术语</span><span class="tag ' + entry.kind + '">' + kindLabel(entry.kind) + '</span></div>' +
        '<div class="flash-body">' + termButton(false) + answerDefinitionHTML(entry, { wrapper: 'flash-back-definition-small', tone: 'dark', speakerSize: 14 }) + '</div>' +
        '<div class="flash-foot"><span>' + icon('rotateCcw', 14) + ' 再点一次卡片，可翻回正面</span><span>' + icon('volume', 13) + ' 点术语听发音 · 答案逐词可点</span></div>' +
      '</div>';
    }

    return '<section class="view flash-view"><div class="session-view">' +
      '<div class="session-top">' +
        '<div class="session-top-left"><button class="btn ghost small" type="button" data-action="exit-flash">' + icon('chevronLeft', 16) + ' 退出练习</button></div>' +
        '<div class="session-progress-wrap"><span class="session-progress-label">闪卡进度</span><div class="session-progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + session.index + '" aria-label="闪卡进度"><i style="width:' + pct + '%"></i></div><span class="session-count">' + (session.index + 1) + ' / ' + total + '</span></div>' +
        '<div class="session-top-right"><button class="icon-button" type="button" data-action="open-settings" aria-label="打开学习设置" title="设置">' + icon('settings', 19) + '</button></div>' +
      '</div>' +
      '<div class="flash-stage">' +
        '<div class="flash-card' + (session.flipped ? ' is-flipped' : '') + '" id="flashCard" role="button" tabindex="0" data-action="flip-card" aria-expanded="' + String(session.flipped) + '" aria-label="闪卡：' + (isTermFront ? '正面是术语 ' + escapeHTML(entry.term) + '，点击查看释义' : '正面是释义，点击揭示术语') + '">' +
          '<div class="flash-card-inner">' + front + back + '</div>' +
        '</div>' +
        '<div class="flash-nav" role="group" aria-label="切换卡片">' +
          '<button class="flash-nav-btn" type="button" data-action="flash-prev" aria-label="上一张卡片（左方向键）" title="上一张卡片（左方向键）"' + (session.index <= 0 ? ' disabled' : '') + '>' + icon('chevronLeft', 16) + ' 上一张 <kbd>←</kbd></button>' +
          '<span class="flash-nav-pos">第 ' + (session.index + 1) + ' / ' + total + ' 张</span>' +
          '<button class="flash-nav-btn" type="button" data-action="flash-next" aria-label="下一张卡片（右方向键）" title="下一张卡片（右方向键）"' + (session.index >= total - 1 ? ' disabled' : '') + '>下一张 <kbd>→</kbd> ' + icon('chevronRight', 16) + '</button>' +
        '</div>' +
        '<p class="flash-hint">' + icon('keyboard', 14) + ' ' + hintText + '</p>' +
        '<div class="flash-controls">' +
          '<button class="rate-btn again" type="button" data-action="flash-rate" data-rate="again"' + (rated ? ' disabled' : '') + '><kbd>1</kbd>' + icon('rotateCcw', 17) + ' 还不熟</button>' +
          '<button class="rate-btn got" type="button" data-action="flash-rate" data-rate="got"' + (rated ? ' disabled' : '') + '><kbd>2</kbd>' + icon('check', 17) + ' 记住了</button>' +
        '</div>' +
      '</div>' +
    '</div></section>';
  }

  let pendingFlashFlip = null;

  function cancelPendingFlashFlip() {
    if (pendingFlashFlip) {
      window.clearTimeout(pendingFlashFlip);
      pendingFlashFlip = null;
    }
  }

  function flipFlash() {
    const session = ui.flashSession;
    if (!session || session.done) return;
    const cardEl = document.getElementById('flashCard');
    if (!cardEl) return;
    session.flipped = !session.flipped;
    cardEl.classList.toggle('is-flipped', session.flipped);
    cardEl.setAttribute('aria-expanded', String(session.flipped));
    const front = cardEl.querySelector('.flash-front');
    const back = cardEl.querySelector('.flash-back');
    if (front) {
      front.setAttribute('aria-hidden', String(session.flipped));
      front.inert = session.flipped;
    }
    if (back) {
      back.setAttribute('aria-hidden', String(!session.flipped));
      back.inert = !session.flipped;
    }
    const card = session.cards[session.index];
    if (!card) return;
    const entry = BY_ID.get(card.id);
    if (session.flipped) {
      if (entry) {
        if (card.dir === 'term') {
          if (state.settings.autoReadAnswers) tts.speak(entry, 'definition');
        } else if (state.settings.autoReadAnswers || state.settings.autoReadTerms) {
          tts.speak(entry, 'term');
        }
        announce('已揭示答案：' + entry.term + '。释义：' + entry.definition + '。中文参考翻译：' + entry.definitionZh);
      }
    } else {
      tts.stop();
      announce('已翻回正面');
    }
  }

  function selectionIntersectsNode(node) {
    if (!node) return false;
    const sel = window.getSelection ? window.getSelection() : null;
    if (!sel || sel.isCollapsed || !sel.rangeCount) return false;
    const range = sel.getRangeAt(0);
    if (!range || range.collapsed) return false;
    if (typeof range.intersectsNode === 'function') {
      try { return range.intersectsNode(node); } catch (error) {}
    }
    return Boolean(node.contains(range.startContainer) || node.contains(range.endContainer));
  }

  function scheduleFlashFlip(cardEl) {
    cancelPendingFlashFlip();
    pendingFlashFlip = window.setTimeout(function () {
      pendingFlashFlip = null;
      if (!cardEl || !cardEl.isConnected || document.getElementById('flashCard') !== cardEl) return;
      if (selectionIntersectsNode(cardEl)) return;
      flipFlash();
    }, 320);
  }

  function moveFlashCard(delta) {
    cancelPendingFlashFlip();
    const session = ui.flashSession;
    if (!session || session.done) return;
    const nextIndex = session.index + delta;
    if (nextIndex < 0 || nextIndex >= session.cards.length) return;
    tts.stop();
    closeWordPopover();
    session.index = nextIndex;
    session.flipped = false;
    paintCurrentView();
    focusFlashCard();
    maybeAutoSpeakCard(session);
  }

  function nextUnratedCardIndex(session, fromIndex) {
    const total = session.cards.length;
    for (let step = 1; step <= total; step += 1) {
      const index = (fromIndex + step) % total;
      if (!session.results[index]) return index;
    }
    return -1;
  }

  function rateFlash(rate) {
    cancelPendingFlashFlip();
    const session = ui.flashSession;
    if (!session || session.done) return;
    const card = session.cards[session.index];
    if (!card) return;
    if (session.results[session.index]) {
      toast('本轮这张卡片已经评价过了，可用 ← → 查看其他卡片。', 'info', 2300);
      return;
    }
    tts.stop();
    closeWordPopover();
    recordOutcome(card.id, rate === 'got' ? 'got' : 'again', 'flashcard');
    session.results[session.index] = rate === 'got' ? 'got' : 'again';
    session.flipped = false;
    const nextIndex = nextUnratedCardIndex(session, session.index);
    if (nextIndex < 0) {
      session.done = true;
      session.elapsed = Date.now() - session.startedAt;
      paintCurrentView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    session.index = nextIndex;
    paintCurrentView();
    focusFlashCard();
    maybeAutoSpeakCard(session);
  }

  function renderFlashSummary(session) {
    const total = session.cards.length;
    const got = [];
    const again = [];
    session.cards.forEach(function (card, index) {
      const result = session.results[index];
      if (result === 'got') got.push({ id: card.id, result: result });
      else if (result === 'again') again.push({ id: card.id, result: result });
    });
    const againIds = Array.from(new Set(again.map(function (item) { return item.id; })));
    const score = total ? Math.round((got.length / total) * 100) : 0;
    const elapsed = session.elapsed || (Date.now() - session.startedAt);
    let title;
    let copy;
    let badgeIcon;
    let badgeClass;
    if (again.length === 0) {
      title = '这一轮，全部记住了！';
      copy = '漂亮，' + total + ' 张卡片全部拿下。趁热打铁，或者去测验里验证一下。';
      badgeIcon = 'trophy';
      badgeClass = ' lime';
    } else if (got.length >= again.length) {
      title = '节奏不错，继续巩固。';
      copy = '这一轮记住了 ' + got.length + ' 张，还有 ' + again.length + ' 张需要再看一眼。只练不熟的，效率更高。';
      badgeIcon = 'sparkles';
      badgeClass = '';
    } else {
      title = '记忆正在形成，再来一轮。';
      copy = '这一轮有 ' + again.length + ' 张还不熟，它们已经放进错题本。别担心，再来一次就会熟很多。';
      badgeIcon = 'rotateCcw';
      badgeClass = ' peach';
    }
    const reviewHTML = againIds.length ? '<div class="result-review"><h2>' + icon('rotateCcw', 16) + ' 需要再看一眼的术语</h2><div class="result-review-list">' + againIds.map(function (id) {
      const entry = BY_ID.get(id);
      return reviewItemHTML(entry);
    }).join('') + '</div></div>' : '';
    return '<section class="view flash-view"><div class="result-shell">' +
      '<div class="result-card">' +
        '<div class="result-top">' +
          '<div class="result-badge' + badgeClass + '">' + icon(badgeIcon, 43) + '</div>' +
          '<div class="result-copy"><div class="eyebrow">FLASHCARD ROUND COMPLETE</div><h1>' + title + '</h1><p>' + copy + '</p></div>' +
        '</div>' +
        '<div class="result-stats">' +
          '<div class="result-stat"><span>记住了</span><strong>' + got.length + '<small> / ' + total + ' 张</small></strong></div>' +
          '<div class="result-stat"><span>还不熟</span><strong>' + again.length + '<small> 张</small></strong></div>' +
          '<div class="result-stat"><span>本轮用时</span><strong>' + formatDuration(elapsed) + '</strong></div>' +
        '</div>' +
        '<div class="result-actions">' +
          (againIds.length ? '<button class="btn primary" type="button" data-action="flash-retry-again">' + icon('rotateCcw', 16) + ' 只练还不熟的（' + againIds.length + '）</button>' : '') +
          '<button class="btn ' + (againIds.length ? 'secondary' : 'primary') + '" type="button" data-action="flash-restart">' + icon('refresh' in ICONS ? 'refresh' : 'rotateCcw', 16) + ' 再来一轮</button>' +
          '<button class="btn ghost" type="button" data-action="flash-back-setup">返回闪卡设置</button>' +
        '</div>' +
      '</div>' +
      reviewHTML +
    '</div></section>';
  }

  /* ---------- Quiz: setup ---------- */

  const QUIZ_TYPES = {
    termToDef: { label: '看词选义', iconName: 'bookOpen', desc: '给出术语，从 4 个定义里选出正确的一项。' },
    defToTerm: { label: '看义选词', iconName: 'search', desc: '给出定义，从 4 个术语里选出对应的一项。' },
    spelling: { label: '拼写挑战', iconName: 'keyboard', desc: '给出定义，手动输入英文术语，拼写更牢固。' }
  };

  function quizTypesLabel(types) {
    return Object.keys(QUIZ_TYPES).filter(function (key) { return types[key]; }).map(function (key) { return QUIZ_TYPES[key].label; }).join('、');
  }

  function renderQuizSetup() {
    const setup = ui.quizSetup;
    ensureSetupSource(setup, 'quiz');
    const available = sourcePool(setup.source).length;
    const actual = Math.min(setup.count, available);
    const counts = [10, 20, 30];
    const typeButtons = Object.keys(QUIZ_TYPES).map(function (key) {
      const meta = QUIZ_TYPES[key];
      const active = setup.types[key] === true;
      return '<button class="type-option" type="button" data-action="toggle-quiz-type" data-value="' + key + '" aria-pressed="' + String(active) + '">' +
        '<span class="type-icon">' + icon(meta.iconName, 17) + '</span>' +
        '<span class="type-copy"><span class="type-title">' + meta.label + '</span><span class="type-desc">' + meta.desc + '</span></span>' +
        '<span class="check-box">' + icon('check', 13) + '</span>' +
      '</button>';
    }).join('');
    const typesText = quizTypesLabel(setup.types) || '尚未选择题型';
    const autoTerms = state.settings.autoReadTerms;
    const autoAnswers = state.settings.autoReadAnswers;
    return '<section class="view quiz-view">' +
      '<header class="page-head"><div><div class="eyebrow">' + icon('quiz', 14) + ' QUIZ YOURSELF</div><h1>用几道题，检验真掌握。</h1><p class="page-lead">选择题与拼写题即时反馈：作答后展示正确答案、逐词点读与中文参考翻译。英文答案里的每个词都能点击听发音、看词义。答对累积掌握进度，答错自动进入错题本。</p></div></header>' +
      '<div class="setup-layout"><div class="setup-main">' +
        '<section class="setup-card">' +
          '<div class="setup-step-head"><span class="step-number">01</span><div><h2>从哪组术语里出题？</h2><p>随机抽题，且同一轮不会重复出现同一个术语。</p></div></div>' +
          '<div class="source-grid">' + sourceOptionsHTML('set-quiz-source', setup.source) + '</div>' +
        '</section>' +
        '<section class="setup-card">' +
          '<div class="setup-step-head"><span class="step-number">02</span><div><h2>选择题型</h2><p>可以同时选择多种，题目会混合出现；至少保留一种题型。</p></div></div>' +
          '<div class="option-grid three">' + typeButtons + '</div>' +
        '</section>' +
        '<section class="setup-card">' +
          '<div class="setup-step-head"><span class="step-number">03</span><div><h2>题量与朗读选项</h2><p>10 道大约 3–5 分钟，适合碎片时间；是否自动朗读由你决定。</p></div></div>' +
          '<div class="setting-row"><div class="setting-row-copy"><strong>本轮题量</strong><span>学习范围里只有少量术语时，会自动按实际数量出题。</span></div><div class="choice-chips" role="group" aria-label="本轮题量">' + counts.map(function (count) {
            return '<button class="choice-chip' + (setup.count === count ? ' is-active' : '') + '" type="button" data-action="set-quiz-count" data-value="' + count + '" aria-pressed="' + String(setup.count === count) + '">' + count + ' 题</button>';
          }).join('') + '</div></div>' +
          '<div class="setting-row"><div class="setting-row-copy"><strong>自动朗读术语</strong><span>术语出现时自动朗读：题干里的术语，以及作答后揭示的术语答案。</span></div><button class="switch" type="button" role="switch" aria-checked="' + String(autoTerms) + '" data-action="toggle-auto" data-auto-switch="terms" aria-label="自动朗读术语"></button></div>' +
          '<div class="setting-row"><div class="setting-row-copy"><strong>自动朗读答案</strong><span>作答后自动朗读正确答案：定义题读英文释义，术语题读术语。</span></div><button class="switch" type="button" role="switch" aria-checked="' + String(autoAnswers) + '" data-action="toggle-auto" data-auto-switch="answers" aria-label="自动朗读答案"></button></div>' +
        '</section>' +
      '</div>' +
      '<aside class="setup-side">' +
        '<div class="summary-card">' +
          '<span class="summary-kicker">READY TO TEST</span><h2>准备好了吗？开始检验。</h2><p>每道题都会即时给出反馈，不赶时间，按自己的节奏来。</p>' +
          '<div class="summary-deck" aria-hidden="true"><span class="summary-mini-card back"></span><span class="summary-mini-card front"><span class="summary-mini-label">QUIZ · QUESTION</span><span class="summary-mini-word">A / B</span><span class="summary-mini-lines"></span></span></div>' +
          '<div class="summary-list">' +
            '<div class="summary-line"><span>出题范围</span><strong>' + SOURCE_META[setup.source].label + ' · ' + available + ' 个可用</strong></div>' +
            '<div class="summary-line"><span>题型</span><strong>' + escapeHTML(typesText) + '</strong></div>' +
            '<div class="summary-line"><span>本轮题量</span><strong>' + actual + ' 道题</strong></div>' +
            '<div class="summary-line"><span>自动朗读术语</span><strong>' + (autoTerms ? '开启' : '关闭') + '</strong></div>' +
            '<div class="summary-line"><span>自动朗读答案</span><strong>' + (autoAnswers ? '开启' : '关闭') + '</strong></div>' +
            '<div class="summary-line"><span>反馈方式</span><strong>作答后立即解析</strong></div>' +
          '</div>' +
          '<button class="btn lime" type="button" data-action="start-quiz"' + (actual === 0 ? ' disabled' : '') + '>' + icon('play', 16) + ' 开始测验</button>' +
          '<p class="summary-note">' + icon('shield' in ICONS ? 'shield' : 'info', 13) + ' 连续答对 2 次，术语会自动标为“已掌握”</p>' +
        '</div>' +
        '<div class="summary-tip">' + icon('lightbulb', 17) + '<span><strong>计分规则：</strong>答对 +1，连续答对 2 次该术语会自动掌握；答错会进入错题本，下次答对后再移出。拼写题会忽略大小写与标点差异；答案中的每个英文单词均可点击听发音、看词义，自动朗读可独立开关。</span></div>' +
      '</aside></div>' +
    '</section>';
  }

  /* ---------- Quiz: session ---------- */

  function makeQuizQuestion(entry, type) {
    if (type === 'spelling') return { id: entry.id, type: type, options: [], correctId: entry.id };
    let candidates = DATA.filter(function (item) { return item.id !== entry.id && item.kind === entry.kind; });
    if (candidates.length < 3) candidates = DATA.filter(function (item) { return item.id !== entry.id; });
    candidates = shuffleArray(candidates.slice());
    const options = shuffleArray([entry.id].concat(candidates.slice(0, 3).map(function (item) { return item.id; })));
    return { id: entry.id, type: type, options: options, correctId: entry.id };
  }

  function startQuizTicker(session) {
    if (ui.quizTick) {
      window.clearInterval(ui.quizTick);
      ui.quizTick = null;
    }
    const interval = window.setInterval(function () {
      if (ui.quizSession !== session || session.done) {
        window.clearInterval(interval);
        if (ui.quizTick === interval) ui.quizTick = null;
        return;
      }
      const el = document.querySelector('[data-quiz-timer]');
      if (el) el.textContent = formatDuration(Date.now() - session.startedAt);
    }, 500);
    ui.quizTick = interval;
  }

  function startQuizSession(config, idsOverride) {
    const cfg = {
      source: config && config.source ? config.source : 'smart',
      count: Number(config && config.count) || 10,
      types: Object.assign({ termToDef: true, defToTerm: true, spelling: false }, config && config.types ? config.types : {})
    };
    const typeKeys = Object.keys(QUIZ_TYPES).filter(function (key) { return cfg.types[key] === true; });
    if (!typeKeys.length) {
      toast('至少保留一种题型再开始测验。', 'info');
      return;
    }
    let entries;
    if (Array.isArray(idsOverride) && idsOverride.length) {
      entries = idsOverride.map(function (id) { return BY_ID.get(id); }).filter(Boolean);
    } else {
      ensureSetupSource(cfg, 'quiz');
      entries = buildStudyPool(cfg.source, cfg.count, true);
    }
    if (!entries.length) {
      toast('这个范围里暂时没有可出题的术语。', 'info');
      return;
    }
    const assignments = entries.map(function (_, index) { return typeKeys[index % typeKeys.length]; });
    shuffleArray(assignments);
    const questions = entries.map(function (entry, index) { return makeQuizQuestion(entry, assignments[index]); });
    ui.quizSession = {
      questions: questions,
      index: 0,
      answers: [],
      selected: null,
      typed: '',
      answered: false,
      correct: null,
      hintShown: false,
      startedAt: Date.now(),
      elapsed: 0,
      done: false,
      config: { source: cfg.source, count: entries.length, types: cfg.types }
    };
    if (location.hash === '#/quiz') {
      renderRoute({ preserveScroll: false });
    } else {
      navigate('#/quiz', { sync: true });
    }
    maybeAutoReadQuizPrompt(ui.quizSession);
  }

  function maybeAutoReadQuizPrompt(session) {
    if (!session || session.done || session.answered) return;
    const q = session.questions[session.index];
    if (!q) return;
    if (q.type === 'termToDef' && state.settings.autoReadTerms) {
      const entry = BY_ID.get(q.id);
      if (entry) tts.speak(entry, 'term');
    }
  }

  function autoReadQuizAnswer(session) {
    if (!session || !session.answered) return;
    const q = session.questions[session.index];
    if (!q) return;
    const entry = BY_ID.get(q.id);
    if (!entry) return;
    if (state.settings.autoReadAnswers) {
      tts.speak(entry, q.type === 'termToDef' ? 'definition' : 'term');
    } else if (state.settings.autoReadTerms && q.type !== 'termToDef') {
      tts.speak(entry, 'term');
    }
  }

  function makeSpellHint(term) {
    const chars = Array.from(term);
    const reveal = Math.min(3, Math.max(1, Math.ceil(chars.length * 0.22)));
    return chars.map(function (ch, index) {
      if (index < reveal) return ch;
      if (/[\s\-,()'’/·′″]/.test(ch)) return ch;
      return '·';
    }).join('');
  }

  function renderQuizSession() {
    const session = ui.quizSession;
    if (!session) return renderQuizSetup();
    if (session.done) return renderQuizSummary(session);
    const q = session.questions[session.index];
    const entry = q ? BY_ID.get(q.id) : null;
    if (!entry) return renderQuizSetup();
    const total = session.questions.length;
    const pct = Math.round((session.index / total) * 100);
    const meta = QUIZ_TYPES[q.type] || QUIZ_TYPES.termToDef;
    const isLast = session.index === total - 1;
    let promptLabel;
    let promptHTML;
    if (q.type === 'termToDef') {
      promptLabel = '请选择与这个术语对应的定义';
      promptHTML = '<button class="question-term" type="button" data-speak-id="' + entry.id + '" title="点击听 Google 翻译发音" aria-label="朗读术语：' + escapeHTML(entry.term) + '"><span>' + escapeHTML(entry.term) + '</span><span class="speak-badge">' + icon('volume', 16) + '</span></button>';
    } else if (q.type === 'defToTerm') {
      promptLabel = '请选择与这个定义对应的术语';
      promptHTML = answerDefinitionHTML(entry, { wrapper: 'question-definition', speakerSize: 16 });
    } else {
      promptLabel = '请根据定义，写出对应的英文术语';
      promptHTML = answerDefinitionHTML(entry, { wrapper: 'question-definition', speakerSize: 16 });
    }

    let answerHTML;
    if (q.type === 'spelling') {
      const value = session.answered ? session.typed : session.typed;
      let inputClass = 'text-input';
      if (session.answered) inputClass += session.correct ? ' is-correct' : ' is-wrong';
      const hints = '<span class="spell-hint-pill">' + Array.from(entry.term).length + ' 个字符</span><span class="spell-hint-pill">首字母 ' + escapeHTML(entry.term.charAt(0)) + '</span>' +
        (!session.answered ? (session.hintShown ? '<span class="spell-hint-pill">拼写提示：' + escapeHTML(makeSpellHint(entry.term)) + '</span>' : '<button class="hint-reveal" type="button" data-action="quiz-hint">看拼写提示</button>') : '');
      answerHTML = '<form class="spell-form" id="quizSpellForm" autocomplete="off">' +
        '<input class="' + inputClass + '" id="quizSpellInput" type="text" name="answer" placeholder="输入英文术语…" aria-label="输入英文术语" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + escapeHTML(value) + '"' + (session.answered ? ' disabled' : '') + '>' +
        '<button class="btn primary" type="submit"' + (session.answered ? ' disabled' : '') + '>' + (session.answered ? '已提交' : '提交答案') + '</button>' +
      '</form><div class="spell-hints">' + hints + '</div>';
    } else {
      const optionsHTML = q.options.map(function (optionId, index) {
        const optionEntry = BY_ID.get(optionId);
        if (!optionEntry) return '';
        const text = q.type === 'termToDef' ? optionEntry.definition : optionEntry.term;
        let classes = 'quiz-option';
        if (q.type === 'defToTerm') classes += ' is-term-option';
        let key = String.fromCharCode(65 + index);
        if (session.answered) {
          if (optionId === q.id) {
            classes += ' is-correct';
            key = icon('check', 14);
          } else if (optionId === session.selected) {
            classes += ' is-wrong';
            key = icon('x', 14);
          } else {
            classes += ' is-dimmed';
          }
        }
        return '<button class="' + classes + '" type="button" data-action="quiz-answer" data-choice="' + optionId + '"' + (session.answered ? ' disabled' : '') + ' aria-label="' + String.fromCharCode(65 + index) + '. ' + escapeHTML(text) + '">' +
          '<span class="option-key">' + key + '</span><span class="option-text">' + escapeHTML(text) + '</span>' +
        '</button>';
      }).join('');
      answerHTML = '<div class="quiz-options" role="group" aria-label="答案选项">' + optionsHTML + '</div>';
    }

    let feedbackHTML = '';
    let answerRevealHTML = '';
    if (session.answered) {
      let title;
      let text;
      if (session.correct) {
        if (q.type === 'spelling') {
          title = '拼写正确！';
          text = '术语、逐词词义与中文参考翻译见下方；点单词可听发音看词义，点喇叭可读整句。';
        } else if (q.type === 'termToDef') {
          title = '回答正确！';
          text = '英文答案里的每个词都能点击听发音、看词义；中文参考翻译见下方。连续答对 2 次会自动标记为已掌握。';
        } else {
          title = '回答正确！';
          text = '术语可点读，英文释义里的每个词也可逐词点读；中文参考翻译见下方。连续答对 2 次会自动标记为已掌握。';
        }
      } else {
        title = '这题没答对，已记入错题本。';
        if (q.type === 'spelling') {
          text = '你的答案：<strong>' + escapeHTML(session.typed || '（未填写）') + '</strong>。正确答案与中文参考翻译见下方，可逐词点读。';
        } else if (q.type === 'termToDef') {
          text = '正确答案与中文参考翻译见下方：点英文单词听发音、看词义，点喇叭读整句。';
        } else {
          text = '正确答案是下方的术语，附有中文参考翻译；术语、中文翻译和下方中文释义均可点读。';
        }
      }
      feedbackHTML = '<div class="quiz-feedback' + (session.correct ? '' : ' is-wrong') + '" role="status">' +
        '<span class="feedback-icon">' + icon(session.correct ? 'check' : 'x', 15) + '</span>' +
        '<div class="feedback-copy"><p class="feedback-title">' + title + '</p><p class="feedback-text">' + text + '</p></div>' +
      '</div>';
      if (q.type === 'termToDef') {
        answerRevealHTML = '<div class="quiz-answer-reveal">' +
          '<div class="reveal-label">' + icon('circleCheck', 14) + ' 正确答案</div>' +
          answerDefinitionHTML(entry, { wrapper: 'reveal-definition', speakerSize: 17 }) +
        '</div>';
      } else {
        answerRevealHTML = '<div class="quiz-answer-reveal">' +
          '<div class="reveal-label">' + icon('circleCheck', 14) + ' 正确答案</div>' +
          answerTermHTML(entry, { wrapper: 'reveal-term' }) +
          '<div class="reveal-translation-label">中文参考翻译</div>' +
          translationLineHTML(entry.definitionZh, { entryId: entry.id, className: 'reveal-translation' }) +
        '</div>';
      }
    }

    const footerTip = session.answered ? icon('lightbulb', 14) + ' 记住这个术语：' + escapeHTML(entry.term) : (q.type === 'spelling' ? icon('keyboard', 14) + ' 输入术语后按 Enter 提交' : icon('keyboard', 14) + ' 点击选项，或按 1–4 作答');
    const footer = '<div class="quiz-footer">' +
      '<span class="quiz-footer-tip">' + footerTip + '</span>' +
      (session.answered
        ? '<button class="btn primary" type="button" data-action="quiz-next">' + (isLast ? '查看测验结果' : '下一题') + icon('arrowRight', 16) + '</button>'
        : '<span class="quiz-footer-tip">' + icon('clock', 14) + ' 用时仅作参考，不限时</span>') +
    '</div>';

    return '<section class="view quiz-session-view"><div class="quiz-shell">' +
      '<div class="session-top">' +
        '<div class="session-top-left"><button class="btn ghost small" type="button" data-action="quiz-exit">' + icon('chevronLeft', 16) + ' 退出测验</button></div>' +
        '<div class="session-progress-wrap"><span class="session-progress-label">测验进度</span><div class="session-progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + session.index + '" aria-label="测验进度"><i style="width:' + pct + '%"></i></div><span class="session-count">' + (session.index + 1) + ' / ' + total + '</span></div>' +
        '<div class="session-top-right"><span class="session-timer">' + icon('clock', 15) + '<span data-quiz-timer>' + formatDuration(Date.now() - session.startedAt) + '</span></span><button class="icon-button" type="button" data-action="open-settings" aria-label="打开学习设置" title="设置">' + icon('settings', 19) + '</button></div>' +
      '</div>' +
      '<div class="question-card">' +
        '<div class="question-meta"><span class="question-type">' + icon(meta.iconName, 13) + ' ' + meta.label + '</span><span class="question-count">第 ' + (session.index + 1) + ' / ' + total + ' 题</span></div>' +
        '<div class="question-prompt-label">' + promptLabel + '</div>' +
        promptHTML + answerHTML + feedbackHTML + answerRevealHTML + footer +
      '</div>' +
    '</div></section>';
  }

  function normalizeSpelling(value) {
    return String(value || '')
      .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[\u2018\u2019`´]/g, "'")
      .replace(/[\u2013\u2014\u2212]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function isSpellingCorrect(input, term) {
    const a = normalizeSpelling(input);
    const b = normalizeSpelling(term);
    if (!a) return false;
    if (a === b) return true;
    const loose = function (value) { return value.replace(/[^\p{L}\p{N}]+/gu, ''); };
    return loose(a) === loose(b);
  }

  function answerQuiz(choiceId) {
    const session = ui.quizSession;
    if (!session || session.done || session.answered) return;
    const q = session.questions[session.index];
    if (!q || q.options.indexOf(choiceId) < 0) return;
    session.selected = choiceId;
    session.correct = choiceId === q.id;
    session.answered = true;
    session.answers.push({ id: q.id, type: q.type, correct: session.correct, selected: choiceId, typed: '' });
    recordOutcome(q.id, session.correct ? 'correct' : 'wrong', 'quiz');
    announce(session.correct ? '回答正确' : '回答错误，正确答案已标出');
    paintCurrentView();
    autoReadQuizAnswer(session);
    window.requestAnimationFrame(function () {
      const target = document.querySelector('.quiz-footer');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  function submitTypedQuiz() {
    const session = ui.quizSession;
    if (!session || session.done || session.answered) return;
    const q = session.questions[session.index];
    if (!q || q.type !== 'spelling') return;
    const input = document.getElementById('quizSpellInput');
    if (input) session.typed = input.value;
    if (!session.typed.trim()) {
      toast('先输入你的答案，再提交。', 'info', 1900);
      if (input) input.focus();
      return;
    }
    const entry = BY_ID.get(q.id);
    session.correct = isSpellingCorrect(session.typed, entry.term);
    session.selected = null;
    session.answered = true;
    session.answers.push({ id: q.id, type: q.type, correct: session.correct, selected: null, typed: session.typed });
    recordOutcome(q.id, session.correct ? 'correct' : 'wrong', 'quiz');
    announce(session.correct ? '拼写正确' : '这题没答对，正确答案是 ' + entry.term);
    paintCurrentView();
    autoReadQuizAnswer(session);
    window.requestAnimationFrame(function () {
      const target = document.querySelector('.quiz-footer');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  function quizHint() {
    const session = ui.quizSession;
    if (!session || session.done || session.answered) return;
    session.hintShown = true;
    const input = document.getElementById('quizSpellInput');
    if (input) session.typed = input.value;
    paintCurrentView();
    window.requestAnimationFrame(function () {
      const nextInput = document.getElementById('quizSpellInput');
      if (nextInput) {
        nextInput.focus({ preventScroll: true });
        const len = nextInput.value.length;
        try { nextInput.setSelectionRange(len, len); } catch (error) {}
      }
    });
  }

  function quizNext() {
    const session = ui.quizSession;
    if (!session || session.done || !session.answered) return;
    tts.stop();
    if (session.index + 1 >= session.questions.length) {
      session.done = true;
      session.elapsed = Date.now() - session.startedAt;
      if (ui.quizTick) {
        window.clearInterval(ui.quizTick);
        ui.quizTick = null;
      }
      paintCurrentView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    session.index += 1;
    session.selected = null;
    session.typed = '';
    session.answered = false;
    session.correct = null;
    session.hintShown = false;
    paintCurrentView();
    maybeAutoReadQuizPrompt(session);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.requestAnimationFrame(function () {
      const input = document.getElementById('quizSpellInput');
      if (input) input.focus({ preventScroll: true });
    });
  }

  function renderQuizSummary(session) {
    const total = session.questions.length;
    const answers = session.answers;
    const correct = answers.filter(function (item) { return item.correct; });
    const wrong = answers.filter(function (item) { return !item.correct; });
    const score = total ? Math.round((correct.length / total) * 100) : 0;
    const elapsed = session.elapsed || (Date.now() - session.startedAt);
    let title;
    let copy;
    let badgeIcon;
    let badgeClass;
    if (score === 100) {
      title = '满分通关，漂亮！';
      copy = '全部 ' + total + ' 道题都答对了。可以换一个范围，或者试试看义选词与拼写挑战。';
      badgeIcon = 'trophy';
      badgeClass = ' lime';
    } else if (score >= 80) {
      title = '掌握得很扎实！';
      copy = '答对 ' + correct.length + ' / ' + total + ' 道，状态在线。把剩下的错题重练一遍，就更稳了。';
      badgeIcon = 'sparkles';
      badgeClass = '';
    } else if (score >= 60) {
      title = '已经上路了，再巩固一下。';
      copy = '答对 ' + correct.length + ' / ' + total + ' 道。错题已经收进错题本，趁热重练效果最好。';
      badgeIcon = 'target';
      badgeClass = ' peach';
    } else {
      title = '别急，错题正是进步的方向。';
      copy = '这一轮答对 ' + correct.length + ' / ' + total + ' 道。先用闪卡把不熟的术语过一遍，再回来重练错题。';
      badgeIcon = 'rotateCcw';
      badgeClass = ' peach';
    }
    const reviewHTML = wrong.length ? '<div class="result-review"><h2>' + icon('circleX', 16) + ' 本轮错题（' + wrong.length + '）</h2><div class="result-review-list">' + wrong.map(function (answer) {
      const entry = BY_ID.get(answer.id);
      return reviewItemHTML(entry);
    }).join('') + '</div></div>' : '';
    return '<section class="view quiz-view"><div class="result-shell">' +
      '<div class="result-card">' +
        '<div class="result-top">' +
          '<div class="result-badge' + badgeClass + '">' + icon(badgeIcon, 43) + '</div>' +
          '<div class="result-copy"><div class="eyebrow">QUIZ COMPLETE · ' + score + ' POINTS</div><h1>' + title + '</h1><p>' + copy + '</p></div>' +
        '</div>' +
        '<div class="result-stats">' +
          '<div class="result-stat"><span>答对</span><strong>' + correct.length + '<small> / ' + total + ' 题</small></strong></div>' +
          '<div class="result-stat"><span>正确率</span><strong>' + score + '<small>%</small></strong></div>' +
          '<div class="result-stat"><span>本轮用时</span><strong>' + formatDuration(elapsed) + '</strong></div>' +
        '</div>' +
        '<div class="result-actions">' +
          (wrong.length ? '<button class="btn primary" type="button" data-action="quiz-retry-wrong">' + icon('rotateCcw', 16) + ' 重练本轮错题（' + wrong.length + '）</button>' : '') +
          '<button class="btn ' + (wrong.length ? 'secondary' : 'primary') + '" type="button" data-action="quiz-restart">' + icon('quiz', 16) + ' 再测一次</button>' +
          '<button class="btn ghost" type="button" data-action="quiz-back-setup">返回测验设置</button>' +
        '</div>' +
      '</div>' +
      reviewHTML +
    '</div></section>';
  }

  /* ---------- Match game: setup ---------- */

  function renderMatchSetup() {
    const setup = ui.matchSetup;
    ensureSetupSource(setup, 'match');
    const available = sourcePool(setup.source).length;
    const actual = Math.min(setup.pairs, available);
    const canStart = available >= 2;
    const pairOptions = [5, 6, 8];
    return '<section class="view match-view">' +
      '<header class="page-head"><div><div class="eyebrow">' + icon('match', 14) + ' PAIRING GAME</div><h1>把术语和定义，连成一对。</h1><p class="page-lead">左边是术语，右边是打乱的定义与中文参考翻译。先点左侧术语，再点右侧定义；全部配对成功即完成挑战。卡片上的喇叭可单独朗读术语、英文定义或中文翻译。</p></div></header>' +
      '<div class="setup-layout"><div class="setup-main">' +
        '<section class="setup-card">' +
          '<div class="setup-step-head"><span class="step-number">01</span><div><h2>选择配对范围</h2><p>至少需要 2 个术语才能开始。范围里的术语越多，抽出不重复配对越容易。</p></div></div>' +
          '<div class="source-grid">' + sourceOptionsHTML('set-match-source', setup.source) + '</div>' +
        '</section>' +
        '<section class="setup-card">' +
          '<div class="setup-step-head"><span class="step-number">02</span><div><h2>每组配对数量</h2><p>第一次玩建议 6 对：一屏刚好，不会太挤。8 对更有挑战。</p></div></div>' +
          '<div class="setting-row"><div class="setting-row-copy"><strong>配对组数</strong><span>每一对包含 1 张术语卡和 1 张定义卡。</span></div><div class="choice-chips" role="group" aria-label="配对组数">' + pairOptions.map(function (count) {
            return '<button class="choice-chip' + (setup.pairs === count ? ' is-active' : '') + '" type="button" data-action="set-match-pairs" data-value="' + count + '" aria-pressed="' + String(setup.pairs === count) + '">' + count + ' 对</button>';
          }).join('') + '</div></div>' +
          (!canStart ? '<div class="summary-tip" style="margin-top:14px">' + icon('info', 16) + '<span>这个范围里目前只有 ' + available + ' 个术语。先去学习或收藏几个术语，再回来配对。</span></div>' : '') +
        '</section>' +
      '</div>' +
      '<aside class="setup-side">' +
        '<div class="summary-card">' +
          '<span class="summary-kicker">MATCH &amp; RACE</span><h2>眼疾手快，也要想得准。</h2><p>配对正确会变绿并自动消失；配错时两张卡会抖一下，计一次失误。本模式手动点读，不自动朗读，避免提示答案。</p>' +
          '<div class="summary-deck" aria-hidden="true"><span class="summary-mini-card back"></span><span class="summary-mini-card front"><span class="summary-mini-label">MATCH · PAIR</span><span class="summary-mini-word">A = B</span><span class="summary-mini-lines"></span></span></div>' +
          '<div class="summary-list">' +
            '<div class="summary-line"><span>配对范围</span><strong>' + SOURCE_META[setup.source].label + ' · ' + available + ' 个可用</strong></div>' +
            '<div class="summary-line"><span>本轮组数</span><strong>' + actual + ' 对 · ' + (actual * 2) + ' 张卡片</strong></div>' +
            '<div class="summary-line"><span>计时方式</span><strong>正计时 · 记录失误</strong></div>' +
            '<div class="summary-line"><span>配对成功</span><strong>计入学习进度</strong></div>' +
          '</div>' +
          '<button class="btn lime" type="button" data-action="start-match"' + (canStart ? '' : ' disabled') + '>' + icon('play', 16) + ' 开始配对挑战</button>' +
          '<p class="summary-note">' + icon('sparkles', 13) + ' 英文定义、中文参考翻译与点读按钮都在右侧卡片上</p>' +
        '</div>' +
        '<div class="summary-tip">' + icon('lightbulb', 17) + '<span><strong>小技巧：</strong>先在左侧选一个最有把握的术语，再扫一眼右侧定义。配对成功后，这个术语会累积一次正确记录。</span></div>' +
      '</aside></div>' +
    '</section>';
  }

  /* ---------- Match game: session ---------- */

  function startMatchTicker(session) {
    if (ui.matchTick) {
      window.clearInterval(ui.matchTick);
      ui.matchTick = null;
    }
    const interval = window.setInterval(function () {
      if (ui.matchSession !== session || session.done) {
        window.clearInterval(interval);
        if (ui.matchTick === interval) ui.matchTick = null;
        return;
      }
      const el = document.querySelector('[data-match-timer]');
      if (el) el.textContent = formatDuration(Date.now() - session.startedAt);
    }, 500);
    ui.matchTick = interval;
  }

  function startMatchSession(config) {
    const cfg = Object.assign({ source: 'all', pairs: 6 }, config || {});
    const pool = sourcePool(cfg.source).slice();
    if (pool.length < 2) {
      toast('这个范围里至少需要 2 个术语才能配对。', 'info');
      return;
    }
    shuffleArray(pool);
    const chosen = pool.slice(0, Math.max(2, Math.min(cfg.pairs, pool.length)));
    const ids = chosen.map(function (entry) { return entry.id; });
    const leftOrder = shuffleArray(ids.slice());
    const rightOrder = shuffleArray(ids.slice());
    if (rightOrder.length > 1 && rightOrder.every(function (id, index) { return id === leftOrder[index]; })) {
      rightOrder.push(rightOrder.shift());
    }
    ui.matchSession = {
      pairs: ids.length,
      leftOrder: leftOrder,
      rightOrder: rightOrder,
      matched: new Set(),
      selectedTerm: null,
      selectedDef: null,
      mistakes: 0,
      locked: false,
      wrongPair: null,
      startedAt: Date.now(),
      elapsed: 0,
      done: false,
      config: { source: cfg.source, pairs: cfg.pairs }
    };
    if (location.hash === '#/match') {
      renderRoute({ preserveScroll: false });
    } else {
      navigate('#/match', { sync: true });
    }
  }

  function renderMatchSession() {
    const session = ui.matchSession;
    if (!session) return renderMatchSetup();
    if (session.done) return renderMatchSummary(session);
    const leftTiles = session.leftOrder.map(function (id, index) {
      const entry = BY_ID.get(id);
      const matched = session.matched.has(id);
      const selected = session.selectedTerm === id;
      const wrong = Boolean(session.wrongPair && session.wrongPair.term === id);
      const classes = 'match-tile term-tile' + (matched ? ' is-matched' : '') + (selected ? ' is-selected' : '') + (wrong ? ' is-wrong-pair' : '');
      const wrapClasses = 'match-item' + (matched ? ' is-matched' : '') + (selected ? ' is-selected' : '') + (wrong ? ' is-wrong-pair' : '');
      return '<div class="' + wrapClasses + '">' +
        '<button class="' + classes + '" type="button" data-action="match-pick" data-side="term" data-id="' + id + '" aria-pressed="' + String(selected) + '"' + (matched ? ' disabled' : '') + '>' +
          '<span class="tile-key">' + (matched ? icon('check', 13) : String(index + 1).padStart(2, '0')) + '</span><span class="tile-copy"><span class="tile-text">' + escapeHTML(entry.term) + '</span></span>' +
        '</button>' +
        '<button class="tile-speak" type="button" data-speak-id="' + id + '" data-speak-field="term" title="朗读术语" aria-label="朗读术语：' + escapeHTML(entry.term) + '">' + icon('volume', 15) + '</button>' +
      '</div>';
    }).join('');
    const rightTiles = session.rightOrder.map(function (id, index) {
      const entry = BY_ID.get(id);
      const matched = session.matched.has(id);
      const selected = session.selectedDef === id;
      const wrong = Boolean(session.wrongPair && session.wrongPair.def === id);
      const classes = 'match-tile def-tile' + (matched ? ' is-matched' : '') + (selected ? ' is-selected' : '') + (wrong ? ' is-wrong-pair' : '');
      const wrapClasses = 'match-item' + (matched ? ' is-matched' : '') + (selected ? ' is-selected' : '') + (wrong ? ' is-wrong-pair' : '');
      return '<div class="' + wrapClasses + '">' +
        '<button class="' + classes + '" type="button" data-action="match-pick" data-side="definition" data-id="' + id + '" aria-pressed="' + String(selected) + '"' + (matched ? ' disabled' : '') + '>' +
          '<span class="tile-key">' + (matched ? icon('check', 13) : String(index + 1).padStart(2, '0')) + '</span><span class="tile-copy"><span class="tile-text">' + escapeHTML(entry.definition) + '</span><span class="tile-zh">' + escapeHTML(entry.definitionZh) + '</span></span>' +
        '</button>' +
        '<button class="tile-speak" type="button" data-speak-id="' + id + '" data-speak-field="definition" title="朗读英文释义" aria-label="朗读英文释义">' + icon('volume', 15) + '</button>' +
        '<button class="tile-zh-speak" type="button" data-speak-id="' + id + '" data-speak-field="definitionZh" title="朗读中文参考翻译" aria-label="朗读中文参考翻译">' + icon('volume', 12) + '</button>' +
      '</div>';
    }).join('');
    const matchedCount = session.matched.size;
    const modeText = SOURCE_META[session.config.source] ? SOURCE_META[session.config.source].label : '自选术语';
    return '<section class="view match-view"><div class="match-shell">' +
      '<div class="session-top">' +
        '<div class="session-top-left"><button class="btn ghost small" type="button" data-action="match-exit">' + icon('chevronLeft', 16) + ' 退出挑战</button></div>' +
        '<div class="match-stats">' +
          '<span class="match-chip">' + icon('layers', 14) + ' 已配对 <strong>' + matchedCount + ' / ' + session.pairs + '</strong></span>' +
          '<span class="match-chip">' + icon('circleX', 14) + ' 失误 <strong>' + session.mistakes + '</strong></span>' +
          '<span class="match-chip">' + icon('clock', 14) + '<strong data-match-timer>' + formatDuration(Date.now() - session.startedAt) + '</strong></span>' +
        '</div>' +
      '</div>' +
      '<div class="match-head"><div class="match-head-title"><span class="empty-icon peach">' + icon('match', 21) + '</span><div><h1>配对挑战</h1><p>' + escapeHTML(modeText) + ' · ' + session.pairs + ' 对 · 不计时挑战</p></div></div></div>' +
      '<div class="match-board" aria-label="配对面板">' +
        '<div class="match-col"><div class="match-col-head"><span>术语 · TERMS</span><span>' + session.pairs + ' 个</span></div>' + leftTiles + '</div>' +
        '<div class="match-col"><div class="match-col-head"><span>定义 · DEFINITIONS</span><span>' + session.pairs + ' 个</span></div>' + rightTiles + '</div>' +
      '</div>' +
      '<p class="match-tip">' + icon('lightbulb', 14) + ' 先选左侧术语，再选右侧定义；选错会抖一下并计一次失误。卡片右上角的小喇叭可单独朗读术语或英文释义，不会代替选择；定义下方附中文参考翻译。</p>' +
    '</div></section>';
  }

  function pickMatch(side, id) {
    const session = ui.matchSession;
    if (!session || session.done || session.locked || session.matched.has(id) || !BY_ID.has(id)) return;
    if (side === 'term') session.selectedTerm = session.selectedTerm === id ? null : id;
    else if (side === 'definition') session.selectedDef = session.selectedDef === id ? null : id;
    else return;

    if (session.selectedTerm && session.selectedDef) {
      if (session.selectedTerm === session.selectedDef) {
        const matchedId = session.selectedTerm;
        session.selectedTerm = null;
        session.selectedDef = null;
        session.wrongPair = null;
        session.matched.add(matchedId);
        recordOutcome(matchedId, 'correct', 'match');
        if (session.matched.size === session.pairs) {
          session.done = true;
          session.elapsed = Date.now() - session.startedAt;
          if (ui.matchTick) {
            window.clearInterval(ui.matchTick);
            ui.matchTick = null;
          }
          paintCurrentView();
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        paintCurrentView();
        return;
      }
      session.mistakes += 1;
      session.locked = true;
      session.wrongPair = { term: session.selectedTerm, def: session.selectedDef };
      paintCurrentView();
      ui.matchTimeout = window.setTimeout(function () {
        ui.matchTimeout = null;
        if (ui.matchSession !== session) return;
        session.locked = false;
        session.wrongPair = null;
        session.selectedTerm = null;
        session.selectedDef = null;
        paintCurrentView();
      }, 560);
      return;
    }
    paintCurrentView();
  }

  function renderMatchSummary(session) {
    const pairs = session.pairs;
    const mistakes = session.mistakes;
    const elapsed = session.elapsed || (Date.now() - session.startedAt);
    const accuracy = pairs + mistakes > 0 ? Math.round((pairs / (pairs + mistakes)) * 100) : 100;
    let title;
    let copy;
    let badgeIcon;
    let badgeClass;
    if (mistakes === 0) {
      title = '零失误，全部配对成功！';
      copy = '只用了 ' + formatDuration(elapsed) + ' 就把 ' + pairs + ' 对术语全部连对，眼力和记忆都在线。';
      badgeIcon = 'trophy';
      badgeClass = ' lime';
    } else if (accuracy >= 80) {
      title = '漂亮，全部配对成功！';
      copy = '完成 ' + pairs + ' 对配对，用时 ' + formatDuration(elapsed) + '，失误 ' + mistakes + ' 次。下一次可以试着把失误降到 0。';
      badgeIcon = 'sparkles';
      badgeClass = '';
    } else {
      title = '完成啦，再快一点会更好。';
      copy = '全部 ' + pairs + ' 对都连上了。失误有点多也没关系，说明这些定义值得再用闪卡过一遍。';
      badgeIcon = 'target';
      badgeClass = ' peach';
    }
    return '<section class="view match-view"><div class="result-shell">' +
      '<div class="result-card">' +
        '<div class="result-top">' +
          '<div class="result-badge' + badgeClass + '">' + icon(badgeIcon, 43) + '</div>' +
          '<div class="result-copy"><div class="eyebrow">MATCH COMPLETE · ' + accuracy + '% ACCURACY</div><h1>' + title + '</h1><p>' + copy + '</p></div>' +
        '</div>' +
        '<div class="result-stats">' +
          '<div class="result-stat"><span>成功配对</span><strong>' + pairs + '<small> 对</small></strong></div>' +
          '<div class="result-stat"><span>失误</span><strong>' + mistakes + '<small> 次</small></strong></div>' +
          '<div class="result-stat"><span>完成用时</span><strong>' + formatDuration(elapsed) + '</strong></div>' +
        '</div>' +
        '<div class="result-actions">' +
          '<button class="btn primary" type="button" data-action="match-restart">' + icon('rotateCcw', 16) + ' 再来一局</button>' +
          '<button class="btn secondary" type="button" data-action="match-back-setup">调整设置</button>' +
          '<button class="btn ghost" type="button" data-action="navigate" data-route="#/quiz">去测验检验</button>' +
        '</div>' +
      '</div>' +
    '</div></section>';
  }

  /* ---------- Stats ---------- */

  function renderStatsView() {
    const stats = computeStats();
    const today = todayActivity();
    const goal = state.settings.dailyGoal;
    const days = getLastSevenDays();
    const counts = days.map(function (day) { return state.activity[day.key] ? state.activity[day.key].reviews : 0; });
    const maxCount = Math.max.apply(null, [1].concat(counts));
    const weekTotal = counts.reduce(function (sum, value) { return sum + value; }, 0);
    const totalReviews = Object.keys(state.activity).reduce(function (sum, key) { return sum + (state.activity[key].reviews || 0); }, 0);
    const masteredPct = percentOf(stats.mastered, TOTAL);
    const corePct = percentOf(stats.byKind.core.mastered, stats.byKind.core.total);
    const extraPct = percentOf(stats.byKind.extra.mastered, stats.byKind.extra.total);
    const modeTotals = { flashcard: 0, quiz: 0, match: 0 };
    Object.keys(state.activity).forEach(function (key) {
      const modes = state.activity[key].modeReviews || {};
      modeTotals.flashcard += modes.flashcard || 0;
      modeTotals.quiz += modes.quiz || 0;
      modeTotals.match += modes.match || 0;
    });
    const recent = DATA.filter(function (entry) {
      const p = state.progress[entry.id];
      return Boolean(p && p.seen && p.needsReview);
    }).sort(function (a, b) {
      return ((state.progress[b.id].lastSeen || 0) - (state.progress[a.id].lastSeen || 0)) || (a.index - b.index);
    }).slice(0, 6);
    const accuracyText = stats.accuracy === null ? '—' : stats.accuracy + '%';

    const kpiItems = [
      { label: '正确率', iconName: 'target', color: 'lime', value: accuracyText, note: stats.correct + stats.wrong > 0 ? '共作答 ' + (stats.correct + stats.wrong) + ' 次' : '完成第一次作答后开始统计' },
      { label: '累计练习', iconName: 'cards', color: 'lilac', value: String(totalReviews), unit: '次', note: '今日已完成 ' + today.reviews + ' 次' },
      { label: '当前连续', iconName: 'flame', color: 'peach', value: String(stats.streak), unit: '天', note: '最长连续 ' + stats.longest + ' 天' },
      { label: '已收藏', iconName: 'star', color: 'sky', value: String(stats.starred), unit: '个', note: '错题本 ' + stats.needsReview + ' 个' }
    ];

    return '<section class="view stats-view">' +
      '<header class="page-head"><div><div class="eyebrow">' + icon('stats', 14) + ' YOUR PROGRESS</div><h1>看见每一点积累。</h1><p class="page-lead">每一次翻卡、作答和配对都会记录在这里。数据保存在当前浏览器，你可以随时导出备份。</p></div><div class="page-head-actions"><button class="btn primary small" type="button" data-action="plan-study" data-plan="goal">' + icon('play', 15) + ' 继续今日练习</button></div></header>' +
      '<div class="stats-layout">' +
        '<div class="stats-top">' +
          '<section class="panel mastery-card" aria-label="整体掌握度">' +
            '<div class="donut" style="--value:' + masteredPct + '" role="img" aria-label="已掌握 ' + stats.mastered + ' 个，占 ' + masteredPct + '%"><div class="donut-copy"><strong>' + masteredPct + '%</strong><span>整体掌握度</span></div></div>' +
            '<div class="legend">' +
              '<div class="legend-row"><i class="legend-dot"></i><span>已掌握</span><strong>' + stats.mastered + '</strong></div>' +
              '<div class="legend-row"><i class="legend-dot learning"></i><span>学习中</span><strong>' + stats.learning + '</strong></div>' +
              '<div class="legend-row"><i class="legend-dot new"></i><span>新词</span><strong>' + stats.fresh + '</strong></div>' +
              '<div class="legend-row" style="margin-top:5px;padding-top:10px;border-top:1px dashed var(--line)"><span>词库总量</span><strong>' + TOTAL + '</strong></div>' +
            '</div>' +
          '</section>' +
          '<div class="kpi-grid">' + kpiItems.map(function (item) {
            return '<div class="kpi-card"><div class="kpi-top"><span>' + item.label + '</span><span class="kpi-icon ' + item.color + '">' + icon(item.iconName, 16) + '</span></div><div><div class="kpi-value">' + item.value + (item.unit ? '<small> ' + item.unit + '</small>' : '') + '</div><div class="kpi-note">' + item.note + '</div></div></div>';
          }).join('') + '</div>' +
        '</div>' +

        '<div class="stats-grid-2">' +
          '<section class="panel stats-panel">' +
            '<div class="panel-head"><div><h2 class="panel-title">近 7 天练习量</h2><p class="panel-sub">闪卡、测验与配对中的每一次有效练习都会计入。</p></div><span class="week-total">本周 ' + weekTotal + ' 次</span></div>' +
            renderWeekChartHTML(days, maxCount, true) +
            '<div class="mode-summary"><span>练习方式</span><strong>闪卡 ' + modeTotals.flashcard + '</strong><span class="mode-summary-dot">·</span><strong>测验 ' + modeTotals.quiz + '</strong><span class="mode-summary-dot">·</span><strong>配对 ' + modeTotals.match + '</strong></div>' +
          '</section>' +
          '<section class="panel stats-panel">' +
            '<div class="panel-head"><div><h2 class="panel-title">分类掌握度</h2><p class="panel-sub">按核心与拓展材料拆分的学习进度。</p></div></div>' +
            '<div class="category-progress">' +
              '<div><div class="category-row-head"><span>Core 核心材料</span><span>' + stats.byKind.core.mastered + ' / ' + CORE.length + ' · ' + corePct + '%</span></div><div class="progress-track"><span class="progress-fill" style="width:' + corePct + '%"></span></div></div>' +
              '<div><div class="category-row-head"><span>Extra 拓展材料</span><span>' + stats.byKind.extra.mastered + ' / ' + EXTRA.length + ' · ' + extraPct + '%</span></div><div class="progress-track"><span class="progress-fill extra" style="width:' + extraPct + '%"></span></div></div>' +
            '</div>' +
            '<div class="stats-note">连续答对 2 次会自动标记为“已掌握”；闪卡里点“记住了”会立即掌握，点“还不熟”则会回到学习中并进入错题本。每日目标：' + goal + ' 次练习。</div>' +
          '</section>' +
        '</div>' +

        '<section class="panel recent-panel">' +
          '<div class="recent-head"><h2>' + icon('lightbulb', 18) + ' 最近需要巩固的术语 <span class="tag needs">' + stats.needsReview + '</span></h2>' + (stats.needsReview > 0 ? '<button class="text-button" type="button" data-action="navigate" data-route="#/focus/mistakes">查看全部' + icon('arrowRight', 14) + '</button>' : '') + '</div>' +
          (recent.length
            ? recent.map(function (entry) {
                return '<div class="recent-row"><div class="recent-term-wrap"><button class="review-term" type="button" data-speak-id="' + entry.id + '" title="点击听 Google 翻译发音">' + escapeHTML(entry.term) + '<span class="wave" aria-hidden="true"><i></i><i></i><i></i></span></button></div>' + answerDefinitionHTML(entry, { wrapper: 'recent-definition', speakerSize: 14 }) + '<span class="tag needs">待巩固</span></div>';
              }).join('')
            : '<div class="empty-state compact"><div class="empty-icon" style="color:var(--success);background:var(--success-soft)">' + icon('circleCheck', 25) + '</div><h3>暂时没有待巩固的术语</h3><p>开始一次闪卡或测验后，答错和标记“还不熟”的术语会出现在这里，方便你集中复习。</p><div class="empty-actions"><button class="btn primary small" type="button" data-action="navigate" data-route="#/flashcards">去闪卡练习</button><button class="btn secondary small" type="button" data-action="navigate" data-route="#/quiz">去做测验</button></div></div>') +
        '</section>' +
      '</div>' +
    '</section>';
  }

  /* ---------- Library & collection actions ---------- */

  function resetLibraryFilters() {
    ui.library.query = '';
    ui.library.kind = 'all';
    ui.library.status = 'all';
    ui.library.letter = 'all';
    ui.library.sort = 'az';
    ui.library.page = 1;
  }

  function openFlashSetup(config) {
    const cfg = config || {};
    if (cfg.source && SOURCE_META[cfg.source]) ui.flashSetup.source = cfg.source;
    if (typeof cfg.count === 'number' && [10, 20, 30, 50].indexOf(cfg.count) >= 0) ui.flashSetup.count = cfg.count;
    if (typeof cfg.shuffle === 'boolean') ui.flashSetup.shuffle = cfg.shuffle;
    if (ui.route && ui.route.name === 'flashcards' && !ui.flashSession) {
      paintCurrentView();
    } else {
      navigate('#/flashcards', { sync: true });
    }
  }

  function startTodayFlash() {
    openFlashSetup({ source: 'smart', count: 20, shuffle: true });
  }

  function toggleStar(id) {
    const entry = BY_ID.get(id);
    if (!entry) return false;
    const p = progressOf(id);
    p.starred = !p.starred;
    p.starredAt = p.starred ? Date.now() : 0;
    saveState();
    refreshChrome();
    announce(p.starred ? '已加入收藏：' + entry.term : '已取消收藏：' + entry.term);
    return p.starred;
  }

  function removeMistake(id) {
    const entry = BY_ID.get(id);
    const p = state.progress[id];
    if (!entry || !p) return;
    p.needsReview = false;
    saveState();
    refreshChrome();
    announce('已移出错题本：' + entry.term);
    toast('已把“' + entry.term + '”移出错题本。', 'info', 2200);
  }

  function setDailyGoal(value) {
    if ([10, 20, 30, 50].indexOf(value) < 0) return;
    state.settings.dailyGoal = value;
    saveState();
    syncSettingControls();
    refreshChrome();
    if (ui.route && (ui.route.name === 'home' || ui.route.name === 'stats')) paintCurrentView();
    toast('每日目标已设为 ' + value + ' 次练习。', 'success', 2200);
  }

  function setTtsSpeed(value) {
    if ([0.8, 1].indexOf(value) < 0) return;
    state.settings.ttsSpeed = value;
    saveState();
    if (tts.audio) {
      try { tts.audio.playbackRate = value; } catch (error) {}
    }
    syncSettingControls();
    toast('Google 翻译朗读速度已切换为 ' + value.toFixed(1) + '×。', 'info', 2200);
  }

  function toggleAutoRead(kind) {
    const isAnswers = kind === 'answers';
    const key = isAnswers ? 'autoReadAnswers' : 'autoReadTerms';
    state.settings[key] = !state.settings[key];
    saveState();
    const route = ui.route;
    if (route && ((route.name === 'flashcards' && !ui.flashSession) || (route.name === 'quiz' && !ui.quizSession))) {
      paintCurrentView();
    }
    syncAutoSwitches();
    announce((isAnswers ? '自动朗读答案' : '自动朗读术语') + (state.settings[key] ? '已开启' : '已关闭'));
  }

  /* ---------- Confirmation dialogs ---------- */

  function showConfirm(options) {
    const opts = Object.assign({ title: '确认操作', message: '', confirmLabel: '确认', cancelLabel: '取消', danger: true }, options || {});
    return new Promise(function (resolve) {
      let resolved = false;
      const finish = function (value) {
        if (resolved) return;
        resolved = true;
        resolve(value);
      };
      const html = '<div class="modal confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="confirmTitle" aria-describedby="confirmMessage">' +
        '<div class="confirm-body">' +
          '<div class="confirm-icon">' + icon(opts.danger ? 'trash' : 'upload', 23) + '</div>' +
          '<h2 id="confirmTitle">' + escapeHTML(opts.title) + '</h2>' +
          '<p id="confirmMessage">' + escapeHTML(opts.message) + '</p>' +
          '<div class="confirm-actions">' +
            '<button class="btn secondary" type="button" data-confirm="cancel" data-autofocus>' + escapeHTML(opts.cancelLabel) + '</button>' +
            '<button class="btn ' + (opts.danger ? 'danger' : 'primary') + '" type="button" data-confirm="accept">' + escapeHTML(opts.confirmLabel) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';
      const layer = openModalLayer(html, {
        kind: 'confirm',
        dismissible: true,
        onClose: function () { finish(false); }
      });
      const cancelButton = layer.el.querySelector('[data-confirm="cancel"]');
      const acceptButton = layer.el.querySelector('[data-confirm="accept"]');
      cancelButton.addEventListener('click', function () {
        resolved = true;
        closeModalLayer(layer);
        resolve(false);
      });
      acceptButton.addEventListener('click', function () {
        resolved = true;
        closeModalLayer(layer);
        resolve(true);
      });
    });
  }

  /* ---------- Settings, backup & restore ---------- */

  function settingsModalHTML() {
    const settings = state.settings;
    const themes = [['light', '浅色'], ['system', '跟随系统'], ['dark', '深色']];
    const goals = [10, 20, 30, 50];
    const speeds = [[0.8, '0.8× 慢速'], [1, '1.0× 标准']];
    return '<div class="modal settings-modal" role="dialog" aria-modal="true" aria-labelledby="settingsTitle">' +
      '<div class="modal-head"><div><div class="eyebrow">' + icon('settings', 14) + ' PREFERENCES</div><h2 id="settingsTitle">让 BioFlash 更适合你</h2><p>偏好设置与学习进度都会自动保存在当前浏览器。</p></div><button class="icon-button modal-close" type="button" data-modal-close aria-label="关闭设置" title="关闭">' + icon('x', 19) + '</button></div>' +
      '<div class="modal-body">' +
        '<section class="settings-section"><div class="settings-row"><div class="settings-label"><strong>外观主题</strong><span>选择浅色、深色，或跟随系统自动切换。</span></div><div class="segmented compact" role="group" aria-label="外观主题">' + themes.map(function (item) {
          const active = settings.theme === item[0];
          return '<button class="' + (active ? 'is-active' : '') + '" type="button" data-action="set-theme" data-setting="theme" data-value="' + item[0] + '" aria-pressed="' + String(active) + '">' + item[1] + '</button>';
        }).join('') + '</div></div></section>' +
        '<section class="settings-section"><div class="settings-row"><div class="settings-label"><strong>每日练习目标</strong><span>首页和侧边栏会显示今日完成进度；目标可以随时调整。</span></div><div class="segmented compact" role="group" aria-label="每日练习目标">' + goals.map(function (goal) {
          const active = settings.dailyGoal === goal;
          return '<button class="' + (active ? 'is-active' : '') + '" type="button" data-action="set-goal" data-setting="goal" data-value="' + goal + '" aria-pressed="' + String(active) + '">' + goal + ' 次</button>';
        }).join('') + '</div></div></section>' +
        '<section class="settings-section">' +
          '<div class="settings-row"><div class="settings-label"><strong>Google 翻译朗读速度</strong><span>0.8× 适合跟读较长的术语，1.0× 为正常语速；调整后会立即应用到下一次发音。</span></div><div class="segmented compact" role="group" aria-label="Google 翻译朗读速度">' + speeds.map(function (item) {
            const active = settings.ttsSpeed === item[0];
            return '<button class="' + (active ? 'is-active' : '') + '" type="button" data-action="set-speed" data-setting="speed" data-value="' + item[0] + '" aria-pressed="' + String(active) + '">' + item[1] + '</button>';
          }).join('') + '</div></div>' +
          '<div class="settings-row" style="margin-top:15px;padding-top:15px;border-top:1px dashed var(--line)"><div class="settings-label"><strong>自动朗读术语</strong><span>术语出现时自动朗读：闪卡正面或翻面揭示的术语，以及测验题干中的术语。</span></div><button class="switch" type="button" role="switch" aria-checked="' + String(settings.autoReadTerms) + '" data-action="toggle-auto" data-auto-switch="terms" aria-label="自动朗读术语"></button></div>' +
          '<div class="settings-row" style="margin-top:14px;padding-top:14px;border-top:1px dashed var(--line)"><div class="settings-label"><strong>自动朗读答案</strong><span>答案揭示后自动朗读：闪卡背面的答案、测验作答后的正确答案。关闭后仍可点击文本或喇叭手动朗读。</span></div><button class="switch" type="button" role="switch" aria-checked="' + String(settings.autoReadAnswers) + '" data-action="toggle-auto" data-auto-switch="answers" aria-label="自动朗读答案"></button></div>' +
        '</section>' +
        '<section class="settings-section">' +
          '<div class="settings-label"><strong>学习数据</strong><span>进度只保存在当前浏览器，不会上传到服务器。换设备或清理浏览器前，建议先导出备份。</span></div>' +
          '<div class="settings-actions"><button class="btn secondary small" type="button" data-action="export-data">' + icon('download', 15) + ' 导出备份</button><button class="btn secondary small" type="button" data-action="import-data">' + icon('upload', 15) + ' 导入备份</button><button class="btn danger small" type="button" data-action="reset-data">' + icon('trash', 15) + ' 清空学习数据</button></div>' +
          '<input type="file" id="importFileInput" accept="application/json,.json" hidden>' +
          '<div class="data-note">' + icon('shield', 16) + '<span>联网只发生在播放 Google 翻译发音时；闪卡、测验、配对、收藏、错题本与统计全部在本机运行。</span></div>' +
        '</section>' +
      '</div>' +
    '</div>';
  }

  function openSettingsModal() {
    if (modalStack.length) return;
    const layer = openModalLayer(settingsModalHTML(), {
      kind: 'settings',
      dismissible: true,
      onClose: function () { ui.settingsLayer = null; }
    });
    ui.settingsLayer = layer;
    syncAutoSwitches();
  }

  function exportData() {
    const payload = {
      app: 'BioFlash',
      schema: 1,
      exportedAt: new Date().toISOString(),
      glossary: { title: 'Cell Biology and Molecular Genetics Glossary', entries: TOTAL, core: CORE.length, extra: EXTRA.length },
      data: state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const now = new Date();
    link.href = url;
    link.download = 'bioflash-backup-' + dateKey(now).replace(/-/g, '') + '-' + pad2(now.getHours()) + pad2(now.getMinutes()) + '.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 2500);
    toast('学习备份已导出为 JSON 文件。', 'success', 3200);
  }

  async function handleImportFile(file) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast('备份文件过大，无法导入。', 'error');
      return;
    }
    let parsed;
    try {
      parsed = JSON.parse(await file.text());
    } catch (error) {
      toast('无法读取这个文件：它不是有效的 JSON 备份。', 'error', 4000);
      return;
    }
    const raw = parsed && parsed.app === 'BioFlash' && parsed.data ? parsed.data : parsed;
    if (!raw || typeof raw !== 'object' || (!raw.progress && !raw.activity)) {
      toast('这不是 BioFlash 的学习备份文件。', 'error', 4000);
      return;
    }
    const incoming = sanitizeState(raw);
    const seenCount = Object.keys(incoming.progress).filter(function (id) { return incoming.progress[id].seen; }).length;
    const dayCount = Object.keys(incoming.activity).length;
    const ok = await showConfirm({
      title: '恢复这份学习备份？',
      message: '备份中包含 ' + seenCount + ' 个已学习术语' + (dayCount ? '，以及 ' + dayCount + ' 天的练习记录' : '') + '。导入后会替换当前的全部学习进度和偏好设置，且无法撤销。',
      confirmLabel: '恢复备份',
      cancelLabel: '再想想',
      danger: false
    });
    if (!ok) return;
    state = incoming;
    saveState();
    applyTheme();
    closeAllModals();
    clearViewTimers();
    ui.flashSession = null;
    ui.quizSession = null;
    ui.matchSession = null;
    ui.route = null;
    navigate('#/home', { sync: true });
    toast('学习进度已恢复。', 'success', 4000);
  }

  async function resetStudyData() {
    const ok = await showConfirm({
      title: '清空全部学习数据？',
      message: '将永久删除当前浏览器中的掌握进度、收藏、错题本、每日练习记录和连续学习天数，个人偏好设置会保留。此操作无法撤销，建议先导出备份。',
      confirmLabel: '确认清空',
      cancelLabel: '取消',
      danger: true
    });
    if (!ok) return;
    state.progress = {};
    state.activity = {};
    saveState();
    closeAllModals();
    clearViewTimers();
    ui.flashSession = null;
    ui.quizSession = null;
    ui.matchSession = null;
    navigate('#/home', { sync: true });
    toast('学习数据已清空，可以从头开始了。', 'success', 3200);
  }

  /* ---------- Command search modal ---------- */

  function searchSuggestionsHTML() {
    return ['mitosis', 'PCR', 'CRISPR', '核分裂', '细胞凋亡'].map(function (word) {
      return '<button class="suggestion-chip" type="button" data-action="search-suggest" data-query="' + word + '">' + word + '</button>';
    }).join('');
  }

  function renderSearchResults() {
    const resultsEl = document.getElementById('commandResults');
    if (!resultsEl) return;
    const raw = ui.search.query.trim();
    const query = foldQuery(raw);
    if (!query) {
      ui.search.results = [];
      ui.search.index = 0;
      const quick = [
        ['flashcards', '闪卡练习', '翻开卡片，主动回忆', 'cards'],
        ['quiz', '测验', '选择题与拼写即时反馈', 'quiz'],
        ['match', '配对挑战', '把术语和定义连成一对', 'match'],
        ['stats', '学习统计', '查看掌握度与近 7 天节奏', 'stats']
      ];
      resultsEl.innerHTML = '<div class="command-label">快速前往</div>' + quick.map(function (item) {
        return '<button class="command-item" type="button" data-action="search-nav" data-route="#/' + item[0] + '"><span class="command-item-icon">' + icon(item[3], 17) + '</span><span class="command-item-copy"><span class="command-item-title">' + item[1] + '</span><span class="command-item-sub">' + item[2] + '</span></span><span class="command-item-arrow">' + icon('arrowUpRight', 16) + '</span></button>';
      }).join('') + '<div class="command-label" style="margin-top:7px">试试搜索</div><div class="command-suggestions">' + searchSuggestionsHTML() + '</div>';
      return;
    }
    const matches = [];
    DATA.forEach(function (entry) {
      let score = -1;
      if (entry.searchTerm.indexOf(query) === 0) score = 0;
      else if (entry.searchTerm.indexOf(query) >= 0) score = 1;
      else if (entry.searchZh.indexOf(query) >= 0) score = 2;
      else if (entry.searchDef.indexOf(query) >= 0) score = 3;
      else if (entry.searchAll.indexOf(query) >= 0) score = 4;
      if (score >= 0) matches.push({ entry: entry, score: score });
    });
    matches.sort(function (a, b) { return a.score - b.score || a.entry.index - b.entry.index; });
    const top = matches.slice(0, 8);
    ui.search.results = top.map(function (item) { return item.entry.id; });
    ui.search.index = clamp(ui.search.index, 0, Math.max(0, top.length - 1));
    if (!top.length) {
      resultsEl.innerHTML = '<div class="command-empty"><div class="command-empty-icon">' + icon('search', 23) + '</div><h3>没有找到匹配的术语</h3><p>试试更短的关键词，或检查一下拼写。可以搜索英文术语、英文释义，也可以输入中文翻译里的关键词。</p><div class="command-suggestions">' + searchSuggestionsHTML() + '</div></div>';
      return;
    }
    resultsEl.innerHTML = '<div class="command-label">找到 ' + matches.length + ' 个相关术语' + (matches.length > top.length ? ' · 显示前 ' + top.length + ' 个' : '') + '</div>' + top.map(function (item, index) {
      const entry = item.entry;
      return '<button class="command-item' + (index === ui.search.index ? ' is-highlighted' : '') + '" type="button" data-action="search-pick" data-id="' + entry.id + '" data-index="' + index + '">' +
        '<span class="command-item-icon">' + icon(entry.kind === 'core' ? 'bookOpen' : 'layers', 17) + '</span>' +
        '<span class="command-item-copy"><span class="command-item-title">' + highlight(entry.term, raw) + '<span class="tag ' + entry.kind + '">' + kindLabel(entry.kind) + '</span></span><span class="command-item-sub">' + highlight(entry.definition, raw) + '</span>' + (entry.definitionZh ? '<span class="command-item-zh">' + highlight(entry.definitionZh, raw) + '</span>' : '') + '</span>' +
        '<span class="command-item-arrow">' + icon('arrowUpRight', 16) + '</span>' +
      '</button>';
    }).join('');
  }

  function openSearchModal() {
    if (modalStack.length) return;
    const html = '<div class="modal search-modal" role="dialog" aria-modal="true" aria-label="搜索术语、定义与中文翻译">' +
      '<div class="command-input-wrap">' + icon('search', 20) + '<input id="commandInput" type="text" placeholder="搜索术语、英文定义或中文翻译，例如 mitosis、PCR、核分裂…" aria-label="搜索术语、英文定义或中文翻译" autocomplete="off" spellcheck="false" data-autofocus><kbd class="command-key">ESC</kbd></div>' +
      '<div class="command-results" id="commandResults"></div>' +
      '<div class="command-foot"><span><kbd>↑</kbd><kbd>↓</kbd> 选择</span><span><kbd>Enter</kbd> 定位到词库</span><span><kbd>Esc</kbd> 关闭</span><span style="margin-left:auto">' + icon('info', 12) + ' 支持中文翻译搜索</span></div>' +
    '</div>';
    const layer = openModalLayer(html, {
      kind: 'search',
      dismissible: true,
      onClose: function () {
        ui.searchLayer = null;
        ui.search = { query: '', index: 0, results: [] };
      }
    });
    ui.searchLayer = layer;
    ui.search = { query: '', index: 0, results: [] };
    const input = layer.el.querySelector('#commandInput');
    input.addEventListener('input', function () {
      ui.search.query = input.value;
      ui.search.index = 0;
      renderSearchResults();
    });
    input.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        if (!ui.search.results.length) return;
        event.preventDefault();
        const delta = event.key === 'ArrowDown' ? 1 : -1;
        const length = ui.search.results.length;
        ui.search.index = (ui.search.index + delta + length) % length;
        renderSearchResults();
        const active = document.querySelector('#commandResults .command-item.is-highlighted');
        if (active) active.scrollIntoView({ block: 'nearest' });
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (ui.search.results.length) pickSearchResult(ui.search.results[ui.search.index]);
      }
    });
    renderSearchResults();
  }

  function pickSearchResult(id) {
    const entry = BY_ID.get(id);
    if (!entry) return;
    if (ui.searchLayer) closeModalLayer(ui.searchLayer);
    resetLibraryFilters();
    ui.library.query = entry.term;
    navigate('#/library', { sync: true });
    window.requestAnimationFrame(function () {
      const input = document.getElementById('librarySearch');
      if (input) input.focus({ preventScroll: true });
    });
  }

  /* ---------- Action dispatcher ---------- */

  function handleAction(action, el, event) {
    if (!action) return;
    if (action === 'skip-main') {
      event.preventDefault();
      const main = document.getElementById('mainContent');
      if (main) main.focus({ preventScroll: true });
      return;
    }
    if (action === 'open-menu') { openSidebar(); return; }
    if (action === 'close-menu') { closeSidebar(); return; }
    if (action === 'open-search') { openSearchModal(); return; }
    if (action === 'open-settings') { openSettingsModal(); return; }
    if (action === 'toggle-theme') { toggleTheme(); return; }
    if (action === 'go-stats') { navigate('#/stats'); return; }
    if (action === 'start-today') { startTodayFlash(); return; }
    if (action === 'navigate') {
      const route = el.dataset.route;
      if (!route) return;
      if (route === '#/library' && (!ui.route || ui.route.name !== 'library')) resetLibraryFilters();
      navigate(route);
      return;
    }
    if (action === 'open-mode') {
      const mode = el.dataset.mode;
      if (mode === 'library') {
        resetLibraryFilters();
        navigate('#/library');
      } else if (['flashcards', 'quiz', 'match'].indexOf(mode) >= 0) {
        navigate('#/' + mode);
      }
      return;
    }
    if (action === 'deck-start') {
      openFlashSetup({ source: el.dataset.source, count: 20, shuffle: true });
      return;
    }
    if (action === 'plan-study') {
      const plan = el.dataset.plan;
      if (plan === 'goal') startTodayFlash();
      else if (plan === 'new') {
        if (sourcePool('new').length === 0) { toast('目前没有新词了，去巩固已学内容吧。', 'info'); return; }
        openFlashSetup({ source: 'new', count: 10, shuffle: true });
      } else if (plan === 'review') {
        if (sourcePool('mistakes').length === 0) { toast('错题本已经清零啦，保持住。', 'success'); return; }
        openFlashSetup({ source: 'mistakes', count: 20, shuffle: true });
      }
      return;
    }

    /* Flashcards setup & session */
    if (action === 'set-flash-source') {
      const value = el.dataset.value;
      if (SOURCE_META[value] && sourcePool(value).length > 0) { ui.flashSetup.source = value; paintCurrentView(); }
      return;
    }
    if (action === 'set-flash-direction') {
      const value = el.dataset.value;
      if (['term', 'definition', 'mixed'].indexOf(value) >= 0) { ui.flashSetup.direction = value; paintCurrentView(); }
      return;
    }
    if (action === 'set-flash-count') {
      const value = Number(el.dataset.value);
      if ([10, 20, 30, 50].indexOf(value) >= 0) { ui.flashSetup.count = value; paintCurrentView(); }
      return;
    }
    if (action === 'toggle-flash-shuffle') { ui.flashSetup.shuffle = !ui.flashSetup.shuffle; paintCurrentView(); return; }
    if (action === 'toggle-auto') { toggleAutoRead(el.dataset.autoSwitch); return; }
    if (action === 'start-flash') { startFlashSession(ui.flashSetup); return; }
    if (action === 'exit-flash' || action === 'flash-back-setup') {
      ui.flashSession = null;
      renderRoute({ preserveScroll: false });
      return;
    }
    if (action === 'flip-card') {
      // Dragging to select, double-clicking a word, or selecting then copying
      // text on the card must not count as "flip the card". A plain mouse or
      // touch click on empty card space, Space and Enter still flip normally.
      if (event.detail > 1 || (event.detail > 0 && selectionIntersectsNode(el))) {
        cancelPendingFlashFlip();
        return;
      }
      // Wait briefly for a possible double-click word selection before a
      // single mouse/touch click flips. Keyboard activation (detail 0) is immediate.
      if (event.detail === 1) {
        scheduleFlashFlip(el);
        return;
      }
      cancelPendingFlashFlip();
      flipFlash();
      return;
    }
    if (action === 'flash-prev') { moveFlashCard(-1); return; }
    if (action === 'flash-next') { moveFlashCard(1); return; }
    if (action === 'flash-rate') { rateFlash(el.dataset.rate); return; }
    if (action === 'flash-restart') {
      const session = ui.flashSession;
      if (session) startFlashSession(session.config);
      return;
    }
    if (action === 'flash-retry-again') {
      const session = ui.flashSession;
      if (!session) return;
      const ids = Array.from(new Set(session.cards.filter(function (card, index) { return session.results[index] === 'again'; }).map(function (card) { return card.id; })));
      if (!ids.length) return;
      startFlashSession(Object.assign({}, session.config, { ids: ids }));
      return;
    }

    /* Library & focus */
    if (action === 'lib-clear-search') {
      ui.library.query = '';
      ui.library.letter = 'all';
      ui.library.page = 1;
      const input = document.getElementById('librarySearch');
      if (input) { input.value = ''; input.focus({ preventScroll: true }); }
      renderLibraryResults();
      return;
    }
    if (action === 'lib-kind') {
      ui.library.kind = el.dataset.value;
      ui.library.letter = 'all';
      ui.library.page = 1;
      paintCurrentView();
      return;
    }
    if (action === 'lib-status') {
      ui.library.status = el.dataset.value;
      ui.library.letter = 'all';
      ui.library.page = 1;
      paintCurrentView();
      return;
    }
    if (action === 'lib-letter') {
      const letter = el.dataset.letter;
      ui.library.letter = ui.library.letter === letter ? 'all' : letter;
      ui.library.page = 1;
      renderLibraryResults();
      return;
    }
    if (action === 'lib-clear-filters') {
      resetLibraryFilters();
      paintCurrentView();
      return;
    }
    if (action === 'lib-flash') {
      let pool = getLibraryFiltered().slice();
      if (!pool.length) return;
      shuffleArray(pool);
      pool = pool.slice(0, 20);
      startFlashSession({ source: 'library', direction: 'term', count: pool.length, shuffle: true, ids: pool.map(function (entry) { return entry.id; }) });
      return;
    }
    if (action === 'toggle-star') {
      toggleStar(el.dataset.id);
      paintCurrentView();
      return;
    }
    if (action === 'remove-mistake') {
      removeMistake(el.dataset.id);
      paintCurrentView();
      return;
    }
    if (action === 'paginate') {
      const key = el.dataset.key;
      const page = Number(el.dataset.page);
      if (!Number.isFinite(page)) return;
      if (key === 'library') {
        ui.library.page = Math.max(1, page);
        renderLibraryResults();
      } else if (key === 'starred' || key === 'mistakes') {
        ui.focusPages[key] = Math.max(1, page);
        paintCurrentView();
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (action === 'focus-flash') {
      const tab = el.dataset.tab === 'mistakes' ? 'mistakes' : 'starred';
      openFlashSetup({ source: tab, count: 20, shuffle: true });
      return;
    }
    if (action === 'focus-quiz') {
      ui.quizSetup.source = el.dataset.tab === 'mistakes' ? 'mistakes' : 'starred';
      navigate('#/quiz');
      return;
    }

    /* Quiz */
    if (action === 'set-quiz-source') {
      const value = el.dataset.value;
      if (SOURCE_META[value] && sourcePool(value).length > 0) { ui.quizSetup.source = value; paintCurrentView(); }
      return;
    }
    if (action === 'set-quiz-count') {
      const value = Number(el.dataset.value);
      if ([10, 20, 30].indexOf(value) >= 0) { ui.quizSetup.count = value; paintCurrentView(); }
      return;
    }
    if (action === 'toggle-quiz-type') {
      const value = el.dataset.value;
      if (!QUIZ_TYPES[value]) return;
      const types = ui.quizSetup.types;
      const activeCount = Object.keys(types).filter(function (key) { return types[key]; }).length;
      if (types[value] && activeCount <= 1) {
        toast('至少保留一种题型，才能开始测验。', 'info', 2200);
        return;
      }
      types[value] = !types[value];
      paintCurrentView();
      return;
    }
    if (action === 'start-quiz') { startQuizSession(ui.quizSetup, null); return; }
    if (action === 'quiz-answer') { answerQuiz(el.dataset.choice); return; }
    if (action === 'quiz-next') { quizNext(); return; }
    if (action === 'quiz-hint') { quizHint(); return; }
    if (action === 'quiz-exit' || action === 'quiz-back-setup') {
      ui.quizSession = null;
      renderRoute({ preserveScroll: false });
      return;
    }
    if (action === 'quiz-restart') {
      const session = ui.quizSession;
      if (session) startQuizSession(session.config, null);
      return;
    }
    if (action === 'quiz-retry-wrong') {
      const session = ui.quizSession;
      if (!session) return;
      const ids = Array.from(new Set(session.answers.filter(function (item) { return !item.correct; }).map(function (item) { return item.id; })));
      if (!ids.length) return;
      startQuizSession(session.config, ids);
      return;
    }

    /* Match */
    if (action === 'set-match-source') {
      const value = el.dataset.value;
      if (SOURCE_META[value] && sourcePool(value).length > 0) { ui.matchSetup.source = value; paintCurrentView(); }
      return;
    }
    if (action === 'set-match-pairs') {
      const value = Number(el.dataset.value);
      if ([5, 6, 8].indexOf(value) >= 0) { ui.matchSetup.pairs = value; paintCurrentView(); }
      return;
    }
    if (action === 'start-match') { startMatchSession(ui.matchSetup); return; }
    if (action === 'match-pick') { pickMatch(el.dataset.side, el.dataset.id); return; }
    if (action === 'match-exit' || action === 'match-back-setup') {
      if (ui.matchTimeout) { window.clearTimeout(ui.matchTimeout); ui.matchTimeout = null; }
      ui.matchSession = null;
      renderRoute({ preserveScroll: false });
      return;
    }
    if (action === 'match-restart') {
      const session = ui.matchSession;
      if (session) startMatchSession(session.config);
      return;
    }

    /* Settings & search */
    if (action === 'set-theme') { setTheme(el.dataset.value); return; }
    if (action === 'set-goal') { setDailyGoal(Number(el.dataset.value)); return; }
    if (action === 'set-speed') { setTtsSpeed(Number(el.dataset.value)); return; }
    if (action === 'export-data') { exportData(); return; }
    if (action === 'import-data') {
      const fileInput = document.getElementById('importFileInput');
      if (fileInput) fileInput.click();
      return;
    }
    if (action === 'reset-data') { resetStudyData(); return; }
    if (action === 'search-nav') {
      const route = el.dataset.route;
      if (!route) return;
      if (ui.searchLayer) closeModalLayer(ui.searchLayer);
      if (route === '#/library') resetLibraryFilters();
      navigate(route, { sync: true });
      return;
    }
    if (action === 'search-suggest') {
      const input = document.getElementById('commandInput');
      if (!input) return;
      input.value = el.dataset.query || '';
      ui.search.query = input.value;
      ui.search.index = 0;
      renderSearchResults();
      input.focus({ preventScroll: true });
      return;
    }
    if (action === 'search-pick') { pickSearchResult(el.dataset.id); return; }
    if (action === 'close-word') { closeWordPopover(); return; }
    if (action === 'replay-word') {
      const lookup = ui.wordLookup;
      if (lookup) tts.speakWord(lookup.word, lookup.speakKey);
      return;
    }
  }

  /* ---------- Global events ---------- */

  document.addEventListener('click', function (event) {
    const lookupEl = event.target.closest('[data-lookup-word]');
    if (lookupEl) {
      event.preventDefault();
      handleWordLookup(lookupEl);
      return;
    }
    const wordPopover = document.getElementById('wordPopover');
    if (ui.wordLookup && !(wordPopover && wordPopover.contains(event.target))) closeWordPopover();
    const speakEl = event.target.closest('[data-speak-id]');
    if (speakEl) {
      event.preventDefault();
      const entry = BY_ID.get(speakEl.dataset.speakId);
      if (entry) tts.speak(entry, speakEl.dataset.speakField || 'term');
      return;
    }
    const closeEl = event.target.closest('[data-modal-close]');
    if (closeEl) {
      const backdrop = closeEl.closest('.modal-backdrop');
      const layer = modalStack.filter(function (item) { return item.el === backdrop; })[0];
      if (layer) closeModalLayer(layer);
      return;
    }
    const actionEl = event.target.closest('[data-action]');
    if (!actionEl || actionEl.disabled) return;
    const action = actionEl.dataset.action;
    if (action === 'confirm-cancel' || action === 'confirm-accept') return;
    handleAction(action, actionEl, event);
  });

  document.addEventListener('input', function (event) {
    const target = event.target;
    if (target.id === 'librarySearch') {
      ui.library.query = target.value;
      ui.library.letter = 'all';
      ui.library.page = 1;
      const clear = document.getElementById('libraryClear');
      if (clear) clear.hidden = target.value.length === 0;
      renderLibraryResults();
    } else if (target.id === 'quizSpellInput' && ui.quizSession) {
      ui.quizSession.typed = target.value;
    }
  });

  document.addEventListener('change', function (event) {
    const target = event.target;
    if (target.id === 'libSort') {
      ui.library.sort = target.value;
      ui.library.page = 1;
      renderLibraryResults();
    } else if (target.id === 'importFileInput') {
      const file = target.files && target.files[0];
      target.value = '';
      if (file) handleImportFile(file);
    }
  });

  document.addEventListener('submit', function (event) {
    if (event.target.id === 'quizSpellForm') {
      event.preventDefault();
      submitTypedQuiz();
    }
  });

  document.addEventListener('keydown', function (event) {
    const key = event.key;
    // The embedded DeepSeek assistant owns its own keyboard shortcuts and
    // Escape handling while focus is inside the floating window.
    if (event.target && event.target.closest && event.target.closest('#deepseekWindow, #deepseekLauncher')) return;
    if ((event.ctrlKey || event.metaKey) && key.toLowerCase() === 'k') {
      event.preventDefault();
      if (!modalStack.length) openSearchModal();
      return;
    }
    if (key === 'Escape') {
      const modal = topModal();
      if (modal) {
        if (modal.dismissible) closeModalLayer(modal);
        return;
      }
      const sidebar = document.getElementById('sidebar');
      if (sidebar && sidebar.classList.contains('is-open')) { closeSidebar(); return; }
      if (ui.wordLookup) closeWordPopover();
      return;
    }
    if (modalStack.length) {
      if (key === 'Tab') trapFocus(event, topModal().el);
      return;
    }
    const sidebar = document.getElementById('sidebar');
    if (sidebar && sidebar.classList.contains('is-open')) return;
    const target = event.target || {};
    const tag = target.tagName ? target.tagName.toLowerCase() : '';
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable === true;

    if (ui.route && ui.route.name === 'flashcards' && ui.flashSession && !ui.flashSession.done) {
      if (typing) return;
      const interactive = target.closest && target.closest('button, a, [role="button"]:not(#flashCard)');
      if (key === ' ' || key === 'Spacebar' || key === 'Enter') {
        if (interactive) return;
        event.preventDefault();
        flipFlash();
        return;
      }
      if (key === 'ArrowLeft') {
        event.preventDefault();
        moveFlashCard(-1);
        return;
      }
      if (key === 'ArrowRight') {
        event.preventDefault();
        moveFlashCard(1);
        return;
      }
      if (key === '1') {
        event.preventDefault();
        rateFlash('again');
        return;
      }
      if (key === '2') {
        event.preventDefault();
        rateFlash('got');
        return;
      }
      return;
    }

    if (ui.route && ui.route.name === 'quiz' && ui.quizSession && !ui.quizSession.done) {
      if (typing) return;
      const session = ui.quizSession;
      const q = session.questions[session.index];
      const targetInteractive = target.closest && target.closest('button, a');
      if (!session.answered) {
        if (q && q.type !== 'spelling' && ['1', '2', '3', '4'].indexOf(key) >= 0) {
          const optionId = q.options[Number(key) - 1];
          if (optionId) {
            event.preventDefault();
            answerQuiz(optionId);
          }
        }
      } else if (key === 'Enter' && !targetInteractive) {
        event.preventDefault();
        quizNext();
      }
      return;
    }

    if (key === '/' && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      openSearchModal();
    }
  });

  window.addEventListener('hashchange', handleLocationChange);
  window.addEventListener('popstate', handleLocationChange);
  window.addEventListener('scroll', function () { if (ui.wordLookup) closeWordPopover(); });
  window.addEventListener('resize', function () { if (ui.wordLookup) closeWordPopover(); });

  /* ---------- Boot ---------- */

  function applyBrowserCompatibilityClasses() {
    const ua = navigator.userAgent || '';
    const iPadDesktopMode = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    const isIOS = /iPad|iPhone|iPod/.test(ua) || iPadDesktopMode;
    const isSafari = /Safari/.test(ua) && !/Chrome|CriOS|Chromium|Edg|EdgiOS|FxiOS|OPiOS|Android/.test(ua);
    if (isIOS || isSafari) document.documentElement.classList.add('uses-2d-flip');
  }

  applyBrowserCompatibilityClasses();
  buildNavigation();
  const settingsIconButton = document.getElementById('openSettingsBtn');
  if (settingsIconButton) settingsIconButton.innerHTML = icon('settings', 20);
  applyTheme();
  renderRoute({ preserveScroll: true });

  if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }

})();

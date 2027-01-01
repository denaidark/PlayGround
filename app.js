/* ═══════════════════════════════════════════════════════════
   Morrow — a calmer to-do list
   Vanilla JS, no dependencies. Data lives in localStorage.
   ═══════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  /* ───────────── Tiny helpers ───────────── */
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const icon = (name, cls = '') => `<svg class="icon${cls ? ' ' + cls : ''}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  const escapeMap = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (value = '') => String(value).replace(/[&<>"']/g, (ch) => escapeMap[ch]);
  const uid = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  const pad2 = (n) => String(n).padStart(2, '0');
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const toKey = (date) => `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  const fromKey = (key) => {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d, 12, 0, 0, 0);
  };
  const addDays = (key, days) => {
    const d = fromKey(key);
    d.setDate(d.getDate() + days);
    return toKey(d);
  };
  const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const fmtDate = (date, options) => new Intl.DateTimeFormat('en-US', options).format(date);
  const fmtLongDate = (date = new Date()) => fmtDate(date, { weekday: 'long', month: 'long', day: 'numeric' });
  const monthDay = (key) => fmtDate(fromKey(key), { month: 'short', day: 'numeric' });
  const weekdayShort = (key) => fmtDate(fromKey(key), { weekday: 'short' });
  const weekdayLong = (key) => fmtDate(fromKey(key), { weekday: 'long' });
  const fmtTime = (iso) => fmtDate(new Date(iso), { hour: 'numeric', minute: '2-digit' });

  /* ───────────── Constants ───────────── */
  const STORAGE_KEY = 'morrow.todo.v1';
  const LIST_COLORS = ['#E56847', '#D9A441', '#5E9270', '#4F86A6', '#8B6FB0', '#D4809A', '#3E9C97'];
  const PRIORITIES = ['none', 'low', 'medium', 'high'];
  const PRIORITY_RANK = { high: 0, medium: 1, low: 2, none: 3 };
  const PRIORITY_LABEL = { high: 'High', medium: 'Medium', low: 'Low', none: 'None' };
  const SMART_VIEWS = ['today', 'upcoming', 'all', 'completed'];
  const SORT_OPTIONS = [
    ['smart', 'Smart order'],
    ['due', 'Due date'],
    ['priority', 'Priority'],
    ['newest', 'Newest first'],
  ];
  const DEFAULT_COLLAPSED = { today: false, all: true, list: false, search: false };

  /* ───────────── Sample data ───────────── */
  function seedState() {
    const now = new Date();
    const today = toKey(now);
    const startTodayMs = startOfDay(now).getTime();
    const isoDaysAgo = (days, hour, minute) => {
      const d = fromKey(addDays(today, -days));
      d.setHours(hour, minute, 0, 0);
      return d.toISOString();
    };
    const todayAgo = (minutes) => {
      let t = now.getTime() - minutes * 60000;
      if (t < startTodayMs) t = startTodayMs + 60000;
      return new Date(t).toISOString();
    };

    const lists = [
      { id: 'list-personal', name: 'Personal', color: '#E56847' },
      { id: 'list-work', name: 'Work', color: '#4F86A6' },
      { id: 'list-errands', name: 'Errands', color: '#D9A441' },
      { id: 'list-side', name: 'Side project', color: '#8B6FB0' },
    ];

    let order = 0;
    const createdAtFor = (daysAgo = 0) => {
      if (!daysAgo) return todayAgo(55 + order * 4);
      const d = fromKey(addDays(today, -daysAgo));
      d.setHours(9, (order * 7) % 55, 0, 0);
      return d.toISOString();
    };
    const task = (title, listId, opts = {}) => {
      const item = {
        id: uid('task'),
        title,
        notes: opts.notes || '',
        listId,
        dueDate: opts.due === undefined || opts.due === null
          ? null
          : opts.due === 'today'
            ? today
            : addDays(today, opts.due),
        priority: opts.priority || 'none',
        completed: !!opts.completed,
        completedAt: opts.completedAt || null,
        createdAt: createdAtFor(opts.createdAgo ?? 0),
        order: order++,
        subtasks: (opts.subtasks || []).map(([text, done]) => ({ id: uid('step'), title: text, done: !!done })),
      };
      return item;
    };

    const tasks = [
      // Today & overdue
      task('Send final draft of Q1 roadmap to Maya', 'list-work', {
        due: 'today',
        priority: 'high',
        notes: 'Include the revised timeline and hiring assumptions. Maya needs it before the 3pm review.',
        subtasks: [
          ['Consolidate feedback from design', true],
          ['Tighten the timeline slide', false],
          ['Add hiring assumptions note', false],
        ],
      }),
      task('Book dentist appointment', 'list-personal', { due: 'today', priority: 'medium' }),
      task('Outline landing page copy', 'list-side', {
        due: 'today',
        notes: 'Keep it warm, concrete, and free of jargon.',
        subtasks: [
          ['Three hero headline options', false],
          ['Three feature blurbs', false],
        ],
      }),
      task('Pick up oat milk & lemons', 'list-errands', { due: 'today' }),
      task('Renew library books', 'list-errands', { due: -1, priority: 'medium' }),
      task('Morning stretch + 10 min outside', 'list-personal', {
        due: 'today', priority: 'low', completed: true, completedAt: todayAgo(128), createdAgo: 1,
      }),
      task('Review design handoff with team', 'list-work', {
        due: 'today', priority: 'medium', completed: true, completedAt: todayAgo(38), createdAgo: 1,
      }),

      // Upcoming
      task('Water the plants', 'list-personal', { due: 1, priority: 'low' }),
      task('Order replacement water filter', 'list-errands', { due: 1 }),
      task('Plan weekend farmers market run', 'list-personal', {
        due: 2, notes: 'Ask Noor if she wants to come along. Bring the big tote.',
      }),
      task('Draft Q1 newsletter', 'list-side', { due: 3, priority: 'medium', notes: 'Theme: small rituals that stick.' }),
      task('Call insurance about the claim', 'list-personal', { due: 4, priority: 'high' }),
      task('Set agenda for team offsite', 'list-work', { due: 6 }),

      // Someday / no date
      task('Read two chapters of The Creative Act', 'list-personal', { priority: 'low' }),
      task('Research standing desks', 'list-work', {}),

      // Completed earlier
      task('Meal prep for the week', 'list-personal', {
        due: -1, completed: true, completedAt: isoDaysAgo(1, 18, 40), createdAgo: 2,
      }),
      task('Update portfolio case study', 'list-side', {
        due: -1, completed: true, completedAt: isoDaysAgo(1, 11, 5), createdAgo: 3,
      }),
      task('Pay electricity bill', 'list-errands', {
        due: -2, completed: true, completedAt: isoDaysAgo(2, 9, 30), createdAgo: 4,
      }),
      task('Send November invoice', 'list-work', {
        due: -2, completed: true, completedAt: isoDaysAgo(2, 15, 10), createdAgo: 5,
      }),
      task('Dentist follow-up form', 'list-personal', {
        due: -3, completed: true, completedAt: isoDaysAgo(3, 8, 45), createdAgo: 5,
      }),
      task('Tidy desktop & downloads', 'list-work', {
        due: -3, completed: true, completedAt: isoDaysAgo(3, 16, 0), createdAgo: 6,
      }),
      task('Return package at post office', 'list-errands', {
        due: -3, completed: true, completedAt: isoDaysAgo(3, 12, 15), createdAgo: 6,
      }),
      task('Book train tickets to see Mom', 'list-personal', {
        due: -5, completed: true, completedAt: isoDaysAgo(5, 19, 20), createdAgo: 8,
      }),
      task('Back up photo library', 'list-side', {
        due: -5, completed: true, completedAt: isoDaysAgo(5, 21, 0), createdAgo: 9,
      }),
    ];

    return {
      lists,
      tasks,
      view: { type: 'smart', id: 'today' },
      sort: 'smart',
      collapsed: { ...DEFAULT_COLLAPSED },
    };
  }

  /* ───────────── Persistence ───────────── */
  function normalizeTask(raw, fallbackListId) {
    if (!raw || typeof raw !== 'object' || typeof raw.title !== 'string' || !raw.title.trim()) return null;
    const completed = !!raw.completed;
    let completedAt = raw.completedAt && !Number.isNaN(new Date(raw.completedAt).getTime())
      ? new Date(raw.completedAt).toISOString()
      : null;
    if (completed && !completedAt) completedAt = new Date().toISOString();
    if (!completed) completedAt = null;
    const dueDate = typeof raw.dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.dueDate) ? raw.dueDate : null;
    const subtasks = Array.isArray(raw.subtasks)
      ? raw.subtasks
        .filter((s) => s && typeof s.title === 'string' && s.title.trim())
        .map((s) => ({ id: typeof s.id === 'string' ? s.id : uid('step'), title: s.title.trim(), done: !!s.done }))
      : [];
    return {
      id: typeof raw.id === 'string' && raw.id ? raw.id : uid('task'),
      title: raw.title.trim().slice(0, 160),
      notes: typeof raw.notes === 'string' ? raw.notes.slice(0, 600) : '',
      listId: fallbackListId,
      dueDate,
      priority: PRIORITIES.includes(raw.priority) ? raw.priority : 'none',
      completed,
      completedAt,
      createdAt: raw.createdAt && !Number.isNaN(new Date(raw.createdAt).getTime())
        ? new Date(raw.createdAt).toISOString()
        : new Date().toISOString(),
      order: Number.isFinite(raw.order) ? raw.order : 0,
      subtasks,
    };
  }

  function normalizeView(view, lists) {
    if (view && view.type === 'list' && lists.some((l) => l.id === view.id)) {
      return { type: 'list', id: view.id };
    }
    if (view && view.type === 'smart' && SMART_VIEWS.includes(view.id)) {
      return { type: 'smart', id: view.id };
    }
    return { type: 'smart', id: 'today' };
  }

  function loadState() {
    let raw = null;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      return seedState();
    }
    if (!raw) return seedState();
    try {
      const data = JSON.parse(raw);
      if (!data || !Array.isArray(data.lists) || !Array.isArray(data.tasks)) return seedState();

      const seenIds = new Set();
      const lists = [];
      data.lists.forEach((item) => {
        if (!item || typeof item.name !== 'string' || !item.name.trim()) return;
        let id = typeof item.id === 'string' && item.id && !seenIds.has(item.id) ? item.id : uid('list');
        if (seenIds.has(id)) return;
        seenIds.add(id);
        const color = typeof item.color === 'string' && /^#[0-9a-f]{6}$/i.test(item.color) ? item.color : LIST_COLORS[lists.length % LIST_COLORS.length];
        lists.push({ id, name: item.name.trim().slice(0, 28), color });
      });
      if (!lists.length) return seedState();

      seenIds.clear();
      const tasks = [];
      data.tasks.forEach((item) => {
        if (!item || typeof item !== 'object') return;
        const fallbackId = lists.some((l) => l.id === item.listId) ? item.listId : lists[0].id;
        const normalized = normalizeTask(item, fallbackId);
        if (!normalized) return;
        if (seenIds.has(normalized.id)) normalized.id = uid('task');
        seenIds.add(normalized.id);
        tasks.push(normalized);
      });

      if (!tasks.length && data.tasks.length) return seedState();

      return {
        lists,
        tasks,
        view: normalizeView(data.view, lists),
        sort: SORT_OPTIONS.some(([key]) => key === data.sort) ? data.sort : 'smart',
        collapsed: { ...DEFAULT_COLLAPSED, ...(data.collapsed && typeof data.collapsed === 'object' ? data.collapsed : {}) },
      };
    } catch (err) {
      return seedState();
    }
  }

  /* ───────────── App state ───────────── */
  let state = loadState();
  let searchQuery = '';
  let newTaskId = null;
  let justToggledId = null;
  let lastComposerViewKey = '';
  let editingTaskId = null;
  let draftSubtasks = [];
  let editingListId = null;
  let listDeleteArmed = false;
  let toastTimer = null;

  const todayKey = () => toKey(new Date());
  const getTask = (id) => state.tasks.find((t) => t.id === id);
  const getList = (id) => state.lists.find((l) => l.id === id);
  const viewKey = (view = state.view) => (view.type === 'list' ? `list:${view.id}` : view.id);

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        lists: state.lists,
        tasks: state.tasks,
        view: state.view,
        sort: state.sort,
        collapsed: state.collapsed,
      }));
    } catch (err) {
      /* Storage can be unavailable in private modes; the session still works in memory. */
    }
  }

  /* ───────────── Dates, labels & quick-add parsing ───────────── */
  function dueLabel(key, today = todayKey()) {
    if (!key) return '';
    if (key === today) return 'Today';
    if (key === addDays(today, 1)) return 'Tomorrow';
    if (key === addDays(today, -1)) return 'Yesterday';
    return `${weekdayShort(key)}, ${monthDay(key)}`;
  }

  function dueLabelFull(key, today = todayKey()) {
    const base = dueLabel(key, today);
    if (base === 'Today' || base === 'Tomorrow' || base === 'Yesterday') {
      return `${base} · ${weekdayShort(key)}, ${monthDay(key)}`;
    }
    return base;
  }

  function greetingFor(date = new Date()) {
    const hour = date.getHours();
    if (hour < 5) return 'Good night';
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  }

  function normalizeListKey(value) {
    return String(value || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g, '');
  }

  function findListByToken(token) {
    const wanted = normalizeListKey(token);
    if (!wanted) return null;
    return state.lists.find((list) => normalizeListKey(list.name) === wanted) || null;
  }

  const WEEKDAY_INDEX = {
    sunday: 0, sun: 0, monday: 1, mon: 1, tuesday: 2, tues: 2, tue: 2,
    wednesday: 3, weds: 3, wed: 3, thursday: 4, thurs: 4, thur: 4, thu: 4,
    friday: 5, fri: 5, saturday: 6, sat: 6,
  };
  const MONTH_INDEX = {
    january: 0, jan: 0, february: 1, feb: 1, march: 2, mar: 2, april: 3, apr: 3, may: 4,
    june: 5, jun: 5, july: 6, jul: 6, august: 7, aug: 7, september: 8, sept: 8, sep: 8,
    october: 9, oct: 9, november: 10, nov: 10, december: 11, dec: 11,
  };

  /**
   * Parses friendly inline tokens out of a task title:
   *   today / tonight / tomorrow / next week / in 3 days / jan 12 / friday / next friday
   *   !high / !medium / !low  (also !1 !2 !3)
   *   #listname
   */
  function parseQuickAdd(raw) {
    const today = todayKey();
    let text = ` ${String(raw || '')} `;
    let dueDate = null;
    let priority = null;
    let listId = null;
    const tokens = [];

    const setDate = (key) => {
      if (dueDate) return;
      dueDate = key;
      tokens.push({ type: 'date', label: dueLabelFull(key, today) });
    };

    // #list
    text = text.replace(/(^|\s)#([\p{L}\p{N}_-]+)(?=\s|$)/gu, (match, _space, name) => {
      const list = findListByToken(name);
      if (!list) return match;
      if (!listId) {
        listId = list.id;
        tokens.push({ type: 'list', label: list.name, color: list.color });
      }
      return ' ';
    });

    // !priority
    text = text.replace(/(^|\s)!(high|hi|1|medium|med|2|low|lo|3)(?=\s|$)/giu, (match, _space, value) => {
      const v = value.toLowerCase();
      const p = (v === 'high' || v === 'hi' || v === '1') ? 'high'
        : (v === 'medium' || v === 'med' || v === '2') ? 'medium' : 'low';
      if (!priority) {
        priority = p;
        tokens.push({ type: 'priority', label: `${PRIORITY_LABEL[p]} priority` });
      }
      return ' ';
    });

    // next week
    text = text.replace(/\bnext\s+week\b/gi, () => {
      setDate(addDays(today, 7));
      return ' ';
    });

    // in N days
    text = text.replace(/\bin\s+(\d{1,2})\s+days?\b/gi, (match, count) => {
      const n = clamp(parseInt(count, 10), 0, 60);
      setDate(addDays(today, n));
      return ' ';
    });

    // jan 12 / september 3rd
    text = text.replace(/\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?\s+(\d{1,2})(?:st|nd|rd|th)?\b/gi, (match, monthName, dayText) => {
      const month = MONTH_INDEX[monthName.toLowerCase()];
      const day = parseInt(dayText, 10);
      if (month === undefined || !day) return match;
      let year = fromKey(today).getFullYear();
      let d = new Date(year, month, day, 12);
      if (d.getMonth() !== month || d.getDate() !== day) return match;
      if (toKey(d) < today) d = new Date(year + 1, month, day, 12);
      setDate(toKey(d));
      return ' ';
    });

    // weekdays, with optional next / this
    text = text.replace(/\b(next\s+|this\s+)?(sunday|sun|monday|mon|tuesday|tues|tue|wednesday|weds|wed|thursday|thurs|thur|thu|friday|fri|saturday|sat)\b/gi, (match, prefix, name) => {
      const target = WEEKDAY_INDEX[name.toLowerCase()];
      const current = fromKey(today).getDay();
      let diff = (target - current + 7) % 7;
      if (diff === 0 && prefix && /next/i.test(prefix)) diff = 7;
      setDate(addDays(today, diff));
      return ' ';
    });

    // today / tonight / tomorrow
    text = text.replace(/\b(today|tonight)\b/gi, () => {
      setDate(today);
      return ' ';
    });
    text = text.replace(/\b(tomorrow|tmrw)\b/gi, () => {
      setDate(addDays(today, 1));
      return ' ';
    });

    let title = text
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/^[,;:\-–—]+\s*/, '')
      .replace(/\s*[,;:\-–—]+$/, '')
      .trim();
    if (title) title = title.charAt(0).toUpperCase() + title.slice(1);

    return { title, dueDate, priority, listId, tokens, raw: String(raw || '').trim() };
  }

  /* ───────────── Element references ───────────── */
  const els = {
    sidebar: $('#sidebar'),
    sidebarClose: $('#sidebar-close'),
    sidebarLists: $('#sidebar-lists'),
    menuBtn: $('#menu-btn'),
    mobileBrand: $('#mobile-brand'),
    scrim: $('#scrim'),
    topbarDateText: $('#topbar-date-text'),
    topbarGreeting: $('#topbar-greeting'),
    searchBox: $('#search-box'),
    searchInput: $('#search-input'),
    searchClear: $('#search-clear'),
    topbarHelp: $('#topbar-help'),
    shortcutsLink: $('#shortcuts-link'),
    addListBtn: $('#add-list-btn'),
    mobileEyebrow: $('#mobile-eyebrow'),
    viewTitle: $('#view-title'),
    editListBtn: $('#edit-list-btn'),
    viewSubtitle: $('#view-subtitle'),
    pulseStreakText: $('#pulse-streak-text'),
    pulseCount: $('#pulse-count'),
    pulseBar: $('#pulse-bar'),
    pulseFill: $('#pulse-fill'),
    composer: $('#composer'),
    taskInput: $('#task-input'),
    addTaskBtn: $('#add-task-btn'),
    composerDate: $('#composer-date'),
    composerPriority: $('#composer-priority'),
    composerList: $('#composer-list'),
    parseHint: $('#parse-hint'),
    taskArea: $('#task-area'),
    ringFill: $('#ring-fill'),
    ringPct: $('#ring-pct'),
    ringLabel: $('#ring-label'),
    ringCaption: $('#ring-caption'),
    railFocusChip: $('#rail-focus-chip'),
    streakBadge: $('#streak-badge'),
    streakTitle: $('#streak-title'),
    streakSub: $('#streak-sub'),
    weekTotal: $('#week-total'),
    weekTrend: $('#week-trend'),
    weekChart: $('#week-chart'),
    upNextList: $('#up-next-list'),
    taskDialog: $('#task-dialog'),
    taskForm: $('#task-form'),
    taskDialogTitle: $('#task-dialog-title'),
    taskTitleInput: $('#task-title-input'),
    taskNotesInput: $('#task-notes-input'),
    taskListSelect: $('#task-list-select'),
    taskListDot: $('#task-list-dot'),
    taskDueInput: $('#task-due-input'),
    taskPrioritySelect: $('#task-priority-select'),
    dialogSubtasks: $('#dialog-subtasks'),
    subtaskInput: $('#subtask-input'),
    subtaskAddBtn: $('#subtask-add-btn'),
    taskFormError: $('#task-form-error'),
    taskDeleteBtn: $('#task-delete-btn'),
    listDialog: $('#list-dialog'),
    listForm: $('#list-form'),
    listDialogTitle: $('#list-dialog-title'),
    listNameInput: $('#list-name-input'),
    colorSwatches: $('#color-swatches'),
    listDeleteHint: $('#list-delete-hint'),
    listFormError: $('#list-form-error'),
    listDeleteBtn: $('#list-delete-btn'),
    listSaveBtn: $('#list-save-btn'),
    shortcutsDialog: $('#shortcuts-dialog'),
    resetDemoBtn: $('#reset-demo-btn'),
    toastRegion: $('#toast-region'),
    confettiCanvas: $('#confetti-canvas'),
  };

  /* ───────────── Derived data ───────────── */
  function completedSort(a, b) {
    return (new Date(b.completedAt || 0) - new Date(a.completedAt || 0)) || (b.order - a.order);
  }

  function sortOpen(tasks) {
    const today = todayKey();
    const prio = (t) => PRIORITY_RANK[t.priority] ?? 3;
    const due = (t) => t.dueDate || '9999-12-31';
    const copy = tasks.slice();
    if (state.sort === 'due') {
      copy.sort((a, b) => due(a).localeCompare(due(b)) || prio(a) - prio(b) || a.order - b.order);
    } else if (state.sort === 'priority') {
      copy.sort((a, b) => prio(a) - prio(b) || due(a).localeCompare(due(b)) || a.order - b.order);
    } else if (state.sort === 'newest') {
      copy.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else {
      const bucket = (t) => (!t.dueDate ? 3 : t.dueDate < today ? 0 : t.dueDate === today ? 1 : 2);
      copy.sort((a, b) => bucket(a) - bucket(b) || prio(a) - prio(b) || due(a).localeCompare(due(b)) || a.order - b.order);
    }
    return copy;
  }

  function computePulse() {
    const today = todayKey();
    const openDue = state.tasks.filter((t) => !t.completed && t.dueDate && t.dueDate <= today).length;
    const doneToday = state.tasks.filter((t) => t.completed && t.completedAt && toKey(new Date(t.completedAt)) === today).length;
    const total = openDue + doneToday;
    return { today, openDue, doneToday, total, pct: total ? Math.round((doneToday / total) * 100) : 0 };
  }

  function completionCounts() {
    const counts = {};
    state.tasks.forEach((t) => {
      if (t.completed && t.completedAt) {
        const key = toKey(new Date(t.completedAt));
        counts[key] = (counts[key] || 0) + 1;
      }
    });
    return counts;
  }

  function computeStreak(counts) {
    const today = todayKey();
    let cursor = counts[today] ? today : addDays(today, -1);
    let streak = 0;
    while (counts[cursor] > 0) {
      streak += 1;
      cursor = addDays(cursor, -1);
    }
    return { streak, doneToday: counts[today] || 0 };
  }

  function computeWeekly(counts) {
    const today = todayKey();
    const days = [];
    for (let offset = -6; offset <= 0; offset += 1) {
      const key = addDays(today, offset);
      days.push({
        key,
        count: counts[key] || 0,
        label: fmtDate(fromKey(key), { weekday: 'narrow' }),
        long: fmtDate(fromKey(key), { weekday: 'long', month: 'short', day: 'numeric' }),
        isToday: offset === 0,
      });
    }
    const total = days.reduce((sum, day) => sum + day.count, 0);
    let previous = 0;
    for (let offset = -13; offset <= -7; offset += 1) previous += counts[addDays(today, offset)] || 0;
    return { days, total, diff: total - previous };
  }

  function plural(n, one, many) {
    return n === 1 ? one : many;
  }

  function getSearchMatches() {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return state.tasks.filter((t) => {
      if (t.title.toLowerCase().includes(q)) return true;
      if (t.notes.toLowerCase().includes(q)) return true;
      if (t.subtasks.some((s) => s.title.toLowerCase().includes(q))) return true;
      const list = getList(t.listId);
      return !!(list && list.name.toLowerCase().includes(q));
    });
  }

  /* ───────────── Sidebar & top bar ───────────── */
  function renderSidebar() {
    const today = todayKey();
    const activeSearch = !!searchQuery.trim();
    const listMode = state.view.type === 'list';
    const openAll = state.tasks.filter((t) => !t.completed).length;
    const dueCounts = {
      today: state.tasks.filter((t) => !t.completed && t.dueDate && t.dueDate <= today).length,
      upcoming: state.tasks.filter((t) => !t.completed && t.dueDate && t.dueDate > today).length,
      all: openAll,
      completed: state.tasks.filter((t) => t.completed).length,
    };

    $$('.nav-item', els.sidebar).forEach((btn) => {
      const key = btn.dataset.nav;
      const active = !activeSearch && state.view.type === 'smart' && state.view.id === key;
      btn.classList.toggle('active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
      const badge = $('.count', btn);
      if (badge) {
        badge.textContent = String(dueCounts[key] ?? 0);
        badge.classList.toggle('is-zero', !dueCounts[key]);
      }
    });

    els.sidebarLists.innerHTML = state.lists.map((list) => {
      const open = state.tasks.filter((t) => !t.completed && t.listId === list.id).length;
      const active = !activeSearch && listMode && state.view.id === list.id;
      return `
        <div class="list-row${active ? ' active' : ''}">
          <button type="button" class="list-link" data-list-id="${esc(list.id)}" ${active ? 'aria-current="page"' : ''} aria-label="${esc(list.name)}, ${open} open ${plural(open, 'task', 'tasks')}">
            <span class="list-dot" style="background:${list.color}"></span>
            <span class="list-name">${esc(list.name)}</span>
            <span class="count${open ? '' : ' is-zero'}">${open}</span>
          </button>
          <button type="button" class="list-edit" data-action="edit-list" data-list-id="${esc(list.id)}" aria-label="Edit list ${esc(list.name)}" title="Edit list">
            ${icon('pencil')}
          </button>
        </div>`;
    }).join('');
  }

  function renderTopbarDate() {
    const now = new Date();
    const greeting = greetingFor(now);
    els.topbarDateText.textContent = fmtLongDate(now);
    els.topbarGreeting.textContent = greeting;
    if (els.mobileEyebrow) els.mobileEyebrow.textContent = `${fmtDate(now, { weekday: 'long', month: 'long', day: 'numeric' })} · ${greeting}`;
  }

  /* ───────────── Hero ───────────── */
  function getHeroInfo() {
    const today = todayKey();
    const query = searchQuery.trim();
    const allOpen = state.tasks.filter((t) => !t.completed);
    const allDone = state.tasks.filter((t) => t.completed);

    if (query) {
      const matches = getSearchMatches();
      return {
        title: 'Search',
        color: 'var(--coral)',
        sub: matches.length
          ? `${matches.length} ${plural(matches.length, 'match', 'matches')} for “${query}” across your tasks, notes, and lists.`
          : `No matches for “${query}”. Try a shorter word, or clear the search to get back to your day.`,
      };
    }

    if (state.view.type === 'list') {
      const list = getList(state.view.id) || state.lists[0];
      const open = state.tasks.filter((t) => !t.completed && t.listId === list.id).length;
      const done = state.tasks.filter((t) => t.completed && t.listId === list.id).length;
      let sub;
      if (open === 0 && done === 0) sub = 'A blank list, ready when you are.';
      else if (open === 0) sub = `All clear here — ${done} ${plural(done, 'task', 'tasks')} wrapped up.`;
      else sub = `${open} open ${plural(open, 'task', 'tasks')} in this list${done ? ` · ${done} done` : ''}.`;
      return { title: list.name, color: list.color, sub };
    }

    switch (state.view.id) {
      case 'upcoming': {
        const n = allOpen.filter((t) => t.dueDate && t.dueDate > today).length;
        return {
          title: 'Upcoming',
          color: 'var(--coral)',
          sub: n
            ? `${n} ${plural(n, 'task', 'tasks')} on the horizon. A little planning now makes for a softer week.`
            : 'Nothing on the horizon yet. Future you says thanks.',
        };
      }
      case 'all': {
        return {
          title: 'All tasks',
          color: 'var(--coral)',
          sub: allOpen.length
            ? `${allOpen.length} open ${plural(allOpen.length, 'task', 'tasks')} across ${state.lists.length} ${plural(state.lists.length, 'list', 'lists')} — all in one calm place.`
            : 'Everything is tidy — no open tasks anywhere.',
        };
      }
      case 'completed': {
        return {
          title: 'Completed',
          color: 'var(--moss)',
          sub: allDone.length
            ? `${allDone.length} ${plural(allDone.length, 'task', 'tasks')} tucked away. Look how far you’ve come.`
            : 'Finished tasks will collect here, like small proof of progress.',
        };
      }
      case 'today':
      default: {
        const pulse = computePulse();
        let sub;
        if (pulse.openDue > 0) sub = `${pulse.openDue} ${plural(pulse.openDue, 'task', 'tasks')} left on today’s plate — start with the one that matters.`;
        else if (pulse.doneToday > 0) sub = 'Everything on today’s list is tucked away. Make room for a little rest.';
        else sub = 'A fresh page for today. What would make it feel good?';
        return { title: 'Today', color: 'var(--coral)', sub };
      }
    }
  }

  function renderHero() {
    const info = getHeroInfo();
    els.viewTitle.innerHTML = `${esc(info.title)}<span class="hero-dot" style="color:${info.color}">.</span>`;
    els.viewSubtitle.textContent = info.sub;
    const showEdit = state.view.type === 'list' && !searchQuery.trim();
    els.editListBtn.hidden = !showEdit;
    if (showEdit) {
      const list = getList(state.view.id);
      if (list) els.editListBtn.setAttribute('aria-label', `Edit list ${list.name}`);
    }
    document.title = `${info.title}${info.title === 'Search' ? '' : ' · Morrow'}`;
  }

  /* ───────────── Composer helpers ───────────── */
  const BASE_PLACEHOLDER = 'Add a task… try “Book dentist tomorrow !high #personal”';

  function fillComposerDates() {
    const today = todayKey();
    const options = ['<option value="">No date</option>'];
    for (let offset = 0; offset <= 21; offset += 1) {
      const key = addDays(today, offset);
      let label;
      if (offset === 0) label = `Today · ${monthDay(key)}`;
      else if (offset === 1) label = `Tomorrow · ${monthDay(key)}`;
      else label = `${weekdayShort(key)} · ${monthDay(key)}`;
      options.push(`<option value="${key}">${esc(label)}</option>`);
    }
    els.composerDate.innerHTML = options.join('');
  }

  function fillComposerLists(preferredId = null) {
    const current = preferredId || els.composerList.value;
    els.composerList.innerHTML = state.lists.map((list) => `<option value="${esc(list.id)}">${esc(list.name)}</option>`).join('');
    if (current && getList(current)) els.composerList.value = current;
    else if (state.lists[0]) els.composerList.value = state.lists[0].id;
  }

  function initComposerForView(force = false) {
    const key = viewKey();
    if (!force && key === lastComposerViewKey) return;
    lastComposerViewKey = key;
    const today = todayKey();
    els.composerDate.value = state.view.type === 'smart' && state.view.id === 'today' ? today : '';
    if (state.view.type === 'list' && getList(state.view.id)) {
      els.composerList.value = state.view.id;
    } else if (!getList(els.composerList.value)) {
      els.composerList.value = state.lists[0] ? state.lists[0].id : '';
    }
    els.composerPriority.value = 'none';
    updateParseHint();
  }

  function updateParseHint() {
    const parsed = parseQuickAdd(els.taskInput.value);
    if (!parsed.tokens.length) {
      els.parseHint.hidden = true;
      els.parseHint.innerHTML = '';
      return;
    }
    const bits = parsed.tokens.map((token) => {
      if (token.type === 'list') {
        return `<span style="display:inline-flex;align-items:center;gap:5px"><span style="width:6px;height:6px;border-radius:50%;background:${token.color};display:inline-block"></span>${esc(token.label)}</span>`;
      }
      return esc(token.label);
    });
    els.parseHint.innerHTML = `${icon('sparkle')}<span>${bits.join(' · ')}</span>`;
    els.parseHint.hidden = false;
  }

  function updatePlaceholder() {
    const narrow = window.matchMedia('(max-width: 640px)').matches;
    els.taskInput.placeholder = narrow ? 'Add a task…' : BASE_PLACEHOLDER;
  }

  /* ───────────── Task rendering ───────────── */
  function highlightText(text, query) {
    if (!query) return esc(text);
    const lower = text.toLowerCase();
    const q = query.toLowerCase();
    let out = '';
    let cursor = 0;
    let index = lower.indexOf(q, cursor);
    if (index === -1) return esc(text);
    while (index !== -1) {
      out += esc(text.slice(cursor, index));
      out += `<mark>${esc(text.slice(index, index + q.length))}</mark>`;
      cursor = index + q.length;
      index = lower.indexOf(q, cursor);
    }
    return out + esc(text.slice(cursor));
  }

  function taskCard(task, opts = {}) {
    const today = todayKey();
    const list = getListForTask(task);
    const query = searchQuery.trim();
    const titleHtml = query ? highlightText(task.title, query) : esc(task.title);
    const meta = [];

    if (!opts.hideList) {
      meta.push(`<span class="meta-list"><span class="meta-dot" style="background:${list.color}"></span>${esc(list.name)}</span>`);
    }
    if (!task.completed && task.dueDate && !opts.hideDue) {
      const isOverdue = task.dueDate < today;
      const isToday = task.dueDate === today;
      meta.push(`<span class="meta-pill${isOverdue ? ' is-overdue' : isToday ? ' is-today' : ''}">${icon('calendar')}${esc(dueLabel(task.dueDate, today))}</span>`);
    }
    if (task.priority !== 'none') {
      meta.push(`<span class="meta-pill is-${task.priority}">${icon('flag')}${PRIORITY_LABEL[task.priority]}</span>`);
    }
    if (task.subtasks.length) {
      const doneSteps = task.subtasks.filter((s) => s.done).length;
      meta.push(`<span class="meta-note">${icon('checklist')}${doneSteps}/${task.subtasks.length} steps</span>`);
    }
    if (task.notes.trim()) {
      meta.push(`<span class="meta-note" role="img" aria-label="Has notes" title="${esc(task.notes.trim())}">${icon('note')}</span>`);
    }

    const classes = ['task-card'];
    if (task.completed) classes.push('is-done');
    if (task.id === newTaskId) classes.push('task-card--enter');
    if (task.id === justToggledId) classes.push('task-card--settle');

    return `
      <article class="${classes.join(' ')}" data-id="${esc(task.id)}" data-priority="${task.priority}">
        <button type="button" class="task-check" role="checkbox" aria-checked="${task.completed}" aria-label="${task.completed ? 'Mark as not done' : 'Mark as done'}: ${esc(task.title)}" data-action="toggle" data-id="${esc(task.id)}">
          ${icon('check')}
        </button>
        <button type="button" class="task-body" data-action="edit" data-id="${esc(task.id)}" aria-label="Edit task: ${esc(task.title)}">
          <span class="task-title">${titleHtml}</span>
          ${meta.length ? `<span class="task-meta">${meta.join('')}</span>` : ''}
        </button>
        <div class="task-actions">
          <button type="button" class="icon-btn task-edit" data-action="edit" data-id="${esc(task.id)}" aria-label="Edit ${esc(task.title)}" title="Edit task">${icon('pencil')}</button>
          <button type="button" class="icon-btn task-delete" data-action="delete" data-id="${esc(task.id)}" aria-label="Delete ${esc(task.title)}" title="Delete task">${icon('trash')}</button>
        </div>
      </article>`;
  }

  function getListForTask(task) {
    return getList(task.listId) || state.lists[0];
  }

  function emptyArt(kind = 'fresh') {
    if (kind === 'search') {
      return `
        <svg class="empty-art" viewBox="0 0 180 120" fill="none" aria-hidden="true">
          <ellipse cx="90" cy="106" rx="60" ry="7" fill="#E2D9C9" opacity=".8"/>
          <circle cx="42" cy="26" r="11" fill="#F4C269"/>
          <rect x="50" y="36" width="64" height="58" rx="12" fill="#FBF6ED" stroke="#D8CEBD" stroke-width="2" transform="rotate(-5 82 65)"/>
          <rect x="64" y="54" width="34" height="5" rx="2.5" fill="#D9CEBC"/>
          <rect x="65" y="66" width="26" height="5" rx="2.5" fill="#E7DFD1"/>
          <circle cx="110" cy="68" r="22" fill="#FFFDF8" stroke="#1F2D26" stroke-width="4"/>
          <path d="M99 68h22" stroke="#E56847" stroke-width="4" stroke-linecap="round"/>
          <path d="m126 84 18 18" stroke="#1F2D26" stroke-width="6" stroke-linecap="round"/>
        </svg>`;
    }
    if (kind === 'clear') {
      return `
        <svg class="empty-art" viewBox="0 0 180 120" fill="none" aria-hidden="true">
          <circle cx="122" cy="36" r="21" fill="#F4C269"/>
          <path d="M122 5v7M151 11l-5 6M163 36h-8M93 11l5 6" stroke="#EDB35A" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M16 97c24-30 48-34 73-13 21-14 47-9 75 13" fill="#DCE9D8"/>
          <path d="M31 98c20-16 37-15 52-1" stroke="#B7CFB9" stroke-width="3" stroke-linecap="round"/>
          <ellipse cx="90" cy="108" rx="64" ry="6" fill="#DCD3C3" opacity=".65"/>
          <rect x="72" y="58" width="58" height="44" rx="12" fill="#FFFDF8" stroke="#D8CEBD" stroke-width="2"/>
          <path d="m87 80 9 9 19-20" stroke="#3F7558" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M35 76c4-6 10-7 15-4" stroke="#A9C3AF" stroke-width="3" stroke-linecap="round"/>
          <circle cx="33" cy="78" r="4" fill="#E56847"/>
        </svg>`;
    }
    return `
      <svg class="empty-art" viewBox="0 0 180 120" fill="none" aria-hidden="true">
        <ellipse cx="90" cy="105" rx="58" ry="7" fill="#E2D9C9"/>
        <circle cx="122" cy="34" r="17" fill="#F4C269"/>
        <path d="M122 9v6M145 16l-4 4M112 12l3 5" stroke="#EDB35A" stroke-width="3.4" stroke-linecap="round"/>
        <rect x="48" y="28" width="78" height="70" rx="13" fill="#FFFDF8" stroke="#D8CEBD" stroke-width="2"/>
        <rect x="62" y="46" width="32" height="6" rx="3" fill="#D9CEBC"/>
        <rect x="62" y="60" width="50" height="6" rx="3" fill="#E7DFD1"/>
        <rect x="62" y="74" width="38" height="6" rx="3" fill="#E7DFD1"/>
        <path d="M32 90c6-11 15-13 23-8" stroke="#A9C3AF" stroke-width="3" stroke-linecap="round"/>
        <circle cx="31" cy="88" r="4.5" fill="#E56847"/>
      </svg>`;
  }

  function emptyState({ kind = 'fresh', title, text, button = null }) {
    return `
      <div class="empty">
        ${emptyArt(kind)}
        <h3>${esc(title)}</h3>
        <p>${esc(text)}</p>
        ${button ? `<button type="button" class="btn btn-primary btn-sm" data-action="${button.action}">${esc(button.label)}${icon('arrow-right')}</button>` : ''}
      </div>`;
  }

  function openSection({ title, tasks, tone = '', sub = '', hideList = false, hideDue = false }) {
    if (!tasks.length) return '';
    return `
      <section class="task-section">
        <div class="section-head">
          <h2 class="section-title ${tone}">${esc(title)}${sub ? `<span class="date-sub">${esc(sub)}</span>` : ''}<span class="count-badge">${tasks.length}</span></h2>
        </div>
        <div class="task-list">${tasks.map((task) => taskCard(task, { hideList, hideDue })).join('')}</div>
      </section>`;
  }

  function doneSection({ storageKey, title, tasks, hideList = false, clearScope = null, canClear = true }) {
    if (!tasks.length) return '';
    const collapsed = !!state.collapsed[storageKey];
    const clearButton = canClear && clearScope
      ? `<button type="button" class="section-clear" data-action="clear-done" data-scope="${clearScope}" title="Delete completed tasks" aria-label="Clear ${esc(title)}">${icon('trash')}<span>Clear</span></button>`
      : '';
    return `
      <section class="task-section done-section">
        <div class="section-head">
          <button type="button" class="section-toggle" data-action="toggle-section" data-section-key="${storageKey}" aria-expanded="${!collapsed}">
            ${icon('chevron-right', `chev${collapsed ? '' : ' is-open'}`)}
            <span class="section-title">${esc(title)}<span class="count-badge">${tasks.length}</span></span>
          </button>
          ${clearButton}
        </div>
        ${collapsed ? '' : `<div class="task-list" id="done-list-${storageKey}">${tasks.map((task) => taskCard(task, { hideList, hideDue: true })).join('')}</div>`}
      </section>`;
  }

  function sortMarkup() {
    return `
      <label class="sort-control">
        <span>Sort</span>
        <select id="sort-select" aria-label="Sort tasks">
          ${SORT_OPTIONS.map(([value, label]) => `<option value="${value}" ${state.sort === value ? 'selected' : ''}>${label}</option>`).join('')}
        </select>
      </label>`;
  }

  function renderTasks() {
    const today = todayKey();
    const view = state.view;
    const query = searchQuery.trim();
    const sortTool = sortMarkup();
    let label = '';
    let tools = '';
    let body = '';

    if (query) {
      const matches = getSearchMatches();
      const open = sortOpen(matches.filter((t) => !t.completed));
      const done = matches.filter((t) => t.completed).sort(completedSort);
      label = `<strong>${matches.length}</strong> ${plural(matches.length, 'result', 'results')} for “${esc(query)}”`;
      tools = open.length > 1 ? sortTool : '';
      if (!matches.length) {
        body = emptyState({
          kind: 'search',
          title: 'No matches found',
          text: `Nothing in your tasks, notes, or lists matches “${query}”. Try a shorter word, or clear the search to get back to your day.`,
          button: { label: 'Clear search', action: 'clear-search' },
        });
      } else {
        if (open.length) body += openSection({ title: 'Open', tasks: open });
        body += doneSection({ storageKey: 'search', title: 'Completed', tasks: done, canClear: false });
      }
    } else if (view.type === 'smart' && view.id === 'today') {
      const openAll = state.tasks.filter((t) => !t.completed && t.dueDate && t.dueDate <= today);
      const overdue = sortOpen(openAll.filter((t) => t.dueDate < today));
      const dueToday = sortOpen(openAll.filter((t) => t.dueDate === today));
      const doneToday = state.tasks
        .filter((t) => t.completed && t.completedAt && toKey(new Date(t.completedAt)) === today)
        .sort(completedSort);
      label = `<strong>${openAll.length}</strong> open`;
      tools = openAll.length ? sortTool : '';
      if (!openAll.length) {
        body += doneToday.length
          ? emptyState({
            kind: 'clear',
            title: 'All clear for today',
            text: 'Every task on today’s plate is tucked away. Take the win — and maybe a slow cup of something warm.',
          })
          : emptyState({
            kind: 'fresh',
            title: 'A fresh page',
            text: 'Nothing is due today. Add one small thing that would make the day feel good.',
            button: { label: 'Add a task', action: 'focus-composer' },
          });
      } else {
        if (overdue.length) body += openSection({ title: 'Overdue', tasks: overdue, tone: 'is-overdue' });
        if (dueToday.length) body += openSection({ title: 'Today', tasks: dueToday });
      }
      body += doneSection({ storageKey: 'today', title: 'Done today', tasks: doneToday, clearScope: 'today' });
    } else if (view.type === 'smart' && view.id === 'upcoming') {
      const upcoming = state.tasks.filter((t) => !t.completed && t.dueDate && t.dueDate > today);
      label = `<strong>${upcoming.length}</strong> upcoming`;
      tools = upcoming.length ? sortTool : '';
      if (!upcoming.length) {
        body = emptyState({
          kind: 'fresh',
          title: 'The horizon is clear',
          text: 'No upcoming tasks on the calendar. Add something with a date — even “someday” needs a little room.',
          button: { label: 'Add a task', action: 'focus-composer' },
        });
      } else {
        const groups = new Map();
        upcoming.forEach((t) => {
          if (!groups.has(t.dueDate)) groups.set(t.dueDate, []);
          groups.get(t.dueDate).push(t);
        });
        Array.from(groups.keys()).sort().forEach((date) => {
          const tasks = sortOpen(groups.get(date));
          const isTomorrow = date === addDays(today, 1);
          const title = isTomorrow ? 'Tomorrow' : weekdayLong(date);
          const sub = isTomorrow ? `${weekdayShort(date)} · ${monthDay(date)}` : monthDay(date);
          body += openSection({ title, sub, tasks, hideDue: true });
        });
      }
    } else if (view.type === 'smart' && view.id === 'all') {
      const open = sortOpen(state.tasks.filter((t) => !t.completed));
      const done = state.tasks.filter((t) => t.completed).sort(completedSort);
      label = `<strong>${open.length}</strong> open`;
      tools = open.length ? sortTool : '';
      if (!open.length) {
        body += done.length
          ? emptyState({
            kind: 'clear',
            title: 'Everything is wrapped up',
            text: 'No open tasks anywhere. Enjoy the rare pleasure of an empty list.',
          })
          : emptyState({
            kind: 'fresh',
            title: 'A blank canvas',
            text: 'No tasks yet. Add your first one and let’s make a gentle start.',
            button: { label: 'Add a task', action: 'focus-composer' },
          });
      } else {
        body += openSection({ title: 'Open', tasks: open });
      }
      body += doneSection({ storageKey: 'all', title: 'Completed', tasks: done, clearScope: 'all' });
    } else if (view.type === 'smart' && view.id === 'completed') {
      const done = state.tasks.filter((t) => t.completed).sort(completedSort);
      label = `<strong>${done.length}</strong> completed`;
      tools = done.length ? `<button type="button" class="clear-all-btn" data-action="clear-done" data-scope="all">${icon('trash')} Clear all</button>` : '';
      if (!done.length) {
        body = emptyState({
          kind: 'fresh',
          title: 'Nothing checked off yet',
          text: 'Finished tasks will gather here, a quiet record of things done. Tick one off and it will find its way.',
          button: { label: 'Go to Today', action: 'nav-today' },
        });
      } else {
        const groups = new Map();
        done.forEach((t) => {
          const key = t.completedAt ? toKey(new Date(t.completedAt)) : today;
          if (!groups.has(key)) groups.set(key, []);
          groups.get(key).push(t);
        });
        Array.from(groups.keys()).sort().reverse().forEach((date) => {
          let title;
          if (date === today) title = 'Today';
          else if (date === addDays(today, -1)) title = 'Yesterday';
          else title = weekdayLong(date);
          const sameYear = fromKey(date).getFullYear() === new Date().getFullYear();
          const sub = sameYear ? monthDay(date) : `${monthDay(date)}, ${fromKey(date).getFullYear()}`;
          body += openSection({ title, sub, tasks: groups.get(date), hideDue: true });
        });
      }
    } else if (view.type === 'list') {
      const list = getList(view.id) || state.lists[0];
      const open = sortOpen(state.tasks.filter((t) => !t.completed && t.listId === list.id));
      const done = state.tasks.filter((t) => t.completed && t.listId === list.id).sort(completedSort);
      label = `<strong>${open.length}</strong> open`;
      tools = open.length ? sortTool : '';
      if (!open.length) {
        body += done.length
          ? emptyState({
            kind: 'clear',
            title: `All clear in ${list.name}`,
            text: 'Every task in this list is done. Add another whenever inspiration strikes.',
            button: { label: 'Add a task', action: 'focus-composer' },
          })
          : emptyState({
            kind: 'fresh',
            title: 'A fresh list',
            text: 'Nothing here yet. Add a task below and give this list a little life.',
            button: { label: 'Add a task', action: 'focus-composer' },
          });
      } else {
        body += openSection({ title: 'Open', tasks: open, hideList: true });
      }
      body += doneSection({ storageKey: 'list', title: 'Completed', tasks: done, hideList: true, clearScope: 'list' });
    }

    els.taskArea.innerHTML = `
      <div class="task-toolbar">
        <span class="results-label">${label}</span>
        <div class="toolbar-right">${tools}</div>
      </div>
      ${body}`;
    newTaskId = null;
    justToggledId = null;
  }

  /* ───────────── Right rail + compact pulse ───────────── */
  const RING_CIRCUMFERENCE = 2 * Math.PI * 56;

  function renderUpNext() {
    const today = todayKey();
    const upcoming = state.tasks
      .filter((t) => !t.completed && t.dueDate && t.dueDate > today)
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate) || PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority] || a.order - b.order)
      .slice(0, 2);
    if (!upcoming.length) {
      els.upNextList.innerHTML = '<p class="next-empty">Nothing scheduled ahead yet. Enjoy the open road.</p>';
      return;
    }
    els.upNextList.innerHTML = upcoming.map((task) => {
      const date = fromKey(task.dueDate);
      const list = getListForTask(task);
      const month = fmtDate(date, { month: 'short' }).toUpperCase();
      return `
        <button type="button" class="next-item" data-action="edit" data-id="${esc(task.id)}" aria-label="Open task: ${esc(task.title)}">
          <span class="next-date"><span>${esc(month)}</span><strong>${date.getDate()}</strong></span>
          <span class="next-body">
            <span class="next-title">${esc(task.title)}</span>
            <span class="next-meta"><span class="meta-dot" style="background:${list.color}"></span>${esc(list.name)} · ${esc(dueLabel(task.dueDate, today))}</span>
          </span>
        </button>`;
    }).join('');
  }

  function renderRail() {
    const pulse = computePulse();
    const counts = completionCounts();
    const streak = computeStreak(counts);
    const week = computeWeekly(counts);

    els.ringFill.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - pulse.pct / 100));
    els.ringPct.textContent = pulse.total ? `${pulse.pct}%` : '—';
    els.ringLabel.textContent = pulse.total ? 'of daily pace' : 'a fresh page';
    els.railFocusChip.textContent = `${pulse.doneToday} / ${pulse.total}`;
    if (!pulse.total) els.ringCaption.textContent = 'Nothing scheduled for today yet.';
    else if (pulse.doneToday >= pulse.total) els.ringCaption.textContent = 'Everything done — a lovely place to pause.';
    else els.ringCaption.textContent = `${pulse.doneToday} of ${pulse.total} tasks done today.`;

    els.streakBadge.classList.toggle('is-lit', streak.streak > 0);
    els.streakTitle.textContent = streak.streak > 0 ? `${streak.streak}-day streak` : 'Start a streak';
    if (streak.streak > 0) {
      els.streakSub.textContent = streak.doneToday > 0
        ? `${streak.doneToday} ${plural(streak.doneToday, 'win', 'wins')} today — keep the spark alive`
        : 'One small win today keeps it glowing.';
    } else {
      els.streakSub.textContent = 'One small win lights the spark.';
    }

    els.weekTotal.textContent = `${week.total} ${plural(week.total, 'task', 'tasks')} wrapped up`;
    els.weekTrend.classList.remove('is-down', 'is-flat');
    if (week.diff > 0) {
      els.weekTrend.textContent = `+${week.diff} vs prior week`;
    } else if (week.diff < 0) {
      els.weekTrend.textContent = `${week.diff} vs prior week`;
      els.weekTrend.classList.add('is-down');
    } else {
      els.weekTrend.textContent = 'steady pace';
      els.weekTrend.classList.add('is-flat');
    }

    const max = Math.max(...week.days.map((d) => d.count), 1);
    els.weekChart.innerHTML = week.days.map((day) => {
      const height = day.count ? Math.max(10, Math.round((day.count / max) * 58)) : 4;
      return `
        <div class="bar-col${day.isToday ? ' is-today' : ''}${day.count ? '' : ' is-zero'}" title="${esc(day.long)}: ${day.count} ${plural(day.count, 'task', 'tasks')} completed">
          <div class="bar-track"><div class="bar" style="height:${height}px"></div></div>
          <span class="bar-label">${esc(day.label)}</span>
        </div>`;
    }).join('');
    els.weekChart.setAttribute('aria-label', `Tasks completed over the last seven days: ${week.days.map((d) => `${d.long} ${d.count}`).join(', ')}`);

    renderUpNext();
  }

  function renderPulse() {
    const pulse = computePulse();
    const streak = computeStreak(completionCounts());
    els.pulseStreakText.textContent = streak.streak > 0 ? `${streak.streak}-day streak` : 'Start a streak';
    if (!pulse.total) els.pulseCount.textContent = 'Nothing due today';
    else if (pulse.doneToday >= pulse.total) els.pulseCount.textContent = `All ${pulse.total} done today`;
    else els.pulseCount.textContent = `${pulse.doneToday} of ${pulse.total} done today`;
    els.pulseFill.style.width = `${pulse.pct}%`;
    els.pulseBar.setAttribute('aria-valuenow', String(pulse.pct));
  }

  function updateSearchUI() {
    const hasValue = els.searchInput.value.length > 0;
    els.searchBox.classList.toggle('has-value', hasValue);
    els.searchClear.hidden = !hasValue;
  }

  function renderAll() {
    renderTopbarDate();
    renderSidebar();
    renderHero();
    renderTasks();
    renderRail();
    renderPulse();
    updateSearchUI();
  }

  /* ───────────── Toast & confetti ───────────── */
  const cssEsc = (value) => (window.CSS && CSS.escape ? CSS.escape(String(value)) : String(value).replace(/["\\]/g, '\\$&'));

  function showToast(html, options = {}) {
    const { actionLabel = null, onAction = null, iconName = 'check', duration = 5200 } = options;
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    els.toastRegion.innerHTML = '';
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.innerHTML = `
      <span class="toast-icon">${icon(iconName)}</span>
      <span class="toast-msg">${html}</span>
      ${actionLabel ? `<button type="button" class="toast-action">${esc(actionLabel)}</button>` : ''}`;
    els.toastRegion.appendChild(toast);

    let dismissed = false;
    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      if (toastTimer) {
        clearTimeout(toastTimer);
        toastTimer = null;
      }
      toast.classList.add('is-leaving');
      window.setTimeout(() => {
        if (toast.parentNode === els.toastRegion) toast.remove();
      }, 210);
    };
    if (actionLabel) {
      const actionBtn = $('.toast-action', toast);
      if (actionBtn) {
        actionBtn.addEventListener('click', () => {
          dismiss();
          if (onAction) onAction();
        });
      }
    }
    toastTimer = window.setTimeout(dismiss, duration);
    return dismiss;
  }

  const confetti = {
    ctx: els.confettiCanvas ? els.confettiCanvas.getContext('2d') : null,
    particles: [],
    raf: null,
    colors: ['#E56847', '#F2C16B', '#3F7558', '#9DC0A8', '#F09A7C', '#FFF7E8', '#8B6FB0'],
  };

  function sizeConfetti() {
    if (!els.confettiCanvas || !confetti.ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    els.confettiCanvas.width = Math.floor(window.innerWidth * dpr);
    els.confettiCanvas.height = Math.floor(window.innerHeight * dpr);
    confetti.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function burstConfetti(x, y) {
    if (prefersReduced() || !confetti.ctx) return;
    if (confetti.raf === null) sizeConfetti();
    for (let i = 0; i < 28; i += 1) {
      const angle = (-Math.PI / 2) + (Math.random() - 0.5) * Math.PI * 1.25;
      const speed = 4 + Math.random() * 6.5;
      confetti.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 4.5 + Math.random() * 5,
        color: confetti.colors[i % confetti.colors.length],
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.32,
        life: 0,
        maxLife: 52 + Math.random() * 28,
        circle: Math.random() < 0.3,
      });
    }
    if (confetti.raf === null) confetti.raf = requestAnimationFrame(tickConfetti);
  }

  function tickConfetti() {
    const ctx = confetti.ctx;
    if (!ctx) {
      confetti.raf = null;
      return;
    }
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    confetti.particles = confetti.particles.filter((p) => p.life < p.maxLife && p.y < window.innerHeight + 40);
    confetti.particles.forEach((p) => {
      p.life += 1;
      p.vy += 0.27;
      p.vx *= 0.986;
      p.vy *= 0.992;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      const alpha = clamp(1 - Math.pow(p.life / p.maxLife, 3), 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.circle) {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
      }
      ctx.restore();
    });
    if (confetti.particles.length) {
      confetti.raf = requestAnimationFrame(tickConfetti);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      confetti.raf = null;
    }
  }

  /* ───────────── Navigation & sidebar ───────────── */
  function openSidebar() {
    els.sidebar.classList.add('open');
    els.scrim.classList.add('show');
    els.menuBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-open');
    window.setTimeout(() => {
      const target = $('.nav-item.active', els.sidebar) || $('.list-row.active .list-link', els.sidebar) || $('.nav-item', els.sidebar);
      if (target) target.focus({ preventScroll: true });
    }, 80);
  }

  function closeSidebar(returnFocus = true) {
    if (!els.sidebar.classList.contains('open')) return;
    els.sidebar.classList.remove('open');
    els.scrim.classList.remove('show');
    els.menuBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-open');
    if (returnFocus) els.menuBtn.focus({ preventScroll: true });
  }

  function navigate(view) {
    closeSidebar(false);
    state.view = normalizeView(view, state.lists);
    if (searchQuery) {
      searchQuery = '';
      els.searchInput.value = '';
    }
    initComposerForView();
    saveState();
    renderAll();
    window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
  }

  function handleSearchInput() {
    searchQuery = els.searchInput.value;
    updateSearchUI();
    renderSidebar();
    renderHero();
    renderTasks();
  }

  function clearSearch(focusInput = true) {
    searchQuery = '';
    els.searchInput.value = '';
    updateSearchUI();
    renderSidebar();
    renderHero();
    renderTasks();
    if (focusInput) els.searchInput.focus({ preventScroll: true });
  }

  /* ───────────── Adding tasks ───────────── */
  function shakeComposer() {
    els.composer.classList.remove('is-shaking');
    void els.composer.offsetWidth;
    els.composer.classList.add('is-shaking');
    window.setTimeout(() => els.composer.classList.remove('is-shaking'), 380);
  }

  function handleComposerSubmit(event) {
    event.preventDefault();
    const parsed = parseQuickAdd(els.taskInput.value);
    if (!parsed.title) {
      shakeComposer();
      showToast('Give your task a short name first.', { iconName: 'pencil', duration: 2800 });
      els.taskInput.focus({ preventScroll: true });
      return;
    }

    const manualDate = els.composerDate.value;
    const manualPriority = els.composerPriority.value;
    const manualList = els.composerList.value;
    const dueDate = parsed.dueDate || (manualDate || null);
    const priority = parsed.priority || (PRIORITIES.includes(manualPriority) ? manualPriority : 'none');
    let listId = parsed.listId || manualList;
    if (!getList(listId)) listId = state.lists[0].id;

    const minOrder = state.tasks.reduce((min, t) => Math.min(min, t.order), 0);
    const newTask = {
      id: uid('task'),
      title: parsed.title.slice(0, 160),
      notes: '',
      listId,
      dueDate,
      priority,
      completed: false,
      completedAt: null,
      createdAt: new Date().toISOString(),
      order: minOrder - 1,
      subtasks: [],
    };
    state.tasks.push(newTask);
    newTaskId = newTask.id;

    els.taskInput.value = '';

    // If the new task would be hidden by the current lens, reveal it.
    let forceComposerReset = false;
    if (state.view.type === 'smart' && state.view.id === 'completed') {
      state.view = { type: 'smart', id: 'all' };
      lastComposerViewKey = '';
      forceComposerReset = true;
    }
    if (searchQuery) {
      searchQuery = '';
      els.searchInput.value = '';
    }
    initComposerForView(true);
    if (forceComposerReset) lastComposerViewKey = viewKey();
    updateParseHint();

    saveState();
    renderAll();
    els.taskInput.focus({ preventScroll: true });
  }

  /* ───────────── Task actions ───────────── */
  function focusTaskCheck(id) {
    const checkbox = $(`.task-check[data-id="${cssEsc(id)}"]`, els.taskArea);
    if (checkbox) checkbox.focus({ preventScroll: true });
  }

  function shortTitleOf(title) {
    return title.length > 42 ? `${title.slice(0, 39).trimEnd()}…` : title;
  }

  function toggleTask(id, origin = null) {
    const task = getTask(id);
    if (!task) return;
    const wasCompleted = task.completed;
    const previousCompletedAt = task.completedAt;

    if (!wasCompleted) {
      task.completed = true;
      task.completedAt = new Date().toISOString();
    } else {
      task.completed = false;
      task.completedAt = null;
    }
    justToggledId = id;
    saveState();
    renderAll();

    if (!wasCompleted) {
      const x = origin && Number.isFinite(origin.x) ? origin.x : window.innerWidth / 2;
      const y = origin && Number.isFinite(origin.y) ? origin.y : window.innerHeight / 2;
      burstConfetti(x, y);
    }
    focusTaskCheck(id);

    const label = esc(shortTitleOf(task.title));
    if (!wasCompleted) {
      showToast(`<strong>${label}</strong> checked off.`, {
        actionLabel: 'Undo',
        iconName: 'sparkle',
        onAction: () => {
          const current = getTask(id);
          if (!current) return;
          current.completed = false;
          current.completedAt = null;
          saveState();
          renderAll();
        },
      });
    } else {
      showToast(`<strong>${label}</strong> moved back to open.`, {
        actionLabel: 'Undo',
        iconName: 'undo',
        onAction: () => {
          const current = getTask(id);
          if (!current || current.completed) return;
          current.completed = true;
          current.completedAt = previousCompletedAt || new Date().toISOString();
          saveState();
          renderAll();
        },
      });
    }
  }

  function deleteTask(id) {
    const index = state.tasks.findIndex((t) => t.id === id);
    if (index < 0) return;
    const [removed] = state.tasks.splice(index, 1);
    saveState();
    renderAll();

    showToast(`<strong>${esc(shortTitleOf(removed.title))}</strong> deleted.`, {
      actionLabel: 'Undo',
      iconName: 'trash',
      onAction: () => {
        if (getTask(removed.id)) return;
        state.tasks.splice(Math.min(index, state.tasks.length), 0, removed);
        saveState();
        renderAll();
        showToast('Task restored.', { iconName: 'check', duration: 2800 });
      },
    });
  }

  function clearCompleted(scope) {
    const today = todayKey();
    const listId = state.view.type === 'list' ? state.view.id : null;
    const shouldRemove = (task) => {
      if (!task.completed) return false;
      if (scope === 'today') return !!task.completedAt && toKey(new Date(task.completedAt)) === today;
      if (scope === 'list') return !!listId && task.listId === listId;
      return true;
    };
    const removed = [];
    state.tasks = state.tasks.filter((task, index) => {
      if (shouldRemove(task)) {
        removed.push({ task, index });
        return false;
      }
      return true;
    });
    if (!removed.length) return;
    saveState();
    renderAll();
    showToast(`Cleared ${removed.length} completed ${plural(removed.length, 'task', 'tasks')}.`, {
      actionLabel: 'Undo',
      iconName: 'trash',
      onAction: () => {
        removed
          .slice()
          .sort((a, b) => a.index - b.index)
          .forEach(({ task, index }) => {
            if (!getTask(task.id)) state.tasks.splice(Math.min(index, state.tasks.length), 0, task);
          });
        saveState();
        renderAll();
        showToast('Completed tasks restored.', { iconName: 'check', duration: 2800 });
      },
    });
  }

  function toggleSection(key) {
    if (!(key in state.collapsed)) return;
    state.collapsed[key] = !state.collapsed[key];
    saveState();
    renderTasks();
    const btn = $(`.section-toggle[data-section-key="${cssEsc(key)}"]`, els.taskArea);
    if (btn) btn.focus({ preventScroll: true });
  }

  /* ───────────── Task detail dialog ───────────── */
  function buildListOptions(select, selectedId) {
    select.innerHTML = state.lists
      .map((list) => `<option value="${esc(list.id)}">${esc(list.name)}</option>`)
      .join('');
    select.value = getList(selectedId) ? selectedId : state.lists[0].id;
  }

  function updateTaskListDot() {
    const list = getList(els.taskListSelect.value) || state.lists[0];
    els.taskListDot.style.background = list ? list.color : '#E56847';
  }

  function renderDraftSubtasks() {
    els.dialogSubtasks.innerHTML = draftSubtasks.map((step, index) => `
      <div class="subtask-row">
        <button type="button" class="subtask-check${step.done ? ' is-done' : ''}" role="checkbox" aria-checked="${step.done}" aria-label="Toggle step: ${esc(step.title)}" data-subtask-toggle="${index}">
          ${icon('check')}
        </button>
        <span class="subtask-text${step.done ? ' is-done' : ''}">${esc(step.title)}</span>
        <button type="button" class="icon-btn subtask-remove" data-subtask-remove="${index}" aria-label="Remove step: ${esc(step.title)}">
          ${icon('x')}
        </button>
      </div>`).join('');
  }

  function openTaskDialog(id) {
    const task = getTask(id);
    if (!task) return;
    editingTaskId = id;
    draftSubtasks = task.subtasks.map((step) => ({ ...step }));

    els.taskDialogTitle.textContent = 'Edit task';
    els.taskTitleInput.value = task.title;
    els.taskNotesInput.value = task.notes;
    buildListOptions(els.taskListSelect, task.listId);
    updateTaskListDot();
    els.taskDueInput.value = task.dueDate || '';
    els.taskPrioritySelect.value = task.priority;
    els.subtaskInput.value = '';
    els.taskFormError.hidden = true;
    els.taskTitleInput.classList.remove('is-invalid');
    renderDraftSubtasks();

    els.taskDialog.showModal();
    window.setTimeout(() => {
      els.taskTitleInput.focus();
      els.taskTitleInput.select();
    }, 40);
  }

  function addDraftSubtask() {
    const title = els.subtaskInput.value.trim();
    if (!title) {
      els.subtaskInput.focus();
      return;
    }
    draftSubtasks.push({ id: uid('step'), title: title.slice(0, 120), done: false });
    els.subtaskInput.value = '';
    renderDraftSubtasks();
    els.subtaskInput.focus();
  }

  function handleTaskSubmit(event) {
    event.preventDefault();
    const task = getTask(editingTaskId);
    if (!task) {
      els.taskDialog.close();
      return;
    }
    const title = els.taskTitleInput.value.trim();
    if (!title) {
      els.taskFormError.hidden = false;
      els.taskTitleInput.classList.add('is-invalid');
      els.taskTitleInput.focus();
      return;
    }
    const pendingStep = els.subtaskInput.value.trim();
    if (pendingStep) {
      draftSubtasks.push({ id: uid('step'), title: pendingStep.slice(0, 120), done: false });
      els.subtaskInput.value = '';
    }

    task.title = title.slice(0, 160);
    task.notes = els.taskNotesInput.value.trim().slice(0, 600);
    task.listId = getList(els.taskListSelect.value) ? els.taskListSelect.value : state.lists[0].id;
    task.dueDate = /^\d{4}-\d{2}-\d{2}$/.test(els.taskDueInput.value) ? els.taskDueInput.value : null;
    task.priority = PRIORITIES.includes(els.taskPrioritySelect.value) ? els.taskPrioritySelect.value : 'none';
    task.subtasks = draftSubtasks
      .filter((step) => step.title && step.title.trim())
      .map((step) => ({ id: step.id || uid('step'), title: step.title.trim().slice(0, 120), done: !!step.done }));

    editingTaskId = null;
    els.taskDialog.close();
    saveState();
    renderAll();
    showToast(`<strong>${esc(shortTitleOf(task.title))}</strong> updated.`, { iconName: 'check', duration: 3000 });
  }

  function handleTaskDialogDelete() {
    if (!editingTaskId) return;
    const id = editingTaskId;
    editingTaskId = null;
    els.taskDialog.close();
    deleteTask(id);
  }

  /* ───────────── List dialog ───────────── */
  function renderColorSwatches(selectedColor, palette = LIST_COLORS) {
    els.colorSwatches.innerHTML = palette.map((color) => `
      <label class="swatch" title="${esc(color)}">
        <input type="radio" name="list-color" value="${esc(color)}" aria-label="Colour ${esc(color)}" ${String(color).toLowerCase() === String(selectedColor).toLowerCase() ? 'checked' : ''}>
        <span class="swatch-ui" style="--swatch:${esc(color)}">${icon('check')}</span>
      </label>`).join('');
  }

  function resetListDeleteState() {
    listDeleteArmed = false;
    els.listDeleteBtn.classList.remove('is-armed');
    els.listDeleteBtn.innerHTML = `${icon('trash')}<span>Delete list</span>`;
    els.listDeleteHint.hidden = true;
    els.listDeleteHint.textContent = '';
  }

  function openListDialog(listId = null) {
    const list = listId ? getList(listId) : null;
    editingListId = list ? list.id : null;
    const palette = list && !LIST_COLORS.includes(list.color) ? [...LIST_COLORS, list.color] : LIST_COLORS;

    els.listDialogTitle.textContent = list ? 'Edit list' : 'New list';
    els.listNameInput.value = list ? list.name : '';
    els.listNameInput.classList.remove('is-invalid');
    els.listFormError.hidden = true;
    els.listSaveBtn.textContent = list ? 'Save changes' : 'Create list';
    els.listDeleteBtn.hidden = !list;
    els.listDeleteBtn.disabled = !!list && state.lists.length <= 1;
    els.listDeleteBtn.title = els.listDeleteBtn.disabled ? 'Keep at least one list' : '';
    resetListDeleteState();
    renderColorSwatches(list ? list.color : LIST_COLORS[state.lists.length % LIST_COLORS.length], palette);

    els.listDialog.showModal();
    window.setTimeout(() => {
      els.listNameInput.focus();
      els.listNameInput.select();
    }, 40);
  }

  function fillTaskListSelect() {
    const selected = getList(els.taskListSelect.value) ? els.taskListSelect.value : state.lists[0].id;
    els.taskListSelect.innerHTML = state.lists.map((l) => `<option value="${esc(l.id)}">${esc(l.name)}</option>`).join('');
    els.taskListSelect.value = selected;
    updateTaskListDot();
  }

  function performListDelete(listId) {
    const listIndex = state.lists.findIndex((l) => l.id === listId);
    if (listIndex < 0) return;
    const list = state.lists[listIndex];
    const fallback = state.lists.find((l) => l.id !== listId);
    if (!fallback) return;
    const movedIds = state.tasks.filter((t) => t.listId === listId).map((t) => t.id);

    state.tasks.forEach((task) => {
      if (task.listId === listId) task.listId = fallback.id;
    });
    state.lists.splice(listIndex, 1);

    let viewChanged = false;
    if (state.view.type === 'list' && state.view.id === listId) {
      state.view = { type: 'smart', id: 'today' };
      lastComposerViewKey = '';
      viewChanged = true;
    }
    if (editingListId === listId) {
      editingListId = null;
      els.listDialog.close();
    }

    fillComposerLists();
    if (viewChanged) initComposerForView();
    updateParseHint();
    saveState();
    renderAll();

    showToast(`List <strong>${esc(list.name)}</strong> deleted.`, {
      actionLabel: 'Undo',
      iconName: 'trash',
      onAction: () => {
        if (getList(list.id)) return;
        state.lists.splice(Math.min(listIndex, state.lists.length), 0, list);
        movedIds.forEach((id) => {
          const task = getTask(id);
          if (task && task.listId === fallback.id) task.listId = list.id;
        });
        fillComposerLists();
        updateParseHint();
        saveState();
        renderAll();
        showToast('List restored.', { iconName: 'check', duration: 2800 });
      },
    });
  }

  function handleListDelete() {
    if (!editingListId) return;
    const list = getList(editingListId);
    if (!list) return;
    if (state.lists.length <= 1) {
      els.listFormError.textContent = 'Keep at least one list so every task has a home.';
      els.listFormError.hidden = false;
      return;
    }
    if (!listDeleteArmed) {
      listDeleteArmed = true;
      const fallback = state.lists.find((l) => l.id !== list.id);
      els.listDeleteBtn.classList.add('is-armed');
      els.listDeleteBtn.innerHTML = `${icon('trash')}<span>Confirm delete</span>`;
      els.listDeleteHint.textContent = `Tasks in “${list.name}” will move to “${fallback.name}”.`;
      els.listDeleteHint.hidden = false;
      els.listFormError.hidden = true;
      return;
    }
    performListDelete(list.id);
  }

  function handleListSubmit(event) {
    event.preventDefault();
    const name = els.listNameInput.value.trim();
    const fail = (message) => {
      els.listFormError.textContent = message;
      els.listFormError.hidden = false;
      els.listNameInput.classList.add('is-invalid');
      els.listNameInput.focus();
    };
    if (!name) {
      fail('Give your list a name first.');
      return;
    }
    const duplicate = state.lists.some((l) => l.id !== editingListId && l.name.toLowerCase() === name.toLowerCase());
    if (duplicate) {
      fail('You already have a list with that name.');
      return;
    }
    const checked = $('input[name="list-color"]:checked', els.colorSwatches);
    const color = checked ? checked.value : LIST_COLORS[0];

    if (editingListId) {
      const list = getList(editingListId);
      if (!list) {
        els.listDialog.close();
        return;
      }
      list.name = name;
      list.color = color;
      editingListId = null;
      els.listDialog.close();
      fillComposerLists();
      updateParseHint();
      saveState();
      renderAll();
      showToast(`List <strong>${esc(name)}</strong> updated.`, { iconName: 'check', duration: 3000 });
      return;
    }

    const newList = { id: uid('list'), name, color };
    state.lists.push(newList);
    editingListId = null;
    els.listDialog.close();
    closeSidebar(false);
    fillComposerLists();
    state.view = { type: 'list', id: newList.id };
    if (searchQuery) {
      searchQuery = '';
      els.searchInput.value = '';
    }
    lastComposerViewKey = '';
    initComposerForView();
    saveState();
    renderAll();
    window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
    showToast(`List <strong>${esc(name)}</strong> created.`, { iconName: 'sparkle', duration: 3200 });
  }

  /* ───────────── Shortcuts dialog ───────────── */
  let resetArmed = false;
  function resetDemoButton() {
    resetArmed = false;
    els.resetDemoBtn.classList.remove('is-armed');
    els.resetDemoBtn.textContent = 'Restore sample data';
  }

  function openShortcuts() {
    resetDemoButton();
    if (!els.shortcutsDialog.open) els.shortcutsDialog.showModal();
  }

  function restoreSampleData() {
    if (!resetArmed) {
      resetArmed = true;
      els.resetDemoBtn.classList.add('is-armed');
      els.resetDemoBtn.textContent = 'Click again to confirm reset';
      return;
    }
    resetDemoButton();
    els.shortcutsDialog.close();
    state = seedState();
    searchQuery = '';
    els.searchInput.value = '';
    lastComposerViewKey = '';
    fillComposerDates();
    fillComposerLists();
    initComposerForView(true);
    saveState();
    renderAll();
    showToast('Sample data restored.', { iconName: 'sparkle', duration: 3200 });
  }

  function closeDialog(dialog) {
    if (dialog && dialog.open) dialog.close();
  }

  /* ───────────── Event wiring ───────────── */
  function handleActionElement(el, event) {
    const action = el.dataset.action;
    if (action === 'toggle') {
      const rect = el.getBoundingClientRect();
      toggleTask(el.dataset.id, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    } else if (action === 'edit') {
      openTaskDialog(el.dataset.id);
    } else if (action === 'delete') {
      deleteTask(el.dataset.id);
    } else if (action === 'edit-list') {
      openListDialog(el.dataset.listId);
    } else if (action === 'clear-done') {
      clearCompleted(el.dataset.scope);
    } else if (action === 'toggle-section') {
      toggleSection(el.dataset.sectionKey);
    } else if (action === 'clear-search') {
      clearSearch(true);
    } else if (action === 'focus-composer') {
      els.taskInput.focus({ preventScroll: true });
      els.taskInput.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'center' });
    } else if (action === 'nav-today') {
      navigate({ type: 'smart', id: 'today' });
    }
  }

  function bindEvents() {
    // One delegated click handler covers re-rendered tasks, lists, and the sidebar.
    document.addEventListener('click', (event) => {
      const closeBtn = event.target.closest('[data-close-dialog]');
      if (closeBtn) {
        closeDialog($(`#${cssEsc(closeBtn.dataset.closeDialog)}`));
        return;
      }
      const actionEl = event.target.closest('[data-action]');
      if (actionEl) {
        event.preventDefault();
        handleActionElement(actionEl, event);
        return;
      }
      const navBtn = event.target.closest('.nav-item[data-nav]');
      if (navBtn) {
        navigate({ type: 'smart', id: navBtn.dataset.nav });
        return;
      }
      const listLink = event.target.closest('.list-link[data-list-id]');
      if (listLink) {
        navigate({ type: 'list', id: listLink.dataset.listId });
      }
    });

    // Mobile drawer
    els.menuBtn.addEventListener('click', () => {
      if (els.sidebar.classList.contains('open')) closeSidebar();
      else openSidebar();
    });
    els.sidebarClose.addEventListener('click', () => closeSidebar());
    els.scrim.addEventListener('click', () => closeSidebar());
    els.mobileBrand.addEventListener('click', (event) => {
      event.preventDefault();
      navigate({ type: 'smart', id: 'today' });
    });

    // Sidebar add list + hero edit-list button
    els.addListBtn.addEventListener('click', () => openListDialog(null));
    els.editListBtn.addEventListener('click', () => {
      if (state.view.type === 'list') openListDialog(state.view.id);
    });
    els.shortcutsLink.addEventListener('click', () => {
      closeSidebar(false);
      openShortcuts();
    });
    els.topbarHelp.addEventListener('click', openShortcuts);

    // Search
    els.searchInput.addEventListener('input', handleSearchInput);
    els.searchClear.addEventListener('click', (event) => {
      event.preventDefault();
      clearSearch(true);
    });
    els.searchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        if (els.searchInput.value) clearSearch(true);
        else els.searchInput.blur();
      }
    });

    // Composer
    els.composer.addEventListener('submit', handleComposerSubmit);
    els.taskInput.addEventListener('input', updateParseHint);
    els.taskInput.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        els.taskInput.value = '';
        updateParseHint();
        els.taskInput.blur();
      }
    });
    els.composerDate.addEventListener('change', updateParseHint);
    els.composerPriority.addEventListener('change', updateParseHint);
    els.composerList.addEventListener('change', updateParseHint);

    // Sort
    document.addEventListener('change', (event) => {
      if (event.target && event.target.id === 'sort-select') {
        state.sort = event.target.value;
        saveState();
        renderTasks();
        const select = $('#sort-select');
        if (select) select.focus({ preventScroll: true });
      }
    });

    // Task dialog
    els.taskForm.addEventListener('submit', handleTaskSubmit);
    els.taskTitleInput.addEventListener('input', () => {
      els.taskFormError.hidden = true;
      els.taskTitleInput.classList.remove('is-invalid');
    });
    els.taskListSelect.addEventListener('change', updateTaskListDot);
    els.taskDeleteBtn.addEventListener('click', handleTaskDialogDelete);
    els.subtaskAddBtn.addEventListener('click', addDraftSubtask);
    els.subtaskInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        addDraftSubtask();
      }
    });
    els.dialogSubtasks.addEventListener('click', (event) => {
      const toggleBtn = event.target.closest('[data-subtask-toggle]');
      if (toggleBtn) {
        const index = Number(toggleBtn.dataset.subtaskToggle);
        if (draftSubtasks[index]) {
          draftSubtasks[index].done = !draftSubtasks[index].done;
          renderDraftSubtasks();
          const next = $(`[data-subtask-toggle="${index}"]`, els.dialogSubtasks);
          if (next) next.focus({ preventScroll: true });
        }
        return;
      }
      const removeBtn = event.target.closest('[data-subtask-remove]');
      if (removeBtn) {
        const index = Number(removeBtn.dataset.subtaskRemove);
        draftSubtasks.splice(index, 1);
        renderDraftSubtasks();
        els.subtaskInput.focus({ preventScroll: true });
      }
    });
    els.taskDialog.addEventListener('close', () => {
      editingTaskId = null;
      draftSubtasks = [];
      els.taskFormError.hidden = true;
      els.taskTitleInput.classList.remove('is-invalid');
      els.dialogSubtasks.innerHTML = '';
      els.subtaskInput.value = '';
    });

    // List dialog
    els.listForm.addEventListener('submit', handleListSubmit);
    els.listNameInput.addEventListener('input', () => {
      els.listFormError.hidden = true;
      els.listNameInput.classList.remove('is-invalid');
      if (listDeleteArmed) resetListDeleteState();
    });
    els.listDeleteBtn.addEventListener('click', handleListDelete);
    els.listDialog.addEventListener('close', () => {
      editingListId = null;
      listDeleteArmed = false;
      resetListDeleteState();
    });
    // Keep the task dialog's list picker fresh if lists change while the page is open.
    els.taskListSelect.addEventListener('focus', fillTaskListSelect);

    // Shortcuts dialog
    els.resetDemoBtn.addEventListener('click', restoreSampleData);
    els.shortcutsDialog.addEventListener('close', resetDemoButton);

    // Dialog backdrops
    $$('.modal').forEach((dialog) => {
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) closeDialog(dialog);
      });
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      const anyDialogOpen = !!$('dialog[open]');
      const target = event.target;
      const isTyping = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);

      if (event.key === 'Escape') {
        if (anyDialogOpen) return;
        if (els.sidebar.classList.contains('open')) {
          event.preventDefault();
          closeSidebar();
          return;
        }
        if (document.activeElement === els.searchInput && els.searchInput.value) {
          event.preventDefault();
          clearSearch(true);
          return;
        }
        if (document.activeElement === els.taskInput) els.taskInput.blur();
        return;
      }
      if (anyDialogOpen || isTyping) return;

      if (event.key === '?' || (event.key === '/' && event.shiftKey)) {
        event.preventDefault();
        openShortcuts();
        return;
      }
      if (event.key === '/') {
        event.preventDefault();
        els.searchInput.focus();
        els.searchInput.select();
        return;
      }
      const key = event.key.toLowerCase();
      if (key === 'n') {
        event.preventDefault();
        els.taskInput.focus({ preventScroll: true });
        els.taskInput.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'center' });
        return;
      }
      const navMap = { '1': 'today', '2': 'upcoming', '3': 'all', '4': 'completed' };
      if (navMap[event.key]) {
        event.preventDefault();
        navigate({ type: 'smart', id: navMap[event.key] });
      }
    });

    // Keep canvas and mobile drawer sane across resizes.
    window.addEventListener('resize', () => {
      updatePlaceholder();
      if (window.innerWidth > 1040 && els.sidebar.classList.contains('open')) closeSidebar(false);
      if (confetti.ctx && confetti.raf === null) sizeConfetti();
    });
  }

  function init() {
    sizeConfetti();
    fillComposerDates();
    fillComposerLists();
    initComposerForView(true);
    lastComposerViewKey = viewKey();
    updatePlaceholder();
    updateParseHint();
    bindEvents();
    renderAll();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

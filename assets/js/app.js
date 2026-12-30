/* ============================================================
   HassanTechno — Personal portfolio
   Static site: reads tasks from data/tasks.json
   Languages: fa (Persian) · ckb (Sorani Kurdish) · kmr (Kurmanji)
   ============================================================ */
(() => {
  'use strict';

  /* ---------- Config ---------- */
  const DATA_URL = 'data/tasks.json';
  const REPO_RAW = 'https://raw.githubusercontent.com/HassanTechno/WebSite-Project/main/data/tasks.json';

  const LANGS = ['fa', 'ckb', 'kmr'];
  const RTL = { fa: true, ckb: true, kmr: false };
  const STATUSES = ['done', 'progress', 'planned'];

  /* Digits & month names (deterministic — no reliance on browser ICU data for ckb/ku) */
  const DIGITS = {
    fa: ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'],
    ckb: ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩']
  };
  const MONTHS = {
    ckb: ['کانونی دووەم', 'شوبات', 'ئازار', 'نیسان', 'ئایار', 'حوزەیران', 'تەممووز', 'ئاب', 'ئەیلوول', 'تشرینی یەکەم', 'تشرینی دووەم', 'کانونی یەکەم'],
    kmr: ['Çile', 'Sibat', 'Adar', 'Nîsan', 'Gulan', 'Hezîran', 'Tîrmeh', 'Tebax', 'Îlon', 'Cotmeh', 'Mijdar', 'Kanûn']
  };

  /* ---------- UI strings ---------- */
  const I18N = {
    fa: {
      pageTitle: 'HassanTechno — کارها و پروژه‌ها',
      skip: 'رفتن به کارها',
      langAria: 'انتخاب زبان',
      themeAria: 'تغییر تم روشن یا تاریک',
      badge: 'همیشه در حال ساختن',
      ctaTasks: 'دیدن کارها',
      ctaTelegram: 'تلگرام',
      statTotal: 'مجموع کارها',
      statDone: 'انجام‌شده',
      statProgress: 'در حال انجام',
      tasksEyebrow: 'نمونه‌کارها',
      tasksTitle: 'کارها و پروژه‌ها',
      tasksSub: 'هر آنچه ساخته‌ام، در حال ساختنش هستم یا در راه است — یک‌جا و همیشه به‌روز.',
      filterAria: 'فیلتر وضعیت',
      filterAll: 'همه',
      status: { done: 'انجام‌شده', progress: 'در حال انجام', planned: 'برنامه‌ریزی‌شده' },
      visit: 'مشاهده',
      loading: 'در حال بارگذاری کارها…',
      errorTitle: 'بارگذاری کارها ممکن نشد',
      errorText: 'اتصال اینترنت را بررسی کنید و دوباره تلاش کنید.',
      retry: 'تلاش دوباره',
      empty: 'کاری برای نمایش نیست.',
      footerSocial: 'شبکه‌های اجتماعی',
      footerMade: 'ساخته‌شده با ♥ توسط HassanTechno',
      footerEdit: 'ویرایش کارها در گیت‌هاب',
      updated: 'آخرین به‌روزرسانی'
    },
    ckb: {
      pageTitle: 'HassanTechno — کار و پڕۆژەکان',
      skip: 'ڕۆشتن بۆ کارەکان',
      langAria: 'هەڵبژاردنی زمان',
      themeAria: 'گۆڕینی ڕەنگی ڕووکار',
      badge: 'هەمیشە لە دروستکردندا',
      ctaTasks: 'بینینی کارەکان',
      ctaTelegram: 'تێلێگرام',
      statTotal: 'کۆی کارەکان',
      statDone: 'تەواوبوو',
      statProgress: 'لە بەردەوامدایە',
      tasksEyebrow: 'نموونەی کارەکان',
      tasksTitle: 'کار و پڕۆژەکان',
      tasksSub: 'هەموو ئەوەی دروستم کردووە، لە دروستکردندامە یان لە ڕێگایە — لە یەک شوێن و هەمیشە نوێ.',
      filterAria: 'فلتەرکردنی دۆخ',
      filterAll: 'هەموو',
      status: { done: 'تەواوبوو', progress: 'لە بەردەوامدایە', planned: 'پلانی بۆ دانراوە' },
      visit: 'بینین',
      loading: 'بارکردنی کارەکان…',
      errorTitle: 'بارکردنی کارەکان سەرکەوتوو نەبوو',
      errorText: 'پەیوەندی ئینتەرنێت بپشکنە و دووبارە هەوڵ بدەرەوە.',
      retry: 'دووبارە هەوڵدانەوە',
      empty: 'هیچ کارێک بۆ پیشاندان نییە.',
      footerSocial: 'تۆڕە کۆمەڵایەتییەکان',
      footerMade: 'بە ♥ دروستکراوە لەلایەن HassanTechno',
      footerEdit: 'دەستکاری کارەکان لە GitHub',
      updated: 'دوایین نوێکردنەوە'
    },
    kmr: {
      pageTitle: 'HassanTechno — Kar û proje',
      skip: 'Here bo karan',
      langAria: 'Hilbijartina ziman',
      themeAria: 'Guhertina rûkarê',
      badge: 'Her tim li ser çêkirinê',
      ctaTasks: 'Karan bibîne',
      ctaTelegram: 'Telegram',
      statTotal: 'Hemû kar',
      statDone: 'Qediya',
      statProgress: 'Berdewam e',
      tasksEyebrow: 'Nimûneyên kar',
      tasksTitle: 'Kar û proje',
      tasksSub: 'Her tiştê ku min çêkiriye, didomînim an jî li rê ye — li cihekî û her tim nû.',
      filterAria: 'Filtreya rewşê',
      filterAll: 'Hemû',
      status: { done: 'Qediya', progress: 'Berdewam e', planned: 'Plankirî' },
      visit: 'Bibîne',
      loading: 'Kar têne barkirin…',
      errorTitle: 'Barkirina karan ne pêkan bû',
      errorText: 'Girêdana înternetê kontrol bike û dîsa biceribîne.',
      retry: 'Dîsa biceribîne',
      empty: 'Tu kar tune ku were nîşandan.',
      footerSocial: 'Tora civakî',
      footerMade: 'Bi ♥ hatiye çêkirin ji aliyê HassanTechno',
      footerEdit: 'Karan li GitHub biguherîne',
      updated: 'Nûvekirina dawî'
    }
  };

  /* ---------- Icon library (inline SVG) ---------- */
  const ICONS = {
    play: '<polygon points="7 4.5 20 12 7 19.5 7 4.5" fill="currentColor" stroke="none"/>',
    shield: '<path d="M12 3 4.5 6v5.2c0 4.6 3.1 8.1 7.5 9.8 4.4-1.7 7.5-5.2 7.5-9.8V6L12 3z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>',
    bot: '<rect x="4" y="8" width="16" height="12" rx="4"/><path d="M12 8V4.5"/><circle cx="12" cy="3.2" r="1" fill="currentColor" stroke="none"/><circle cx="9" cy="14" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="14" r="1.2" fill="currentColor" stroke="none"/><path d="M2 13v3M22 13v3"/>',
    music: '<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    gamepad: '<rect x="2" y="7" width="20" height="10" rx="5"/><path d="M7 10v4M5 12h4"/><circle cx="16" cy="11" r="1" fill="currentColor" stroke="none"/><circle cx="18.3" cy="13.3" r="1" fill="currentColor" stroke="none"/>',
    chat: '<path d="M21 11.5a8.2 8.2 0 0 1-8.2 8.2H4l2.2-3.4A8.2 8.2 0 1 1 21 11.5z"/><path d="M8.5 11.5h.01M12.3 11.5h.01M16.1 11.5h.01" stroke-width="2.4"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.1.1l2.3-2.3a5 5 0 0 0-7.1-7.1L11 4.9"/><path d="M14 11a5 5 0 0 0-7.1-.1l-2.3 2.3a5 5 0 0 0 7.1 7.1l1.3-1.3"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21V5.5z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/>',
    sparkles: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>',
    alert: '<path d="M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    arrowUp: '<path d="M7 17 17 7M8 7h9v9"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/>',
    telegram: '<path d="M21.5 4.3 2.9 11.4c-.8.3-.8 1.4 0 1.7l4.6 1.5 1.7 5c.2.7 1.1.9 1.6.4l2.5-2.4 4.6 3.4c.6.4 1.5.1 1.7-.6l3.3-15.1c.2-.9-.7-1.6-1.4-1.3z"/><path d="m8 14.5 10-7.5-7.2 8.3"/>',
    github: '<path fill="currentColor" stroke="none" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>',
    x: '<path d="M4.5 4.5 19.5 19.5M19.5 4.5 4.5 19.5"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 11v5M8 8v.01M12 16v-5M12 13.2c0-1.2.9-2.2 2-2.2s2 1 2 2.2V16"/>',
    youtube: '<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="m10 9.2 5 2.8-5 2.8V9.2z" fill="currentColor" stroke="none"/>'
  };

  /* ---------- Accent colors per task icon (a1 → a2 gradient) ---------- */
  const ACCENTS = {
    play: ['#8b5cf6', '#22d3ee'],
    shield: ['#38bdf8', '#6366f1'],
    bot: ['#34d399', '#0ea5e9'],
    music: ['#fb7185', '#f59e0b'],
    gamepad: ['#f472b6', '#8b5cf6'],
    chat: ['#34d399', '#22d3ee'],
    link: ['#22d3ee', '#3b82f6'],
    book: ['#fbbf24', '#fb7185'],
    sparkles: ['#8b5cf6', '#22d3ee'],
    default: ['#8b5cf6', '#22d3ee']
  };

  /* ---------- Helpers ---------- */
  const $ = (sel) => document.querySelector(sel);
  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const safeUrl = (url) => (typeof url === 'string' && /^https?:\/\//i.test(url.trim()) ? url.trim() : '');
  const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ICONS.sparkles}</svg>`;

  /* ---------- State ---------- */
  const state = {
    lang: 'fa',
    theme: 'dark',
    data: null,
    counts: {},
    filter: 'all'
  };

  const t = (key) => {
    const dict = I18N[state.lang] || I18N.fa;
    return key.split('.').reduce((obj, part) => (obj == null ? undefined : obj[part]), dict) ?? key;
  };

  const pick = (value) => {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    if (typeof value !== 'object') return String(value);
    return value[state.lang] ?? value.fa ?? value.ckb ?? value.kmr ?? Object.values(value).find((v) => typeof v === 'string') ?? '';
  };

  const localDigits = (value) => {
    const map = DIGITS[state.lang];
    const str = String(value);
    return map ? str.replace(/\d/g, (d) => map[Number(d)]) : str;
  };

  const fmtNum = (n) => localDigits(n);

  const fmtDate = (iso) => {
    if (!iso) return '';
    const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso + 'T12:00:00' : iso);
    if (Number.isNaN(date.getTime())) return String(iso);

    if (state.lang === 'fa') {
      try {
        return new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' }).format(date);
      } catch (e) {
        return date.toISOString().slice(0, 10);
      }
    }

    const months = MONTHS[state.lang];
    if (months) {
      const day = localDigits(date.getDate());
      const year = localDigits(date.getFullYear());
      const month = months[date.getMonth()];
      return state.lang === 'ckb' ? `${day}ی ${month} ${year}` : `${day} ${month} ${year}`;
    }
    return date.toISOString().slice(0, 10);
  };

  /* ---------- Theme ---------- */
  function applyTheme(theme, persist) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = state.theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', state.theme === 'light' ? '#f5f4fb' : '#05060f');
    if (persist !== false) {
      try { localStorage.setItem('ht-theme', state.theme); } catch (e) { /* ignore */ }
    }
  }

  /* ---------- Language ---------- */
  function applyLang(lang, persist) {
    if (!LANGS.includes(lang)) lang = 'fa';
    state.lang = lang;
    const root = document.documentElement;
    root.lang = lang;
    root.dir = RTL[lang] ? 'rtl' : 'ltr';

    document.title = t('pageTitle');
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (persist !== false) {
      try { localStorage.setItem('ht-lang', lang); } catch (e) { /* ignore */ }
    }

    if (state.data) renderAll();
  }

  /* ---------- Rendering ---------- */
  function countStatuses(tasks) {
    return tasks.reduce((acc, task) => {
      const st = STATUSES.includes(task.status) ? task.status : 'done';
      acc[st] = (acc[st] || 0) + 1;
      return acc;
    }, {});
  }

  function renderHero() {
    const site = state.data.site || {};
    const tasks = state.data.tasks;
    $('#heroRole').textContent = pick(site.role);
    $('#heroBio').textContent = pick(site.bio);
    $('#footerTagline').textContent = pick(site.role);

    $('#statTotal').textContent = fmtNum(tasks.length);
    $('#statDone').textContent = fmtNum(state.counts.done || 0);
    $('#statProgress').textContent = fmtNum(state.counts.progress || 0);

    const telegram = (Array.isArray(site.links) ? site.links : []).find((l) => l && l.type === 'telegram');
    const tgBtn = $('#heroTelegram');
    if (telegram && safeUrl(telegram.url)) {
      tgBtn.href = safeUrl(telegram.url);
      tgBtn.hidden = false;
    } else {
      tgBtn.hidden = true;
    }

    const updated = $('#updated');
    if (site.updated) {
      updated.textContent = t('updated') + ' · ' + fmtDate(site.updated);
      updated.hidden = false;
    } else {
      updated.hidden = true;
    }
  }

  function renderFilters() {
    const filters = $('#filters');
    const total = state.data.tasks.length;
    const available = STATUSES.filter((st) => (state.counts[st] || 0) > 0);
    if (state.filter !== 'all' && !(state.counts[state.filter] > 0)) state.filter = 'all';

    const items = [{ key: 'all', label: t('filterAll'), count: total }].concat(
      available.map((st) => ({ key: st, label: t('status.' + st), count: state.counts[st] }))
    );

    filters.innerHTML = items.map((item) => {
      const active = state.filter === item.key;
      return `<button type="button" class="filter-btn${active ? ' is-active' : ''}" data-filter="${item.key}" aria-pressed="${active ? 'true' : 'false'}">${esc(item.label)}<span class="filter-count">${fmtNum(item.count)}</span></button>`;
    }).join('');
  }

  function cellHtml(task, index) {
    const st = STATUSES.includes(task.status) ? task.status : 'done';
    const accent = ACCENTS[task.icon] || ACCENTS.default;
    const delay = Math.min(index, 8) * 70;
    const titleId = 'task-title-' + String(task.id || index).replace(/[^a-zA-Z0-9_-]/g, '');
    const tags = Array.isArray(task.tags) ? task.tags.filter((tag) => typeof tag === 'string' && tag.trim()) : [];
    const links = (Array.isArray(task.links) ? task.links : [])
      .map((link) => ({ label: String((link && link.label) || 'Link'), url: safeUrl(link && link.url) }))
      .filter((link) => link.url);

    return `<div class="task-cell reveal${task.featured ? ' is-wide' : ''}" style="--d:${delay}ms">
      <article class="task-card" style="--a1:${accent[0]};--a2:${accent[1]}" aria-labelledby="${titleId}">
        <div class="task-top">
          <span class="task-icon" aria-hidden="true">${icon(task.icon)}</span>
          <div class="task-badges">
            <span class="task-cat">${esc(pick(task.category))}</span>
            <span class="task-status status-${st}"><i aria-hidden="true"></i>${esc(t('status.' + st))}</span>
          </div>
        </div>
        <h3 class="task-title" id="${titleId}">${esc(pick(task.title))}</h3>
        <p class="task-desc">${esc(pick(task.description))}</p>
        ${tags.length ? `<ul class="task-tags">${tags.map((tag) => `<li>${esc(tag)}</li>`).join('')}</ul>` : ''}
        <div class="task-foot">
          <span class="task-year" dir="ltr">${esc(task.year || '')}</span>
          ${links.length ? `<div class="task-links">${links.map((link) => `<a class="task-link" href="${esc(link.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(link.label)}</span>${icon('arrowUp')}</a>`).join('')}</div>` : ''}
        </div>
      </article>
    </div>`;
  }

  function renderTasks() {
    const grid = $('#tasksGrid');
    const box = $('#stateBox');
    const list = state.data.tasks.filter((task) => state.filter === 'all' || task.status === state.filter);

    if (!list.length) {
      grid.innerHTML = '';
      grid.setAttribute('aria-busy', 'false');
      box.hidden = false;
      $('#stateIcon').innerHTML = icon('sparkles');
      $('#stateTitle').textContent = t('empty');
      $('#stateText').textContent = '';
      $('#retryBtn').hidden = true;
      return;
    }

    box.hidden = true;
    grid.setAttribute('aria-busy', 'false');
    grid.innerHTML = list.map((task, i) => cellHtml(task, i)).join('');
    observeReveals();
  }

  function renderSocials(links) {
    const wrap = $('#socials');
    const items = (Array.isArray(links) ? links : [])
      .map((link) => ({ type: String((link && link.type) || ''), label: String((link && link.label) || ''), url: safeUrl(link && link.url) }))
      .filter((link) => link.url);
    wrap.innerHTML = items.map((link) => {
      const ic = ICONS[link.type] ? link.type : 'link';
      const label = link.label || link.type || 'Link';
      return `<a class="social-btn" href="${esc(link.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(label)}">${icon(ic)}<span>${esc(label)}</span></a>`;
    }).join('');
  }

  function renderAll() {
    if (!state.data) return;
    state.counts = countStatuses(state.data.tasks);
    renderHero();
    renderFilters();
    renderTasks();
    renderSocials(state.data.site.links);
  }

  /* ---------- Loading / error states ---------- */
  function renderSkeleton() {
    const grid = $('#tasksGrid');
    const skel = (wide, d) => `<div class="task-cell reveal in${wide ? ' is-wide' : ''}" aria-hidden="true">
      <div class="task-card skeleton">
        <span class="sk sk-icon"></span>
        <span class="sk sk-line sk-w40"></span>
        <span class="sk sk-line sk-w85"></span>
        <span class="sk sk-line sk-w60"></span>
        <span class="sk-tags"><i></i><i></i><i></i></span>
      </div>
    </div>`;
    $('#stateBox').hidden = true;
    $('#updated').hidden = true;
    grid.setAttribute('aria-busy', 'true');
    grid.innerHTML = `<p class="sr-only" role="status">${esc(t('loading'))}</p>` + skel(true, 0) + skel(false, 80) + skel(false, 160) + skel(false, 240);
  }

  function showError() {
    const grid = $('#tasksGrid');
    grid.innerHTML = '';
    grid.setAttribute('aria-busy', 'false');
    $('#updated').hidden = true;
    const box = $('#stateBox');
    box.hidden = false;
    $('#stateIcon').innerHTML = icon('alert');
    $('#stateTitle').textContent = t('errorTitle');
    $('#stateText').textContent = t('errorText');
    $('#retryBtn').hidden = false;
    $('#retryBtn').textContent = t('retry');
  }

  async function fetchJson(url) {
    const res = await fetch(url + (url.includes('?') ? '&' : '?') + 'v=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  }

  function normalize(raw) {
    const site = raw && typeof raw.site === 'object' && raw.site ? raw.site : {};
    const tasks = raw && Array.isArray(raw.tasks) ? raw.tasks.filter((task) => task && typeof task === 'object') : [];
    return { site, tasks };
  }

  async function loadData() {
    state.data = null;
    renderSkeleton();
    let raw = null;
    try {
      raw = await fetchJson(DATA_URL);
    } catch (firstError) {
      try {
        raw = await fetchJson(REPO_RAW);
      } catch (secondError) {
        state.data = null;
        showError();
        return;
      }
    }
    state.data = normalize(raw);
    state.filter = 'all';
    renderAll();
  }

  /* ---------- Scroll reveal ---------- */
  let io = null;
  function observeReveals() {
    const els = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    }
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Init ---------- */
  function init() {
    // Optional URL overrides (useful for sharing): ?lang=ckb  &theme=light
    const params = new URLSearchParams(window.location.search);
    const theme = params.get('theme');
    applyTheme(theme === 'light' || theme === 'dark' ? theme : (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'), !!theme);

    const qLang = params.get('lang');
    const initialLang = LANGS.includes(qLang) ? qLang : (LANGS.includes(document.documentElement.lang) ? document.documentElement.lang : 'fa');
    applyLang(initialLang, !!qLang);

    // Theme toggle
    $('#themeToggle').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
    });

    // Language switch
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLang(btn.dataset.lang, true));
    });

    // Filters (delegated)
    $('#filters').addEventListener('click', (event) => {
      const btn = event.target.closest ? event.target.closest('.filter-btn') : null;
      if (!btn || !state.data) return;
      state.filter = btn.dataset.filter || 'all';
      renderFilters();
      renderTasks();
    });

    // Card spotlight (delegated pointermove)
    const grid = $('#tasksGrid');
    grid.addEventListener('pointermove', (event) => {
      const card = event.target.closest ? event.target.closest('.task-card') : null;
      if (!card || card.classList.contains('skeleton')) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (((event.clientX - rect.left) / rect.width) * 100).toFixed(1) + '%');
      card.style.setProperty('--my', (((event.clientY - rect.top) / rect.height) * 100).toFixed(1) + '%');
    });

    // Retry
    $('#retryBtn').addEventListener('click', loadData);

    // Header border on scroll
    const header = $('#siteHeader');
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Reveal hero + section head
    observeReveals();

    // Load tasks from GitHub-hosted JSON
    loadData();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

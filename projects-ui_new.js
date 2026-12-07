/* SPDX-License-Identifier: AGPL-3.0-or-later */
/*
 * Developer World — shared project UI (v0.4.3).
 * Labels, card rendering and small helpers used by the directory, the manifest checker and the
 * project detail page. Browser only. Rules (DEC-0010): project text is rendered with textContent /
 * createElement (never innerHTML), links only through safeUrl(), nothing is stored.
 */
(() => {
  'use strict';
  const core = window.DWProjectsCore;
  if (!core) return;

  const FIELDS = {
    programming: { ar: 'لغات البرمجة', en: 'Programming languages' }, games: { ar: 'تطوير الألعاب', en: 'Game development' },
    software: { ar: 'البرمجيات والتطبيقات', en: 'Software and applications' }, modeling: { ar: 'النمذجة ثلاثية الأبعاد', en: '3D modeling' },
    vfx: { ar: 'المؤثرات البصرية', en: 'Visual effects' }, audio: { ar: 'الموسيقى والمؤثرات الصوتية', en: 'Music and sound effects' },
    animation: { ar: 'التحريك والأنيميشن', en: 'Animation' }, physics: { ar: 'الفيزياء والمحاكاة', en: 'Physics and simulation' },
    ai: { ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence' }, design: { ar: 'الفن والتصميم', en: 'Art and design' },
    hardware: { ar: 'الروبوتات والإلكترونيات', en: 'Robotics and electronics' }, other: { ar: 'مجالات أخرى', en: 'Other fields' }
  };
  const STATUS = {
    idea: { ar: 'فكرة', en: 'Idea' }, active: { ar: 'قيد التطوير', en: 'Active' }, beta: { ar: 'تجريبي', en: 'Beta' },
    stable: { ar: 'مستقر', en: 'Stable' }, paused: { ar: 'متوقف مؤقتاً', en: 'Paused' }, archived: { ar: 'مؤرشف', en: 'Archived' }
  };
  const PLATFORM = {
    web: { ar: 'ويب', en: 'Web' }, android: { ar: 'أندرويد', en: 'Android' }, ios: { ar: 'iOS', en: 'iOS' },
    windows: { ar: 'ويندوز', en: 'Windows' }, macos: { ar: 'macOS', en: 'macOS' }, linux: { ar: 'لينكس', en: 'Linux' },
    'cross-platform': { ar: 'متعدد المنصات', en: 'Cross-platform' }
  };
  const LINK_KIND = {
    repository: { ar: 'المستودع', en: 'Repository' }, download: { ar: 'تنزيل', en: 'Download' },
    website: { ar: 'الموقع', en: 'Website' }, docs: { ar: 'التوثيق', en: 'Docs' }
  };
  const CREATOR_TYPE = { human: { ar: 'إنسان', en: 'human' }, ai: { ar: 'ذكاء اصطناعي', en: 'AI' }, group: { ar: 'مجموعة', en: 'group' } };

  // Strings used by project cards on every page.
  const CARD_T = {
    ar: {
      sample: 'عينة', version: 'الإصدار', license: 'الترخيص', creators: 'المبدعون', platforms: 'المنصات',
      updated: 'آخر تحديث', noLinks: 'لا توجد روابط بعد', manifest: 'تنزيل manifest', details: 'التفاصيل'
    },
    en: {
      sample: 'Sample', version: 'Version', license: 'License', creators: 'Creators', platforms: 'Platforms',
      updated: 'Updated', noLinks: 'No links yet', manifest: 'Download manifest', details: 'Details'
    }
  };

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };
  const label = (map, id, lang) => (map[id] ? map[id][lang] : id);
  const listSep = (lang) => (lang === 'ar' ? '، ' : ', ');

  /** Offer `data` as a downloaded JSON file; built in memory, nothing is sent anywhere. */
  function download(filename, data) {
    const blob = new Blob([JSON.stringify(data, null, 2) + '\n'], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /** A <div><dt/><dd/></div> row for a metadata list. */
  function row(name, value) {
    const wrap = el('div', 'dir-row');
    wrap.appendChild(el('dt', null, name));
    const dd = el('dd');
    if (value instanceof Node) dd.appendChild(value); else dd.textContent = value;
    wrap.appendChild(dd);
    return wrap;
  }

  function creatorsText(p, lang) {
    return (p.creators || []).map((c) => `${c.name} (${label(CREATOR_TYPE, c.type, lang)})`).join(listSep(lang));
  }

  /** Safe, rendered link anchors for a project (empty array if none are renderable). */
  function linkAnchors(p, lang, className) {
    return (p.links || []).map((l) => ({ kind: l.kind, href: core.safeUrl(l.url) })).filter((l) => l.href).map((l) => {
      const a = el('a', className, `${label(LINK_KIND, l.kind, lang)} ↗`);
      a.href = l.href; a.target = '_blank'; a.rel = 'noopener noreferrer nofollow';
      a.title = new URL(l.href).hostname;
      return a;
    });
  }

  /** Relative URL of the detail page. The id is encoded; the language is carried only when English. */
  function detailHref(id, lang) {
    return 'project_new.html?id=' + encodeURIComponent(id) + (lang === 'en' ? '&lang=en' : '');
  }

  /**
   * Build one project card. opts.detail (default true) adds the link to the detail page;
   * the manifest checker passes detail:false because a preview has no page yet.
   */
  function card(p, lang, opts) {
    const o = opts || {};
    const c = CARD_T[lang];
    const art = el('article', 'dir-card');
    const head = el('div', 'dir-card-head');
    head.appendChild(el('span', 'dir-status dir-status-' + p.status, label(STATUS, p.status, lang)));
    if (p.sample) head.appendChild(el('span', 'dir-sample', c.sample));
    art.appendChild(head);
    art.appendChild(el('h2', 'dir-card-title', p.title[lang]));
    art.appendChild(el('p', 'dir-card-desc', p.description[lang]));

    const chips = el('ul', 'dir-chips');
    (p.fields || []).forEach((f) => chips.appendChild(el('li', 'dir-chip dir-chip-field', label(FIELDS, f, lang))));
    (p.tags || []).forEach((tag) => chips.appendChild(el('li', 'dir-chip', '#' + tag)));
    art.appendChild(chips);

    const dl = el('dl', 'dir-meta');
    dl.appendChild(row(c.version, p.version));
    dl.appendChild(row(c.license, p.license));
    dl.appendChild(row(c.creators, creatorsText(p, lang)));
    if ((p.compatibility || []).length) dl.appendChild(row(c.platforms, p.compatibility.map((x) => label(PLATFORM, x, lang)).join(listSep(lang))));
    dl.appendChild(row(c.updated, p.updated));
    art.appendChild(dl);

    const links = el('div', 'dir-links');
    if (o.detail !== false) {
      const d = el('a', 'dir-link dir-link-main', c.details);
      d.href = detailHref(p.id, lang);
      links.appendChild(d);
    }
    const anchors = linkAnchors(p, lang, 'dir-link');
    if (anchors.length) anchors.forEach((a) => links.appendChild(a));
    else links.appendChild(el('span', 'dir-nolinks', c.noLinks));
    const mbtn = el('button', 'dir-link dir-link-button', c.manifest);
    mbtn.type = 'button';
    mbtn.addEventListener('click', () => download(`${p.id}.dw-manifest.json`, core.buildManifest(p)));
    links.appendChild(mbtn);
    art.appendChild(links);
    return art;
  }

  /** Apply language + direction to the page chrome that every page shares. */
  function applyChrome(lang, strings, pageTitles) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach((n) => { const v = strings[n.getAttribute('data-i18n')]; if (typeof v === 'string') n.textContent = v; });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((n) => { const v = strings[n.getAttribute('data-i18n-placeholder')]; if (typeof v === 'string') n.placeholder = v; });
    const tg = document.getElementById('language-toggle');
    if (tg) {
      tg.textContent = '';
      tg.appendChild(document.createTextNode(lang === 'ar' ? 'EN ' : 'عربي '));
      const arrow = el('span', null, '↗'); arrow.setAttribute('aria-hidden', 'true');
      tg.appendChild(arrow);
      tg.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    }
    if (pageTitles) document.title = pageTitles[lang];
  }

  /** Language requested by the address (?lang=en), read-only; defaults to Arabic. Nothing is stored. */
  function requestedLang() {
    const v = new URLSearchParams(window.location.search).get('lang');
    return v === 'en' ? 'en' : 'ar';
  }

  window.DWProjectsUI = { FIELDS, STATUS, PLATFORM, LINK_KIND, CREATOR_TYPE, CARD_T, el, label, listSep, download, row, creatorsText, linkAnchors, detailHref, card, applyChrome, requestedLang };
})();

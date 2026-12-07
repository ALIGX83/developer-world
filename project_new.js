/* SPDX-License-Identifier: AGPL-3.0-or-later */
/*
 * Developer World — project detail page (v0.4.3).
 * Shows one project from ./projects.json, chosen by ?id= in the address (read-only; DEC-0015).
 * One same-origin fetch; nothing is stored. All project text uses textContent; links go through safeUrl().
 */
(() => {
  'use strict';
  const core = window.DWProjectsCore;
  const ui = window.DWProjectsUI;
  if (!core || !ui) return;

  const T = {
    ar: {
      skip: 'تجاوز إلى المحتوى', navHome: 'الرئيسية', navProjects: 'دليل المشاريع', navContributors: 'المساهمون',
      back: 'كل المشاريع', loading: 'جارٍ التحميل…',
      infoTitle: 'المعلومات', linksTitle: 'الروابط',
      linksNote: 'تُفتح الروابط في تبويب جديد وتخصّ أصحاب المشروع، لا Developer World.',
      contribTitle: 'كيف أساهم في هذا المشروع؟',
      contribWithRepo: 'افتح رابط المستودع أعلاه واتبع تعليمات المشروع نفسه. المساهمة اختيارية وبلا شروط: من أراد أن يشارك شارك، ومن أراد أن يأخذ فقط فله ذلك ضمن الترخيص الحر للمشروع.',
      contribNoRepo: 'لم يضف أصحاب هذا المشروع رابط مستودع بعد. يمكنك اقتراح تحسين أو الاتصال بالمبدعين عبر القنوات التي يضيفونها لاحقاً، أو المساهمة في الدليل نفسه عبر docs/governance/CONTRIBUTING.md.',
      readmeNote: 'لم يضف أصحاب هذا المشروع README أو سجل تغييرات داخل الدليل؛ استخدم رابط المستودع أو التوثيق أعلاه.',
      readmeTitle: 'README', changelogTitle: 'سجل التغييرات',
      otherLang: 'هذا النص متوفر بالإنجليزية فقط.',
      rawTitle: 'ملف المشروع (manifest)', rawShow: 'عرض JSON الخام', download: 'تنزيل manifest',
      footerOpen: 'مفتوح المصدر · بلا إعلانات · بلا تتبع',
      missingId: 'لم يُحدَّد مشروع. ارجع إلى الدليل واختر مشروعاً.',
      notFound: 'لا يوجد مشروع بهذا المعرّف في الدليل.',
      loadError: 'تعذّر تحميل بيانات المشاريع. تحقق من اتصالك بالإنترنت وحاول مرة أخرى.',
      badData: 'ملف بيانات المشاريع غير صالح.',
      license: 'الترخيص', licenseFree: 'ترخيص حر: يحق لأي شخص الاستخدام والتعديل والمشاركة وفق شروطه.'
    },
    en: {
      skip: 'Skip to content', navHome: 'Home', navProjects: 'Project directory', navContributors: 'Contributors',
      back: 'All projects', loading: 'Loading…',
      infoTitle: 'Information', linksTitle: 'Links',
      linksNote: 'Links open in a new tab and belong to the project’s owners, not Developer World.',
      contribTitle: 'How do I contribute to this project?',
      contribWithRepo: 'Open the repository link above and follow the project’s own instructions. Contributing is optional and unconditional: whoever wants to share may share, and whoever only wants to take may do so under the project’s free license.',
      contribNoRepo: 'The owners of this project have not added a repository link yet. You can suggest an improvement or reach the creators through channels they add later, or contribute to the directory itself through docs/governance/CONTRIBUTING.md.',
      readmeNote: 'The owners of this project have not added a README or changelog to the directory; use the repository or docs link above.',
      readmeTitle: 'README', changelogTitle: 'Changelog',
      otherLang: 'This text is available in Arabic only.',
      rawTitle: 'Project file (manifest)', rawShow: 'Show raw JSON', download: 'Download manifest',
      footerOpen: 'Open source · No ads · No tracking',
      missingId: 'No project was selected. Go back to the directory and pick one.',
      notFound: 'There is no project with this id in the directory.',
      loadError: 'Could not load the project data. Check your internet connection and try again.',
      badData: 'The project data file is not valid.',
      license: 'License', licenseFree: 'Free license: anyone may use, modify and share it under its terms.'
    }
  };

  const $ = (id) => document.getElementById(id);
  let lang = ui.requestedLang();
  let project = null;
  const t = () => T[lang];
  const projectId = new URLSearchParams(window.location.search).get('id');

  function showMessage(text) {
    $('pd-loading').hidden = true;
    $('pd-article').hidden = true;
    const box = $('pd-error');
    box.textContent = text; box.hidden = false;
  }

  /** Show one long text in the current language, falling back to the other one (with a note). Returns 1 if shown. */
  function renderLongText(key, value) {
    const box = $('pd-' + key + '-box'), body = $('pd-' + key), note = $('pd-' + key + '-lang');
    const other = lang === 'ar' ? 'en' : 'ar';
    const text = value && (value[lang] || value[other]);
    if (!text) { box.hidden = true; body.textContent = ''; return 0; }
    const fallback = !value[lang];
    body.textContent = text;
    body.setAttribute('dir', (fallback ? other : lang) === 'ar' ? 'rtl' : 'ltr');
    note.hidden = !fallback;
    note.textContent = fallback ? T[lang].otherLang : '';
    box.hidden = false;
    return 1;
  }

  function renderProject() {
    const p = project, c = ui.CARD_T[lang];
    $('pd-error').hidden = true; $('pd-loading').hidden = true; $('pd-article').hidden = false;

    const badges = $('pd-badges'); badges.textContent = '';
    badges.appendChild(ui.el('span', 'dir-status dir-status-' + p.status, ui.label(ui.STATUS, p.status, lang)));
    if (p.sample) badges.appendChild(ui.el('span', 'dir-sample', c.sample));

    $('pd-title').textContent = p.title[lang];
    $('pd-desc').textContent = p.description[lang];

    const chips = $('pd-chips'); chips.textContent = '';
    (p.fields || []).forEach((f) => chips.appendChild(ui.el('li', 'dir-chip dir-chip-field', ui.label(ui.FIELDS, f, lang))));
    (p.tags || []).forEach((tag) => chips.appendChild(ui.el('li', 'dir-chip', '#' + tag)));

    const meta = $('pd-meta'); meta.textContent = '';
    meta.appendChild(ui.row(c.version, p.version));
    meta.appendChild(ui.row(c.license, p.license + ' — ' + t().licenseFree));
    const people = ui.el('ul', 'pd-people');
    (p.creators || []).forEach((cr) => people.appendChild(ui.el('li', null, `${cr.name} (${ui.label(ui.CREATOR_TYPE, cr.type, lang)})`)));
    meta.appendChild(ui.row(c.creators, people));
    if ((p.compatibility || []).length) meta.appendChild(ui.row(c.platforms, p.compatibility.map((x) => ui.label(ui.PLATFORM, x, lang)).join(ui.listSep(lang))));
    meta.appendChild(ui.row(c.updated, p.updated));

    const links = $('pd-links'); links.textContent = '';
    const anchors = ui.linkAnchors(p, lang, 'dir-link');
    if (anchors.length) anchors.forEach((a) => links.appendChild(a)); else links.appendChild(ui.el('span', 'dir-nolinks', c.noLinks));

    const hasRepo = (p.links || []).some((l) => l.kind === 'repository' && core.safeUrl(l.url));
    $('pd-contrib').textContent = hasRepo ? t().contribWithRepo : t().contribNoRepo;
    // DEC-0017: optional plain-text README and changelog (manifest v2). textContent only; never HTML or Markdown.
    const hasLong = renderLongText('readme', p.readme) | renderLongText('changelog', p.changelog);
    $('pd-noreadme').hidden = !!hasLong;
    $('pd-raw').textContent = JSON.stringify(core.buildManifest(p), null, 2);
    document.title = `${p.title[lang]} — Developer World | DW`;
  }

  function applyLanguage(next) {
    lang = next;
    ui.applyChrome(lang, t(), null);
    $('pd-back').setAttribute('href', './projects.html' + (lang === 'en' ? '?lang=en' : ''));
    if (project) renderProject();
    else document.title = lang === 'ar' ? 'تفاصيل المشروع — Developer World | DW' : 'Project details — Developer World | DW';
  }

  async function load() {
    if (!projectId) { showMessage(t().missingId); return; }
    try {
      const response = await fetch('./projects.json', { credentials: 'omit', cache: 'no-cache' });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      if (!core.isDirectory(data)) { showMessage(t().badData); return; }
      project = data.projects.find((p) => p.id === projectId) || null;
      if (!project) { showMessage(t().notFound); return; }
      renderProject();
    } catch (_) {
      showMessage(t().loadError);
    }
  }

  $('pd-download').addEventListener('click', () => { if (project) ui.download(`${project.id}.dw-manifest.json`, core.buildManifest(project)); });
  $('language-toggle').addEventListener('click', () => {
    applyLanguage(lang === 'ar' ? 'en' : 'ar');
    // the visible error message (if any) is re-translated by reloading its state
    if (!project && !$('pd-error').hidden) load();
  });
  $('year').textContent = String(new Date().getFullYear());
  applyLanguage(lang);
  load();
})();

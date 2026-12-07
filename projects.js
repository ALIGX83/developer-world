/* SPDX-License-Identifier: AGPL-3.0-or-later */
/*
 * Developer World — Project Directory page.
 * Browser-only for now (no accounts, no server API): one same-origin fetch of ./projects.json, then everything
 * happens in memory. Nothing typed by the visitor is stored or sent anywhere.
 * All project data is rendered with textContent / createElement (never innerHTML).
 */
(() => {
  'use strict';
  const core = window.DWProjectsCore;
  const ui = window.DWProjectsUI;
  if (!core || !ui) return;

  const T = {
    ar: {
      skip: 'تجاوز إلى المحتوى', navHome: 'الرئيسية', navContributors: 'المساهمون',
      kicker: 'دليل المشاريع · نسخة تجريبية', title: 'اكتشف المشاريع',
      lead: 'كل البحث والتصفية يجري داخل متصفحك فقط؛ لا حسابات، ولا طلبات إلى أي خدمة خارجية، ولا تخزين لما تكتبه. بيانات المشاريع ملف JSON مفتوح يمكنك تنزيله.',
      notice: 'البطاقات المعلّمة «عينة» أمثلة توضيحية لشكل البيانات وليست مشاريع حقيقية.',
      searchLabel: 'بحث في المشاريع', searchPlaceholder: 'مثلاً: لعبة، صوت، Rust، CC0...',
      fieldLabel: 'المجال', statusLabel: 'الحالة', platformLabel: 'المنصة', showSamples: 'إظهار العيّنات التوضيحية',
      reset: 'مسح التصفية', exportShown: 'تصدير النتائج JSON', exportAll: 'تصدير الكل JSON',
      empty: 'لا توجد مشاريع مطابقة. جرّب كلمات أخرى أو امسح التصفية.',
      publishTitle: 'كيف أضيف مشروعي؟',
      publishText: 'اكتب ملف manifest بصيغة JSON وفق المخطط الموثّق، ثم أضفه إلى مصفوفة projects في apps/web/data/projects.json وأرسله كمساهمة. لا حاجة إلى حساب أو اسم حقيقي. التفاصيل في docs/product/PROJECT_MANIFEST.md.',
      publishLink: 'دليل صيغة المشروع', checkerLink: 'تحقق من manifest مشروعك الآن', footerOpen: 'مفتوح المصدر · بلا إعلانات · بلا تتبع',
      all: 'الكل', anyPlatform: 'كل المنصات', anyStatus: 'كل الحالات',
      count: (n, total) => (n === total ? `${n} مشروع` : `${n} من ${total} مشروع`),
      loadError: 'تعذّر تحميل بيانات المشاريع. تحقق من اتصالك بالإنترنت وحاول مرة أخرى. (إن كنت تشغّل الموقع على جهازك فاستخدم خادماً مثل python3 -m http.server بدل فتح الملف مباشرة.)',
      badData: 'ملف بيانات المشاريع غير صالح.'
    },
    en: {
      skip: 'Skip to content', navHome: 'Home', navContributors: 'Contributors',
      kicker: 'Project directory · preview', title: 'Discover projects',
      lead: 'All searching and filtering happens inside your browser only: no accounts, no requests to external services, and nothing you type is stored. Project data is an open JSON file you can download.',
      notice: 'Cards marked “Sample” are illustrative examples of the data format, not real projects.',
      searchLabel: 'Search projects', searchPlaceholder: 'For example: game, audio, Rust, CC0...',
      fieldLabel: 'Field', statusLabel: 'Status', platformLabel: 'Platform', showSamples: 'Show illustrative samples',
      reset: 'Clear filters', exportShown: 'Export results JSON', exportAll: 'Export all JSON',
      empty: 'No matching projects. Try other words or clear the filters.',
      publishTitle: 'How do I add my project?',
      publishText: 'Write a JSON manifest following the documented schema, add it to the projects array in apps/web/data/projects.json, and submit it as a contribution. No account or real name is needed. Details are in docs/product/PROJECT_MANIFEST.md.',
      publishLink: 'Project manifest guide', checkerLink: 'Check your project manifest now', footerOpen: 'Open source · No ads · No tracking',
      all: 'All', anyPlatform: 'All platforms', anyStatus: 'All statuses',
      count: (n, total) => (n === total ? `${n} projects` : `${n} of ${total} projects`),
      loadError: 'Could not load the project data. Check your internet connection and try again. (If you run the site on your own machine, use a server such as python3 -m http.server instead of opening the file directly.)',
      badData: 'The project data file is not valid.'
    }
  };

  const $ = (id) => document.getElementById(id);

  let lang = ui.requestedLang();
  let projects = [];
  const t = () => T[lang];

  function fillSelect(select, firstLabel, ids, map) {
    const keep = select.value;
    select.textContent = '';
    const first = ui.el('option', null, firstLabel); first.value = '';
    select.appendChild(first);
    ids.forEach((id) => { const o = ui.el('option', null, ui.label(map, id, lang)); o.value = id; select.appendChild(o); });
    select.value = ids.includes(keep) ? keep : '';
  }

  function refreshMenus() {
    fillSelect($('dir-field'), t().all, core.distinct(projects, 'fields'), ui.FIELDS);
    fillSelect($('dir-status'), t().anyStatus, core.distinct(projects, 'status'), ui.STATUS);
    fillSelect($('dir-platform'), t().anyPlatform, core.distinct(projects, 'compatibility').filter((p) => p !== 'cross-platform'), ui.PLATFORM);
  }

  function criteria() {
    return {
      query: $('dir-search').value, field: $('dir-field').value, status: $('dir-status').value,
      platform: $('dir-platform').value, includeSamples: $('dir-samples').checked
    };
  }

  let shown = [];
  function render() {
    shown = core.filterProjects(projects, criteria(), ui.FIELDS);
    const grid = $('dir-grid');
    grid.textContent = '';
    shown.forEach((p) => grid.appendChild(ui.card(p, lang)));
    grid.setAttribute('aria-busy', 'false');
    $('dir-count').textContent = t().count(shown.length, projects.length);
    $('dir-empty').hidden = shown.length !== 0;
    $('dir-export').disabled = shown.length === 0;
  }

  function applyLanguage(next) {
    lang = next;
    ui.applyChrome(lang, t(), { ar: 'دليل المشاريع — Developer World | DW', en: 'Project directory — Developer World | DW' });
    refreshMenus();
    render();
  }

  function showError(message) {
    const box = $('dir-error');
    box.textContent = message; box.hidden = false;
    $('dir-grid').setAttribute('aria-busy', 'false');
    $('dir-count').textContent = '';
    $('dir-export').disabled = true; $('dir-export-all').disabled = true;
  }

  async function load() {
    try {
      const response = await fetch('./projects.json', { credentials: 'omit', cache: 'no-cache' });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      if (!core.isDirectory(data)) { showError(t().badData); return; }
      projects = data.projects;
      applyLanguage(lang);
    } catch (_) {
      showError(t().loadError);
    }
  }

  $('language-toggle').addEventListener('click', () => applyLanguage(lang === 'ar' ? 'en' : 'ar'));
  ['dir-search', 'dir-field', 'dir-status', 'dir-platform', 'dir-samples'].forEach((id) => {
    $(id).addEventListener(id === 'dir-search' ? 'input' : 'change', render);
  });
  $('dir-reset').addEventListener('click', () => {
    $('dir-search').value = ''; $('dir-field').value = ''; $('dir-status').value = ''; $('dir-platform').value = ''; $('dir-samples').checked = true;
    render();
  });
  $('dir-export').addEventListener('click', () => ui.download('dw-projects-results.json', core.buildExport(shown)));
  $('dir-export-all').addEventListener('click', () => ui.download('dw-projects-all.json', core.buildExport(projects)));
  $('year').textContent = String(new Date().getFullYear());
  load();
})();

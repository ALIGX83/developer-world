/* SPDX-License-Identifier: AGPL-3.0-or-later */
/*
 * Developer World — manifest checker page (v0.4.3).
 * Validates a pasted/imported manifest in the browser with the same rules as scripts/validate_project.py and
 * previews its card. Two same-origin fetches (the schema and the directory, for the duplicate-id warning);
 * the text the visitor types or imports is never stored, uploaded or sent anywhere.
 */
(() => {
  'use strict';
  const core = window.DWProjectsCore;
  const ui = window.DWProjectsUI;
  if (!core || !ui) return;

  const T = {
    ar: {
      skip: 'تجاوز إلى المحتوى', navHome: 'الرئيسية', navProjects: 'دليل المشاريع', navContributors: 'المساهمون',
      kicker: 'أدوات المبدعين · نسخة تجريبية', title: 'تحقق من مشروعك',
      lead: 'الصق ملف manifest مشروعك أو اختر ملفاً من جهازك، وسترى فوراً الأخطاء بالتحديد ومعاينة لبطاقة مشروعك. لا حاجة لبايثون ولا لأي خادم.',
      privacy: 'كل شيء يجري داخل متصفحك: لا يُرفع شيء ولا يُخزَّن شيء، حتى لو أغلقت الصفحة يضيع النص.',
      inputTitle: 'ملف المشروع (manifest)', textLabel: 'نص JSON', example: 'ابدأ بمثال جاهز', importFile: 'استيراد ملف من جهازك', clear: 'مسح',
      resultTitle: 'النتيجة', previewTitle: 'معاينة بطاقة مشروعك', download: 'تنزيل manifest الصالح',
      nextSteps: 'الخطوة التالية: نزّل الملف وأضفه إلى مصفوفة projects في apps/web/data/projects.json ثم أرسله كمساهمة (انظر دليل الصيغة).',
      helpTitle: 'ما الذي يُفحص؟',
      helpText: 'كل قواعد المخطط الموثّق (الحقول المطلوبة، القيم المسموحة، التراخيص الحرة فقط، روابط https فقط) إضافةً إلى أن التاريخ حقيقي وأن الروابط آمنة للعرض. القواعد نفسها يفحصها سكربت المستودع، فما يمرّ هنا يمرّ هناك.',
      backLink: 'العودة إلى دليل المشاريع', guideLink: 'دليل صيغة المشروع', footerOpen: 'مفتوح المصدر · بلا إعلانات · بلا تتبع',
      idle: 'ابدأ بلصق ملفك أو بالمثال الجاهز.',
      ok: 'ممتاز! الملف صالح ويمكنك إضافته إلى الدليل.',
      bad: (n) => (n === 1 ? 'يوجد خطأ واحد يجب إصلاحه:' : `يوجد ${n} أخطاء يجب إصلاحها:`),
      schemaError: 'تعذّر تحميل مخطط الفحص. تحقق من اتصالك بالإنترنت وأعد تحميل الصفحة.',
      fileTooBig: 'الملف كبير جداً لأن يكون manifest.', fileRead: 'تعذّرت قراءة الملف.'
    },
    en: {
      skip: 'Skip to content', navHome: 'Home', navProjects: 'Project directory', navContributors: 'Contributors',
      kicker: 'Creator tools · preview', title: 'Check your project',
      lead: 'Paste your project manifest or pick a file from your device and you will immediately see the exact errors and a preview of your project card. No Python and no server needed.',
      privacy: 'Everything happens inside your browser: nothing is uploaded or stored; if you close the page the text is gone.',
      inputTitle: 'Project file (manifest)', textLabel: 'JSON text', example: 'Start from a ready example', importFile: 'Import a file from your device', clear: 'Clear',
      resultTitle: 'Result', previewTitle: 'Preview of your project card', download: 'Download the valid manifest',
      nextSteps: 'Next step: download the file and add it to the projects array in apps/web/data/projects.json, then submit it as a contribution (see the format guide).',
      helpTitle: 'What is checked?',
      helpText: 'Every rule of the documented schema (required fields, allowed values, free licenses only, https links only), plus that the date is real and the links are safe to show. The repository script checks the same rules, so what passes here passes there.',
      backLink: 'Back to the project directory', guideLink: 'Project manifest guide', footerOpen: 'Open source · No ads · No tracking',
      idle: 'Start by pasting your file or the ready example.',
      ok: 'Great! The file is valid and can be added to the directory.',
      bad: (n) => (n === 1 ? 'There is 1 error to fix:' : `There are ${n} errors to fix:`),
      schemaError: 'Could not load the checking schema. Check your internet connection and reload the page.',
      fileTooBig: 'The file is too large to be a manifest.', fileRead: 'The file could not be read.'
    }
  };

  const $ = (id) => document.getElementById(id);
  let lang = ui.requestedLang();
  let schema = null;
  let loaded = false;
  let existingIds = [];
  let lastValid = null;
  let timer = null;
  const t = () => T[lang];

  function setSummary(text, kind) {
    const s = $('val-summary');
    s.textContent = text;
    s.className = 'val-summary' + (kind ? ' val-summary-' + kind : '');
  }

  function problemItem(err) {
    const li = ui.el('li', 'val-item');
    const where = core.displayPath(err.path);
    if (where) li.appendChild(ui.el('code', 'val-path', where));
    li.appendChild(ui.el('span', 'val-msg', core.formatError(err, lang)));
    return li;
  }

  function validate() {
    const errorsBox = $('val-errors'), warnBox = $('val-warnings'), okBox = $('val-ok');
    errorsBox.textContent = ''; warnBox.textContent = '';
    errorsBox.hidden = true; warnBox.hidden = true; okBox.hidden = true;
    $('val-preview').textContent = '';
    lastValid = null;
    if (!schema) { if (loaded) setSummary(t().schemaError, 'bad'); else setSummary(t().idle, ''); return; }
    const text = $('val-text').value;
    if (!text.trim()) { setSummary(t().idle, ''); return; }
    const result = core.parseManifestText(text, schema, { existingIds });
    result.warnings.forEach((w) => warnBox.appendChild(problemItem(w)));
    warnBox.hidden = result.warnings.length === 0;
    if (!result.valid) {
      setSummary(t().bad(result.errors.length), 'bad');
      result.errors.forEach((e) => errorsBox.appendChild(problemItem(e)));
      errorsBox.hidden = false;
      return;
    }
    setSummary(t().ok, 'ok');
    lastValid = result.manifest;
    $('val-preview').appendChild(ui.card(result.manifest, lang, { detail: false }));
    okBox.hidden = false;
  }

  function schedule() { clearTimeout(timer); timer = setTimeout(validate, 150); }

  function applyLanguage(next) {
    lang = next;
    ui.applyChrome(lang, t(), { ar: 'تحقق من مشروعك — Developer World | DW', en: 'Check your project — Developer World | DW' });
    validate();
  }

  async function loadJson(path) {
    const response = await fetch(path, { credentials: 'omit', cache: 'no-cache' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return response.json();
  }

  async function load() {
    try { schema = await loadJson('./project-manifest.schema.json'); } catch (_) { schema = null; }
    try {
      const dir = await loadJson('./projects.json');
      if (core.isDirectory(dir)) existingIds = dir.projects.map((p) => p.id);
    } catch (_) { existingIds = []; } // the duplicate-id warning is optional
    loaded = true;
    validate();
  }

  $('val-text').addEventListener('input', schedule);
  $('val-example').addEventListener('click', () => {
    $('val-text').value = JSON.stringify(core.exampleManifest(new Date()), null, 2);
    validate();
    $('val-text').focus();
  });
  $('val-clear').addEventListener('click', () => { $('val-text').value = ''; $('val-file').value = ''; validate(); $('val-text').focus(); });
  $('val-file').addEventListener('change', async (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (file.size > core.MAX_MANIFEST_BYTES) { $('val-text').value = ''; validate(); setSummary(t().fileTooBig, 'bad'); return; }
    try { $('val-text').value = await file.text(); validate(); } catch (_) { setSummary(t().fileRead, 'bad'); }
  });
  $('val-download').addEventListener('click', () => { if (lastValid) ui.download(`${lastValid.id}.dw-manifest.json`, core.buildManifest(lastValid)); });
  $('language-toggle').addEventListener('click', () => applyLanguage(lang === 'ar' ? 'en' : 'ar'));
  $('year').textContent = String(new Date().getFullYear());
  applyLanguage(lang);
  load();
})();

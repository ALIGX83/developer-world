/* SPDX-License-Identifier: AGPL-3.0-or-later */
/*
 * Developer World — Project Directory core logic.
 * Pure functions only: no DOM, no network, no storage. Works in the browser
 * (window.DWProjectsCore) and in Node.js (require) so it can be unit tested.
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.DWProjectsCore = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const DIRECTORY_SCHEMA = 'dw-project-directory/1';
  const MANIFEST_SCHEMA = 'dw-project-manifest/2'; // current version written by tools
  const MANIFEST_SCHEMAS = ['dw-project-manifest/1', 'dw-project-manifest/2']; // versions accepted (DEC-0017)

  /** Normalise text for forgiving Arabic/English local search. */
  function normalize(value) {
    return String(value == null ? '' : value)
      .normalize('NFKD')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // Arabic diacritics + tatweel
      .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627') // alef variants -> alef
      .replace(/\u0649/g, '\u064A') // alef maqsura -> ya
      .replace(/[\u0300-\u036F]/g, '') // Latin diacritics
      .toLocaleLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * Return a safe, normalised https URL string, or null.
   * Only absolute https URLs without embedded credentials are accepted, so
   * javascript:, data:, http:, file: and similar schemes are never rendered as links.
   */
  function safeUrl(value) {
    if (typeof value !== 'string' || value.length > 500 || /\s/.test(value)) return null;
    let url;
    try { url = new URL(value); } catch (_) { return null; }
    if (url.protocol !== 'https:') return null;
    if (url.username || url.password) return null;
    if (!url.hostname) return null;
    return url.href;
  }

  /** Build one lowercase search string covering both languages and all metadata. */
  function haystack(project, fieldLabels) {
    const labels = (project.fields || []).map((id) => {
      const l = fieldLabels && fieldLabels[id];
      return l ? [id, l.ar, l.en].join(' ') : id;
    });
    return normalize([
      project.id,
      project.title && project.title.ar, project.title && project.title.en,
      project.description && project.description.ar, project.description && project.description.en,
      labels.join(' '),
      (project.tags || []).join(' '),
      project.status, project.license, project.version,
      (project.compatibility || []).join(' '),
      (project.creators || []).map((c) => c.name).join(' ')
    ].join(' '));
  }

  /**
   * Filter projects. All search words must match (AND). Empty filters match everything.
   * criteria: { query, field, status, platform, includeSamples }
   */
  function filterProjects(projects, criteria, fieldLabels) {
    const c = criteria || {};
    const words = normalize(c.query).split(' ').filter(Boolean);
    return projects.filter((p) => {
      if (c.includeSamples === false && p.sample === true) return false;
      if (c.field && !(p.fields || []).includes(c.field)) return false;
      if (c.status && p.status !== c.status) return false;
      if (c.platform) {
        const compat = p.compatibility || [];
        if (!compat.includes(c.platform) && !compat.includes('cross-platform')) return false;
      }
      if (!words.length) return true;
      const text = haystack(p, fieldLabels);
      return words.every((w) => text.includes(w));
    });
  }

  /** Distinct sorted values of a list-valued or scalar property, for filter menus. */
  function distinct(projects, prop) {
    const set = new Set();
    projects.forEach((p) => {
      const v = p[prop];
      if (Array.isArray(v)) v.forEach((x) => set.add(x)); else if (v) set.add(v);
    });
    return Array.from(set).sort();
  }

  /** Create the exportable JSON document for a list of projects. Deep-copies public manifest fields only. */
  function buildExport(projects, now) {
    const stamp = (now instanceof Date ? now : new Date()).toISOString().slice(0, 10);
    return {
      schema: DIRECTORY_SCHEMA,
      exported: stamp,
      projects: JSON.parse(JSON.stringify(projects))
    };
  }

  /** Export a single project as a manifest document. */
  function buildManifest(project) {
    return JSON.parse(JSON.stringify(project));
  }

  /** Cheap structural check used by the browser before rendering fetched data. */
  function isDirectory(data) {
    return !!data && data.schema === DIRECTORY_SCHEMA && Array.isArray(data.projects) &&
      data.projects.every((p) => p && MANIFEST_SCHEMAS.includes(p.schema) && typeof p.id === 'string' &&
        p.title && typeof p.title.ar === 'string' && typeof p.title.en === 'string');
  }

  // ---------------------------------------------------------------------------
  // Manifest validation (v0.4.3, extended in v0.5.0). A dependency-free port of the JSON Schema subset
  // used by apps/web/data/project-manifest.schema.json and scripts/validate_project.py.
  // The schema file stays the single source of truth: callers pass it in.
  // Errors are objects { path, code, detail } so they can be shown in any language.
  // ---------------------------------------------------------------------------

  const MAX_MANIFEST_BYTES = 200 * 1024;
  const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const charLength = (str) => Array.from(str).length; // code points, same as Python len()

  function typeOf(v) {
    if (v === null) return 'null';
    return Array.isArray(v) ? 'array' : typeof v;
  }

  function stableStringify(v) {
    if (Array.isArray(v)) return '[' + v.map(stableStringify).join(',') + ']';
    if (v && typeof v === 'object') {
      return '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + stableStringify(v[k])).join(',') + '}';
    }
    return JSON.stringify(v);
  }

  /** Validate `value` against the schema subset. Returns an array of { path, code, detail }. */
  function validateSchema(value, schema, root, path) {
    path = path || '$';
    if (schema.$ref) {
      let node = root;
      schema.$ref.replace(/^#\//, '').split('/').forEach((part) => { node = node[part]; });
      return validateSchema(value, node, root, path);
    }
    const errors = [];
    const add = (code, detail) => errors.push({ path, code, detail: detail || {} });
    if (schema.type && typeOf(value) !== schema.type) return [{ path, code: 'type', detail: { expected: schema.type, actual: typeOf(value) } }];
    if (hasOwn(schema, 'const') && value !== schema.const) add('const', { expected: schema.const });
    if (schema.enum && !schema.enum.includes(value)) add('enum', { value, allowed: schema.enum });
    if (typeof value === 'string') {
      // ASCII-only \d and end-of-string anchors: the same behaviour as the Python validator.
      if (schema.pattern && !new RegExp(schema.pattern).test(value)) add('pattern', { pattern: schema.pattern });
      if (schema.minLength != null && charLength(value) < schema.minLength) add('minLength', { limit: schema.minLength });
      if (schema.maxLength != null && charLength(value) > schema.maxLength) add('maxLength', { limit: schema.maxLength });
    }
    if (Array.isArray(value)) {
      if (schema.minItems != null && value.length < schema.minItems) add('minItems', { limit: schema.minItems });
      if (schema.maxItems != null && value.length > schema.maxItems) add('maxItems', { limit: schema.maxItems });
      if (schema.uniqueItems && new Set(value.map(stableStringify)).size !== value.length) add('unique');
      if (schema.items) value.forEach((v, i) => errors.push(...validateSchema(v, schema.items, root, `${path}[${i}]`)));
    }
    if (typeOf(value) === 'object') {
      (schema.required || []).forEach((key) => { if (!hasOwn(value, key)) add('required', { key }); });
      const props = schema.properties || {};
      if (schema.additionalProperties === false) {
        Object.keys(value).forEach((key) => { if (!hasOwn(props, key)) add('unexpected', { key }); });
      }
      Object.keys(value).forEach((key) => {
        if (hasOwn(props, key)) errors.push(...validateSchema(value[key], props[key], root, `${path}.${key}`));
      });
    }
    return errors;
  }

  /** True only for real calendar dates written as YYYY-MM-DD (rejects 2026-13-45, 2026-02-30). */
  function isRealDate(text) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(text));
    if (!m) return false;
    const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
    if (y < 1) return false;
    const date = new Date(0);
    date.setUTCFullYear(y, mo - 1, d);
    return date.getUTCFullYear() === y && date.getUTCMonth() === mo - 1 && date.getUTCDate() === d;
  }

  /**
   * Validate one manifest object: schema rules plus the semantic rules the schema cannot express
   * (real calendar date, links that the site would actually render). Returns { valid, errors, warnings }.
   * opts.existingIds: ids already used in the directory (a duplicate is a warning, not an error).
   */
  function validateManifest(manifest, schema, opts) {
    const errors = validateSchema(manifest, schema, schema, '$');
    if (typeOf(manifest) === 'object') {
      if (typeof manifest.updated === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(manifest.updated) && !isRealDate(manifest.updated)) {
        errors.push({ path: '$.updated', code: 'date', detail: {} });
      }
      // DEC-0017: readme/changelog exist only from version 2 on.
      if (manifest.schema === 'dw-project-manifest/1') {
        ['readme', 'changelog'].forEach((key) => {
          if (hasOwn(manifest, key)) errors.push({ path: `$.${key}`, code: 'needsV2', detail: { key } });
        });
      }
      if (Array.isArray(manifest.links)) {
        manifest.links.forEach((link, i) => {
          if (link && typeof link.url === 'string' && /^https:\/\/[^\s]+$/.test(link.url) && link.url.length <= 500 && safeUrl(link.url) === null) {
            errors.push({ path: `$.links[${i}].url`, code: 'unsafeUrl', detail: {} });
          }
        });
      }
    }
    const warnings = [];
    const existing = (opts && opts.existingIds) || [];
    if (typeOf(manifest) === 'object' && typeof manifest.id === 'string' && existing.includes(manifest.id)) {
      warnings.push({ path: '$.id', code: 'duplicateId', detail: { id: manifest.id } });
    }
    return { valid: errors.length === 0, errors, warnings };
  }

  /** Parse pasted/imported text and validate it as a single manifest. Never throws. */
  function parseManifestText(text, schema, opts) {
    const raw = String(text == null ? '' : text).replace(/^\uFEFF/, '');
    if (!raw.trim()) return { valid: false, manifest: null, errors: [{ path: '$', code: 'empty', detail: {} }], warnings: [] };
    if (raw.length > MAX_MANIFEST_BYTES) return { valid: false, manifest: null, errors: [{ path: '$', code: 'tooLarge', detail: { limit: MAX_MANIFEST_BYTES } }], warnings: [] };
    let data;
    try { data = JSON.parse(raw); } catch (e) {
      return { valid: false, manifest: null, errors: [{ path: '$', code: 'json', detail: { message: String(e && e.message || e) } }], warnings: [] };
    }
    if (typeOf(data) === 'object' && data.schema === DIRECTORY_SCHEMA) {
      return { valid: false, manifest: null, errors: [{ path: '$', code: 'isDirectory', detail: {} }], warnings: [] };
    }
    const result = validateManifest(data, schema, opts);
    return { valid: result.valid, manifest: result.valid ? data : null, errors: result.errors, warnings: result.warnings };
  }

  /** A valid starting manifest for contributors to edit (never marked as a sample). */
  function exampleManifest(now) {
    const stamp = (now instanceof Date ? now : new Date()).toISOString().slice(0, 10);
    return {
      schema: MANIFEST_SCHEMA,
      id: 'my-first-project',
      title: { ar: 'اسم مشروعي', en: 'My project name' },
      description: { ar: 'وصف قصير لمشروعي: ما هو، ولمن، وماذا يفعل.', en: 'A short description of my project: what it is, who it is for and what it does.' },
      fields: ['games'],
      tags: ['example'],
      status: 'idea',
      license: 'MIT',
      creators: [{ name: 'My pseudonym', type: 'human' }],
      version: '0.1.0',
      compatibility: ['web'],
      links: [],
      readme: { ar: 'اكتب هنا نصاً عادياً يشرح مشروعك: كيف يعمل وكيف يبدأ الناس باستخدامه أو المساهمة فيه.', en: 'Write plain text here that explains your project: how it works and how people can start using it or contributing.' },
      updated: stamp
    };
  }

  const TYPE_NAMES = {
    ar: { object: 'كائن { }', array: 'قائمة [ ]', string: 'نص', boolean: 'صح/خطأ (true/false)', number: 'رقم', null: 'فارغ (null)' },
    en: { object: 'an object { }', array: 'a list [ ]', string: 'text', boolean: 'true/false', number: 'a number', null: 'null' }
  };
  const PATTERN_HINTS = {
    '^[a-z0-9]+(-[a-z0-9]+)*$': { ar: 'حروف إنجليزية صغيرة وأرقام وشرطات بينها فقط، مثل my-game', en: 'lowercase English letters, digits and single hyphens only, like my-game' },
    '^\\d+\\.\\d+\\.\\d+(-[0-9A-Za-z.-]+)?$': { ar: 'رقم إصدار مثل 1.0.0 أو 0.2.1-beta', en: 'a version number like 1.0.0 or 0.2.1-beta' },
    '^\\d{4}-\\d{2}-\\d{2}$': { ar: 'تاريخ بصيغة سنة-شهر-يوم مثل 2026-12-07', en: 'a date written year-month-day, like 2026-12-07' },
    '^https://[^\\s]+$': { ar: 'رابط يبدأ بـ https:// وبلا مسافات', en: 'a link that starts with https:// and has no spaces' }
  };
  const MESSAGES = {
    ar: {
      required: (d) => `الحقل المطلوب «${d.key}» غير موجود.`,
      unexpected: (d) => `الحقل «${d.key}» غير معروف وغير مسموح (الصيغة لا تقبل حقولاً إضافية، حمايةً للخصوصية).`,
      type: (d) => `نوع القيمة غير صحيح؛ المتوقع ${TYPE_NAMES.ar[d.expected] || d.expected}.`,
      const: (d) => `يجب أن تكون القيمة ${JSON.stringify(d.expected)} بالضبط.`,
      enum: (d, p) => `القيمة ${JSON.stringify(d.value)} غير مسموح بها. المسموح: ${d.allowed.join('، ')}.` + (p === '$.license' ? ' (قاعدة المؤسس: تراخيص حرة فقط؛ لا unknown ولا NC ولا ND.)' : ''),
      pattern: (d) => `الصيغة غير صحيحة؛ المطلوب: ${(PATTERN_HINTS[d.pattern] || { ar: 'الصيغة ' + d.pattern }).ar}.`,
      minLength: () => 'النص فارغ.',
      maxLength: (d) => `النص أطول من الحد المسموح (${d.limit} حرفاً).`,
      minItems: (d) => `يلزم ${d.limit === 1 ? 'عنصر واحد على الأقل' : d.limit + ' عناصر على الأقل'}.`,
      maxItems: (d) => `عدد العناصر أكبر من الحد المسموح (${d.limit}).`,
      unique: () => 'توجد عناصر مكررة.',
      date: () => 'هذا التاريخ غير موجود في التقويم (مثل 2026-13-45).',
      unsafeUrl: () => 'الرابط غير آمن: يجب أن يكون https:// بلا اسم مستخدم أو كلمة مرور ولا يتجاوز 500 حرف.',
      duplicateId: (d) => `المعرّف «${d.id}» مستخدم فعلاً في الدليل؛ اختر معرّفاً آخر أو حدّث الإدخال القديم بدل إضافة نسخة.`,
      empty: () => 'الصق ملف manifest بصيغة JSON أو ابدأ بالمثال.',
      tooLarge: (d) => `النص كبير جداً (الحد ${Math.round(d.limit / 1024)} كيلوبايت).`,
      json: (d) => `ليس JSON صالحاً: ${d.message}`,
      needsV2: (d) => `الحقل «${d.key}» متاح فقط في الإصدار 2؛ غيّر schema إلى "dw-project-manifest/2".`,
      isDirectory: () => 'هذا ملف دليل كامل (dw-project-directory/1). الصق manifest مشروع واحد فقط.'
    },
    en: {
      required: (d) => `The required field "${d.key}" is missing.`,
      unexpected: (d) => `The field "${d.key}" is unknown and not allowed (the format accepts no extra fields, to protect privacy).`,
      type: (d) => `Wrong kind of value; expected ${TYPE_NAMES.en[d.expected] || d.expected}.`,
      const: (d) => `The value must be exactly ${JSON.stringify(d.expected)}.`,
      enum: (d, p) => `The value ${JSON.stringify(d.value)} is not allowed. Allowed: ${d.allowed.join(', ')}.` + (p === '$.license' ? ' (Founder rule: free licenses only; no unknown, NC or ND.)' : ''),
      pattern: (d) => `Wrong format; expected ${(PATTERN_HINTS[d.pattern] || { en: 'the pattern ' + d.pattern }).en}.`,
      minLength: () => 'The text is empty.',
      maxLength: (d) => `The text is longer than the limit (${d.limit} characters).`,
      minItems: (d) => `At least ${d.limit} item${d.limit === 1 ? '' : 's'} required.`,
      maxItems: (d) => `Too many items (limit ${d.limit}).`,
      unique: () => 'There are duplicate items.',
      date: () => 'This date does not exist in the calendar (for example 2026-13-45).',
      unsafeUrl: () => 'Unsafe link: it must be https:// with no username or password and at most 500 characters.',
      duplicateId: (d) => `The id "${d.id}" is already used in the directory; pick another id or update the old entry instead of adding a copy.`,
      empty: () => 'Paste a manifest in JSON format, or start from the example.',
      tooLarge: (d) => `The text is too large (limit ${Math.round(d.limit / 1024)} KB).`,
      json: (d) => `Not valid JSON: ${d.message}`,
      needsV2: (d) => `The field "${d.key}" exists only in version 2; change schema to "dw-project-manifest/2".`,
      isDirectory: () => 'This is a whole directory file (dw-project-directory/1). Paste a single project manifest only.'
    }
  };

  /** Human-readable message for an error/warning object, in 'ar' or 'en'. */
  function formatError(err, lang) {
    const table = MESSAGES[lang] || MESSAGES.en;
    const fn = table[err.code];
    return fn ? fn(err.detail || {}, err.path) : `${err.code}`;
  }

  /** Path as shown to people: "$.creators[0].type" -> "creators[0].type". */
  function displayPath(path) {
    return path === '$' ? '' : String(path).replace(/^\$\.?/, '');
  }

  return { DIRECTORY_SCHEMA, MANIFEST_SCHEMA, MANIFEST_SCHEMAS, normalize, safeUrl, haystack, filterProjects, distinct, buildExport, buildManifest, isDirectory,
    validateSchema, validateManifest, parseManifestText, isRealDate, exampleManifest, formatError, displayPath, MAX_MANIFEST_BYTES };
});

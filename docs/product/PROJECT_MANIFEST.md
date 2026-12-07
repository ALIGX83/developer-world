# Project Manifest Format — `dw-project-manifest/2` (version 1 still accepted)

دليل صيغة المشروع: ملف JSON واحد يصف مشروعاً (لعبة، أداة، حزمة موارد، مسار تعليمي…) بشكل قابل للنقل والتصدير، **بلا حساب وبلا اسم حقيقي وبلا خادم**.

This is the portable description of one project in the Developer World directory. It implements the `Project` entity from `docs/product/DOMAIN_MODEL.md` as the first piece of Milestone 1. The machine-readable contract is `apps/web/data/project-manifest.schema.json`; this page explains it.

## Files

| File | Purpose |
|---|---|
| `apps/web/data/project-manifest.schema.json` | JSON Schema (draft 2020-12) for one manifest. |
| `apps/web/data/projects.json` | The directory: `{ "schema": "dw-project-directory/1", "projects": [ …manifests… ] }`. |
| `apps/web/projects.html` + `projects.js` + `projects-core.js` | The browser UI and its testable logic. |
| `apps/web/projects-ui_new.js` | Labels and card rendering shared by the three project pages. |
| `apps/web/validate_new.html` + `validate_new.js` | **Manifest checker**: paste or import a manifest, see exact errors and a card preview (0.4.3). |
| `apps/web/project_new.html` + `project_new.js` | **Project detail page**, opened as `project_new.html?id=<project id>` (0.4.3); shows the README and changelog of version 2 manifests (0.5.0). |

## Fields

| Field | Required | Rules |
|---|---|---|
| `schema` | yes | `"dw-project-manifest/2"` (current) or `"dw-project-manifest/1"` (still accepted). |
| `id` | yes | Lowercase letters, digits and single hyphens (`my-game`), max 64 chars, unique in the directory. |
| `title`, `description` | yes | Object with both `ar` and `en` strings (description ≤ 600 chars). |
| `fields` | yes | One or more of: `programming games software modeling vfx audio animation physics ai design hardware other`. |
| `tags` | no | Up to 12 short free-form strings. |
| `status` | yes | `idea`, `active`, `beta`, `stable`, `paused`, `archived`. |
| `license` | yes | **Must be a free license** from the allowlist in the schema: `CC0-1.0`, `Unlicense`, `0BSD`, `MIT`, `ISC`, `BSD-2-Clause`, `BSD-3-Clause`, `Zlib`, `Apache-2.0`, `MPL-2.0`, `LGPL-2.1-or-later`, `LGPL-3.0-or-later`, `GPL-2.0-only`, `GPL-2.0-or-later`, `GPL-3.0-only`, `GPL-3.0-or-later`, `AGPL-3.0-only`, `AGPL-3.0-or-later`, `CC-BY-4.0`, `CC-BY-SA-4.0`, `OFL-1.1`, `Artistic-2.0`. See "Licensing rule" below. |
| `creators` | yes | At least one `{ "name", "type" }`; `type` is `human`, `ai` or `group`. **Names may be pseudonyms.** AI contributors must be marked `ai`. Never add a person's name without permission. |
| `version` | yes | `MAJOR.MINOR.PATCH`, optional pre-release suffix. |
| `compatibility` | no | `web android ios windows macos linux cross-platform`. |
| `links` | no | Up to 10 `{ "kind", "url" }`; `kind` is `repository`, `download`, `website` or `docs`; `url` **must be `https://`** with no embedded credentials. |
| `readme` | no | **Version 2 only.** Object with optional `ar` and `en` plain-text strings, 1–6000 characters each. Shown as-is on the project's page (never rendered as HTML or Markdown). Refused in version 1 (DEC-0017). |
| `changelog` | no | **Version 2 only.** Same shape and limits as `readme`; release notes as plain text. |
| `updated` | yes | `YYYY-MM-DD`. |
| `sample` | no | `true` only for placeholder entries that illustrate the format. |

No other properties are allowed. In particular there are **no e-mail, phone, address or tracking fields** by design.

## Licensing rule (DEC-0012)

Developer World is a platform of **absolute collaboration**: every project shared here may be used, modified and shared by anyone, for free. Therefore a project cannot be listed without a free license. The validator rejects:

- a missing license, `unknown`, "all rights reserved", proprietary or custom `LicenseRef-*` terms;
- non-commercial (`-NC`) and no-derivatives (`-ND`) licenses, because they forbid some forms of modification or sharing and so are not free licenses.

Two things to keep in mind (they are facts about licensing, not extra restrictions):

1. **A file with no license is not free** in law: by default the author keeps all rights, so others may not legally modify or share it. This is why a license must be named explicitly.
2. A free license normally also allows others to **reuse the work commercially** (for example selling copies). The *platform* stays free and ad-free; it cannot forbid that without making the license non-free. Copyleft licenses (GPL/AGPL/CC-BY-SA) require derived work to stay free; permissive ones (MIT/CC0/Apache) do not. Authors choose which.
3. Only submit work you created or have the right to license. Third-party material needs its own free license and attribution.

## Minimal example

```json
{
  "schema": "dw-project-manifest/2",
  "id": "my-little-game",
  "title": { "ar": "لعبتي الصغيرة", "en": "My Little Game" },
  "description": { "ar": "لعبة منصات قصيرة.", "en": "A short platformer." },
  "fields": ["games"],
  "status": "idea",
  "license": "MIT",
  "creators": [{ "name": "anon_dev", "type": "human" }],
  "version": "0.1.0",
  "updated": "2026-12-07"
}
```

## How to publish or update a project (no accounts needed)

1. Open `apps/web/validate_new.html` (the manifest checker), press "Start from a ready example" or paste your own JSON, and fix every error it lists until the result turns green. It runs only in your browser; nothing is uploaded or stored. Or copy the example above by hand and fill in your project's real data. Only use a license you are entitled to apply, and keep third-party provenance in `THIRD_PARTY_NOTICES.md` or next to the project.
2. Download the valid manifest from the checker (or copy your text) and add the object to the `projects` array in `apps/web/data/projects.json` (or change your existing entry and bump `version` / `updated`).
3. Run `python3 scripts/validate_project.py` and `python3 -m unittest discover -s tests -v`. The validator rejects unknown fields, bad enums, non-`https` links and duplicate ids.
4. Submit the change as a contribution following `docs/governance/CONTRIBUTING.md`.

## Rules beyond the JSON Schema

Both the repository validator (`scripts/validate_project.py`) and the browser checker apply, in addition to the schema file:

- `updated` must be a real calendar date (`2026-13-45` and `2026-02-30` are rejected);
- every link must be one the site would actually render: `https`, a host, no username or password, no whitespace, at most 500 characters;
- patterns use ASCII digits only (Arabic-Indic digits are not accepted in versions or dates) and a trailing `$` means the true end of the text (no trailing newline);
- a duplicate `id` is an error when it appears twice in the directory file, and only a warning in the checker (the checker cannot know whether you are updating your own entry).

`tests/test_manifest_parity_new.py` runs the same set of good and bad manifests through both validators and fails if they ever disagree.

## Behaviour guarantees of the directory UI

- One same-origin `fetch` of `./data/projects.json`; every search and filter then runs in memory. Queries are never transmitted or stored.
- Search is Arabic/English aware (diacritics, tatweel and alef/ya variants are folded) and requires all typed words to match.
- Project text is rendered with `textContent` only; links are rendered only if they pass `safeUrl()` (`https`, no credentials, ≤ 500 chars) and open with `rel="noopener noreferrer nofollow"`.
- Export buttons create JSON in the browser (`Blob` download); nothing is uploaded.
- The checker reads pasted text or a chosen file locally (File API); the text is not stored, and a page reload clears it.
- The detail page reads `?id=` (and optional `?lang=en`) from the address only to choose what to show; it writes nothing to the address, cookies or storage (DEC-0015).

## Not yet implemented (planned)

Project detail pages, README/changelog rendering, importing a manifest into the directory from the browser, signatures/hashes for downloads, and any server-side storage. See `docs/handoff/NEXT_TASKS.md`.

## Upgrading a manifest from version 1 to version 2

1. Change `"schema"` to `"dw-project-manifest/2"`.
2. Optionally add `readme` and/or `changelog`, for example `"readme": { "ar": "…", "en": "…" }`. One language is enough; the page shows the other one with a note.
3. Paste the file into `validate_new.html` to check it. A version 1 file that already contains `readme` or `changelog` is rejected with an explanation.

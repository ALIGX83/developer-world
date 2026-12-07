# Roadmap — Developer World

Roadmap items describe intended work, not promises of delivery dates. Mark a task complete only after implementation and verification.

## Milestone 0 — Foundations (completed in 0.3.0)

- [x] Project name, DW primary mark, DEV W alternate mark, and FREE WORLD principles.
- [x] Constitution, vision, platform blueprint, legal drafts, AI handoff protocol, and contributor register.
- [x] Responsive static website with Arabic/English toggle and local search across creation fields and platform spaces.
- [x] No third-party runtime dependencies, cookies, ads, or analytics in the starter site.
- [x] Basic offline app-shell cache.

## Milestone 1 — Public project directory (in progress: MVP delivered in 0.4.0)

- [x] Project cards with descriptions, tags, status, license, authorship, and repository/download links. *(0.4.0, static sample data)*
- [x] Search and filters that work without sending queries to a third party. *(0.4.0, in-browser only)*
- [x] Export project metadata in a documented JSON format (`dw-project-manifest/1`). *(0.4.0)*
- [x] Import/validate a manifest in the browser before submitting it, with exact errors and a live card preview. *(0.4.3, `validate_new.html`; same rules as the repository validator, proven by a parity test)*
- [x] Project pages with contributors, license, links, contribution instructions, and plain-text README and changelog *(0.4.3 page; README/changelog from manifest v2 in 0.5.0, DEC-0017)*.

## Milestone 2 — Contribution workflow

- [ ] Task board, issue reports, proposals, and review history.
- [ ] Fork lineage and attribution records.
- [ ] License/provenance checks for uploaded files.
- [ ] Abuse reporting and transparent moderation actions.

## Milestone 3 — Learning and community spaces

- [ ] Learning paths, tutorials, practice exercises, and downloadable learning packs.
- [ ] Discussion spaces, project rooms, and chat with clear privacy controls.
- [ ] Optional personal profiles and pseudonyms; no identity requirement for browsing or downloading.
- [ ] Accessibility and low-bandwidth improvements.

## Milestone 4 — Shared knowledge and creative library

- [ ] Reusable code, templates, art, music, sound effects, models, visual effects, tools, tutorials, and datasets.
- [ ] Search by compatibility, license, platform, version, and provenance.
- [ ] Dependency and attribution manifests.
- [ ] Community review and security labels.

## Milestone 5 — AI collaboration

- [ ] Model-agnostic agent interface for multiple AI providers and local models.
- [ ] Explicit per-project and per-task permissions.
- [ ] Sandboxed test/build execution.
- [ ] Human review before merging, publishing, deleting, or changing access.
- [ ] Audit log and reproducible agent actions.

## Milestone 6 — Federation and longevity

- [ ] Self-hosting guide and one-command deployment where feasible.
- [ ] Standard export/import and migration tools.
- [ ] Federation between independent instances using documented protocols.
- [ ] Backups, restore drills, signed releases, and maintainer succession process.

## Order of priorities

Privacy and portability are architecture requirements, not decorative features to add at the end. Build the smallest useful version of each milestone and verify it before expanding.


## Milestone 0.3 — Durable handoff and repository structure (current)

- [x] Move the web app into `apps/web/` and colocate its assets.
- [x] Organize docs by product, architecture, governance, legal, quality, and handoff.
- [x] Add canonical project knowledge and repeatable human/AI handoff files.
- [x] Add package validation and basic unit tests.

## Immediate implementation task

Build the first local-first Project Directory MVP using static JSON project manifests and local search. Do not add accounts, uploads, server APIs, cookies, or external services in that first slice.

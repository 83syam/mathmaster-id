# MathMaster ID — Agent Working Agreement

## Mission
Ship a dependable Indonesian mathematics learning application for grades VII–XII. Prioritize accurate curriculum content, clear explanations, useful practice, reliable student access, and a usable Owner workflow.

## Team and roles
- **ChatGPT Web (coordinator and integrator):** maintain priorities, architecture decisions, task boundaries, review diffs, integrate changes through GitHub, and report verified status.
- **Gemini Web (coding assistant / second opinion):** handle one clearly scoped coding or curriculum task at a time using only the files or snippets explicitly provided by the Owner. Return complete proposed changes and tests; do not claim to have changed GitHub unless an actual connected action did so.
- **Meta AI (independent reviewer):** review selected code diffs, explanations, or math exercises for logic and clarity. It is a reviewer, not the repository operator. Do not send secrets, personal data, or production configuration.
- **Owner:** approves consequential product, licensing, privacy, and production database decisions.

## Non-negotiable constraints
1. Do not add student ID or PIN. Student access uses Owner-issued random access codes.
2. Display raw access codes only once at creation; persist only a cryptographic hash.
3. Preserve the maximum of two active devices and seven-day offline license revalidation.
4. Do not alter, delete, or migrate Warung SATHORIK data or objects. Scope MathMaster database work to `mm_*` objects.
5. Never delete student accounts, learning progress, curriculum content, or license history without explicit Owner approval.
6. No paid services, upgrades, billing, or paid API usage without explicit Owner approval.
7. Never put secrets, service-role keys, access tokens, private keys, device identifiers, or personal data in source code, commits, logs, screenshots, prompts, or public issues.
8. Never ask the Owner to paste secrets into chat.
9. Do not change production database or production Edge Functions unless explicitly approved and migration reviewed.
10. Avoid repeating audits already documented in `docs/audit-awal-*.md`; fix confirmed issues instead.

## Workflow
1. Read this file and relevant project documentation first.
2. Inspect current `main`, source, and tests before proposing edits.
3. Each task must have one owner and a dedicated branch; do not have two assistants editing the same files simultaneously.
4. For Gemini Web or Meta AI work, provide only the minimum necessary files/snippets. The Owner or coordinator applies approved changes to a task branch.
5. Every code change must include regression tests where appropriate and evidence from `npm test` and `npm run build`.
6. Curriculum changes must verify calculations, answer keys, explanations, grade level, and Indonesian terminology.
7. Submit changes as a GitHub Pull Request to `main`; review before merge.
8. Never report a feature complete because code merely exists. Require passing tests and end-to-end evidence for student flows.
9. Stop and ask if a change risks data loss, licensing, privacy, or unclear requirements.

## Release focus
1. Finish Owner workflow for random access codes.
2. Finish student activation/login without student ID/PIN.
3. Validate curriculum reader and content for grades VII–XII.
4. Complete practice, feedback, scoring, and progress.
5. Implement and test downloaded lessons, offline practice, and safe sync.
6. Run a full Owner-to-student end-to-end pilot.
7. Fix release blockers and publish.

## Required task report
- Behavior changed
- Files and database objects changed
- Tests and build results (actual output)
- Manual tests still required
- Security/privacy/data impact
- Confirmation that no secrets or Warung SATHORIK data were touched

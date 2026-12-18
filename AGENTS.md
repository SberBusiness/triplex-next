# Triplex-Next — AI Agent Instructions

This file is an entry point. Canonical non-negotiable rules live in
`docs/ai/codestyle.md` and the linked detailed guides.

## Read before working with components

**Main context file:** `docs/ai/CONTEXT.md`
Contains: tech stack, component structure, naming conventions, design tokens,
prop addition workflow, invariants.

**Component-specific docs:** `src/components/{ComponentName}/{ComponentName}-ai.md`
Example: `src/components/Button/Button-ai.md`

Always use `docs/ai/CONTEXT.md` + `docs/ai/codestyle.md`.

If `{ComponentName}-ai.md` does not exist yet:
- inspect the component source, stories, and tests
- follow the local pattern of that component
- do not create a new `*-ai.md` file unless the task explicitly asks for it

**Template for new components:** `docs/ai/template-ai.md`

**AI-Ready progress tracker:** `docs/ai/ROADMAP.md`

---

## Development conventions

| Topic | File |
|---|---|
| Codestyle (TS, React, LESS, principles) | `docs/ai/codestyle.md` |
| Testing (unit, visual, e2e) | `docs/ai/tests.md` |
| Stories (structure, examples, checklist) | `docs/ai/stories-guide.md` |
| Commits, branches, PR workflow | `docs/ai/commits.md` |
| AI refactoring (rules for ROADMAP refactor column) | `docs/ai/ai-refactoring.md` |

---

## Reusable skills (procedures)

Procedure-style instructions for common tasks live under `.agents/skills/`.
Each is a `SKILL.md` file describing a focused workflow. Read the relevant
`SKILL.md` and follow its steps when the task matches.

| Skill | Use it when |
|---|---|
| `.agents/skills/update-component-ai-md/SKILL.md` | Creating or updating `{Component}-ai.md` from current sources |
| `.agents/skills/commit-component/SKILL.md` | Composing a commit message and staging changes per `docs/ai/commits.md` |
| `.agents/skills/release/SKILL.md` | Releasing a new version: runs the React 17 half first, then the React 18 one, so that `latest` ends up on `1.Y.0` |
| `.agents/skills/release-react17/SKILL.md` | First half: releasing `0.Y.0` from `release-0`; merging `main` into `release-0` is done by a human beforehand |
| `.agents/skills/release-react18/SKILL.md` | Second half: releasing `1.Y.0` from `main`, which moves the npm `latest` tag onto it |
| `.agents/skills/release-auto/SKILL.md` | Reporting on the weekly release run; the release itself runs in GitHub Actions (`release-weekly.yml`) |
| `.agents/skills/take-task/SKILL.md` | Picking up a Linear task `TRI-XXX` and starting work on it |
| `.agents/skills/finish-task/SKILL.md` | Wrapping up a Linear task after the commit: summary comment, PR linkage |
| `.agents/skills/create-task/SKILL.md` | Creating a well-formed Linear task from a short description |
| `.agents/skills/address-pr-feedback/SKILL.md` | Working through reviewer comments on a PR |
| `.agents/skills/update-visual-baselines/SKILL.md` | Refreshing `__screenshots__/` baselines via the CI workflow |
| `.agents/skills/performance-review/SKILL.md` | Profiling a component family and recording measured findings in the [performance registry](docs/ai/PERFORMANCE.md) |
| `.agents/skills/sync-roadmap/SKILL.md` | Reconciling `docs/ai/ROADMAP.md` with the Linear project |

These files are runtime-neutral. Claude Code discovers them automatically via
symlinks under `.claude/skills/`, making each slash-invocable by its name
(`/update-component-ai-md`, `/commit-component`, `/release`, …). Other agent
runtimes should read the source files directly.

Keep this table in sync with the skills table in `CLAUDE.md` — both list the
same set.

---

## Typical task: add a prop to an existing component

1. Read `docs/ai/CONTEXT.md`
2. Read `docs/ai/codestyle.md` and the guide for the area you touch
3. If present, read `src/components/{ComponentName}/{ComponentName}-ai.md`
4. Read the component source code, stories, and tests
5. Make changes: TSX → LESS → story → tests
6. Update release notes (`stories/release-notes/v1/<version>.mdx`): a public API or observable behaviour change gets a substantive entry, a refactoring with nothing new for the consumer gets a single line
7. If `{ComponentName}-ai.md` exists, update the "История изменений" section per `docs/ai/template-ai.md`: only API, behaviour and AI refactoring changes (stories, tests and docs edits do not go there). Entries are ordered by date from oldest to newest. Insert each new entry according to its date, usually at the end of the table. Preserve the relative order of existing entries.

## Verification before finishing

- Do not finish after code edits without at least one verification step.
- For docs/config-only changes: self-check links, examples, commands and cross-file consistency.
- For component or logic changes: run lints/diagnostics for edited files and a focused unit test when the change affects public behavior.
- For story changes with visible UI impact: make sure the changed state is covered by an existing story or a new story/Visual tests story.
- For accessibility, focus-management, keyboard or overlay behavior changes: prefer adding or updating a focused automated test.
- If you could not run a relevant check, say so explicitly in the final response.

## Tech stack

React 18 + TypeScript strict + LESS Modules + Vite + Storybook 10

## Key constraints

- `forwardRef` is mandatory on all components — never remove it
- Public API (prop names, types, enum values) is a breaking change
- All barrel exports in `index.ts` must remain
- Use `clsx` for className merging, never string concatenation
- No hardcoded colors — use CSS variables from design tokens (tokenizing `transparent` is optional)
- New or fully rewritten stories should follow `docs/ai/stories-guide.md` modern pattern
- Small changes in legacy stories/tests should preserve the local file pattern unless migration is part of the task

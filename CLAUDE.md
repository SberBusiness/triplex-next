# Triplex-Next — Инструкции для Claude Code

Этот файл — entry point. Канонические обязательные правила находятся в
`docs/ai/codestyle.md` и в связанных подробных гайдах.

## Обязательно прочитай перед работой с компонентами

**Главный контекстный файл:** `docs/ai/CONTEXT.md`
Содержит: стек, структуру компонентов, naming conventions, дизайн-токены,
воркфлоу добавления props, инварианты.

**Документация конкретного компонента:** `src/components/{ComponentName}/{ComponentName}-ai.md`
Пример: `src/components/Button/Button-ai.md`

Всегда используй `docs/ai/CONTEXT.md` + `docs/ai/codestyle.md`.

Если `{ComponentName}-ai.md` ещё нет:
- изучи исходники компонента, stories и тесты
- следуй локальному паттерну компонента
- не создавай новый `*-ai.md`, если это не часть задачи

**Шаблон для новых компонентов:** `docs/ai/template-ai.md`

**Прогресс AI-Ready перехода:** `docs/ai/ROADMAP.md`

---

## Конвенции разработки

| Тема | Файл |
|---|---|
| Codestyle (TS, React, LESS, принципы) | `docs/ai/codestyle.md` |
| Тестирование (unit, visual, e2e) | `docs/ai/tests.md` |
| Stories (структура, примеры, чек-лист) | `docs/ai/stories-guide.md` |
| Коммиты, ветки, PR-воркфлоу | `docs/ai/commits.md` |
| AI refactoring (правила рефакторинга по ROADMAP) | `docs/ai/ai-refactoring.md` |

---

## Кастомные агенты и skills

Специализированные помощники, заточенные под конвенции этого репозитория.
Используй их вместо ручного исполнения — они уже знают про forwardRef,
React 17 совместимость, modern story pattern, формат коммитов и т.д.

- Субагенты — `.claude/agents/` (Claude Code-специфичный формат).
- Skills — `.agents/skills/` (runtime-нейтральные); в Claude Code доступны
  через симлинки в `.claude/skills/` как `/`-команды.

| Имя | Тип | Назначение |
|---|---|---|
| `ai-ready-builder` | агент | Оркестратор Phase 1 ROADMAP для одного компонента |
| `component-refactorer` | агент | AI-рефакторинг + unit-тесты по `ai-refactoring.md` |
| `story-writer` | агент | Storybook stories по `stories-guide.md` (modern pattern) |
| `change-reviewer` | агент | Read-only ревью diff'а перед коммитом |
| `pr-reviewer` | агент | Ревью созданного PR «с чистого листа», комментарии в GitHub (автоматически в финале задач Linear) |
| `update-component-ai-md` | skill | Создаёт/обновляет `{Component}-ai.md` |
| `commit-component` | skill | Коммит по `commits.md` (по явной просьбе; в финале задачи Linear — автоматически, с пушем и PR) |
| `release` | skill | Оркестратор релиза: запускает `release-react17`, затем `release-react18` — порядок обратен номерам версий, чтобы `latest` остался на `1.Y.0` |
| `release-react17` | skill | Первая половина: релиз `0.Y.0` из `release-0`; перелитие `main` → `release-0` делает человек заранее |
| `release-react18` | skill | Вторая половина: релиз `1.Y.0` из `main` — версия, PR из `prerelease-X.Y.0`, мерж, GitHub Release, публикация, `latest` встаёт на `1.Y.0` |
| `release-auto` | skill | Отчёт по итогам еженедельного релиза: читает прогон `release-weekly.yml`, пишет резюме в Linear. Сам релиз делает GitHub Actions |
| `update-visual-baselines` | skill | Baseline-скриншоты через CI-workflow + чистка orphan (автоматически в финале задач Linear) |
| `address-pr-feedback` | skill | Отработка комментариев ревьюеров в PR: триаж → план → правки → ответы → резолв тредов |
| `take-task` | skill | Взять задачу `TRI-XXX` из Linear: план → In Progress → ветка → агент → автокоммит + PR |
| `finish-task` | skill | Финализация задачи Linear: резюме, линковка PR (автоматически в финале задач Linear) |
| `create-task` | skill | Создать оформленную задачу в Linear из короткого описания |
| `performance-review` | skill | Замеры производительности семейства и обновление [реестра](docs/ai/PERFORMANCE.md) |
| `sync-roadmap` | skill | Сверка `docs/ai/ROADMAP.md` с проектом «AI-Ready Phase 1» в Linear |

**Подробности и сценарии вызова:** [`.claude/README.md`](./.claude/README.md).

---

## Типичный запрос

Когда тебя просят изменить компонент:
1. Прочитай `docs/ai/CONTEXT.md`
2. Прочитай `docs/ai/codestyle.md` и нужный тематический гайд
3. Если файл существует, прочитай `src/components/{ComponentName}/{ComponentName}-ai.md`
4. Изучи исходный код компонента, stories и тесты
5. Внеси изменения: TSX → LESS → story → тесты
6. Обнови release notes (`stories/release-notes/v1/<версия>.mdx`): при изменении публичного API или наблюдаемого поведения — по существу, при рефакторинге без изменений для потребителя — одной строкой
7. Если `{ComponentName}-ai.md` существует, обнови раздел "История изменений" по правилам `docs/ai/template-ai.md`: только изменения API, поведения и AI-рефакторинг (правки stories, тестов и документации туда не пишутся). Записи упорядочены по дате от старых к новым. Новую запись вставляй по её дате, обычно в конец таблицы. Сохраняй относительный порядок существующих записей.

## Проверка перед завершением задачи

- Не завершай задачу после кодовых изменений без хотя бы одного шага проверки.
- Для правок документации и конфигов: проверь ссылки, команды, примеры и согласованность между файлами.
- Для изменений компонентов и логики: запусти `npx tsc --noEmit` для проверки типов затронутых файлов и по возможности запусти focused unit test, если меняется публичное поведение.
- Для story-изменений с визуальным эффектом: проверь, что состояние покрыто существующей story или добавь новую story / `Visual tests`.
- Для правок accessibility, focus management, keyboard navigation и overlay-поведения предпочитай добавить или обновить точечный автотест.
- Если релевантную проверку не удалось запустить, явно сообщи об этом в финальном ответе.

## Стек

React 18 + TypeScript strict + LESS Modules + Vite + Storybook 10

## Ключевые ограничения

- `forwardRef` обязателен на всех компонентах — никогда не убирай
- Публичный API (имена props, типы, значения enum) — это breaking change
- Все barrel-экспорты в `index.ts` должны сохраняться
- Используй `clsx` для className — никогда не конкатенировать строки
- Нет hardcoded цветов — только CSS-переменные из дизайн-токенов (tokenizing `transparent` is optional)
- Новые или полностью переписанные stories следуют modern pattern из `docs/ai/stories-guide.md`
- Небольшие правки в legacy stories/тестах сохраняют локальный паттерн файла, если миграция не часть задачи

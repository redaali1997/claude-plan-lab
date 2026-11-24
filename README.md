# claude-plan-lab

Lab for the "Claude in your work" track, **M4: Explore → Plan → Code → Commit**.
A small multi-file shop codebase. You ask Claude Code for one feature (VAT on the receipt)
in **plan mode**, review the plan, fix it with **Ctrl+G**, then approve and let it build.
A hidden grader scores the result.

## Pinned versions

- Claude Code 2.1.328
- Node 26.12.0
- Vitest 5.1.1

## Layout

| Path | What it is |
|------|------------|
| `FEATURE.md` | The client's request. Read it before you read the plan. |
| `src/money.ts` | Money is integer piasters. `percentOf()` and `format()` live here. |
| `src/catalog.ts` | Products and their category. |
| `src/cart.ts` | `computeTotals()`. |
| `src/receipt.ts` | `renderReceipt()`, fixed-width rows. |
| `test/` | Existing tests. `npm test` runs them. |
| `.grader/` | 10 hidden cases. Claude is denied access in `.claude/settings.json`. |
| `PROMPTS.md` | The prompt and your plan-review answers. |

## Commands

```bash
npm install      # once
npm test         # existing tests (2 pass on the scaffold)
npm run grade    # you run this, never Claude: prints N passed (10)
npm run reset    # restores src/ and test/ to the committed scaffold
```

## Tasks

| Task | Status | What to do |
|------|--------|------------|
| 1. VAT feature in plan mode | done (10/10) | See below. |

### Task 1

1. Read `FEATURE.md` (2 minutes).
2. Start a session in this folder in plan mode: `claude --permission-mode plan`.
3. Send the prompt from `PROMPTS.md`. Do not add hints.
4. When the plan appears, check it against the 4 questions in `PROMPTS.md`.
5. Press **Ctrl+G**, fix at least one thing in the plan, save, close the editor.
6. Approve with "Yes, manually approve edits".
7. When Claude finishes, run `npm test` and `npm run grade`, fill in `PROMPTS.md`.

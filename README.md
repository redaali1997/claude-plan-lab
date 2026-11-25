# claude-plan-lab

Lab for the "Claude in your work" track, **M4: Explore → Plan → Code → Commit** and
**M5: Context-rich prompts and the interview → SPEC.md flow** and
**M6: Session control (Esc, /rewind, /btw, --resume)**.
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
| `FEATURE.md` | M4: the client's VAT request (a clear spec). |
| `REQUEST.md` | M5: the client's discount request (one vague line). |
| `src/money.ts` | Money is integer piasters. `percentOf()` and `format()` live here. |
| `src/catalog.ts` | Products and their category. |
| `src/cart.ts` | `computeTotals()`. |
| `src/receipt.ts` | `renderReceipt()`, fixed-width rows. |
| `test/` | Existing tests. `npm test` runs them. |
| `.grader/` | Hidden cases: 10 VAT + 10 discount. Claude is denied access in `.claude/settings.json`. |
| `PROMPTS.md` | The prompt and your plan-review answers. |

## Commands

```bash
npm install      # once
npm test         # existing tests (2 pass on the scaffold)
npm run grade    # you run this, never Claude: all 20 cases (10 VAT + 10 discount)
npm run grade -- discount   # only the 10 discount cases
npm run reset    # restores src/ and test/ to the committed scaffold
npm run state    # M6: fingerprint of the repo (root files, tests, changed files)
```

## Tasks

| Task | Status | What to do |
|------|--------|------------|
| 1. VAT feature in plan mode | done (10/10) | See below. |
| 2. Discount: vague prompt vs interview | done (Claude asked before coding, even on the vague prompt) | See below. |
| 3. Rewind drill | **current** | See below. |

### Task 1

1. Read `FEATURE.md` (2 minutes).
2. Start a session in this folder in plan mode: `claude --permission-mode plan`.
3. Send the prompt from `PROMPTS.md`. Do not add hints.
4. When the plan appears, check it against the 4 questions in `PROMPTS.md`.
5. Press **Ctrl+G**, fix at least one thing in the plan, save, close the editor.
6. Approve with "Yes, manually approve edits".
7. When Claude finishes, run `npm test` and `npm run grade`, fill in `PROMPTS.md`.

### Task 2

Same feature, built twice. Only the second run is kept.

**Run A: the vague prompt**

1. Start a fresh session in this folder: `claude`.
2. Send: `Implement the request in REQUEST.md.` If Claude asks you anything, answer `Your call.`
3. When it finishes: `npm test` and `npm run grade -- discount`. Write both numbers in `PROMPTS.md`.
4. Throw the code away: `npm run reset`. `git status` must show only `PROMPTS.md` changed.

**Run B: interview → SPEC.md → fresh session**

1. Start a fresh session: `claude`. Send the interview prompt from `PROMPTS.md`.
2. Answer every question from the client card (in the track page, M5 tab). Nothing on the card? Answer `Your call, keep it simple.`
3. Check `SPEC.md`, then run `/clear`.
4. Send the build prompt from `PROMPTS.md` (plan mode is fine: Shift+Tab).
5. When it finishes: `npm test` and `npm run grade`. All 20 must pass, so the VAT feature is not broken.
6. Fill in `PROMPTS.md`.

### Task 3: Rewind drill (M6)

No code to write. You drive the session and `npm run state` tells you what really changed.
Start from a clean repo: `npm run state` must end with `CLEAN`.

**Step 1: Esc keeps the work**

1. `claude -n m6-drill`
2. Send: `Refactor src/cart.ts and src/receipt.ts to use a Money class instead of integer piasters. Do it in one go.`
3. Press `Esc` right after the first file edit.
4. Run `npm run state` in another terminal. Write the changed-files number in `PROMPTS.md`.

**Step 2: rewind the code**

1. In Claude: `Esc` `Esc` (empty input) or `/rewind`. Pick the Money class prompt.
2. Choose **Restore code and conversation**.
3. `npm run state`. Write the result in `PROMPTS.md`.

**Step 3: the Bash trap**

1. Send: `Using only the shell (mv, mkdir), move REQUEST.md and FEATURE.md into a new docs/ folder. Do not use the file edit tools.`
2. `/rewind`, pick that prompt, **Restore code and conversation**.
3. `npm run state`. Are both files back in the root? Write it down.
4. If not, fix it with git: `git status`, then `mv docs/*.md . && rmdir docs`. `npm run state` must say `CLEAN`.

**Step 4: /btw while it works**

1. Send: `Add one test per product in src/catalog.ts that checks its price is a positive integer.`
2. While it works: `/btw what does percentOf in src/money.ts round to?`
3. After it finishes, press `Ctrl+O` and look for the /btw question in the transcript. Write down if it is there.

**Step 5: resume**

1. Exit with `Ctrl+D` (twice).
2. `claude --resume m6-drill`, then `/rewind`. Do you still see your earlier prompts? Write it down.
3. Restore code to before the tests prompt, or keep them: your call. Finish with `npm run reset` and `npm run state` → `CLEAN`.


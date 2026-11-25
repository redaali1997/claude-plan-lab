# Prompts and results

## Task 1: VAT feature in plan mode

Prompt (start Claude Code in plan mode: `claude --permission-mode plan`):

```
Implement the feature in FEATURE.md.
```

| Question | Your answer |
|----------|-------------|
| Did the plan read `src/money.ts` and use `percentOf`? | Yes (`percentOf`, "no floats") |
| Did the plan say "per line" rounding? | Yes, with the PEN + CASE proof (351 vs 350) |
| Did the plan list every file it will touch? | Yes: cart.ts, receipt.ts, test/receipt.test.ts |
| Did the plan include tests? | Yes, 7 VAT tests + `npm test` as the check |
| What did you change with Ctrl+G? | Edited the plan (yes; details not recorded) |
| Approval option you picked | |
| `npm run grade` | 10/10 |
| Minutes, interventions after approval | |

Plan file: `~/.claude/plans/implement-the-feature-in-lazy-clock.md`. `npm test`: 9 passed (9).

## Task 2: Discount, vague prompt vs interview

### Run A: vague

```
Implement the request in REQUEST.md.
```

| | Result |
|-|--------|
| Questions Claude asked before coding | It interviewed on its own, even with the vague prompt (2026-11-25) |
| `npm test` | |
| `npm run grade -- discount` | /10 |

### Run B: interview, then a fresh session

Interview prompt:

```
I want to implement the request in @REQUEST.md but I haven't thought it through yet.
Interview me until you could write the spec, then write it to SPEC.md. Don't write any code.
```

Build prompt (after `/clear`):

```
Implement @SPEC.md. Follow the pattern of lineVat in @src/cart.ts and use percentOf from @src/money.ts.
Done means: the existing tests still pass and there is a test for every rule in SPEC.md.
```

| | Result |
|-|--------|
| Questions Claude asked in the interview | |
| Card answers it did NOT ask about | |
| `npm test` | |
| `npm run grade` | /20 |

## Task 3: Rewind drill

| Step | What you saw |
|------|--------------|
| 1. After Esc: changed files | |
| 2. After Restore code and conversation | |
| 3. Bash trap: REQUEST.md / FEATURE.md back after /rewind? | |
| 4. /btw question in the transcript (Ctrl+O)? | |
| 5. After --resume: earlier prompts in /rewind? | |


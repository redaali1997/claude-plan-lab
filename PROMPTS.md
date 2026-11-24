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

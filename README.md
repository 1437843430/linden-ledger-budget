# linden-ledger-budget

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/1437843430/linden-ledger-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/1437843430/linden-ledger-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Linden Ledger — the Linden household's budget book, for Maya & Tom and their kids Nora (9) and Leo (6). One shared pot, four spenders, and every dollar with a job: a dashboard that shows November 2026 at a glance ($7,850 in, $4,046 out, $3,804 left, 48% saved), a transactions page where the family can add, search, filter and delete entries, eleven budget envelopes with edit-able plans, a bills page with autopay and mark-paid, four savings goals you can feed from the leftover, a six-month reports page, and a household page that splits shared costs from personal spending. October is in there too ($5,254 out), so the month switcher compares two real months, and December has started. Everything runs from static files with no network request, and anything the family adds is saved on their own device only.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. Or open `app/index.html` directly in a browser — no build step, no server needed for the site itself. `main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=6yj4kajf&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>

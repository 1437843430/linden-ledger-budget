// Linden Ledger — every page as HTML, built from the household's data.
// Each function takes the live state (month, transactions, budgets, bills,
// goals, filters) and returns a string. Nothing here fetches anything.

export const money = (n) =>
  (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const money0 = (n) =>
  (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US');
const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const pct = (a, b) => (b > 0 ? Math.round((a / b) * 100) : 0);

export function catName(categories, id) {
  return (categories.find((c) => c.id === id) || { name: id }).name;
}
export function catColor(categories, id) {
  return (categories.find((c) => c.id === id) || { color: '#94a3b8' }).color;
}
export function memberName(members, id) {
  return (members.find((m) => m.id === id) || { name: id }).name;
}

// A donut of where the money went, as inline SVG — no image, no network.
export function donut(parts, size = 190) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  const r = 70, cx = size / 2, cy = size / 2;
  let a0 = -Math.PI / 2;
  const arcs = parts
    .filter((p) => p.value > 0)
    .map((p) => {
      const a1 = a0 + (p.value / total) * Math.PI * 2;
      const large = a1 - a0 > Math.PI ? 1 : 0;
      const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      const d = `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
      a0 = a1;
      return `<path d="${d}" fill="none" stroke="${p.color}" stroke-width="26" stroke-linecap="butt"/>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${size} ${size}" class="donut" role="img" aria-label="Spending by category">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#eef0e6" stroke-width="26"/>${arcs}
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">${money0(total)}</text>
    <text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-label">spent in Nov</text>
  </svg>`;
}

// Simple vertical bars for the six-month trend.
export function bars(rows, maxV) {
  const max = maxV || Math.max(...rows.map((r) => Math.max(r.income, r.spent)), 1);
  return `<div class="bars">${rows
    .map(
      (r) => `<div class="bar-col">
        <div class="bar-pair">
          <div class="bar in" style="height:${Math.max(3, (r.income / max) * 120)}px" title="Income ${money0(r.income)}"></div>
          <div class="bar out" style="height:${Math.max(3, (r.spent / max) * 120)}px" title="Spent ${money0(r.spent)}"></div>
        </div>
        <span>${r.month}</span>
      </div>`,
    )
    .join('')}</div>
  <p class="legend"><i class="sw in"></i> Income &nbsp; <i class="sw out"></i> Spent</p>`;
}

function budgetRow(state, b) {
  const spent = state.spentByCat[b.category] || 0;
  const left = b.planned - spent;
  const p = pct(spent, b.planned);
  const over = spent > b.planned;
  return `<li class="budget-row">
    <div class="b-head"><span class="dot" style="background:${catColor(state.categories, b.category)}"></span>
      <strong>${esc(catName(state.categories, b.category))}</strong>
      <span class="b-nums">${money0(spent)} of ${money0(b.planned)}</span></div>
    <div class="meter"><div class="fill ${over ? 'over' : ''}" style="width:${Math.min(100, p)}%"></div></div>
    <div class="b-foot"><span>${p}% used</span>
      <span class="${over ? 'bad' : 'good'}">${over ? money0(-left) + ' over' : money0(left) + ' left'}</span>
      <button class="linklike" data-edit-budget="${b.category}">Edit plan</button></div>
  </li>`;
}

function txRow(state, t) {
  const c = state.categories.find((x) => x.id === t.category);
  return `<tr>
    <td>${esc(t.date.slice(5))}</td>
    <td><strong>${esc(t.payee)}</strong>${t.note ? `<br><span class="muted">${esc(t.note)}</span>` : ''}</td>
    <td><span class="chip" style="--c:${c ? c.color : '#94a3b8'}">${esc(c ? c.name : t.category)}</span></td>
    <td>${esc(memberName(state.members, t.member))}</td>
    <td class="num ${t.amount < 0 ? 'out' : 'in'}">${money(t.amount)}</td>
    <td><button class="linklike danger" data-del-tx="${t.id}">Delete</button></td>
  </tr>`;
}

export function dashboard(state) {
  const { income, spent } = state.totals;
  const left = income - spent;
  const rate = income > 0 ? Math.round(((income - spent) / income) * 100) : 0;
  const topCats = Object.entries(state.spentByCat)
    .map(([id, v]) => ({ id, value: v, color: catColor(state.categories, id), name: catName(state.categories, id) }))
    .sort((a, b) => b.value - a.value);
  const donutParts = topCats.slice(0, 6);
  const rest = spent - donutParts.reduce((s, c) => s + c.value, 0);
  if (rest > 0) donutParts.push({ id: 'other', value: rest, color: '#94a3b8', name: 'Other' });
  const payIns = state.tx.filter((t) => t.amount > 0).length;
  const upcoming = state.bills
    .filter((b) => !state.paidBills.has(b.id))
    .sort((a, b) => a.due - b.due)
    .slice(0, 4);
  const recent = [...state.tx].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 5);
  return `
  <section class="hero">
    <div>
      <p class="eyebrow">November 2026 · ${esc(state.household.name)}</p>
      <h1>Every dollar has a job.</h1>
      <p class="lede">Payday money in, bills out, and ${money0(left)} still left to play with — with
      ${money0(state.goalsSaved)} already tucked into the family's goals.</p>
      <p class="hero-cta"><a class="btn" href="#/transactions">See November's spending</a>
      <a class="btn ghost" href="#/budgets">Check the envelopes</a></p>
    </div>
    <div class="hero-card">
      <p class="muted">Left to spend this month</p>
      <p class="big">${money0(left)}</p>
      <p class="muted">of ${money0(income)} in · ${money0(spent)} out</p>
      <div class="meter tall"><div class="fill" style="width:${Math.min(100, pct(spent, income))}%"></div></div>
      <p><span class="good">${rate}% saved</span> · on track for the emergency fund</p>
    </div>
  </section>

  <section class="stats">
    <div class="stat"><span>Income</span><strong class="in">${money0(income)}</strong><small>${payIns} pay-ins · Maya, Tom + call-out</small></div>
    <div class="stat"><span>Spent</span><strong class="out">${money0(spent)}</strong><small>30 transactions · biggest: mortgage</small></div>
    <div class="stat"><span>Left to spend</span><strong>${money0(left)}</strong><small>${money0(Math.round(left / 30))} a day if it lasts to the 30th</small></div>
    <div class="stat"><span>Savings rate</span><strong>${rate}%</strong><small>Household target: 15%</small></div>
  </section>

  <section class="grid-2">
    <div class="card">
      <h2>Where November went</h2>
      <div class="donut-wrap">${donut(donutParts)}
        <ul class="cat-list">${donutParts
          .map(
            (c) => `<li><span class="dot" style="background:${c.color}"></span>${esc(c.name)}
              <strong>${money0(c.value)}</strong> <span class="muted">${pct(c.value, spent)}%</span></li>`,
          )
          .join('')}</ul>
      </div>
      <p><a href="#/reports">Full breakdown & six-month trend →</a></p>
    </div>
    <div class="card">
      <h2>Envelopes at a glance</h2>
      <ul class="budgets mini">${state.budgets.slice(0, 5).map((b) => budgetRow(state, b)).join('')}</ul>
      <p><a href="#/budgets">All 11 envelopes →</a></p>
    </div>
  </section>

  <section class="grid-2">
    <div class="card">
      <h2>Bills coming up</h2>
      <ul class="bills mini">${upcoming
        .map(
          (b) => `<li><strong>${esc(b.name)}</strong><span>${money(b.amount)} · due Nov ${b.due}</span>
            <button class="btn small" data-pay-bill="${b.id}">Mark paid</button></li>`,
        )
        .join('') || '<li>Everything is paid. Nice work.</li>'}</ul>
      <p><a href="#/bills">All bills & autopay →</a></p>
    </div>
    <div class="card">
      <h2>Goals — nearly there</h2>
      <ul class="goals mini">${state.goals
        .map(
          (g) => `<li><div class="b-head"><strong>${esc(g.name)}</strong>
            <span>${money0(g.saved)} of ${money0(g.target)}</span></div>
            <div class="meter"><div class="fill" style="width:${pct(g.saved, g.target)}%;background:${g.color}"></div></div>
            <div class="b-foot"><span>${pct(g.saved, g.target)}% · by ${esc(g.deadline)}</span></div></li>`,
        )
        .join('')}</ul>
      <p><a href="#/goals">Open the goal jar →</a></p>
    </div>
  </section>

  <section class="card">
    <h2>Latest spending</h2>
    <table class="tx"><thead><tr><th>Date</th><th>What</th><th>Category</th><th>Who</th><th>Amount</th><th></th></tr></thead>
    <tbody>${recent.map((t) => txRow(state, t)).join('')}</tbody></table>
    <p><a href="#/transactions">All ${state.tx.length} November transactions →</a></p>
  </section>`;
}

export function transactionsPage(state) {
  const f = state.filters;
  const cats = state.categories.filter((c) => c.id !== 'income');
  return `
  <h1>Transactions</h1>
  <p class="lede">Every dollar in and out of the Linden household in ${esc(state.monthLabel)}.
  Add one below — it updates the dashboard, budgets and reports straight away.</p>
  <form id="add-tx" class="card form">
    <h2>Add a transaction</h2>
    <label>Date <input type="date" name="date" value="2026-11-29" required></label>
    <label>What <input name="payee" placeholder="e.g. Fred Meyer — weekly shop" required></label>
    <label>Category <select name="category">${cats.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></label>
    <label>Amount ($) <input name="amount" type="number" step="0.01" min="0.01" placeholder="42.50" required></label>
    <label>Who <select name="member">${state.members.map((m) => `<option value="${m.id}">${esc(m.name)}</option>`).join('')}</select></label>
    <label>Type <select name="kind"><option value="out">Money out</option><option value="in">Money in</option></select></label>
    <button class="btn" type="submit">Add it</button>
    <p class="muted" id="add-msg">Saved on this device only — nothing leaves the browser.</p>
  </form>
  <div class="filters">
    <input id="q" type="search" placeholder="Search payee or note…" value="${esc(f.q)}">
    <select id="f-cat"><option value="">All categories</option>${state.categories
      .map((c) => `<option value="${c.id}" ${f.cat === c.id ? 'selected' : ''}>${esc(c.name)}</option>`)
      .join('')}</select>
    <select id="f-kind"><option value="">In & out</option>
      <option value="out" ${f.kind === 'out' ? 'selected' : ''}>Money out</option>
      <option value="in" ${f.kind === 'in' ? 'selected' : ''}>Money in</option></select>
    <span class="muted">${state.filtered.length} shown · ${money0(state.filtered.reduce((s, t) => s + t.amount, 0))} net</span>
  </div>
  <div class="card"><table class="tx"><thead><tr><th>Date</th><th>What</th><th>Category</th><th>Who</th><th>Amount</th><th></th></tr></thead>
  <tbody>${state.filtered.map((t) => txRow(state, t)).join('') || '<tr><td colspan="6">Nothing matches — try clearing the search.</td></tr>'}</tbody></table></div>`;
}

export function budgetsPage(state) {
  const totalPlanned = state.budgets.reduce((s, b) => s + b.planned, 0);
  const totalSpent = state.budgets.reduce((s, b) => s + (state.spentByCat[b.category] || 0), 0);
  return `
  <h1>Budget envelopes</h1>
  <p class="lede">One envelope per kind of spending, filled on payday. ${money0(totalSpent)} of
  ${money0(totalPlanned)} planned is gone — ${money0(totalPlanned - totalSpent)} still in the envelopes.</p>
  <div class="stats"><div class="stat"><span>Planned</span><strong>${money0(totalPlanned)}</strong></div>
  <div class="stat"><span>Spent</span><strong class="out">${money0(totalSpent)}</strong></div>
  <div class="stat"><span>Left in envelopes</span><strong>${money0(totalPlanned - totalSpent)}</strong></div></div>
  <ul class="budgets card-list">${state.budgets.map((b) => budgetRow(state, b)).join('')}</ul>
  <section class="card"><h2>How the envelopes work</h2>
  <p>Payday fills every envelope. Groceries and dining are the only ones allowed to borrow from each other —
  housing never lends. If an envelope runs dry before the month does, the household cooks from the freezer
  instead of opening a new one. November's tightest envelope is dining: ${money0((state.spentByCat.dining || 0))} of
  ${money0((state.budgets.find((b) => b.category === 'dining') || {}).planned || 0)} gone with one day left.</p></section>`;
}

export function billsPage(state) {
  const due = state.bills.filter((b) => !state.paidBills.has(b.id));
  const paid = state.bills.filter((b) => state.paidBills.has(b.id));
  const dueTotal = due.reduce((s, b) => s + b.amount, 0);
  return `
  <h1>Bills & autopay</h1>
  <p class="lede">${due.length} bills still to pay in November — ${money0(dueTotal)} left.
  ${paid.length} already paid. Autopay handles six of them; the rest need a human.</p>
  <div class="stats"><div class="stat"><span>Still to pay</span><strong class="out">${money0(dueTotal)}</strong></div>
  <div class="stat"><span>Paid so far</span><strong>${money0(paid.reduce((s, b) => s + b.amount, 0))}</strong></div>
  <div class="stat"><span>On autopay</span><strong>${state.bills.filter((b) => b.autopay).length} of ${state.bills.length}</strong></div></div>
  <section class="card"><h2>Still to pay</h2>
  <ul class="bills">${due.map((b) => `<li><div><strong>${esc(b.name)}</strong><br><span class="muted">${esc(b.note)}</span></div>
    <span>${money(b.amount)} · due Nov ${b.due} · ${b.autopay ? 'Autopay' : 'Manual'}</span>
    <button class="btn small" data-pay-bill="${b.id}">Mark paid</button></li>`).join('') || '<li>All paid — enjoy the quiet.</li>'}</ul></section>
  <section class="card"><h2>Paid</h2>
  <ul class="bills">${paid.map((b) => `<li><div><strong>${esc(b.name)}</strong><br><span class="muted">${esc(b.note)}</span></div>
    <span>${money(b.amount)} · due Nov ${b.due}</span>
    <button class="linklike" data-unpay-bill="${b.id}">Undo</button></li>`).join('') || '<li>Nothing paid yet this month.</li>'}</ul></section>`;
}

export function goalsPage(state) {
  return `
  <h1>Savings goals</h1>
  <p class="lede">${money0(state.goalsSaved)} saved across ${state.goals.length} goals.
  Add money to any jar — it comes out of this month's leftover, and the dashboard updates.</p>
  <div class="goals-grid">${state.goals
    .map(
      (g) => `<section class="card goal">
      <h2>${esc(g.name)}</h2><p class="muted">${esc(g.note)}</p>
      <p class="big">${money0(g.saved)}</p>
      <p class="muted">of ${money0(g.target)} · by ${esc(g.deadline)}</p>
      <div class="meter tall"><div class="fill" style="width:${pct(g.saved, g.target)}%;background:${g.color}"></div></div>
      <p>${pct(g.saved, g.target)}% there · ${money0(g.target - g.saved)} to go</p>
      <form class="goal-add" data-goal="${g.id}"><label>Add $ <input type="number" name="amount" min="1" step="1" value="25" required></label>
      <button class="btn small" type="submit">Add to jar</button></form>
    </section>`,
    )
    .join('')}</div>`;
}

export function reportsPage(state) {
  const rows = state.trend.map((r) => (r.month === 'Nov' ? { ...r, spent: state.totals.spent } : r));
  const topCats = Object.entries(state.spentByCat)
    .map(([id, v]) => ({ id, value: v, color: catColor(state.categories, id), name: catName(state.categories, id) }))
    .sort((a, b) => b.value - a.value);
  const avg = Math.round(rows.reduce((s, r) => s + r.spent, 0) / rows.length);
  const best = rows.reduce((m, r) => (r.spent < m.spent ? r : m), rows[0]);
  return `
  <h1>Reports</h1>
  <p class="lede">Six months of the Linden household, at a glance. November is the cheapest month since June —
  the freezer challenge is working.</p>
  <div class="stats"><div class="stat"><span>Average monthly spend</span><strong>${money0(avg)}</strong></div>
  <div class="stat"><span>Cheapest month</span><strong>${best.month} · ${money0(best.spent)}</strong></div>
  <div class="stat"><span>November vs October</span><strong class="good">${money0(state.octSpent - state.totals.spent)} less</strong></div></div>
  <section class="card"><h2>Income vs spending — Jun to Nov</h2>${bars(rows)}</section>
  <section class="grid-2">
    <div class="card"><h2>November by category</h2>
      <ul class="cat-list big">${topCats
        .map(
          (c) => `<li><span class="dot" style="background:${c.color}"></span>${esc(c.name)}
            <strong>${money0(c.value)}</strong> <span class="muted">${pct(c.value, state.totals.spent)}%</span></li>`,
        )
        .join('')}</ul></div>
    <div class="card"><h2>What November taught us</h2>
      <ul class="notes">
        <li><strong>Groceries fell $366</strong> vs October — one big shop a week, no midweek top-ups, and the Costco run did the heavy lifting.</li>
        <li><strong>Dining is the leak:</strong> $83 in two lunches out. December's envelope drops to $200.</li>
        <li><strong>Transport is $228</strong> — no car service due this month, unlike October's $342 bill. The school-run car-pool is saving a tank a month.</li>
        <li><strong>Health spiked</strong> with Leo's dentist ($85) — expected, and already in the plan.</li>
      </ul></div>
  </section>`;
}

export function householdPage(state) {
  const byMember = state.members.map((m) => {
    const txs = state.tx.filter((t) => t.member === m.id && t.amount < 0);
    const spent = txs.reduce((s, t) => s - t.amount, 0);
    const earned = state.tx.filter((t) => t.member === m.id && t.amount > 0).reduce((s, t) => s + t.amount, 0);
    return { ...m, spent, earned, count: txs.length };
  });
  const shared = state.tx.filter((t) => t.amount < 0 && t.member === 'shared').reduce((s, t) => s - t.amount, 0);
  return `
  <h1>The household</h1>
  <p class="lede">Four people, one pot. Shared costs — mortgage, utilities, the weekly shop —
  come out of the joint account first; personal spending is tracked per person so nobody has to guess.</p>
  <div class="members">${byMember
    .map(
      (m) => `<section class="card member">
      <p class="avatar" style="--c:${m.color}">${m.initials}</p>
      <h2>${esc(m.name)}</h2><p class="muted">${esc(m.role)}</p>
      <p><strong class="out">${money0(m.spent)}</strong> spent · ${m.count} purchases</p>
      ${m.earned ? `<p><strong class="in">${money0(m.earned)}</strong> earned</p>` : ''}
    </section>`,
    )
    .join('')}</div>
  <section class="card"><h2>How the pot splits</h2>
  <p>Shared household costs this month: <strong>${money0(shared)}</strong> — mortgage, bills, groceries and family
  outings, split down the middle from Maya's and Tom's paydays. The kids' money is their own: Nora's piano and
  Leo's Lego come from the kids envelope, and both of them can see their totals here.</p>
  <p>Paydays: <strong>1st &amp; 15th</strong> · Joint account: Maple Street Credit Union · Every transaction
  above is real November spending, and anything the family adds is saved on this device.</p></section>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}

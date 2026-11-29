// Linden Ledger — the wiring. Hash routes, the month switcher, and every
// control on the site: add a transaction, edit a budget envelope, mark a
// bill paid, feed a savings goal, search and filter. State the household
// changes is kept in localStorage under one key, so a reload keeps it;
// the seed data in data.js is never rewritten.
//
//   #/                dashboard
//   #/transactions    every transaction + the add form
//   #/budgets         the envelopes
//   #/bills           bills & autopay
//   #/goals           savings goals
//   #/reports         six-month trend & category breakdown
//   #/household       the four Lindens
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { HOUSEHOLD, MEMBERS, CATEGORIES, MONTHS, BUDGETS, BILLS, GOALS, TREND, TRANSACTIONS, OCTOBER_TX, DECEMBER_TX } from './data.js';
import { dashboard, transactionsPage, budgetsPage, billsPage, goalsPage, reportsPage, householdPage, missing } from './views.js';

const KEY = 'linden-ledger-v1';
const app = document.getElementById('app');
const monthLabel = document.getElementById('month-label');

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}');
  } catch {
    return {};
  }
}
function saveAll(patch) {
  const cur = loadSaved();
  localStorage.setItem(KEY, JSON.stringify({ ...cur, ...patch }));
}

let state = {
  month: '2026-11',
  filters: { q: '', cat: '', kind: '' },
  extraTx: loadSaved().extraTx || [],
  deletedTx: loadSaved().deletedTx || [],
  paidBills: new Set(loadSaved().paidBills || ['mortgage', 'electric', 'water', 'internet', 'phones', 'car-insurance']),
  budgetPlans: loadSaved().budgetPlans || {},
  goalExtra: loadSaved().goalExtra || {},
};

function monthTx() {
  const base = state.month === '2026-10' ? OCTOBER_TX : state.month === '2026-12' ? DECEMBER_TX : TRANSACTIONS;
  const mine = state.month === '2026-11' ? state.extraTx : [];
  return [...base, ...mine].filter((t) => !state.deletedTx.includes(t.id));
}

function buildState() {
  const tx = monthTx();
  const income = tx.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const spent = tx.filter((t) => t.amount < 0).reduce((s, t) => s - t.amount, 0);
  const spentByCat = {};
  tx.filter((t) => t.amount < 0).forEach((t) => {
    spentByCat[t.category] = (spentByCat[t.category] || 0) - t.amount;
  });
  const budgets = BUDGETS.map((b) => ({
    ...b,
    planned: state.budgetPlans[b.category] ?? b.planned,
  }));
  const goals = GOALS.map((g) => ({ ...g, saved: g.saved + (state.goalExtra[g.id] || 0) }));
  const f = state.filters;
  const filtered = tx
    .filter((t) => (!f.cat || t.category === f.cat) && (!f.kind || (f.kind === 'in' ? t.amount > 0 : t.amount < 0)))
    .filter((t) => !f.q || (t.payee + ' ' + (t.note || '')).toLowerCase().includes(f.q.toLowerCase()))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  const octSpent = OCTOBER_TX.filter((t) => t.amount < 0).reduce((s, t) => s - t.amount, 0);
  return {
    household: HOUSEHOLD,
    members: MEMBERS,
    categories: CATEGORIES,
    month: state.month,
    monthLabel: (MONTHS.find((m) => m.id === state.month) || MONTHS[1]).label,
    tx,
    filtered,
    totals: { income, spent },
    spentByCat,
    budgets,
    bills: BILLS,
    paidBills: state.paidBills,
    goals,
    goalsSaved: goals.reduce((s, g) => s + g.saved, 0),
    trend: TREND,
    octSpent,
    filters: f,
  };
}

const ROUTES = {
  '/': dashboard,
  '/transactions': transactionsPage,
  '/budgets': budgetsPage,
  '/bills': billsPage,
  '/goals': goalsPage,
  '/reports': reportsPage,
  '/household': householdPage,
};

function render() {
  window.__shotReady = false;
  const hash = location.hash.replace(/^#/, '') || '/';
  const page = ROUTES[hash.split('?')[0]] || missing;
  const s = buildState();
  const titles = {
    '/': 'Linden Ledger — Household Budget',
    '/transactions': 'Transactions | Linden Ledger',
    '/budgets': 'Budget Envelopes | Linden Ledger',
    '/bills': 'Bills & Autopay | Linden Ledger',
    '/goals': 'Savings Goals | Linden Ledger',
    '/reports': 'Reports | Linden Ledger',
    '/household': 'The Household | Linden Ledger',
  };
  document.title = titles[hash.split('?')[0]] || 'Linden Ledger';
  app.innerHTML = page(s);
  monthLabel.textContent = s.monthLabel;
  document.querySelectorAll('[data-month]').forEach((b) => b.classList.toggle('on', b.dataset.month === state.month));
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + hash.split('?')[0]);
  });
  bindPage(s);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function bindPage(s) {
  // Month switcher lives in the header.
  document.querySelectorAll('[data-month]').forEach((b) =>
    b.addEventListener('click', () => {
      state.month = b.dataset.month;
      state.filters = { q: '', cat: '', kind: '' };
      render();
    }),
  );
  // Pay / unpay a bill.
  document.querySelectorAll('[data-pay-bill]').forEach((b) =>
    b.addEventListener('click', () => {
      state.paidBills.add(b.dataset.payBill);
      saveAll({ paidBills: [...state.paidBills] });
      render();
    }),
  );
  document.querySelectorAll('[data-unpay-bill]').forEach((b) =>
    b.addEventListener('click', () => {
      state.paidBills.delete(b.dataset.unpayBill);
      saveAll({ paidBills: [...state.paidBills] });
      render();
    }),
  );
  // Delete a transaction.
  document.querySelectorAll('[data-del-tx]').forEach((b) =>
    b.addEventListener('click', () => {
      state.deletedTx = [...state.deletedTx, b.dataset.delTx];
      state.extraTx = state.extraTx.filter((t) => t.id !== b.dataset.delTx);
      saveAll({ deletedTx: state.deletedTx, extraTx: state.extraTx });
      render();
    }),
  );
  // Edit a budget envelope's planned amount.
  document.querySelectorAll('[data-edit-budget]').forEach((b) =>
    b.addEventListener('click', () => {
      const cat = b.dataset.editBudget;
      const cur = s.budgets.find((x) => x.category === cat);
      const next = window.prompt(`New monthly plan for ${cur ? cat : cat} ($)`, String(cur ? cur.planned : 0));
      if (next === null) return;
      const n = Math.round(Number(next));
      if (!Number.isFinite(n) || n < 0) return;
      state.budgetPlans = { ...state.budgetPlans, [cat]: n };
      saveAll({ budgetPlans: state.budgetPlans });
      render();
    }),
  );
  // Add a transaction.
  const form = document.getElementById('add-tx');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const amount = Math.abs(Number(fd.get('amount')));
      if (!Number.isFinite(amount) || amount <= 0) return;
      const t = {
        id: 'u' + Date.now().toString(36),
        date: String(fd.get('date') || '2026-11-29'),
        payee: String(fd.get('payee') || 'Untitled').trim(),
        category: String(fd.get('category')),
        amount: fd.get('kind') === 'in' ? amount : -amount,
        member: String(fd.get('member')),
        note: 'Added by the household',
      };
      state.extraTx = [...state.extraTx, t];
      saveAll({ extraTx: state.extraTx });
      const msg = document.getElementById('add-msg');
      if (msg) msg.textContent = `Added “${t.payee}” — it is already in the totals above.`;
      render();
    });
  }
  // Search + filters on the transactions page.
  const q = document.getElementById('q');
  if (q) q.addEventListener('input', () => { state.filters.q = q.value; renderKeepFocus('q'); });
  const fc = document.getElementById('f-cat');
  if (fc) fc.addEventListener('change', () => { state.filters.cat = fc.value; render(); });
  const fk = document.getElementById('f-kind');
  if (fk) fk.addEventListener('change', () => { state.filters.kind = fk.value; render(); });
  // Feed a savings goal.
  document.querySelectorAll('.goal-add').forEach((f) =>
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = f.querySelector('input');
      const v = Math.round(Number(input.value));
      if (!Number.isFinite(v) || v <= 0) return;
      const id = f.dataset.goal;
      state.goalExtra = { ...state.goalExtra, [id]: (state.goalExtra[id] || 0) + v };
      saveAll({ goalExtra: state.goalExtra });
      render();
    }),
  );
}

// Re-render after typing in the search box without losing the caret.
function renderKeepFocus(id) {
  const pos = document.getElementById(id).selectionStart;
  render();
  const el = document.getElementById(id);
  if (el) {
    el.focus();
    el.setSelectionRange(pos, pos);
  }
}

window.addEventListener('hashchange', render);
render();

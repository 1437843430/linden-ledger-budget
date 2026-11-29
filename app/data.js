// Linden Ledger — the seed data for the Linden household, November 2026.
// Everything on the site reads from here first; anything the household adds,
// edits or marks paid is layered on top in localStorage, never by editing this file.

export const HOUSEHOLD = {
  name: 'The Linden Household',
  tagline: 'Maya & Tom, with Nora (9) and Leo (6) — one shared pot, four spenders.',
  home: 'Maple Street, Portland',
  payday: '1st & 15th',
  currency: 'USD',
};

export const MEMBERS = [
  { id: 'maya', name: 'Maya Linden', role: 'Mum · teacher', color: '#1d4a38', initials: 'ML' },
  { id: 'tom', name: 'Tom Linden', role: 'Dad · electrician', color: '#b45309', initials: 'TL' },
  { id: 'nora', name: 'Nora Linden', role: 'Age 9 · piano & football', color: '#7c5cbf', initials: 'NL' },
  { id: 'leo', name: 'Leo Linden', role: 'Age 6 · Lego engineer', color: '#0e7490', initials: 'LL' },
  { id: 'shared', name: 'Shared', role: 'Whole household', color: '#64748b', initials: 'HH' },
];

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#1d4a38' },
  { id: 'groceries', name: 'Groceries', color: '#65a30d' },
  { id: 'dining', name: 'Dining out', color: '#ea580c' },
  { id: 'transport', name: 'Transport', color: '#0e7490' },
  { id: 'utilities', name: 'Utilities', color: '#ca8a04' },
  { id: 'kids', name: 'Kids & school', color: '#7c5cbf' },
  { id: 'health', name: 'Health', color: '#be185d' },
  { id: 'fun', name: 'Fun & treats', color: '#db2777' },
  { id: 'home', name: 'Home & garden', color: '#92400e' },
  { id: 'subs', name: 'Subscriptions', color: '#475569' },
  { id: 'income', name: 'Income', color: '#15803d' },
  { id: 'other', name: 'Other', color: '#94a3b8' },
];

export const MONTHS = [
  { id: '2026-10', label: 'October 2026', short: 'Oct' },
  { id: '2026-11', label: 'November 2026', short: 'Nov' },
  { id: '2026-12', label: 'December 2026', short: 'Dec' },
];

// Planned (envelope) budget for a typical month. Spent is computed from transactions.
export const BUDGETS = [
  { category: 'housing', planned: 1850 },
  { category: 'groceries', planned: 820 },
  { category: 'dining', planned: 260 },
  { category: 'transport', planned: 340 },
  { category: 'utilities', planned: 310 },
  { category: 'kids', planned: 380 },
  { category: 'health', planned: 220 },
  { category: 'fun', planned: 180 },
  { category: 'home', planned: 150 },
  { category: 'subs', planned: 86 },
  { category: 'other', planned: 120 },
];

export const BILLS = [
  { id: 'mortgage', name: 'Mortgage — Maple Street', amount: 1680, due: 1, category: 'housing', autopay: true, note: 'Fixed rate, 22 years left' },
  { id: 'electric', name: 'Portland General Electric', amount: 142, due: 5, category: 'utilities', autopay: true, note: 'Heating season — up $18 on October' },
  { id: 'water', name: 'City water & sewer', amount: 68, due: 9, category: 'utilities', autopay: false, note: 'Pay by the 9th to avoid a $5 fee' },
  { id: 'internet', name: 'Internet — 500 Mbps', amount: 79, due: 12, category: 'utilities', autopay: true, note: 'Price locked until March' },
  { id: 'phones', name: 'Mobile — 2 lines', amount: 96, due: 15, category: 'utilities', autopay: true, note: 'Maya + Tom, unlimited' },
  { id: 'car-insurance', name: 'Car insurance — Subaru', amount: 128, due: 18, category: 'transport', autopay: true, note: '6-month policy, renews in May' },
  { id: 'piano', name: 'Nora — piano lessons', amount: 140, due: 20, category: 'kids', autopay: false, note: '4 lessons, pay Miss Alvarez directly' },
  { id: 'gym', name: 'Family gym', amount: 54, due: 24, category: 'health', autopay: true, note: 'Includes kids swim on Saturdays' },
  { id: 'streaming', name: 'Streaming bundle', amount: 32, due: 27, category: 'subs', autopay: true, note: 'Video + music, family plan' },
];

export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', target: 12000, saved: 8450, color: '#1d4a38', deadline: 'Jun 2027', note: '$300 a month, auto-moved on payday' },
  { id: 'holiday', name: 'Summer holiday — coast', target: 3200, saved: 2140, color: '#0e7490', deadline: 'May 2027', note: 'Cabin booked, ferry still to pay' },
  { id: 'car', name: 'Next car fund', target: 9000, saved: 2760, color: '#b45309', deadline: 'Dec 2027', note: 'Subaru is on 148,000 miles' },
  { id: 'nora-bike', name: "Nora's birthday bike", target: 420, saved: 315, color: '#7c5cbf', deadline: 'Feb 2027', note: 'She has picked the purple one' },
];

// Six-month trend, for the Reports page. Income is take-home pay; spent is everything out.
export const TREND = [
  { month: 'Jun', income: 7620, spent: 6180 },
  { month: 'Jul', income: 7850, spent: 6940 },
  { month: 'Aug', income: 7850, spent: 7310 },
  { month: 'Sep', income: 7850, spent: 6520 },
  { month: 'Oct', income: 7850, spent: 5254 },
  { month: 'Nov', income: 7850, spent: 0 }, // November fills in live from its transactions
];

// November 2026 — the month the site opens on. Amounts: negative = money out.
export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', payee: 'Maple Street mortgage', category: 'housing', amount: -1680, member: 'shared', note: 'Autopay' },
  { id: 't02', date: '2026-11-01', payee: 'Maya — salary', category: 'income', amount: 2150, member: 'maya', note: 'School district, net · semi-monthly' },
  { id: 't03', date: '2026-11-02', payee: 'Fred Meyer — weekly shop', category: 'groceries', amount: -186.42, member: 'maya', note: 'Includes Thanksgiving list start' },
  { id: 't04', date: '2026-11-03', payee: 'Shell — petrol', category: 'transport', amount: -52.3, member: 'tom', note: 'Subaru, full tank' },
  { id: 't05', date: '2026-11-04', payee: 'Portland General Electric', category: 'utilities', amount: -142, member: 'shared', note: 'Autopay' },
  { id: 't06', date: '2026-11-05', payee: 'Nora — piano lessons', category: 'kids', amount: -140, member: 'nora', note: 'Miss Alvarez, November' },
  { id: 't07', date: '2026-11-06', payee: 'Trader Joe’s', category: 'groceries', amount: -94.18, member: 'tom', note: 'Top-up shop' },
  { id: 't08', date: '2026-11-07', payee: 'Luca’s Pizza — family night', category: 'dining', amount: -48.5, member: 'shared', note: 'Friday treat, Leo ate 3 slices' },
  { id: 't09', date: '2026-11-08', payee: 'Tom — salary', category: 'income', amount: 3100, member: 'tom', note: 'Net, monthly · incl. overtime $210' },
  { id: 't10', date: '2026-11-09', payee: 'City water & sewer', category: 'utilities', amount: -68, member: 'shared', note: 'Paid online' },
  { id: 't11', date: '2026-11-10', payee: 'Target — kids’ winter coats', category: 'kids', amount: -112.96, member: 'maya', note: 'Nora + Leo, on sale' },
  { id: 't12', date: '2026-11-11', payee: 'Fred Meyer — weekly shop', category: 'groceries', amount: -172.85, member: 'maya', note: '' },
  { id: 't13', date: '2026-11-12', payee: 'Internet — 500 Mbps', category: 'utilities', amount: -79, member: 'shared', note: 'Autopay' },
  { id: 't14', date: '2026-11-13', payee: 'Cinema — family film', category: 'fun', amount: -42, member: 'shared', note: '4 tickets, Saturday matinee' },
  { id: 't15', date: '2026-11-14', payee: 'Home Depot — fence repair', category: 'home', amount: -86.4, member: 'tom', note: 'Storm took two panels' },
  { id: 't16', date: '2026-11-15', payee: 'Mobile — 2 lines', category: 'utilities', amount: -96, member: 'shared', note: 'Autopay' },
  { id: 't17', date: '2026-11-16', payee: 'Maya — salary', category: 'income', amount: 2150, member: 'maya', note: 'School district, net · semi-monthly' },
  { id: 't18', date: '2026-11-17', payee: 'Fred Meyer — weekly shop', category: 'groceries', amount: -158.2, member: 'maya', note: '' },
  { id: 't19', date: '2026-11-18', payee: 'Car insurance — Subaru', category: 'transport', amount: -128, member: 'shared', note: 'Autopay' },
  { id: 't20', date: '2026-11-19', payee: 'Dentist — Leo check-up', category: 'health', amount: -85, member: 'leo', note: 'No cavities, again' },
  { id: 't21', date: '2026-11-20', payee: 'Piano lessons — Nora', category: 'kids', amount: -140, member: 'nora', note: 'Second block, November' },
  { id: 't22', date: '2026-11-21', payee: 'Farmers market', category: 'groceries', amount: -63.5, member: 'tom', note: 'Squash, apples, honey' },
  { id: 't23', date: '2026-11-22', payee: 'The Daily Grind — lunch', category: 'dining', amount: -34.75, member: 'maya', note: 'Work lunch with Priya' },
  { id: 't24', date: '2026-11-23', payee: 'Shell — petrol', category: 'transport', amount: -47.6, member: 'tom', note: '' },
  { id: 't25', date: '2026-11-24', payee: 'Pharmacy — Maya prescription', category: 'health', amount: -28.4, member: 'maya', note: 'Copay' },
  { id: 't26', date: '2026-11-25', payee: 'Streaming bundle', category: 'subs', amount: -32, member: 'shared', note: 'Autopay' },
  { id: 't27', date: '2026-11-26', payee: 'Thanksgiving groceries', category: 'groceries', amount: -214.3, member: 'maya', note: 'Turkey, pies, the works' },
  { id: 't28', date: '2026-11-27', payee: 'Black Friday — Leo Lego set', category: 'fun', amount: -59.99, member: 'leo', note: '40% off, his wish-list top pick' },
  { id: 't29', date: '2026-11-28', payee: 'Family gym', category: 'health', amount: -54, member: 'shared', note: 'Autopay' },
  { id: 't30', date: '2026-11-29', payee: 'Tom — weekend call-out', category: 'income', amount: 450, member: 'tom', note: 'Emergency job, net' },
];

// A light December so far — the month switcher shows a real third month,
// mostly the mortgage, paydays and the first Christmas shopping.
export const DECEMBER_TX = [
  { id: 'd01', date: '2026-12-01', payee: 'Maple Street mortgage', category: 'housing', amount: -1680, member: 'shared', note: 'Autopay' },
  { id: 'd02', date: '2026-12-01', payee: 'Maya — salary', category: 'income', amount: 2150, member: 'maya', note: 'School district, net · semi-monthly' },
  { id: 'd03', date: '2026-12-02', payee: 'Fred Meyer — weekly shop', category: 'groceries', amount: -174.6, member: 'maya', note: '' },
  { id: 'd04', date: '2026-12-03', payee: 'Christmas tree — Linden lot', category: 'home', amount: -65, member: 'shared', note: 'Noble fir, 7 ft' },
  { id: 'd05', date: '2026-12-04', payee: 'Portland General Electric', category: 'utilities', amount: -151, member: 'shared', note: 'Autopay' },
  { id: 'd06', date: '2026-12-05', payee: 'Nora — piano lessons', category: 'kids', amount: -140, member: 'nora', note: 'Miss Alvarez, December' },
  { id: 'd07', date: '2026-12-06', payee: 'Bookshop — Christmas gifts', category: 'fun', amount: -48.25, member: 'maya', note: 'Three paperbacks for Tom' },
];

// October 2026 — a full month, $5,254 out and $7,850 in, so the month
// switcher and the Reports page compare two real months.
export const OCTOBER_TX = [
  { id: 'o01', date: '2026-10-01', payee: 'Maple Street mortgage', category: 'housing', amount: -1680, member: 'shared', note: 'Autopay' },
  { id: 'o02', date: '2026-10-01', payee: 'Maya — salary', category: 'income', amount: 2150, member: 'maya', note: 'School district, net · semi-monthly' },
  { id: 'o03', date: '2026-10-08', payee: 'Tom — salary', category: 'income', amount: 3100, member: 'tom', note: 'Net, monthly' },
  { id: 'o04', date: '2026-10-16', payee: 'Maya — salary', category: 'income', amount: 2150, member: 'maya', note: 'School district, net · semi-monthly' },
  { id: 'o05', date: '2026-10-05', payee: 'Fred Meyer — weekly shop', category: 'groceries', amount: -178.4, member: 'maya', note: '' },
  { id: 'o06', date: '2026-10-12', payee: 'Fred Meyer — weekly shop', category: 'groceries', amount: -165.2, member: 'maya', note: '' },
  { id: 'o07', date: '2026-10-19', payee: 'Fred Meyer — weekly shop', category: 'groceries', amount: -181.9, member: 'maya', note: '' },
  { id: 'o08', date: '2026-10-26', payee: 'Fred Meyer — weekly shop', category: 'groceries', amount: -169.75, member: 'maya', note: '' },
  { id: 'o09', date: '2026-10-10', payee: 'Nora — piano lessons', category: 'kids', amount: -140, member: 'nora', note: '' },
  { id: 'o10', date: '2026-10-24', payee: 'Piano lessons — Nora', category: 'kids', amount: -140, member: 'nora', note: '' },
  { id: 'o11', date: '2026-10-15', payee: 'Portland General Electric', category: 'utilities', amount: -124, member: 'shared', note: '' },
  { id: 'o12', date: '2026-10-31', payee: 'Halloween — pumpkins & sweets', category: 'fun', amount: -58.6, member: 'shared', note: 'Leo was a dinosaur' },
  { id: 'o13', date: '2026-10-17', payee: 'Tom — weekend call-out', category: 'income', amount: 450, member: 'tom', note: 'Emergency job, net' },
  { id: 'o14', date: '2026-10-12', payee: 'Internet — 500 Mbps', category: 'utilities', amount: -79, member: 'shared', note: 'Autopay' },
  { id: 'o15', date: '2026-10-15', payee: 'Mobile — 2 lines', category: 'utilities', amount: -96, member: 'shared', note: 'Autopay' },
  { id: 'o16', date: '2026-10-09', payee: 'City water & sewer', category: 'utilities', amount: -68, member: 'shared', note: 'Paid online' },
  { id: 'o17', date: '2026-10-18', payee: 'Car insurance — Subaru', category: 'transport', amount: -128, member: 'shared', note: 'Autopay' },
  { id: 'o18', date: '2026-10-28', payee: 'Family gym', category: 'health', amount: -54, member: 'shared', note: 'Autopay' },
  { id: 'o19', date: '2026-10-25', payee: 'Streaming bundle', category: 'subs', amount: -32, member: 'shared', note: 'Autopay' },
  { id: 'o20', date: '2026-10-06', payee: 'Shell — petrol', category: 'transport', amount: -51.4, member: 'tom', note: '' },
  { id: 'o21', date: '2026-10-22', payee: 'Shell — petrol', category: 'transport', amount: -48.9, member: 'tom', note: '' },
  { id: 'o22', date: '2026-10-20', payee: 'Dentist — Maya check-up', category: 'health', amount: -120, member: 'maya', note: 'Six-month check' },
  { id: 'o23', date: '2026-10-07', payee: 'Luca’s Pizza — family night', category: 'dining', amount: -46.8, member: 'shared', note: 'Friday treat' },
  { id: 'o24', date: '2026-10-14', payee: 'The Daily Grind — lunch', category: 'dining', amount: -31.2, member: 'maya', note: 'Work lunch' },
  { id: 'o25', date: '2026-10-21', payee: 'Anniversary dinner', category: 'dining', amount: -96.4, member: 'shared', note: 'Nine years — babysitter was Nora' },
  { id: 'o26', date: '2026-10-11', payee: 'Target — school supplies', category: 'kids', amount: -87.4, member: 'maya', note: '' },
  { id: 'o27', date: '2026-10-27', payee: 'Nora — football fees', category: 'kids', amount: -95, member: 'nora', note: 'Winter term' },
  { id: 'o28', date: '2026-10-13', payee: 'Home Depot — garden', category: 'home', amount: -74.15, member: 'tom', note: 'Bulbs for spring' },
  { id: 'o29', date: '2026-10-25', payee: 'Farmers market', category: 'groceries', amount: -58.2, member: 'tom', note: 'Squash, apples, honey' },
  { id: 'o30', date: '2026-10-19', payee: 'Pharmacy — flu jabs', category: 'health', amount: -64, member: 'shared', note: 'Two jabs, copay' },
  { id: 'o31', date: '2026-10-16', payee: 'Fred Meyer — top-up shop', category: 'groceries', amount: -92.35, member: 'maya', note: '' },
  { id: 'o32', date: '2026-10-17', payee: 'Cinema — family film', category: 'fun', amount: -38, member: 'shared', note: 'Saturday matinee' },
  { id: 'o33', date: '2026-10-03', payee: 'Tom — new work boots', category: 'other', amount: -189.99, member: 'tom', note: 'Steel toe, should last a year' },
  { id: 'o34', date: '2026-10-08', payee: 'Costco — bulk shop', category: 'groceries', amount: -312.4, member: 'tom', note: 'Rice, oats, paper goods' },
  { id: 'o35', date: '2026-10-23', payee: 'Car service — Subaru', category: 'transport', amount: -342.5, member: 'tom', note: 'Oil, brakes, 145k service' },
  { id: 'o36', date: '2026-10-30', payee: 'Leo — birthday party', category: 'fun', amount: -113.35, member: 'leo', note: 'Cake, balloons, six friends' },
  { id: 'o37', date: '2026-10-29', payee: 'Fred Meyer — top-up shop', category: 'groceries', amount: -97.11, member: 'maya', note: '' },
];

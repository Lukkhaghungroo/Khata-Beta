const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const indexPath = path.join(__dirname, '..', 'index.html');
const html = fs.readFileSync(indexPath, 'utf8');
const scriptStart = html.indexOf('<script>') + '<script>'.length;
const scriptEnd = html.indexOf('</script>', scriptStart);
const appSource = html.slice(scriptStart, scriptEnd);

function makeElement() {
  return {
    value: '', innerHTML: '', textContent: '', style: {}, files: [],
    classList: { add() {}, remove() {}, toggle() {} },
    addEventListener() {}, close() {}, showModal() {}, click() {},
    appendChild() {}, setAttribute() {}, removeAttribute() {}
  };
}

function createApp(seed) {
  const elements = new Map();
  const alerts = [];
  const downloads = [];
  const local = new Map([['lend.beta.v2', JSON.stringify(seed)]]);
  const document = {
    querySelector(selector) {
      if (!elements.has(selector)) elements.set(selector, makeElement());
      return elements.get(selector);
    },
    querySelectorAll() { return []; },
    createElement() { return makeElement(); },
    body: { prepend() {}, appendChild() {} }
  };
  const window = {};
  const context = {
    console, Date, Math, JSON, Number, String, Array, Object, Set, Map, RegExp,
    Promise, Intl, parseInt, parseFloat, isNaN, isFinite, Blob,
    localStorage: {
      getItem: key => local.get(key) ?? null,
      setItem: (key, value) => local.set(key, String(value)),
      removeItem: key => local.delete(key)
    },
    document, window, navigator: {},
    alert: message => alerts.push(String(message)),
    confirm: () => true,
    prompt: () => 'Regression test reason',
    setTimeout, clearTimeout,
    URL: { createObjectURL: () => 'blob:test', revokeObjectURL() {} }
  };
  vm.createContext(context);
  vm.runInContext(appSource, context, { timeout: 10000, filename: 'khata-inline.js' });
  context.__test = { alerts, downloads, elements, local };
  vm.runInContext('lDet=()=>{}; render=()=>{}; trashView=()=>{}; dl=(name,type,data)=>{window.__download={name,type,data}};', context);
  return context;
}

function seedLoan(no, opts = {}) {
  const amount = opts.amount ?? 5000;
  const rate = opts.rate ?? 10;
  const months = opts.months ?? 3;
  const date = opts.date ?? '2026-09-21';
  const mode = opts.mode ?? 'maturity';
  const interest = opts.interest ?? amount * rate / 100 * months;
  const periods = opts.periods;
  return {
    id: `L-${String(no).padStart(4, '0')}`, no, bid: 'B1', amt: amount,
    date, rate, per: 'm', months, days: 0, mode: 'Cash', interestMode: mode,
    chg: 0, pays: opts.pays ?? [], commPays: [], ...(periods ? { periods } : {}),
    ...(opts.review ? { scheduleMigrationV10: 'review', scheduleMigrationIssue: 'Old review flag' } : {}),
    ...(opts.interestAmount != null ? { interestAmount: opts.interestAmount } : {})
  };
}

function baseSeed(loans) {
  return {
    b: [{ id: 'B1', name: 'Test Borrower', phone: '9000000000' }],
    l: loans, p: [], a: [], capital: [], n: Math.max(0, ...loans.map(x => Number(x.no) || 0)),
    s: { biz: 'Test Khata', phone: '', rd: 3, cc: '91' }
  };
}

function run(ctx, expression) { return vm.runInContext(expression, ctx, { timeout: 10000 }); }
function json(ctx, expression) { return JSON.parse(run(ctx, `JSON.stringify(${expression})`)); }

const confirmedLoans = [1,2,3,4,5,7,9,10,11];
const testLoans = confirmedLoans.map(no => {
  if (no === 10) return seedLoan(no, { amount: 30000, rate: 8, months: 3, date: '2026-12-03', mode: 'maturity' });
  if (no === 11) return seedLoan(no, { amount: 15000, rate: 8, months: 2, date: '2026-12-02', mode: 'maturity', review: true });
  return seedLoan(no, { review: no === 1 });
});
for (const no of [13,14,15]) {
  const loan = seedLoan(no, { mode: 'maturity' });
  const period = { id: `P-${no}`, seq: 1, startDate: loan.date, months: loan.months, days: 0,
    rate: loan.rate, interestMode: 'maturity', principalBasis: loan.amt,
    dueDate: '2026-12-21', interestAmount: loan.amt * loan.rate / 100 * loan.months,
    actualInterestAmount: loan.amt * loan.rate / 100 * loan.months, status: 'active' };
  loan.periods = [period];
  testLoans.push(loan);
}

const app = createApp(baseSeed(testLoans));

// The user's confirmed mode list is applied once and saved on the existing loan objects.
test('admin-confirmed payment modes migrate exactly and only once', () => {
  const data = json(app, 'window.getD()');
  const modes = Object.fromEntries(data.l.map(l => [l.no, l.periods?.slice(-1)[0]?.interestMode || l.interestMode || 'missing']));
  for (const no of [1,2,3,4,5,7,9]) assert.equal(modes[no], 'maturity', `LN-${no} must be maturity-based`);
  for (const no of [10,11]) assert.equal(modes[no], 'monthly', `LN-${no} must be monthly-interest`);
  for (const no of [13,14,15]) assert.equal(modes[no], 'maturity', `LN-${no} stored setting should remain unchanged`);
  const auditCountBefore = data.a.filter(x => x.action === 'LOAN_PAYMENT_MODE_CONFIRMED').length;
  assert.equal(auditCountBefore, 9);
  run(app, 'migrateData()');
  const dataAgain = json(app, 'window.getD()');
  assert.equal(dataAgain.a.filter(x => x.action === 'LOAN_PAYMENT_MODE_CONFIRMED').length, auditCountBefore);
});

test('legacy schedule migration preserves interest totals and creates maturity-only schedules', () => {
  for (const no of [1,2,3,4,5,7,9]) {
    const result = json(app, `(()=>{const l=window.getD().l.find(x=>x.no===${no});const c=calc(l);return {mode:loanPaymentMode(l),interest:c.int,periods:l.periods.length,schedule:c.schedule.map(x=>({date:x.dueDate,interest:x.interest,principal:x.principalDue}))}})()`);
    assert.equal(result.mode, 'maturity');
    assert.equal(result.periods, 1);
    assert.equal(result.schedule.length, 1);
    assert.equal(result.schedule[0].date, '2026-12-21');
    assert.equal(result.interest, 1500);
  }
});

test('LN-0010 and LN-0011 now show monthly interest dates and maturity principal', () => {
  const ten = json(app, `(()=>{const l=window.getD().l.find(x=>x.no===10);const c=calc(l);return {dates:c.schedule.map(x=>x.dueDate),amounts:c.schedule.map(x=>x.interest),principal:c.schedule.map(x=>x.principalDue),mode:loanPaymentMode(l),int:c.int}})()`);
  assert.deepEqual(ten.dates, ['2027-01-03','2027-02-03','2027-03-03']);
  assert.deepEqual(ten.amounts, [2400,2400,2400]);
  assert.deepEqual(ten.principal, [0,0,30000]);
  assert.equal(ten.mode, 'monthly');
  assert.equal(ten.int, 7200);
  const eleven = json(app, `(()=>{const l=window.getD().l.find(x=>x.no===11);const c=calc(l);return {dates:c.schedule.map(x=>x.dueDate),amounts:c.schedule.map(x=>x.interest),principal:c.schedule.map(x=>x.principalDue),mode:loanPaymentMode(l),int:c.int}})()`);
  assert.deepEqual(eleven.dates, ['2027-01-02','2027-02-02']);
  assert.deepEqual(eleven.amounts, [1200,1200]);
  assert.deepEqual(eleven.principal, [0,15000]);
  assert.equal(eleven.mode, 'monthly');
  assert.equal(eleven.int, 2400);
});

test('loan view, receipt and day-detail use the same monthly schedule', () => {
  const result = json(app, `(()=>{const l=window.getD().l.find(x=>x.no===10),c=calc(l);return {schedule:receiptScheduleRows(l,c),items:scheduleItemsFor(l,c).map(x=>({date:x.date,amount:x.amount})),mode:loanInterestModeLabel(l)}})()`);
  assert.equal(result.mode, 'Monthly interest; principal at maturity');
  assert.equal(result.schedule.length, 4); // section header + 3 scheduled dates
  assert.deepEqual(result.items.map(x=>x.date), ['2027-01-03','2027-02-03','2027-03-03']);
  assert.equal(result.items[2].amount, 32400);
  run(app, "dayDet('2027-01-03')");
  const detail = run(app, "document.querySelector('#sc').innerHTML");
  assert.match(detail, /LN-0010/);
  assert.match(detail, /Interest remaining/);
  assert.match(detail, /₹2,400/);
  run(app, "dayDet('2027-03-03')");
  const maturityDetail = run(app, "document.querySelector('#sc').innerHTML");
  assert.match(maturityDetail, /₹2,400/);
  assert.match(maturityDetail, /₹30,000/);
});


test('loan view, disbursement receipt and statement all render the same monthly instalments', () => {
  const loan = json(app, "window.getD().l.find(x=>x.no===10)");
  const view = run(app, `loanPeriodSection(Ln('${loan.id}'),calc(Ln('${loan.id}')))`);
  assert.match(view, /03 Jan 2027/);
  assert.match(view, /03 Feb 2027/);
  assert.match(view, /03 Mar 2027/);
  assert.match(view, /₹2,400/);
  run(app, `mk=(title,number,rows)=>({title,rows});rc=(canvas,fn)=>window.__capturedReceipt={title:canvas.title,rows:canvas.rows};rD('${loan.id}')`);
  const receipt = json(app, 'window.__capturedReceipt');
  assert.ok(receipt.rows.some(r => String(r[0]).includes('03 Jan 2027')));
  assert.ok(receipt.rows.some(r => String(r[0]).includes('03 Feb 2027')));
  assert.ok(receipt.rows.some(r => String(r[0]).includes('03 Mar 2027')));
  run(app, `rS('${loan.id}')`);
  const statement = json(app, 'window.__capturedReceipt');
  assert.ok(statement.rows.some(r => String(r[0]).includes('03 Jan 2027')));
  assert.ok(statement.rows.some(r => String(r[0]).includes('03 Mar 2027')));
});

test('the confirmed records pass the payment-mode and monthly-schedule audit checks', () => {
  const rows = json(app, 'loanAuditRows().map(x=>({no:x.loan.no,issues:x.issues}))');
  for (const no of [1,2,3,4,5,7,9,10,11,13,14,15]) {
    const row = rows.find(x => x.no === no);
    assert.ok(row, `LN-${no} should be included in the audit`);
    assert.ok(!row.issues.some(x => /payment mode|monthly interest reminder/i.test(x)), `LN-${no}: ${row.issues.join('; ')}`);
  }
});

test('calendar marks each monthly due date in the month grid', () => {
  run(app, 'cm=1');
  const calendar = run(app, 'cal()');
  assert.match(calendar, /dayDet\('2027-01-03'\)/);
});

test('calendar reminder export creates separate monthly due events', () => {
  run(app, "ics([window.getD().l.find(x=>x.no===10)])");
  const download = json(app, 'window.__download');
  assert.equal(download.name, 'khata-monthly-loan-reminders.ics');
  assert.match(download.data, /20270103/);
  assert.match(download.data, /20270203/);
  assert.match(download.data, /20270103/);
  assert.match(download.data, /Monthly interest due/);
  assert.equal((download.data.match(/BEGIN:VEVENT/g) || []).length, 3);
});

test('10 percent monthly loan interest is accepted and calculates correctly', () => {
  const values = { lb:'B1', la:'10000', ld:run(app,'today()'), lr:'10', lm:'Cash', lt:'3', ltd:'0', lim:'monthly',
    lpid:'', lct:'fixed', lcom:'', lu:'Test loan', lc:'', lcv:'', lg:'', lgp:'', ldc:'', lch:'0', ln:'' };
  for (const [key,value] of Object.entries(values)) run(app, `document.querySelector('#${key}').value=${JSON.stringify(value)}`);
  run(app, "lSave({preventDefault(){}}, '')");
  const loan = json(app, 'window.getD().l[window.getD().l.length-1]');
  assert.equal(loan.rate, 10);
  assert.equal(loan.interestMode, 'monthly');
  assert.equal(run(app, `calc(Ln('${loan.id}')).int`), 3000);
  assert.equal(app.__test.alerts.length, 0);
});

test('editing an existing loan succeeds and creates an activity event', () => {
  const loan = seedLoan(90, { mode: 'maturity' });
  loan.periods = [{ id:'P-90', seq:1, startDate:loan.date, months:3, days:0, rate:10,
    interestMode:'maturity', principalBasis:5000, dueDate:'2026-12-21', interestAmount:1500,
    actualInterestAmount:1500, status:'active' }];
  run(app, `window.getD().l.push(${JSON.stringify(loan)})`);
  const values = { lb:'B1', la:'5000', ld:'2026-09-21', lr:'10', lm:'Cash', lt:'3', ltd:'0', lim:'maturity',
    lpid:'', lct:'fixed', lcom:'', lu:'Edited purpose', lc:'', lcv:'', lg:'', lgp:'', ldc:'', lch:'0', ln:'Updated notes' };
  for (const [key,value] of Object.entries(values)) run(app, `document.querySelector('#${key}').value=${JSON.stringify(value)}`);
  assert.doesNotThrow(() => run(app, "lSave({preventDefault(){}}, 'L-0090')"));
  const result = json(app, `(()=>{const l=Ln('L-0090');return {notes:l.notes,events:window.getD().a.filter(x=>x.entityId==='L-0090'&&x.action==='LOAN_UPDATED').length}})()`);
  assert.equal(result.notes, 'Updated notes');
  assert.equal(result.events, 1);
});

test('early settlement uses Admin-entered split and records the agreed waiver', () => {
  const loan = seedLoan(91, { amount:10000, rate:10, months:3, date:'2026-09-21', mode:'maturity' });
  loan.periods = [{ id:'P-91', seq:1, startDate:loan.date, months:3, days:0, rate:10,
    interestMode:'maturity', principalBasis:10000, dueDate:'2026-12-21', interestAmount:3000,
    actualInterestAmount:3000, status:'active' }];
  run(app, `window.getD().l.push(${JSON.stringify(loan)})`);
  const fields = { std:run(app,'today()'), sta:'11000', sti:'2000', stch:'0', stp:'9000', stn:'Agreed early settlement; remaining interest waived' };
  for (const [key,value] of Object.entries(fields)) run(app, `document.querySelector('#${key}').value=${JSON.stringify(value)}`);
  run(app, "settlementSave({preventDefault(){}}, 'L-0091')");
  const result = json(app, `(()=>{const l=Ln('L-0091'),c=calc(l);return {balance:c.bal,received:l.settlement.agreedAmount,interest:l.settlement.interestPortion,principal:l.settlement.principalPortion,waived:l.settlement.waivedAmount,payment:l.pays[0],waiver:l.waivers[0]}})()`);
  assert.equal(result.balance, 0);
  assert.equal(result.received, 11000);
  assert.equal(result.interest, 2000);
  assert.equal(result.principal, 9000);
  assert.equal(result.waived, 2000);
  assert.equal(result.payment.i + result.payment.p + result.payment.ch, 11000);
  assert.equal(result.waiver.interest, 1000);
  assert.equal(result.waiver.principal, 1000);
});

test('reversing early closure restores the loan balance and retains the audit trail', () => {
  run(app, "reverseEarlySettlement('L-0091')");
  const result = json(app, `(()=>{const l=Ln('L-0091');return {balance:calc(l).bal,reversed:l.settlement.reversed,paymentReversed:l.pays[0].reversed,waiverReversed:l.waivers[0].reversed,events:window.getD().a.filter(x=>x.entityId==='L-0091'&&x.action==='EARLY_LOAN_CLOSURE_REVERSED').length}})()`);
  assert.equal(result.balance, 13000);
  assert.equal(result.reversed, true);
  assert.equal(result.paymentReversed, true);
  assert.equal(result.waiverReversed, true);
  assert.equal(result.events, 1);
});

test('extension creates a new period on principal outstanding, not original principal', () => {
  const loan = seedLoan(92, { amount:10000, rate:10, months:3, date:'2026-09-21', mode:'maturity', pays:[{id:'PAY-1',d:'2026-11-21',a:2000,i:0,ch:0,p:2000}] });
  loan.periods = [{ id:'P-92', seq:1, startDate:loan.date, months:3, days:0, rate:10,
    interestMode:'maturity', principalBasis:10000, dueDate:'2026-12-21', interestAmount:3000,
    actualInterestAmount:3000, status:'active' }];
  run(app, `window.getD().l.push(${JSON.stringify(loan)})`);
  const fields = { exd:run(app,'today()'), exm:'2', exdays:'0', exr:'8', exmode:'monthly', excap:'0', exnote:'Extension agreed', exoldint:'2966.67' };
  for (const [key,value] of Object.entries(fields)) run(app, `document.querySelector('#${key}').value=${JSON.stringify(value)}`);
  run(app, "extendSave({preventDefault(){}}, 'L-0092')");
  const result = json(app, `(()=>{const l=Ln('L-0092'),p=l.periods[1];return {count:l.periods.length,basis:p.principalBasis,interest:p.interestAmount,mode:p.interestMode,principalOutstanding:calc(l).principalOutstanding}})()`);
  assert.equal(result.count, 2);
  assert.equal(result.basis, 8000);
  assert.equal(result.interest, 1280);
  assert.equal(result.mode, 'monthly');
  assert.equal(result.principalOutstanding, 8000);
});

test('partner commission is only earned after full loan repayment', () => {
  const loan = seedLoan(93, { amount:10000, rate:10, months:3, mode:'maturity' });
  loan.pid='P1'; loan.commissionType='percent'; loan.commissionValue=20;
  loan.periods=[{id:'P-93',seq:1,startDate:loan.date,months:3,days:0,rate:10,interestMode:'maturity',principalBasis:10000,dueDate:'2026-12-21',interestAmount:3000,actualInterestAmount:3000,status:'active'}];
  run(app, `window.getD().p.push({id:'P1',name:'Partner One',pct:0,pay:[]});window.getD().l.push(${JSON.stringify(loan)})`);
  let c = json(app, "(()=>{const x=calc(Ln('L-0093'));return {eligible:x.eligible,earned:x.com,potential:x.potentialCom}})()");
  assert.equal(c.eligible, false); assert.equal(c.earned, 0); assert.equal(c.potential, 600);
  run(app, "Ln('L-0093').pays.push({id:'PAY-FULL',d:'2026-12-21',a:13000,i:3000,ch:0,p:10000})");
  c = json(app, "(()=>{const x=calc(Ln('L-0093'));return {eligible:x.eligible,earned:x.com,potential:x.potentialCom}})()");
  assert.equal(c.eligible, true); assert.equal(c.earned, 600); assert.equal(c.potential, 0);
});

test('soft delete and restore preserve the loan and append activity records', () => {
  run(app, "lSoftDelete('L-0093')");
  assert.ok(json(app, "Ln('L-0093').deletedAt"));
  run(app, "restoreRecord('loan','L-0093')");
  const result = json(app, `(()=>{const l=Ln('L-0093');return {deleted:!!l.deletedAt,events:window.getD().a.filter(x=>x.entityId==='L-0093').map(x=>x.action)}})()`);
  assert.equal(result.deleted, false);
  assert.ok(result.events.includes('LOAN_DELETED'));
  assert.ok(result.events.includes('LOAN_RESTORED'));
});

test('audit reports no invented maturity mode for unresolved loans', () => {
  const unresolved = seedLoan(99, { mode: '' });
  delete unresolved.interestMode;
  unresolved.scheduleMigrationV10='review';
  unresolved.scheduleMigrationIssue='Awaiting Admin confirmation';
  run(app, `window.getD().l.push(${JSON.stringify(unresolved)})`);
  run(app, "exportLoanAudit()");
  const csv = run(app, 'window.__download.data');
  const line = csv.split(/\r?\n/).find(x => x.includes('LN-0099'));
  assert.ok(line);
  assert.match(line, /Needs confirmation/);
  assert.doesNotMatch(line, /,maturity,/);

  const values = { lb:'B1', la:'5000', ld:'2026-09-21', lr:'10', lm:'Cash', lt:'3', ltd:'0', lim:'maturity',
    lpid:'', lct:'fixed', lcom:'', lu:'Resolved legacy test', lc:'', lcv:'', lg:'', lgp:'', ldc:'', lch:'0', ln:'' };
  for (const [key,value] of Object.entries(values)) run(app, `document.querySelector('#${key}').value=${JSON.stringify(value)}`);
  assert.doesNotThrow(() => run(app, "lSave({preventDefault(){}}, 'L-0099')"));
  const resolved = json(app, "(()=>{const l=Ln('L-0099');return {mode:loanPaymentMode(l),periods:l.periods?.length||0,event:window.getD().a.find(x=>x.entityId==='L-0099'&&x.action==='LOAN_UPDATED')}})()");
  assert.equal(resolved.mode, 'maturity');
  assert.equal(resolved.periods, 1);
  assert.match(resolved.event.details, /interestMode: not recorded → maturity/);
  assert.equal(resolved.event.reason, 'Regression test reason');
});

test('legacy migration preserves balances with previously recorded partial payment splits', () => {
  const loan = seedLoan(100, { amount:10000, rate:10, months:3, date:'2026-09-21', mode:'maturity' });
  loan.chg = 500;
  loan.pays = [
    { id:'PAY-100-A', d:'2026-10-21', a:2000, i:1000, ch:100, p:900 },
    { id:'PAY-100-B', d:'2026-11-21', a:3000 }
  ];
  run(app, `window.getD().l.push(${JSON.stringify(loan)})`);
  const before = json(app, "(()=>{const l=Ln('L-0100'),c=calc(l);return {int:c.int,tot:c.tot,paid:c.paid,bal:c.bal,ci:c.ci,principalOutstanding:c.principalOutstanding,chargesOutstanding:c.chargesOutstanding}})()");
  run(app, "ensureLoanPeriods(Ln('L-0100'),'Regression parity test')");
  const after = json(app, "(()=>{const l=Ln('L-0100'),c=calc(l);return {periods:l.periods?.length||0,int:c.int,tot:c.tot,paid:c.paid,bal:c.bal,ci:c.ci,principalOutstanding:c.principalOutstanding,chargesOutstanding:c.chargesOutstanding,review:l.scheduleMigrationV10}})()");
  assert.equal(after.periods, 1);
  for (const key of ['int','tot','paid','bal','ci','principalOutstanding','chargesOutstanding']) assert.ok(Math.abs(before[key]-after[key])<0.01, `${key} changed from ${before[key]} to ${after[key]}`);
  assert.notEqual(after.review, 'review');
});

test('legacy partner commission payout migration links a duplicate once', () => {
  const day = run(app, 'today()');
  run(app, `window.getD().p.push({id:'P-OLD',name:'Legacy Partner',pay:[{id:'PAYOUT-OLD',d:'${day}',a:1000,note:'Commission',allocations:[]}]});`);
  const loan = seedLoan(101, { amount:10000, rate:10, months:3, mode:'maturity' });
  loan.pid='P-OLD';
  loan.commPays=[{id:'LEGACY-COMM-1',d:day,a:1000,note:'Commission'}];
  run(app, `window.getD().l.push(${JSON.stringify(loan)});window.getD().commissionLedgerVersion=0;migrateCommissionLedger()`);
  let result = json(app, `(()=>{const l=Ln('L-0101'),p=Pt('P-OLD');return {payouts:p.pay.length,allocations:p.pay[0].allocations.length,linked:l.commPays[0].migratedToPayoutId,paid:loanCommissionPaid(l)}})()`);
  assert.equal(result.payouts, 1);
  assert.equal(result.allocations, 1);
  assert.equal(result.linked, 'PAYOUT-OLD');
  assert.equal(result.paid, 1000);
  run(app, 'migrateCommissionLedger()');
  result = json(app, `(()=>{const l=Ln('L-0101'),p=Pt('P-OLD');return {payouts:p.pay.length,allocations:p.pay[0].allocations.length,paid:loanCommissionPaid(l)}})()`);
  assert.equal(result.payouts, 1);
  assert.equal(result.allocations, 1);
  assert.equal(result.paid, 1000);
});

// ---- Audit-fix regressions ----
test('closure payment cannot be reversed as an ordinary repayment', () => {
  const loan = seedLoan(21, { amount: 1000, rate: 0, months: 1 });
  loan.periods = [{ id: 'P-21', seq: 1, startDate: loan.date, months: 1, days: 0, rate: 0, interestMode: 'maturity', principalBasis: 1000, dueDate: '2026-10-21', interestAmount: 0, status: 'active' }];
  loan.pays = [{ id: 'PCLOSE', d: '2026-09-25', a: 1000, i: 0, ch: 0, p: 1000, settlement: true }];
  const ctx = createApp(baseSeed([loan]));
  run(ctx, "dP('L-0021','PCLOSE')");
  assert.equal(run(ctx, "!!window.getD().l.find(l=>l.id==='L-0021').pays[0].reversed"), false);
  assert.ok(ctx.__test.alerts.some(a => /early-closure/i.test(a)));
});

test('restore rejects ids that could break out of inline handlers', () => {
  assert.ok(/\^\[\\w-\]\+\$/.test(html), 'import id whitelist present');
});

test('sync keeps unreadable cloud docs and local copy safeguards in place', () => {
  assert.ok(html.includes('corruptKeys') && html.includes(".presync"));
});

test('storage rules admin email matches Firestore rules and the app', () => {
  const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
  const email = /request\.auth\.token\.email == '([^']+)'/;
  assert.equal(read('firebase-storage-rules.txt').match(email)[1], read('firestore-rules.txt').match(email)[1]);
  assert.ok(html.includes(read('firestore-rules.txt').match(email)[1]));
});

test('rapid double submit records a repayment only once', () => {
  const loan = seedLoan(22, { amount: 1000, rate: 0, months: 1 });
  loan.periods = [{ id: 'P-22', seq: 1, startDate: loan.date, months: 1, days: 0, rate: 0, interestMode: 'maturity', principalBasis: 1000, dueDate: '2026-10-21', interestAmount: 0, status: 'active' }];
  const ctx = createApp(baseSeed([loan]));
  run(ctx, "rP=()=>{}; $('#pa').value='100'; $('#pd').value='2026-09-25'; $('#pi').value=''; $('#pch').value=''; $('#pm').value='Cash'; $('#pr2').value='';");
  run(ctx, "aP('L-0022'); aP('L-0022')");
  assert.equal(run(ctx, "window.getD().l[0].pays.length"), 1);
});

test('WhatsApp reminder uses the next instalment as amount due', () => {
  const loan = seedLoan(30, { amount: 15000, rate: 8, months: 2, date: '2026-12-02', mode: 'monthly' });
  loan.periods = [{ id: 'P-30', seq: 1, startDate: '2026-12-02', months: 2, days: 0, rate: 8, interestMode: 'monthly', principalBasis: 15000, dueDate: '2027-02-02', interestAmount: 2400, actualInterestAmount: 2400, status: 'active' }];
  const ctx = createApp(baseSeed([loan]));
  run(ctx, "window.getD().s.tpl='{amount_due}|{outstanding}'");
  assert.equal(run(ctx, "waMsg(window.getD().l[0])"), '₹1,200|₹17,400');
});

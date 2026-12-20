# Khata Beta V10 changelog

## Main fixes

### 1. Monthly interest reminders across the app
- One schedule source now feeds the loan detail page, loan disbursement receipt, loan statement, calendar, calendar day view, due alerts, dashboard next-due amount, and calendar export.
- Monthly-interest loans display a separate monthly interest date and amount for each instalment. Principal is shown on the final maturity date.
- Maturity-interest loans retain a single maturity instalment containing interest and principal.
- The calendar marks overdue, upcoming, and paid instalments separately. Selecting a day shows the amount due on that date, its interest/principal split, loan reference, and a link to the loan.
- The `.ics` calendar export creates an event for each outstanding instalment, rather than only one event per loan at maturity.
- The loan receipt and statement now include the dated repayment schedule.

### 2. Existing-loan schedule migration
- V10 checks existing loans in the Beta local store and the Firebase snapshot.
- Where a loan has a stored `monthly` or `maturity` payment mode, V10 creates a structured period and schedule for it.
- Before accepting a migration, it compares financial values before and after: interest, total receivable, amount paid, balance, interest collected, principal collected/outstanding, and charges collected/outstanding.
- If the values do not match, V10 reverts the attempted schedule conversion, flags the loan for review, and retains the original financial record.
- If the loan's payment mode was never recorded, V10 asks the Admin to confirm the agreed schedule when editing the loan. It does not guess monthly versus maturity.
- A legacy schedule can still be displayed from the saved loan terms when the structured conversion is held for review, provided the payment mode is known. This display does not alter the loan's balances.

### 3. Loan-list visual improvement
- Replaced the oversized, repetitive white loan tiles with compact rows.
- Each row separates the borrower's name, loan ID, principal and interest rate from the next instalment date/type.
- The right side shows the next amount due, the total outstanding balance, and the loan status as separate values.
- Preserved the existing overall visual language and the user's BETA version band. The header now reads `BETA v10 · test version · separate data`.

### 4. Full loan audit in Settings
- Added **Settings → Audit all loans**.
- Scans every non-deleted loan in the current Beta workspace, including archived loans.
- Checks borrower links, principal and rate, schedule conversion status, period dates/order/overlap, interest-mode validity, generated monthly reminder dates, repayment dates and amounts, repayment allocations, missing period references, early-settlement allocation totals, and negative balances.
- Shows issues per loan and provides CSV export.
- The audit screen is read-only. Existing-record schedule migration happens during application load/sync, with financial-parity safeguards.

### 5. Receipt terms
- Retained the agreed timely-repayment wording and presented it as a heading and separate readable paragraphs/bullets in the receipt layout.
- Retained the `might*` and `or as per the agreed condition` wording as finalised.

## Existing functionality retained from V9
- Manual early settlement amount and manual interest/charges/principal split.
- Explicit waiver/adjustment recording and reason.
- Reopen/reverse early closure without erasing the original event history.
- Central Activity Ledger, entity activity previews, Trash/restore, partner commission ledger, and document workflows from the V9 source.

## Scope boundaries
- The uploaded source ZIP contains application files, not the live Firestore loan records. The actual live records cannot be individually counted or certified from this ZIP alone.
- Run the in-app audit after deployment while signed into the correct Beta workspace. Export the CSV and share it, or share a fresh Beta JSON backup, for an independent record-by-record review.
- A loan with no stored payment mode requires Admin confirmation. This is intentional; V10 does not infer the borrower's agreement.
- Person B access controls and a configurable Trash-retention period remain outside this V10 change.
- The full-app visual redesign was not attempted here. The loan list and schedule presentation were improved while retaining the existing theme.

# Khata V10 loan lifecycle and reminders guide

## Interest payment modes

### Monthly interest; principal at maturity
- The schedule creates one interest due date for each month in the agreed period.
- The final due date includes that month's interest and the remaining principal.
- Each month is visible separately on the loan page, disbursement receipt, loan statement, calendar, and exported calendar file.

### All interest at maturity
- Interest and remaining principal are due together on the maturity date.
- The calendar and receipt show one combined final instalment.

## Repayments

- The default allocation remains interest first, then other charges, then principal.
- The Admin can specify or correct the agreed split, subject to the validation rules in the app.
- Partial principal repayment does not silently change the interest basis inside the same contractual period.
- Payment corrections preserve the old and new values in Activity History.

## Extensions

- An extension creates a new period and keeps the old period's terms and history.
- New-period flat interest is based on principal outstanding on the extension date, plus only the interest amount explicitly capitalised by agreement.
- Unpaid interest that is not capitalised remains separately payable and does not automatically earn interest-on-interest.
- The schedule is regenerated from the period data and used consistently in the loan view, receipt, calendar, and reminder export.

## Early loan closure

- The Admin enters the agreed amount actually received.
- The Admin manually enters the interest, charges, and principal portions. Khata does not impose its regular interest-first allocation on this negotiated closure.
- The three portions must add up to the amount received.
- Any difference from the contractual balance is recorded as an explicit waiver or adjustment, with a reason.
- A mistaken early closure can be reopened through the reversal action; the original closure and reversal remain in Activity History.

## Existing entries and migration

- V10 reads existing Beta loans at startup and when the Firebase Beta snapshot is received.
- Loans with a stored payment mode are upgraded to a structured period only if the pre- and post-migration financial values match within the app's paise-level tolerance.
- A conversion that changes any checked financial value is undone and flagged for review.
- Loans with no saved payment mode are not assumed to be monthly or maturity. Edit the loan and explicitly confirm the agreed mode.
- A legacy monthly schedule can still be displayed from the saved terms if its structured migration is on hold, without altering the principal, interest, total receivable, payment history, or balance.

## Calendar behaviour

- Calendar markers represent individual scheduled instalments.
- Selecting a date shows the amount due on that date, the remaining interest and principal portions, payment status, and a link to the associated loan.
- Paid dates remain visible as paid history.
- Calendar export creates separate reminder events for outstanding scheduled instalments.

## Loan audit

Open **Settings → Audit all loans**. The audit checks borrower links, financial fields, period ordering, period overlap, interest modes, monthly reminder dates, repayment amount/date/allocation integrity, period references, early-settlement allocation totals, and negative balances. Export the CSV to retain the report.

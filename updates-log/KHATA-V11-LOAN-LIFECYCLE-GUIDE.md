# Khata V11 loan lifecycle reference

## Payment modes

- **Interest at maturity:** interest and principal are scheduled together at the period maturity date.
- **Monthly interest:** each month has a separate interest due date; the principal is scheduled at the period maturity date.
- The loan detail page, receipt, statement, calendar day view and calendar export use the same schedule calculation.

## Confirmed existing loan modes

- Interest at maturity: LN-0001, LN-0002, LN-0003, LN-0004, LN-0005, LN-0007 and LN-0009.
- Monthly interest; principal at maturity: LN-0010 and LN-0011.
- LN-0013, LN-0014 and LN-0015 retain their previously recorded maturity mode.

## Interest rate entry

The loan form field is **Loan interest rate (% per month)**. Enter `10` for 10% monthly interest. There is no 100% maximum on the loan interest rate field. The separate 100% maximum applies only to partner commission percentage.

## Partial repayment

The regular partial repayment workflow applies the allocation rule in the current loan terms: interest first, then other charges, then principal. The Admin can adjust the allocation, but the app validates the accrued interest and available charges/principal. An edited repayment requires a reason and creates an audit event. Reversals retain the original transaction history.

## Extensions

An extension creates a new period. Its flat-interest basis is the principal outstanding on the extension date, plus only the amount of unpaid interest explicitly agreed to be capitalised. Uncapitalised unpaid interest remains separately payable and does not earn interest-on-interest. Previous period terms and payments remain in history.

## Early closure

The Admin can enter the agreed final settlement amount and manually allocate the received amount across interest, charges and principal. Any difference from the contractual amount must be recorded as a waiver/adjustment with an explanation. Reversing an early closure marks its payment/waiver as reversed, reopens the balance and appends a new audit event; it does not erase the original closure.

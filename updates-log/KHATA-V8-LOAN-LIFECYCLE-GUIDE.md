# Khata V8 — Loan lifecycle guide

## New loan
1. Choose borrower, amount, disbursement date, monthly rate and tenure.
2. Select the interest payout schedule:
   - **Monthly interest; principal at maturity:** each completed monthly period has an interest payment date. Final date includes final-period interest plus principal.
   - **All interest at maturity:** full period interest and principal are scheduled on maturity.
3. Interest is flat on the original period's interest basis. Partial principal repayments do not reduce this basis during the same period.
4. The repayment form defaults to accrued interest as of the receipt date first, then other charges, then principal. This allocation applies even when normal interest settlement is scheduled at maturity. The lender can adjust the split to match the actual agreement; interest allocation cannot exceed interest accrued by the payment date.

## Extend a loan
1. Open the loan and choose **Extend loan**.
2. Enter the agreement date, new monthly rate, new tenure and new interest payout schedule.
3. Enter the part of unpaid interest that the parties agree to capitalise into the new principal. Leave it at zero to carry all unpaid interest separately.
4. New interest basis is the principal outstanding on the extension date plus capitalised interest.
5. Any remaining unpaid interest stays separately payable and earns no interest-on-interest.
6. The prior period remains in history with its old terms. The new period never overwrites the original rate or schedule.

### Timing rules
- If the extension date is before the old maturity, the app suggests prorated interest by elapsed calendar-month/day factor. The lender can record a different agreed closing amount, with a note.
- If the extension date is on or after maturity, the old period retains its full contracted interest. Khata does not automatically add interest for the gap between maturity and the extension date. Record any separately negotiated gap amount as a documented charge or adjustment before extending.

## Negotiated full settlement
1. Choose **Negotiated full settlement**.
2. Enter the settlement date, the full amount actually received and the agreement note.
3. The app allocates the receipt to outstanding interest first, then other charges, then principal.
4. Any contractual balance waived is separately recorded by component. The loan closes only through this explicit settlement operation.

## Accounting display
- Period history shows the original agreement and each extension.
- Payment schedule shows interest instalments and principal at the active period's maturity.
- Capitalised interest is rolled into the next period's principal basis. It is no longer displayed as a separate outstanding interest amount, but remains part of the overall loan economics.
- Separately carried unpaid interest remains outstanding and is not included in the new interest basis.

## Scope
V8 continues to use the existing Beta Firebase environment and private Google Drive document store. Reducing-balance interest is not part of this release. Existing V7 loans are not converted automatically; they are snapshotted into a first period when extended or settled.

## Additional validation rules
- A loan extension date cannot be earlier than a repayment already recorded; correct the repayment date first if it was entered incorrectly.
- A negotiated settlement date cannot pre-date a repayment or the latest extension start date.
- Zero-interest loans still receive a principal-only maturity entry in the payment schedule.
- Loan financial terms, including interest payment mode, remain locked after repayment history or multiple periods; use an extension to negotiate new terms.

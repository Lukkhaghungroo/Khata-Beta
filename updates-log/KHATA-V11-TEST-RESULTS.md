# Khata Beta V11 | Test results

## Automated regression tests

**23 tests passed, 0 failed.** Run from the project folder with:

```bash
node --test tests/khata-v11-regression.test.cjs
```

The suite verifies:

1. Admin-confirmed payment-mode mapping is applied once and not repeatedly logged.
2. Legacy schedule migration preserves the interest total and generates maturity-only schedules for maturity-mode loans.
3. LN-0010 and LN-0011 generate monthly interest instalments and final principal due at maturity.
4. Loan detail schedule, receipt schedule rows and calendar day detail use the same schedule data.
5. The loan view, disbursement receipt and statement render the same monthly due dates and amounts.
6. The confirmed sample records pass payment-mode and monthly-reminder audit checks.
7. The calendar month grid marks each monthly due date.
8. Calendar export creates separate events for each monthly due date.
9. A 10% monthly interest rate is accepted and correctly calculates ₹3,000 interest on ₹10,000 over three months.
10. Editing an existing loan saves and creates an Activity Ledger event.
11. Early settlement uses the Admin-entered interest/charge/principal split and records the agreed waiver.
12. Reversing early closure restores the outstanding balance and preserves the audit trail.
13. Extension interest is calculated on principal outstanding at the extension date.
14. Partner commission is earned only after full borrower repayment.
15. Soft delete and restore preserve the loan record and add activity events.
16. The audit export does not invent a maturity payment mode for an unresolved loan.
17. Legacy schedule migration preserves balances and allocations with historical partial payment splits, including charges.
18. Legacy partner commission payouts are linked once to the partner ledger and do not duplicate paid totals.

## Static checks

- Main inline JavaScript parsed successfully with `node --check`.
- Firebase module script parsed successfully with `node --check` as an ES module.
- Service worker parsed successfully with `node --check`.
- HTML parser completed without a parsing exception.
- ZIP integrity is checked as part of packaging.

## Test boundary

These tests execute application logic in an isolated local JavaScript environment with synthetic records. They are regression tests, not proof that the app has connected to the user's live Firebase account. The live Beta loan database, Firebase authentication/synchronisation, Google Drive uploads/downloads, browser notifications, and end-to-end deployment must be verified after the user deploys V11 and signs in. The supplied audit CSV provides a summary of the records, not the complete live database.

## Live acceptance checks after deployment

1. Confirm the header shows **BETA v11**.
2. Wait until Cloud Sync shows **Synced**.
3. Export a fresh JSON backup before using the app further.
4. Open **Settings → Audit all loans** and export the post-migration CSV.
5. Confirm LN-0001/2/3/4/5/7/9 are maturity-interest loans and LN-0010/11 are monthly-interest loans.
6. Verify LN-0010 and LN-0011 show every monthly instalment and the final principal due date on their loan pages, receipts, statements and calendar.
7. Confirm the audit shows no missing schedule or payment-mode warnings for the mapped records. Investigate any financial-parity warning before using that loan.
8. Test Firebase sync and Google Drive document access on the devices you use.
19. Early-closure payment cannot be reversed as an ordinary repayment.
20. Restore ID whitelist is present (static check).
21. Sync safeguards for unreadable cloud records and local-copy preservation are present (static check).
22. Storage rules admin email matches Firestore rules and the app.
23. Rapid double submission of a repayment records it only once.

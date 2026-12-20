# Khata Beta V9 — Build checks

## Passed

- Main inline JavaScript passed `node --check` with no syntax errors.
- Manual early-settlement calculation test: a loan with a ₹13,000 contractual balance was settled with ₹12,000 received, manually allocated as ₹2,000 interest + ₹10,000 principal, and ₹1,000 recorded as an agreed interest waiver. Result: ₹0 balance and Closed status.
- Early-closure reversal test: the closure payment and waiver were reversed, the loan reopened with the original ₹13,000 balance, and the reversal was logged.
- Re-closing after a reversal test: the new closure cleared the balance and the prior reversed closure remained in settlement history.
- Invalid settlement allocation test: a split that did not equal the amount received was rejected without creating a payment or settlement.
- Repayment correction test: amount and manual split were edited, the balance recalculated, and the correction reason was captured.
- Activity relationship test: linked loan events appeared in both borrower and partner activity histories.
- Basic source scan found no duplicate JavaScript function declarations.

## Not tested against live services

- Firebase authentication, Firestore read/write/sync and cross-device propagation.
- Google Drive OAuth, upload, open and delete operations.
- A full real-browser end-to-end run. The available headless Chromium session was blocked by the execution environment before the page could be loaded.

Complete the first-run validation in `KHATA-V9-DEPLOYMENT.md` before using the update with real loans.

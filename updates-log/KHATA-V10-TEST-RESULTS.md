# Khata V10 test results

## Passed local code checks

- JavaScript syntax check for the main inline application script.
- JavaScript syntax check for the Firebase module script.
- Legacy monthly loan fallback: generated three monthly dates (18 Dec 2026, 18 Jan 2027, 18 Feb 2027) and preserved total interest of ₹3,000.
- Legacy monthly fallback: set the next due date to the first unpaid instalment and reflected its overdue state and ₹1,000 next-due amount.
- Missing payment mode: marked the loan for Admin review and generated no guessed calendar schedule.
- Structured monthly loan migration: generated one scheduled interest slot per month.
- Partial repayment: marked the first interest instalment paid and moved the next due date to the next unpaid instalment.
- Maturity-interest loan: retained a single combined maturity event.
- Annual-rate loan: generated monthly reminders while preserving the original total interest.
- Financial parity: tested migrations preserved interest, total receivable, paid amount, balance, interest collected, principal collected/outstanding, and charges collected/outstanding.

All 10 deterministic logic checks passed.

## Not tested in this environment

- No live Firebase login or write was performed.
- No live Google Drive upload/download was performed.
- No real Beta borrower/loan records were included in the uploaded source ZIP, so the live record-by-record audit could not be executed here.
- A headless browser preview could not be launched because the environment blocks browser navigation. Full device/browser UI validation remains part of post-deployment verification.

## What this means

The code-level schedule calculations and migration scenarios passed deterministic tests. That is not the same as certifying the current live Beta database. Run **Settings → Audit all loans** in the deployed app to inspect the actual records. Export the CSV and retain it with the deployment backup.

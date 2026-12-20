# Khata Beta V10 deployment guide

## Before deployment

1. Open the current Khata Beta app.
2. Confirm that Cloud Sync shows **Synced**. If it is not synced, resolve that before proceeding.
3. Go to **Settings → Backup** and download a fresh Beta JSON backup.
4. Keep the backup in a safe location. Do not import a backup from the old Main workspace into Beta.

## Deploy V10

1. Download and extract the V10 ZIP.
2. Open the extracted `Khata-Beta-main` folder.
3. Publish the contents of that folder to the root of your existing `Khata-Beta` GitHub repository, branch `main`.
4. Do not change the Firebase project, the `items_beta` collection, the `lend.beta.v2` local key, or the Google Drive OAuth configuration.
5. Wait for GitHub Pages to finish publishing.
6. Open the existing Beta URL and confirm the header band displays **BETA v10 · test version · separate data**.
7. Hard-refresh the page once so the V10 service-worker cache is loaded.

## Run the audit against your existing entries

1. Sign in to the same Google account used for the current Beta workspace.
2. Wait for Cloud Sync to show **Synced**.
3. Open **Settings → Audit all loans**.
4. Review the counts for Loans scanned, Passed checks, and Needs review.
5. Open each loan marked Review. The issue text explains what needs attention.
6. Use **Export audit CSV** to save the full loan audit.
7. For loans with a missing interest payment mode, open the loan, choose **Edit**, explicitly select either **Monthly interest; principal at maturity** or **All interest at maturity**, and save. Add a reason for the change if prompted. V10 can then retry the schedule migration.
8. For a financial-parity review, do not force a migration by editing unrelated fields. Review the loan's original agreement and payment history first.

## Validate the reminder paths

For at least one monthly-interest loan and one maturity-interest loan:

- Open the loan and check the dated **Payment schedule**.
- Open **Loan receipt** and confirm that all scheduled dates and amounts appear.
- Open **Statement** and confirm the same schedule appears.
- Open **Calendar**, select each due date, and verify the amount and interest/principal split.
- From Settings or the loan page, export the calendar reminder file and confirm it contains one event per outstanding instalment.
- Check that the loan list's **Next** amount is the next instalment, not the total loan balance.

## Data-safety notes

- V10 uses your existing Beta database; it does not contain a bundled copy of your borrower or loan records.
- The schedule migration is designed to preserve existing financial totals. When the parity check fails, V10 reverts the attempted conversion and marks the loan for review.
- A loan without a saved monthly/maturity mode is not guessed. Confirm the actual agreed term in Edit Loan.
- Do not clear browser data or delete the Firebase `items_beta` collection during deployment.
- If any record appears different after deployment, stop using that record, retain the fresh backup, and export the audit CSV for review.

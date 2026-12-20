# Khata Beta V11 deployment guide

## Before deployment

1. Open the current Khata Beta app.
2. Confirm Cloud Sync shows **Synced**. Do not continue while sync is pending or in error.
3. Open **Settings → Backup** and download a fresh Beta JSON backup.
4. Save the backup somewhere safe. Do not use a backup from the old Main workspace.

## Deploy V11

1. Download and extract `Khata-Beta-V11-Final.zip`.
2. Open the extracted `Khata-Beta-main` folder.
3. Publish the folder's contents to the root of the existing `Khata-Beta` GitHub repository, branch `main`.
4. Keep the existing Firebase project, `items_beta` collection, `lend.beta.v2` local key and Google Drive OAuth configuration unchanged.
5. Wait for GitHub Pages to publish.
6. Open the existing Beta URL and confirm the banner reads **BETA v11 · test version · separate data**.
7. Hard-refresh the page once to load the V11 service-worker cache.
8. Sign in to the existing Khata Beta workspace. Wait for Cloud Sync to return to **Synced**. Keep the app open while the migration updates are synchronising.

## What happens to existing records

V11 runs a one-time migration against the records already in the Beta workspace. It applies the payment modes you explicitly confirmed:

| Loan numbers | Confirmed payment mode |
|---|---|
| LN-0001, LN-0002, LN-0003, LN-0004, LN-0005, LN-0007, LN-0009 | Interest at maturity |
| LN-0010, LN-0011 | Monthly interest; principal at maturity |

LN-0013, LN-0014 and LN-0015 retain their already-recorded maturity mode. Any other loan number is left unchanged unless it already has a recorded mode. The migration marks each mapped record once and adds an Activity Ledger event.

For legacy loans without a structured period, V11 builds the schedule from that loan's existing amount, rate, disbursement date and tenure. It retains the legacy interest amount and checks financial parity before keeping the conversion. A failed parity check is reverted and flagged for review rather than forcing new totals.

## Post-deployment verification

1. Open **Settings → Audit all loans**.
2. Confirm the mapped loans show their correct payment modes.
3. Check LN-0010 and LN-0011. Their loan view should show each monthly interest due date and amount, with principal on the final maturity date.
4. Open the same loans' **Loan receipt** and **Statement**. Their schedules should match the loan page.
5. Open **Calendar** and tap every monthly due date. Each date should show the exact loan, interest amount and final principal where applicable.
6. Use **Calendar reminders (all open loans)** to export an `.ics` file. It should contain a separate event for each outstanding scheduled instalment.
7. Export the post-migration audit CSV and retain it with the backup.
8. Check that Cloud Sync shows **Synced** after the migration.
9. Test opening an existing borrower document on the devices you use. Reconnect the configured Google Drive account if prompted.

## Important safeguards

- Do not deploy this package to the old Main app.
- Do not import legacy Main data into Beta.
- Do not clear browser data or delete the Firebase `items_beta` collection.
- Do not edit loan amounts or interest terms merely to clear an audit warning. A financial-parity warning needs review against the original agreement and payment history.
- If a loan shows a different total, payment split or balance after migration, stop using that record and retain the backup and audit export for reconciliation.
- A JSON backup contains Khata records and Drive document references, not the actual image files stored in Google Drive.

# Deploy Khata Beta V9

## Before deployment

1. Open the currently deployed Khata Beta app.
2. Wait until Cloud Sync shows **Synced**. Do not continue while it is showing an error or is still connecting.
3. Export a fresh Beta JSON backup from Settings and store it outside the GitHub repository.
4. Keep the current GitHub commit and V8 ZIP for rollback.
5. Deploy this package only to `lukkhaghungroo/Khata-Beta`, branch `main`, repository root. Do not deploy it to the old Main app until the Beta has been validated.

## GitHub Pages deployment

1. Extract `Khata-Beta-V9-Implementation.zip`.
2. Open the extracted `Khata-Beta-main` folder.
3. Upload the *contents* of that folder into the root of `lukkhaghungroo/Khata-Beta` (not the enclosing folder as a nested directory).
4. Replace same-named files, including `index.html` and `sw.js`.
5. Keep the existing Firebase rules and Drive setup unless you intentionally manage them separately. V9 does not require a Firebase collection change or new OAuth client.
6. Commit with a message such as `Deploy Khata Beta V9 - activity, data control and early closure`.
7. After GitHub Pages finishes deploying, open the Beta URL and hard-refresh. The service-worker cache is versioned as `khata-beta-v9`.

## First-run validation

1. Sign in with the existing Khata Admin Google account.
2. Confirm Cloud Sync shows **Synced**.
3. Open Settings and confirm backup, All Logs and Recently Deleted are available.
4. Confirm existing borrowers, loans, partners, capital entries, commission history and document references are visible.
5. Open an existing loan and confirm its original period, extensions and payment history are unchanged.
6. Create a clearly labelled test loan. Test a manual partial repayment allocation, an early closure with a manual split, and reopening that closure. Confirm the loan balance returns correctly after reopening.
7. Test a loan edit, repayment edit, partner settlement edit and capital edit. Confirm each appears in Activity History with old/new values and a reason where required.
8. Move a test loan to Trash, restore it, and verify its repayment history remains intact. Do not test permanent deletion on a real borrower or loan.
9. Confirm the loan receipt contains the final timely-repayment terms.
10. Validate Drive upload, view and delete using a non-sensitive test image. Confirm access from a second device.
11. Export another backup after validation.

## Important data safety notes

- Beta continues to use Firebase project `khata-ledger-695f9`, Firestore collection `items_beta`, and local key `lend.beta.v2`.
- Google Drive OAuth client, dedicated Drive account and private appDataFolder remain unchanged.
- JSON backups include Firestore-managed app records and Drive document references/metadata, but not the actual image bytes stored in Drive.
- Trash does not automatically expire in V9.
- Permanent deletion downloads a JSON backup first and requires a second confirmation. It should only be used after verifying the downloaded backup and resolving linked records/documents.
- If any financial totals differ after deployment, stop editing live records, export a fresh backup and roll back the GitHub commit while investigating. Do not restore an older JSON backup unless you intend to replace current data with that snapshot.

## Rollback

Use GitHub commit history to restore the V8 `index.html` and `sw.js`. Do not restore a JSON backup just to roll back code; code rollback and data rollback are separate operations.

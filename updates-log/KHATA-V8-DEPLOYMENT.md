# Deploy Khata Beta V8

## Before deployment
1. Open the currently deployed Beta app and confirm Cloud Sync says Synced.
2. Export a fresh Beta JSON backup and store it outside GitHub.
3. Keep the V7 ZIP / previous GitHub commit for rollback.
4. Do not deploy this package to the `Khata` Main repository yet.

## GitHub Pages deployment
1. Open `lukkhaghungroo/Khata-Beta` and confirm branch `main`, folder `/ (root)`.
2. Extract this ZIP.
3. Upload the contents of `Khata-Beta-main/` into the repository root, replacing same-named files. Do not upload the enclosing folder as a nested folder.
4. Commit to `main` with message `Deploy Khata Beta V8 - loan lifecycle and design`.
5. Wait for GitHub Pages deployment, then hard-refresh the Beta URL.

## First-run checks
1. Sign in with the existing Khata admin Google account.
2. Wait for Cloud Sync to show Synced.
3. Confirm Settings > Document Storage still shows Google Drive connected; reconnect `balluagrawal970@gmail.com` if prompted.
4. Confirm existing borrowers, loans, Saksh's partner ledger, capital ledger and documents are visible.
5. Test one new test loan in each interest schedule, one test extension, one partial repayment, one settlement flow and cross-device sync. Do not use a live borrower until the test scenarios reconcile.
6. Export another fresh JSON backup after the V8 test data is entered, before using the new workflow for actual loans.

## Rollback
Use GitHub commit history to restore the previous V7 `index.html` and `sw.js` if needed. Do not restore a JSON backup unless you explicitly intend to revert the data to that backup point.

## Important
- Beta continues to use Firebase project `khata-ledger-695f9`, Firestore collection `items_beta`, and local key `lend.beta.v2`.
- Google Drive OAuth client, dedicated Drive account and private appDataFolder remain unchanged.
- No Beta records are automatically rewritten on V8 startup. Existing period data is created only when an existing loan is explicitly extended or settled.

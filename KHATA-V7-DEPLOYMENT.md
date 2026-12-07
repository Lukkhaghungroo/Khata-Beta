# Deploy Khata Beta V7

This package is for the existing **Khata-Beta** GitHub repository only. It remains a Beta build and continues to use the Beta Firestore collection and local storage namespace.

## Before deploying
1. Open the current Beta app and confirm its cloud sync status shows Synced.
2. Download a fresh JSON backup from Settings → Backup. Keep a separate copy outside GitHub.
3. Do not restore the 6 Dec backup after deploying. The application will run its own one-time, versioned commission-ledger normalisation when it loads the current Beta Firestore data.
4. Do not deploy this package to the `Khata` Main repository as part of this step.

## GitHub deployment
1. Open `lukkhaghungroo/Khata-Beta` on GitHub and confirm the publishing branch is `main` and the Pages folder is `/ (root)`.
2. Extract this ZIP locally.
3. Upload the contents of `Khata-Beta-main/` to the root of the **Khata-Beta** repository, replacing same-named files. Do not upload the enclosing folder as a nested directory.
4. Commit the update to the Beta repository's `main` branch.
5. Wait for GitHub Pages to finish deploying, then open `https://lukkhaghungroo.github.io/Khata-Beta/` and hard-refresh with Ctrl+Shift+R.

## First run after deployment
1. Sign into Khata with the existing admin account `akashagrawal.jal@gmail.com`.
2. Wait for Cloud Sync to show Synced. Do not close the tab while the first sync/migration is running.
3. Open Partners → Saksh. Expected commission figures from the 6 Dec 2026 backup are: Earned ₹1,000.35; Cash paid ₹0; Set-offs ₹1,000; Total settled ₹1,000; Commission payable ₹0.35; no historical payout review warning.
4. Open loan LN-0004 and confirm the same ₹1,000 settlement is allocated once. The old loan-level record remains reversed in history.
5. Check one borrower and one loan document from Google Drive, then create a fresh JSON backup after sync completes.

## Rollback
- Keep the pre-deployment JSON backup and the previous repository commit.
- If the app behaves unexpectedly, use GitHub's commit history to restore the prior Beta `index.html` and `sw.js`, then redeploy.
- Do not restore a JSON backup unless you have verified that it belongs to the Beta environment and that it is the desired point-in-time dataset.

## Important
- This package does not migrate Beta data into the Main repository. It is only a Beta application update.
- Firebase project, `items_beta`, local key `lend.beta.v2`, Google Drive OAuth client/account, and private `appDataFolder` storage are retained.
- Browser-based live Firebase and Google Drive checks must be completed in the deployed Beta app. Local package checks cannot substitute for those live tests.

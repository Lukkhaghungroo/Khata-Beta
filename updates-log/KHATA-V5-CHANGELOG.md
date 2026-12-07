# Khata V5 change log

## Google Drive document storage
- New borrower identity and loan supporting documents upload directly to the signed-in administrator's private Google Drive appDataFolder.
- Uses Google Drive API OAuth with `drive.appdata`, `openid`, and `email` scopes. Drive account email is checked against the configured dedicated storage account; a separate authenticated Khata admin session is required for document actions.
- New document metadata stores the Drive file ID using the `drive:<fileId>` path convention in the existing Firestore-synced borrower/loan records.
- Viewing downloads the file on demand to a temporary browser object URL. Deletion removes the Drive file and retains the existing Khata audit event.
- Existing V4 Firebase Storage references remain supported for viewing and deletion. New uploads no longer require Firebase Storage.
- Added Settings > Document storage > Connect Drive status/action.
- Added `GOOGLE-DRIVE-SETUP.md` for required Google Cloud OAuth configuration.

## Unchanged
- Loan, repayment, borrower, partner, capital, commission, dashboard, backup/restore, audit and Firebase data-sync workflows are not intentionally changed.

## Deployment prerequisite
- Replace the OAuth client ID placeholder in `index.html` with the Web OAuth Client ID configured for the Khata hosting origin. Until this is done, Drive operations will fail with a clear configuration error.
- Google Drive quota and API policies apply. The app does not use public file permissions or expose a service-account secret.


## OAuth configuration update
- Configured the supplied Web OAuth Client ID.
- Separated the Google Drive account (`balluagrawal970@gmail.com`) from the existing Khata Firebase admin login.
- Drive account verification now accepts only the dedicated Drive account; admin access continues to be enforced by the existing Khata authentication.

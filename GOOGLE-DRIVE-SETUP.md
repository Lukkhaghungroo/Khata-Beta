# Khata V4: Google Drive document storage setup

## Architecture
- Loan, borrower, capital, commission and audit data continue to sync through the existing Firebase Authentication + Firestore setup.
- New supporting images are compressed in the browser (maximum 1,800 px long edge, target around 200 KB) and uploaded directly to the signed-in administrator's Google Drive `appDataFolder` using the Google Drive API.
- The app stores only the Drive file ID (as `drive:<fileId>`) and document metadata in the existing borrower/loan Firestore record. Images are fetched on demand and never made public.
- `appDataFolder` is private to this OAuth application and is not shown in the user's normal Drive file list. It counts against the user's Drive storage quota. The dedicated Drive account `balluagrawal970@gmail.com` and same OAuth client ID must be used on every device. The existing Khata Firebase admin login remains separate (`akashagrawal.j@gmail.com`).
- Legacy V4 Firebase Storage document references remain readable/deletable. New uploads no longer use Firebase Storage.
- OAuth access tokens are held in memory only. Each device/browser session may prompt the admin to connect Drive again. The app checks that the Drive OAuth account email matches the Firebase-signed-in admin email.

## One-time Google Cloud configuration
1. Open the Google Cloud project used by Khata (`khata-ledger-695f9`) or a dedicated project.
2. Enable **Google Drive API**.
3. Configure the Google Auth Platform consent screen. Add `balluagrawal970@gmail.com` as a test user while the app is in testing. This is the Drive account; it is separate from the Khata Firebase admin login. The `drive.appdata` scope is a restricted-to-app-data scope; publish/verification requirements depend on how the app is distributed.
4. Create an OAuth Client ID of type **Web application**.
5. Add the exact Khata hosting origin (for example, `https://YOUR-HOSTNAME`) under **Authorized JavaScript origins**. Do not add a path.
6. Replace the OAuth client ID in `index.html` with the generated client ID. The current configured client ID is `1067445144057-n791f1puir2c5t97cs83p5ftodlu181r.apps.googleusercontent.com` and the Drive account is `balluagrawal970@gmail.com`.
7. Deploy the updated files. In Khata, sign in to Khata with the existing admin Google account, open Settings, and select **Connect Drive**. When Google prompts for Drive permission, choose `{drive_email}`. Repeat on each device using the same Google account.

## Important
- Do not put a service-account private key or client secret in this static client-side app.
- Do not make the appDataFolder files public or create public sharing permissions.
- Drive storage is not an unlimited free tier: files use the user's Google Drive quota and are subject to Google's API quotas and policies.
- The app code cannot complete OAuth setup without the real Web OAuth Client ID and an authorized hosting origin. The placeholder must be replaced before document uploads can work.
- Test upload, view, delete, cross-device access, and account mismatch before relying on it for original identity documents. Keep regular Khata JSON backups; those backups contain document metadata, not the image bytes.

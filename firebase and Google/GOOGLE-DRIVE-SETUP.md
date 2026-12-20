# Khata Beta: Google Drive document storage setup

## Architecture
- Loan, borrower, capital, commission and audit data continue to sync through the existing Firebase Authentication + Firestore setup.
- New supporting images are compressed in the browser (maximum 1,800 px long edge, target around 200 KB) and uploaded directly to the signed-in administrator's Google Drive `appDataFolder` using the Google Drive API.
- The app stores only the Drive file ID (as `drive:<fileId>`) and document metadata in the existing borrower/loan Firestore record. Images are fetched on demand and never made public.
- `appDataFolder` is private to this OAuth application and is not shown in the user's normal Drive file list. It counts against the user's Drive storage quota. The dedicated Drive account `balluagrawal970@gmail.com` and same OAuth client ID must be used on every device. The existing Khata Firebase admin login remains separate (`akashagrawal.jal@gmail.com`).
- Legacy V4 Firebase Storage document references remain readable/deletable. New uploads no longer use Firebase Storage.
- OAuth access tokens are held in memory only. Each device/browser session may prompt you to select the dedicated Drive account again. The app verifies the Drive OAuth account against the configured storage account `balluagrawal970@gmail.com`; separately, it requires a valid signed-in Khata admin session for document operations. The two email addresses are intentionally different.

## One-time Google Cloud configuration
1. Open the dedicated Google Cloud project `khata-document-storage-516621` under `balluagrawal970@gmail.com`.
2. Enable **Google Drive API**.
3. Configure the Google Auth Platform consent screen. Add `balluagrawal970@gmail.com` as a test user while the app is in testing. This is the Drive account; it is separate from the Khata Firebase admin login. The `drive.appdata` scope is a restricted-to-app-data scope; publish/verification requirements depend on how the app is distributed.
4. Create an OAuth Client ID of type **Web application**.
5. Add `https://lukkhaghungroo.github.io` under **Authorized JavaScript origins**. Do not add a path. The Beta URL (`/Khata-Beta/`) and Main GitHub Pages URL (`/Khata/`) share this same origin because only the path differs.
6. Replace the OAuth client ID in `index.html` with the generated client ID. The current configured client ID is `1067445144057-n791f1puir2c5t97cs83p5ftodlu181r.apps.googleusercontent.com` and the Drive account is `balluagrawal970@gmail.com`.
7. Deploy the updated files. In Khata, sign in with `akashagrawal.jal@gmail.com`, open Settings and select **Connect Drive**. When Google prompts for Drive access, choose `balluagrawal970@gmail.com`. Repeat on each device using the same two accounts.

## Important
- Do not put a service-account private key or client secret in this static client-side app.
- Do not make the appDataFolder files public or create public sharing permissions.
- Drive storage is not an unlimited free tier: files use the user's Google Drive quota and are subject to Google's API quotas and policies.
- The app code cannot complete OAuth setup without the real Web OAuth Client ID and an authorized hosting origin. The placeholder must be replaced before document uploads can work.
- Test upload, view, delete, cross-device access, and account mismatch before relying on it for original identity documents. Keep regular Khata JSON backups; those backups contain document metadata, not the image bytes.

## Beta V7 notes
- This build remains in Beta mode and continues using the `items_beta` Firestore collection and `lend.beta.v2` local key.
- The Google Drive account is `balluagrawal970@gmail.com`; the Khata Firebase admin account is `akashagrawal.jal@gmail.com`. They are deliberately separate.
- JSON backups contain document references and metadata only. The actual image bytes stay in the same Google Drive appDataFolder.
- Current GitHub Pages origin: `https://lukkhaghungroo.github.io`.

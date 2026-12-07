# Khata V4 changes

## Added
- Promoter capital ledger in Settings: capital additions and promoter drawings, with dates, payment modes, references, notes, reversal history and audit entries.
- Dashboard Total Capital Invested card calculated as non-reversed capital additions minus non-reversed drawings.
- Financial summary renamed Earned Commission to Commission Paid; value shows recorded commission payouts (including legacy partner-level payouts).
- Added Outstanding Commission card for earned commission on fully settled loans less loan-linked payouts. Active-loan potential commission is excluded.
- Borrower identity document uploads and loan-level supporting document uploads.
- Camera capture and gallery/file selection.
- Client-side JPEG compression (resized to a maximum 1,800 px long edge, adaptive compression targeting approximately 200 KB).
- Lazy document viewing through authenticated Firebase Storage download URLs.
- Admin-only Firebase Storage rules supplied in `firebase-storage-rules.txt`.
- Capital ledger is included in local JSON backup/restore and Firestore beta/live metadata sync.
- Service worker cache version bumped to V4.

## Unchanged
- Existing borrower, loan, repayment, interest, partner, commission eligibility, receipt and reminder workflows are otherwise retained.
- No partner login or partner document access is added.

## Firebase deployment requirement
Before document uploads work, publish `firebase-storage-rules.txt` in Firebase Console > Storage > Rules for the configured project. The rules permit only the verified admin email already used by the Firestore rules: `akashagrawal.j@gmail.com`. Storage access is denied until those rules are published.

Firebase Storage may require the project billing/storage plan to be enabled. This ZIP does not change Firebase project billing or deploy rules remotely.

## Notes
- Images are stored in Firebase Storage; only metadata and storage paths are saved in borrower/loan Firestore records and JSON backups.
- JSON backups do not contain image bytes. Keep Firebase Storage backups/retention separate.
- The image-size target is approximate. Readability is prioritised; the compression loop reduces quality as needed, but file size may remain above 200 KB for some images.
- Browser/device testing and live Firebase Storage rule verification remain required before production use.

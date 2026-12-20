KHATA BETA V11 IMPLEMENTATION

This folder contains the V11 update to the existing Khata Beta project.

START HERE
1. Read updates-log/KHATA-V11-DEPLOYMENT.md before deploying.
2. Read updates-log/KHATA-V11-CHANGELOG.md for the implemented changes and known scope boundaries.
3. Read updates-log/KHATA-V11-LOAN-LIFECYCLE-GUIDE.md for the loan schedule, repayment, extension and early-closure workflows.
4. Read updates-log/KHATA-V11-TEST-RESULTS.md for the checks performed.

IMPORTANT DATA PROTECTION
- V11 is built on the uploaded Beta source and preserves the same Firebase project, Firestore collection (items_beta), local data key (lend.beta.v2), and Google Drive OAuth/appDataFolder configuration.
- No borrower or loan records are bundled in this source ZIP. Your live Beta records remain in the existing Beta workspace.
- V11 runs a parity-checked schedule migration on existing local and Firebase records. It does not intentionally change principal, total interest, total receivable, payments, or outstanding balances.
- Records with a missing payment-mode choice or a failed financial-parity check are flagged for review, not silently converted.
- Export a fresh Beta JSON backup before deployment.
- Do not deploy this package to the legacy Main app or import the old Main dataset into Beta.
- JSON backups include document references and metadata, not the image files stored in Google Drive.


V11 adds a one-time Admin-confirmed payment-mode migration for LN-0001, 0002, 0003, 0004, 0005, 0007, 0009 (Interest at maturity) and LN-0010, 0011 (Monthly interest). It retains all existing principal, interest and repayment amounts, then rebuilds schedules with a parity check.

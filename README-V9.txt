KHATA BETA V9 IMPLEMENTATION

This folder contains the V9 update to the existing Khata Beta project.

START HERE
1. Read updates-log/KHATA-V9-DEPLOYMENT.md before deploying.
2. Read updates-log/KHATA-V9-CHANGELOG.md for the implemented changes and remaining scope boundaries.
3. Read updates-log/KHATA-V9-LOAN-LIFECYCLE-GUIDE.md for the new settlement, correction, Activity History and Trash workflows.

IMPORTANT
- V9 is built on the existing Beta app and keeps the same Firebase project, items_beta collection, lend.beta.v2 local key, Google Drive OAuth client and Drive appDataFolder.
- Do not deploy this package to the legacy Main app without a separate migration and compatibility review.
- Export a fresh JSON backup before deploying.
- JSON backups include document references and metadata, not the image files stored in Google Drive.
- Live Firebase sync and Google Drive operations must be validated after deployment.

# V10 data audit note

The uploaded `Khata-Beta-main` ZIP contains application source, Firebase configuration/rules, icons, and version documentation. It does not contain a JSON backup/export of the existing borrower and loan records. Those records are stored separately in the user's Beta workspace (`items_beta` and local key `lend.beta.v2`).

Accordingly, V10 includes an in-app audit and guarded existing-record migration, but the actual loan count, individual borrower records, and each live balance could not be verified from the source ZIP alone.

The live audit must be run after deployment while signed into the existing Beta workspace. The CSV report can then be used for a record-by-record review. A fresh Beta JSON backup can also be shared for offline analysis, provided it is exported after Cloud Sync is confirmed as synced.

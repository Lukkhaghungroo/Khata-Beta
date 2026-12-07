# Khata Beta V7: Accounting and workflow corrections

This release is a targeted Beta stability update. It preserves the existing V6 visual theme and the current Beta data environment.

## 1. Commission ledger: one source of truth
- The partner payout ledger (`partner.pay`) is the single source of truth for actual commission settlements.
- Loan-level commission figures are allocations/references to partner settlements, not a second payment ledger.
- Historical loan payout rows are linked to a matching partner payout when date, amount and note identify one unambiguous match. Original legacy rows and reversal records are retained for traceability.
- An unmatched active legacy loan payout is migrated once into the partner ledger, with an allocation back to its loan. Migration is idempotent and records an activity event.
- Ambiguous matches and invalid allocations are flagged for review. New payouts for that partner are blocked until the review warning is resolved.
- Partner-level paid totals include actual cash payments and non-cash set-offs. Dashboard shows these separately. Unallocated settlements reduce overall partner payable without being assigned to an individual loan.
- Loan-level settled amounts include only valid partner-ledger allocations plus un-migrated legacy entries. A reversed payout is excluded.
- New loan-linked settlements create one partner payout with an allocation. They do not create an independent duplicate loan payout.
- Payout date, amount, earned payable, set-off reason and payment reference/method are validated. Exact duplicate settlement entries trigger a warning before a second entry can be recorded.
- Commission is calculated to paise precision; a small fractional payable is shown instead of silently rounded away.
- Loan financial terms and partner attribution cannot be changed after commission has been settled against that loan. Reverse the settlement first, then make the correction.
- Legacy `cpct` percentage commission terms remain percentage terms when a loan is edited.

### Saksh historical correction from the 6 Dec 2026 Beta backup
- The ₹1,000 partner-level payment dated 1 Dec 2026 remains the canonical payout and is classified as a set-off.
- The matching ₹1,000 loan-level duplicate is preserved as reversed and linked to the canonical payout; it is not counted again.
- The payout is allocated to LN-0004. Earned commission is ₹1,000.35, settled set-off is ₹1,000, cash paid is ₹0, and remaining payable is ₹0.35.
- No original payout or audit record is deleted.

## 2. Loan repayment and bad-debt controls
- New repayments validate date, outstanding balance, interest allocation, other-charge allocation and principal remaining.
- Historical payment splits can be reconciled or edited. For partially reconciled legacy repayments, the unallocated remainder still reduces the outstanding loan balance and is proportionally allocated across remaining interest, charges and principal.
- Invalid per-payment splits are flagged on the loan record for correction.
- Repayment reversals preserve the original entry and activity event. If commission was settled against the loan, the app warns that the settlement may now exceed earned commission.
- Bad-debt write-off is blocked when no principal remains outstanding. Write-offs and reversals preserve history.
- Archived loans remain included in financial exposure and outstanding totals, but are excluded from active reminders/calendar and can be restored.
- Dashboard open-loan borrower count now counts distinct borrowers with open loans, not every borrower record.

## 3. Capital, partner and record safety
- Capital additions and drawings are recorded as dated transactions; balances are derived from non-reversed ledger entries. Entries cannot be future-dated or zero/negative.
- Borrowers with linked loans or stored identity documents cannot be deleted without first resolving those records.
- Partner payout history is reversed, not deleted. Partners with linked loans/customers or payout history cannot be deleted.
- Legacy payout receipt/reversal actions route back to their source loan correctly.
- An obsolete Beta action that could overwrite Beta data from the old Live collection has been removed. The Beta workspace is explicitly protected as its own source of truth.

## 4. Activity history and backup
- The audit page is labelled **Activity & Change History** and explains that it is an automatic activity log, not a separate audit exercise or bank reconciliation.
- Supported creations, updates, repayments, payouts, reversals, document events, capital changes and migrations are recorded with timestamps and details.
- JSON backups include environment and version metadata. Restore checks the workspace label, basic structure and unique record IDs before replacing local records.
- Backups include document references/metadata only; image bytes remain in the private Google Drive appDataFolder.
- Backup action warns when cloud sync is not confirmed as complete. Sign-out is blocked while sync is pending or failed.

## 5. Cloud sync and storage
- Firestore writes are committed in batches of 450 operations. The sync snapshot is advanced only after all writes succeed so failed writes can be retried.
- Beta continues to use Firebase project `khata-ledger-695f9`, collection `items_beta`, and local key `lend.beta.v2`.
- Google Drive remains private `appDataFolder` storage, using the configured OAuth client, `balluagrawal970@gmail.com` storage account, and separate Khata admin session `akashagrawal.jal@gmail.com`.
- Existing Firebase Storage document references remain readable/deletable. New documents use the current Google Drive integration.
- Service worker cache version is `khata-beta-v7`.

## 6. Unchanged
- The V6 visual theme and responsive styling.
- Firebase project, authentication provider, Beta Firestore collection and local storage key.
- Google Drive OAuth client ID, account separation, private appDataFolder storage and document metadata format.
- Loan, repayment, borrower, partner, capital, commission, audit, receipt, backup/restore and document workflows except for the validation and accounting corrections described above.
- This remains a Beta build. It does not modify the Main app or production collection.

## 7. Validation performed
- JavaScript syntax checks pass for the main script and Firebase module.
- CSS braces are balanced.
- Commission-ledger migration was tested against the uploaded 6 Dec 2026 Beta backup, including idempotency, matched Saksh payout, unmatched legacy migration, invalid allocation handling, annual-rate calculation and partial historical repayment allocation.
- Browser-based live Firebase/Google Drive testing is not part of this package validation. Continue using the Beta environment and keep a fresh JSON backup before deployment.

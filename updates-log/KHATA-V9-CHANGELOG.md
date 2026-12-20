# Khata Beta V9 — Implementation changelog

V9 extends the existing Beta V8 application. It keeps the current Firebase project, `items_beta` collection, local storage key `lend.beta.v2`, Google Drive OAuth client and private `appDataFolder` document store. No new data collection or automatic data migration is introduced.

## 1. Early loan closure and settlement control

- Added a dedicated **Close loan / early settlement** flow.
- The Admin enters the actual amount received and manually allocates it to interest, charges and principal.
- The app no longer imposes an interest-first split on an early closure.
- The three allocation values must equal the amount received exactly and cannot exceed their respective outstanding components.
- Any remaining contractual balance is recorded by component as an agreed waiver/adjustment. A reason is required when a waiver is recorded.
- The closure receipt is stored as a repayment with the agreed allocation and linked to the settlement record.
- Added **Reopen loan / reverse closure**. Reopening reverses the closure payment and its waiver, requires a reason and preserves the original closure event. A new closure can then be recorded.
- Financial terms cannot be edited while an early closure is active. Reverse the closure first, correct the terms, then record a new settlement if needed.

## 2. Editing and correction controls

- Loan edit now supports borrower reassignment and the existing loan, collateral, guarantor, purpose, document reference, partner and commission fields.
- Established financial-term corrections require confirmation and a reason. The activity record stores previous and updated values.
- Editing the original principal of an extended loan corrects the original period basis; later extension-period bases remain as historically agreed.
- Repayment editing supports date, amount, interest/charges/principal split, payment mode and reference. The split must equal the payment amount and remain within the available balances. A reason is required.
- Early-closure payments are not independently editable, because doing so would desynchronise the settlement and waiver. Use the closure reversal action instead.
- Capital entries can be edited with a reason or reversed while preserving the original event.
- Partner commission settlements in the partner ledger can be edited with a reason or reversed. Settlements spread across multiple loan allocations must be reversed and re-recorded rather than edited in place.
- Borrower and partner profile edits record previous and updated values; a reason can be supplied.

## 3. Central Activity Ledger

- Added **Settings → All Logs / Activity History** with record-type, event-type, text, from-date and to-date filters.
- Added recent activity previews and full histories to loan, borrower and partner pages.
- Borrower and partner timelines include related loan events, and partner timelines include commission-settlement events.
- Events record the actor as Admin, action, entity, record reference, timestamp and details. Corrections include old/new values and reason when captured.
- Extension and early-closure events include structured before/after values.
- Financial records remain the source of truth for current balances. Activity history is the event record, not a replacement balance ledger.

## 4. Recently Deleted and recovery

- Added **Settings → Recently Deleted / Trash**.
- Loans, borrowers and partners can be moved to Trash without immediately removing their financial history or document references.
- Deleting a borrower moves its linked loans into the same recoverable deletion group.
- Records can be restored. Restoration creates new activity events and preserves the deletion events.
- Permanent deletion is a separate, two-confirmation action. A JSON backup is downloaded before deletion.
- Permanent deletion is blocked while active financial links or private documents remain. Remove documents from the record/storage and resolve linked loans/settlements first.
- Financial transactions are corrected by editing or reversing them, not by silently erasing their audit trail.
- Trash has no automatic expiry or purge in V9. The retention period remains a product decision and must be confirmed before automatic deletion is added.

## 5. Dashboard, partners and commissions

- Dashboard labels include **Total Capital Invested**, **Commission Paid**, **Outstanding Commission**, **Total Bad Debts** and **Akash’s Profit**.
- Partner records and their commission ledger remain accessible from the Partners tab.
- Commission remains earned only after the associated loan is fully repaid. Potential / future commission is not treated as payable.
- Partner ledger now supports correcting a single-loan or unallocated settlement, with validation against earned commission. Reversals remain available.
- Existing commission migration and review logic is retained to avoid double-counting historical partner payouts.

## 6. Documents and receipt terms

- Borrower identity document photos and loan collateral / undertaking photos continue to use the existing private Google Drive document flow.
- Receipt text uses the approved timely-repayment wording, including the `might*` qualifier and “or as per the agreed condition” on both clauses.

## 7. Compatibility and data handling

- Existing V8 records are retained in the same Beta workspace.
- New metadata such as deletion flags, settlement links, old/new values and reasons is stored as optional fields on existing records/events.
- No app startup migration rewrites existing loan, borrower, partner or capital records.
- Existing V8 period and commission calculations are retained except where explicitly described above.

## Known scope boundaries

- The current application still uses its existing verified Admin account model. A separate Person B sign-in/approval workflow is not introduced in this package.
- Automatic Trash expiry is not enabled because the recovery retention period has not been decided.
- Permanent deletion of private documents is performed through the existing Google Drive document deletion flow before the containing record can be permanently removed.
- Live Firebase synchronisation and Google Drive operations must be validated in the deployed Beta environment. They were not exercised against the live project as part of this package build.

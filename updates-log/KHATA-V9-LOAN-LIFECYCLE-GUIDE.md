# Khata V9 — Loan lifecycle and correction guide

## Early loan closure

1. Open the loan and choose **Close loan / early settlement**.
2. Enter the date the agreed amount was received.
3. Enter the total amount actually received.
4. Enter the agreed split manually across interest, other charges and principal. Khata does not decide the allocation for an early closure.
5. The three amounts must add up exactly to the amount received.
6. If the agreed settlement is lower than the outstanding contractual balance, enter a short reason for the difference. Khata stores the waived/adjusted interest, charges and principal separately.
7. Save the closure. The loan closes only when the recorded payment and agreed waiver/adjustment clear the remaining balance.

## Reopening a closure

1. Open the closed loan and choose **Reopen loan / reverse closure**.
2. Enter a reason.
3. Khata reverses the closure payment and its associated waiver. The previous closure remains visible in Activity History.
4. The loan balance is recalculated from the original contractual terms and other active repayments.
5. Correct the loan or payment details, then record a new early settlement when ready.

Do not edit a closure payment as an ordinary repayment. Use the dedicated reopen action so the payment, waiver and closure record stay aligned.

## Correcting existing records

- **Loan:** Open the loan → Edit. Financial term corrections require confirmation and a reason. If a closure is active, reverse it before changing financial terms.
- **Repayment:** Open the loan → Edit payment. Enter the corrected date, amount, manual interest/charges/principal split, mode and reference. The split must equal the amount received. A reason is required.
- **Commission settlement:** Open the partner → settlement ledger → Edit. A single-loan allocation or unallocated partner settlement can be corrected. A settlement with multiple loan allocations must be reversed and re-recorded.
- **Capital:** Settings → Capital management → Edit. A reason is required. Reverse instead of erasing a transaction that should no longer count.
- **Borrower / partner:** Open the profile → Edit. Previous and updated field values are stored in Activity History.

## Activity History

- Settings → **All Logs / Activity History** opens the app-wide event ledger, with record-type, event-type, text and date filters.
- Loan, borrower and partner profiles show recent activity and link to the complete filtered history.
- Borrower and partner histories include events from linked loans. Partner history includes commission settlement events.
- An edit shows the previous and updated values. Financial corrections capture a reason.

## Trash, restore and permanent deletion

- Use Settings → **Recently Deleted / Trash** for soft-deleted loans, borrowers and partners.
- Deleting a borrower moves its linked loans into the same recoverable group.
- Restore any item in a group to restore the associated records.
- Permanent deletion is a separate action. Khata downloads a JSON backup and asks for a second confirmation.
- Active linked records, commission settlements and documents can block permanent deletion. Resolve links and remove private documents first.
- V9 does not auto-delete items from Trash.

## Regular repayments are different

The regular repayment form retains its editable allocation fields. Its suggested default follows the agreed ordinary repayment order, but the Admin can change the actual interest, charges and principal allocation to match the payment agreement, subject to validation. Early closure is separate and always requires a manually entered split.

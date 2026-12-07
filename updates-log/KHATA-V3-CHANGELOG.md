# Khata V2 beta update

## What's changed

### Financial calculations
- New repayments store explicit interest, other-charge and principal allocations.
- Default allocation is interest first, then outstanding other charges, then principal. The interest and charge portions can be edited before saving.
- Repayments cannot exceed the current outstanding loan balance or allocate more than the remaining interest/charges.
- Historical repayments without allocation fields continue using the previous proportional estimate. Open a loan and use **Reconcile split** beside each historical repayment to replace that estimate with the actual interest and charge amounts. The remainder is allocated to principal.
- Dashboard **Total interest receivable** now means outstanding interest on non-written-off loans, rather than all interest originally scheduled.
- Dashboard **Total interest collected** includes explicit allocations for new payments and estimated allocations for unreconciled historical payments.

### Bad debts
- A write-off captures the outstanding principal at the write-off date.
- Later principal recoveries reduce the net bad-debt loss.
- Existing bad-debt records are migrated using the previous beta calculation so their historical amount is not silently lost.
- The dashboard and partner dashboard use net bad-debt loss in the profit calculation.

### Audit and reversals
- Repayments and commission payouts are reversed instead of permanently deleted.
- Reversed entries remain visible in transaction history and are excluded from totals.
- Loan deletion is replaced with archiving. Archived loans are hidden from the active loan list but remain in lifetime financial calculations and partner history.
- New loan, borrower, partner, repayment, payout, write-off, reversal, migration and backup-restore events are added to Audit history.
- Audit entries sync to the beta Firestore collection and are included in JSON backups.

### Partner commissions
- Commission remains an amount entered separately on each loan.
- Partner profiles do not set a default commission.
- Payouts are recorded against the individual loan commission, with partial payouts and reversals.


### Commission entitlement update
- Loan commission can now be configured individually as either a fixed rupee amount or a percentage of that loan's total scheduled interest.
- Percentage commission is calculated against the loan's scheduled interest, not principal, other charges or repayments collected.
- Commission is classified as potential while the loan remains unsettled. It becomes earned only when the loan is fully repaid and is not written off.
- Commission payout entry is disabled and guarded in the payout function until the loan is fully repaid. No advance or partial commission payouts are allowed.
- Partner dashboards separate potential commission, earned commission, commission payable and commission paid. Potential commission is excluded from Akash's profit calculation.
- The main dashboard commission KPI and Akash's profit now use earned commission only.
- Existing fixed-amount loan commissions are retained as fixed commissions. Existing historical payouts are preserved; if a past payout exists against an unsettled loan, the loan view flags it for review rather than silently deleting or rewriting the transaction.
- If a repayment is reversed after commission has been paid, the app flags that recorded payouts exceed currently earned commission and requires manual reconciliation.

### Tenure
- Tenure remains months plus days. No years field is introduced.

## Important migration note

Historical repayments created before this version do not contain a principal/interest split. Their interest allocation is therefore an estimate using the previous proportional calculation until each payment is reconciled manually. Do not treat those historical estimates as exact accounting allocations.

## Validation performed

- JavaScript syntax check passed for the commission entitlement update.
- Calculation tests passed for: initial interest calculation, explicit repayment allocation, bad-debt write-off, post-write-off recovery, repayment reversal, legacy proportional estimates, historical allocation reconciliation and migration of older bad-debt records.
- Browser-level end-to-end testing and live Firebase deployment testing have not been completed in this environment.

## Before using the beta

1. Export a JSON backup from the current beta.
2. Deploy this ZIP only to the beta environment. The application remains configured with `BETA=true` and the separate beta storage/Firestore collection.
3. Reconcile historical repayment allocations where exact interest collected figures are required.
4. Test a small sample loan, partial repayments, commission payouts, reversals and a bad-debt recovery before relying on the totals.
5. Test commission in both fixed and percentage modes. Confirm that active and partially repaid loans show potential commission only, full settlement unlocks commission, and payout controls remain unavailable before settlement.

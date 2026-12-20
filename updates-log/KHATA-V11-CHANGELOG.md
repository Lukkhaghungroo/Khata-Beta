# Khata Beta V11 | Final implementation package

## Main changes

### Existing-loan payment-mode confirmation
- Applies the Admin's confirmed payment modes once per matching loan number:
  - **Interest at maturity:** LN-0001, LN-0002, LN-0003, LN-0004, LN-0005, LN-0007 and LN-0009.
  - **Monthly interest; principal at maturity:** LN-0010 and LN-0011.
- Does not overwrite LN-0013, LN-0014 or LN-0015, whose payment modes were already recorded in the audit.
- Does not infer a mode for any other loan number, including loans not included in the Admin's mapping.
- Adds an audit event and a one-time migration marker to each mapped loan.
- Rebuilds the missing legacy schedule after applying the confirmed mode. The migration compares old and new financial totals and rolls back a failed schedule conversion for Admin review.
- The migration is run against the existing local and Firebase Beta records after the app loads them. No live borrower/loan database is bundled in this source package.

### Monthly schedule consistency
- Uses the same calculated schedule for the loan detail page, disbursement receipt, statement, calendar day view and calendar export.
- Keeps monthly interest instalments distinct from the final principal repayment.
- Displays the next outstanding instalment rather than the total loan balance in next-due contexts.
- Does not invent a payment mode for unresolved legacy loans. These remain marked for Admin confirmation.

### Interest-rate validation and loan editing
- Labels the loan rate explicitly as **per month**.
- States that 10 means 10% monthly and that there is no 100% cap on the loan interest-rate field.
- Clarifies that the 100% maximum is only for partner commission percentage.
- Makes the validation alert identify partner commission rather than implying that the cap applies to loan interest.
- Corrects the loan edit comparison so a previously missing payment mode is recorded as a real change and requires an audit reason.
- Adds the legacy `chargesOutstanding` calculation needed for correct parity checks on older loans with fees/charges and partial repayments.
- Fixes an edit-flow reference-order error where the change list could be referenced before it was created.

### Presentation
- Keeps the user's existing BETA version tracker and updates it to **BETA v11**.
- Preserves the V10 compact loan-row styling and current visual direction.

## Existing functions retained from V10
- Flat-interest loan periods and extensions.
- Admin-entered early settlement allocation, waivers/adjustments and reversible early closure.
- Repayment editing, reversals and audit events.
- Central Activity Ledger and filtered entity history.
- Partner commission eligibility after full repayment and commission payout ledger.
- Soft deletion, Recently Deleted and restore.
- Borrower and loan document references, with private Google Drive storage integration.
- Financial dashboard, partner tab, capital transactions and loan audit/export.

## Not changed / scope boundaries
- Firebase project, `items_beta` collection, `lend.beta.v2` local-storage key and Google Drive OAuth/appDataFolder configuration are retained.
- This package does not include live Firebase records or Drive files.
- No new Person B approval/role workflow is introduced in V11; the existing authentication model remains unchanged.
- Trash records do not have an automatic retention expiry. Permanent deletion remains a separate, confirmed action.
- The visual system is refined from the current Beta build, not replaced with a wholly new redesign.

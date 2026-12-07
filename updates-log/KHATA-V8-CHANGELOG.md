# Khata Beta V8 — Loan periods, repayment schedules and visual refresh

## Loan payment schedules
- New loans can select **Monthly interest; principal at maturity** or **All interest at maturity**.
- Flat monthly interest is based on the agreed period's fixed interest basis.
- Monthly mode creates monthly interest due dates; the final due date includes the final interest portion and principal.
- Maturity mode schedules the full period interest and principal at maturity.
- Partial principal payments reduce principal outstanding but do not reduce the agreed interest basis within the same period. At receipt time, accrued interest is allocated first even for a maturity-only schedule; the normal schedule still controls contractual due dates.
- Default repayment allocation applies accrued interest as of the receipt date first, then other charges, then principal. This also applies to extra receipts before a maturity-only interest date. The lender can adjust the split, subject to accrued-interest and balance validation.

## Loan extensions
- A loan can be extended before or after maturity while principal remains outstanding.
- Each extension adds a new immutable loan period with its own start date, rate, tenure, monthly/maturity schedule, interest basis and history.
- The old period is retained. The extension date cannot pre-date an already recorded repayment. At extension, the lender sees a suggested closing-interest amount: prorated flat interest to the extension date when extending early, or full contracted interest on/after maturity. The lender may enter a different amount only with an agreement note. If extended after maturity, no additional gap interest is automatically added between maturity and the extension date.
- New period interest basis = principal outstanding on the extension date + interest explicitly capitalised by agreement. This is the user-selected outstanding-principal basis, not the original principal basis.
- Any unpaid interest not capitalised remains separately payable as an arrear under its original due date and does not earn interest-on-interest. Capitalisation applies to the oldest unpaid interest first.
- Prior rate and schedule never change when a new period is added.
- Legacy V7 loans are snapshotted into an original maturity-payment period when first extended or settled; historic repayments are preserved.

## Negotiated full settlement
- Lender can record an agreed full-settlement amount received.
- The settlement amount is allocated interest first, then charges, then principal.
- Any difference from the contractual balance is recorded as an explicit waiver, split by interest, charges and principal. A non-zero waiver requires a lender note and is not silently deleted. Settlement dates cannot pre-date repayments or the latest extension start date.
- Settlement date, received amount, contractual balance, waiver amount and lender note are retained in history. A non-zero waiver requires an explanatory note; settlement dates cannot pre-date recorded repayments or the latest extension start date.

## Visual refresh
- Replaced the lime palette with an editorial warm-porcelain / ink / cobalt-violet / muted-coral system.
- Added tactile matte cards, a glossy dark-gradient hero, subtle paper texture, frosted navigation, layered elevation and restrained transitions.
- Mobile-first and desktop responsive layouts remain.

## Backward compatibility and protection
- Existing V7 loans without period data continue to use their original calculator and historical figures until a user explicitly extends or records a negotiated settlement.
- No existing V7 loan is automatically recalculated or converted merely by opening V8.
- Existing Firebase project, Beta collection `items_beta`, local storage key `lend.beta.v2`, admin login, Google Drive OAuth and private appDataFolder document storage remain unchanged.
- Existing V7 commission ledger and Saksh's canonical ₹1,000 set-off migration are retained.
- Reducing-balance interest is intentionally not included in V8.

## Validation
- JavaScript syntax and CSS structure checks passed for the generated package. Seven period-calculation scenarios, accrued-interest-first allocation, zero-interest principal-only scheduling, payment-to-period attribution, extension-boundary behaviour, transactional extension validation, Saksh commission migration/idempotency, and V7 legacy snapshot equivalence were tested locally.
- The period calculation helpers were tested with monthly and maturity scenarios, partial principal repayment, extensions with separate arrears, capitalisation, and settlement waivers.
- Browser-based live Firebase / Google Drive testing is still required after deployment.

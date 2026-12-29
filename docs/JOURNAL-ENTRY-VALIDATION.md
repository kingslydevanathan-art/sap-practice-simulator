# Journal Entry Validation — Initial Specification

## Scope

The first extracted domain capability validates a draft journal entry. It does not post to a live SAP system, generate official SAP document numbers, calculate tax, or implement a complete general ledger.

## Amount representation

Amounts are integer minor currency units (for example, paise for INR). This avoids binary floating-point arithmetic in the balancing invariant. A future currency configuration must define the minor-unit precision for each supported currency.

## Initial validation rules

- Company code is required.
- Currency is a three-letter uppercase code.
- At least two line items are required.
- Each line references an existing, active G/L account.
- Debit and credit values are non-negative safe integers.
- Each line has a positive amount on exactly one side.
- Total debit equals total credit.

## Current API

`validateJournalEntry(document, accounts)` returns:

- `valid`: whether all rules pass.
- `errors`: human-readable validation messages.
- `totals`: debit and credit totals in minor units.

`calculateJournalTotals(lines)` returns debit and credit totals.

## Known limitations

- No document posting lifecycle yet.
- No fiscal-period validation.
- No account/company-code assignment validation.
- No tax, foreign currency conversion, or clearing logic.
- No persistence or UI integration.
- The model is an educational foundation and must not be represented as SAP-compatible.

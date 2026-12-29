# Roadmap

This roadmap is intentionally incremental. Items are plans until implemented, tested and released.

## Milestone 0 — Repository foundation

- [x] Inspect the existing main application and learning-track script.
- [x] Create a development branch for foundation work.
- [x] Document current behavior and constraints.
- [ ] Select and add an open-source license after maintainer review.
- [ ] Add a reproducible baseline smoke-test checklist.
- [ ] Capture screenshots of the current working prototype.

## Milestone 1 — Accounting domain specification

- [x] Implement a first pure journal-entry validation function using integer minor units.
- [x] Add unit tests for balanced/unbalanced entries, inactive/missing accounts and invalid amounts.
- [x] Add a standalone browser-based journal-entry practice page using the validation module.

- [ ] Define company-code and currency assumptions for the training environment.
- [ ] Define a small, fictional chart of accounts.
- [ ] Specify journal-entry draft, validation, posting and reversal behavior.
- [ ] Agree amount precision and rounding rules.
- [ ] Write test cases for balanced and unbalanced postings, invalid accounts, invalid amounts and duplicate document references.

## Milestone 2 — General Ledger foundation

- [ ] Extract pure accounting rules from the UI.
- [ ] Implement journal-entry validation with automated tests.
- [ ] Implement simulated document numbering and posting state.
- [ ] Build a journal-entry practice screen.
- [ ] Add a document display and basic G/L account activity view.

## Milestone 3 — Accounts Payable

- [ ] Create fictional vendor master records.
- [ ] Implement supplier invoice capture and validation.
- [ ] Model simulated outgoing payment and vendor open items.
- [ ] Add a guided procure-to-pay accounting exercise.

## Milestone 4 — Accounts Receivable

- [ ] Create fictional customer master records.
- [ ] Implement customer invoice capture and validation.
- [ ] Model simulated incoming payment and customer open items.
- [ ] Add a guided order-to-cash accounting exercise.

## Milestone 5 — Quality and contributor experience

- [ ] Add automated unit tests and a repeatable test command.
- [ ] Add browser smoke tests for core learning flows.
- [ ] Add accessible labels, keyboard navigation and responsive checks.
- [ ] Add issue templates and pull-request template.
- [ ] Add release notes and versioning guidance.
- [ ] Publish a contributor-friendly first release.

## Definition of done

A milestone is complete only when its behavior is implemented, tested, documented and accurately represented in the UI. A transaction listed as reference-only must not be described as interactive.

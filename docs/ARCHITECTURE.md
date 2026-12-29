# Architecture Notes

## Status

These notes describe the repository as inspected on 29 December 2026. They are a baseline for future engineering decisions, not a claim that the proposed architecture has already been implemented.

## Current application shape

- `index.html` is the main application entry point.
- The page contains a large inline, compiled React application and inline styling.
- `module-tracks.js` is a separate browser script that adds a Learning Tracks entry to the Help menu.
- Learning-track completion is stored in browser `localStorage` under the key `sap-learning-track-progress-v1`.
- The application identifies itself as a simulation and states that no real SAP server is contacted.
- The About panel describes simulated data as local to the browser.

There is currently no visible `package.json`, build configuration, automated test suite or backend entry point in the repository root. Avoid assuming a framework toolchain or server-side persistence exists.

## Existing functional areas observed

The main UI references simulated documents and master-data collections for vendors, customers, G/L accounts and materials. It also exposes curriculum and guided-practice areas. The Learning Tracks script defines learning tracks for FI/CO, MM, SCM, HCM and ABAP, with transaction support labels and demo HCM employee lookup data.

The implementation is not yet organized as a set of independently maintained source modules. The large inline application bundle makes targeted changes and automated testing harder.

## Target logical architecture

The intended direction is to separate business rules from UI and educational content:

```text
src/
  app/                 Application shell, routing and navigation
  core/
    accounting/        Journal validation and posting rules
    master-data/       Company codes, G/L accounts, vendors, customers
    documents/         Document numbering and lifecycle
    persistence/       Versioned browser storage adapter
  modules/
    general-ledger/
    accounts-payable/
    accounts-receivable/
  learning/
    curriculum/
    exercises/
  components/          Shared accessible UI components
  data/                Fictional seed data
tests/
docs/
```

This is a target structure, not a request to move the existing application immediately. First map the current behavior and define tests around it.

## Financial invariants

The first accounting engine should enforce at least:

1. A posted journal entry contains at least two valid line items.
2. Total debits equal total credits at the currency precision used by the simulation.
3. Amounts are positive finite values; invalid, missing and non-numeric values are rejected.
4. Every line references an existing, active G/L account.
5. The company code and currency are valid for the simulated posting.
6. A successfully posted document is immutable in the basic learning model; corrections should use a documented reversal workflow rather than silently rewriting history.
7. Draft, validated and posted states must be distinct.

These rules need explicit tests before the UI is built around them. Tax, foreign currency, open-item clearing, period controls and other advanced behavior should be introduced only with documented assumptions and test cases.

## Persistence and privacy

The current prototype uses browser-local storage in at least the learning-track progress feature. Before expanding persistence, define a versioned storage schema, migration behavior, reset/export behavior and error handling when browser storage is unavailable.

Do not introduce cloud storage, analytics or collection of learner information without a separate privacy review and clear user-facing disclosure.

## Technology decision

Do not migrate to a new framework solely for appearance or fashion. First establish a baseline of current behavior and identify which parts need independent testing. A modular source build toolchain can be considered when the first accounting domain is ready to be extracted, with the migration performed incrementally and the existing prototype kept runnable throughout.

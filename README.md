# SAP Practice Simulator

An independent, browser-based educational simulator for exploring SAP-style ERP and financial accounting workflows.

> **Important:** This is an educational simulation project. It is not an SAP product, is not affiliated with or endorsed by SAP SE, and does not connect to an SAP system. All records and transactions are simulated.

## What it is today

The repository currently contains a browser application in `index.html` and an additional learning-track experience in `module-tracks.js`.

The existing application presents an SAP GUI-inspired interface and explicitly runs in simulation mode. The interface states that simulated data is stored locally in the browser and that no real SAP servers are contacted.

Existing learning and practice experiences include:

- A simulated transaction environment with finance, procurement, sales and other ERP-style transaction examples.
- Master-data areas for G/L accounts, vendors, customers and materials.
- A learning curriculum interface describing 26 modules.
- A guided-practice area describing 10 exercises.
- Learning tracks for Financial Accounting & Controlling, Materials Management, Supply Chain Management, Human Capital Management and ABAP Development.
- Browser-local learning-track completion progress.

Transaction support labels are intentionally descriptive (for example, Interactive, Partial and Reference only). A listed SAP transaction code does not imply that the real SAP transaction is fully implemented.

## Run locally

No build step or package installation is currently required for the existing static prototype.

1. Clone the repository.
2. Open the project folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension if you have it installed.
4. Keep `module-tracks.js` beside `index.html`; the page loads it as a separate script.

Example:

```bash
git clone https://github.com/kingslydevanathan-art/sap-practice-simulator.git
cd sap-practice-simulator
```

## Project principles

1. **Accounting correctness first.** Financial workflows must respect double-entry accounting and clearly explain validation.
2. **Honest simulation.** Clearly distinguish implemented behavior from reference-only transaction guidance.
3. **Beginner-friendly learning.** Explain why a step is required, not just which button to press.
4. **Privacy by default.** Do not send learner data to a server without an explicit, documented design decision.
5. **Incremental architecture.** Improve the working prototype in small, reviewable steps rather than rewriting everything at once.

## Try the first FI exercise

Open [`gl-journal-practice.html`](gl-journal-practice.html) in a modern browser (or serve the repository with VS Code Live Server) to try the first General Ledger journal-entry validation exercise. It uses fictional accounts and the shared accounting validation module. Validation does not post a real SAP document.

## Planned direction

The next development milestones are documented in [the roadmap](docs/ROADMAP.md). The proposed architecture and current constraints are in [the architecture notes](docs/ARCHITECTURE.md).

The initial functional focus is SAP FI learning: General Ledger, Accounts Payable and Accounts Receivable, supported by a shared accounting engine, chart of accounts, company-code configuration, journal entries and financial reports.

## Contributing

Contributions, bug reports and educational-content corrections are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

A license has not yet been selected for this repository. Until a license is added, the default copyright rules apply; do not assume the code is available for reuse, redistribution or modification. A suitable open-source license will be selected before the project is promoted for external contributions.

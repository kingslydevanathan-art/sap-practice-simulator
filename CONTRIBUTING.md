# Contributing

Thank you for your interest in SAP Practice Simulator. The goal is to make ERP and financial-accounting concepts easier to practice through a transparent educational simulation.

## Before you start

- Read the [README](README.md) and [architecture notes](docs/ARCHITECTURE.md).
- Check existing issues before starting substantial work.
- For a large feature, open an issue first to discuss scope and accounting behavior.
- Do not include real personal, customer, employee, company or financial data in examples.

## Contribution workflow

1. Fork the repository.
2. Create a focused branch, for example `feature/gl-journal-validation` or `fix/vendor-search`.
3. Make a small, coherent change.
4. Test the affected workflow in a browser.
5. Update documentation when behavior or setup changes.
6. Open a pull request describing the problem, solution, test steps and any limitations.

## Quality expectations

- Keep simulation behavior clearly separate from real SAP functionality.
- Use fictional demo data only.
- For accounting features, describe the business rule and provide a reproducible example.
- Journal-entry changes must preserve the debit/credit balance invariant.
- Do not silently change or delete existing learner data.
- Keep keyboard accessibility, readable labels and responsive behavior in mind.
- Do not add dependencies without explaining why they are needed.

## Reporting a bug

Include:
- Browser and operating system.
- Steps to reproduce.
- Expected result and actual result.
- Relevant screenshot or console error, with personal data removed.
- Whether the issue happens with a fresh browser session.

## Pull request checklist

- [ ] The change has a clear, limited purpose.
- [ ] I tested the affected flow in a browser.
- [ ] I used fictional data only.
- [ ] I updated relevant documentation.
- [ ] I have not described simulated behavior as a live SAP integration.

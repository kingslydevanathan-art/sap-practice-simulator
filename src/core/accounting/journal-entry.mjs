/**
 * Pure validation rules for the educational journal-entry simulator.
 *
 * Amounts are represented as integer minor units (for example, paise or cents)
 * to avoid floating-point rounding errors. This module has no browser or UI
 * dependencies and can be tested with Node's built-in test runner.
 */

export function calculateJournalTotals(lines = []) {
  return lines.reduce(
    (totals, line) => ({
      debitMinor: totals.debitMinor + line.debitMinor,
      creditMinor: totals.creditMinor + line.creditMinor,
    }),
    { debitMinor: 0, creditMinor: 0 },
  );
}

/**
 * Validate a simulated journal entry.
 *
 * Expected document:
 * {
 *   companyCode: "1000",
 *   currency: "INR",
 *   lines: [{ accountNumber: "100000", debitMinor: 10000, creditMinor: 0 }]
 * }
 *
 * accounts is an array of { accountNumber, active } records.
 * Returns { valid, errors, totals }; it never mutates its inputs.
 */
export function validateJournalEntry(document, accounts = []) {
  const errors = [];

  if (!document || typeof document !== "object" || Array.isArray(document)) {
    return {
      valid: false,
      errors: ["A journal document is required."],
      totals: { debitMinor: 0, creditMinor: 0 },
    };
  }

  if (typeof document.companyCode !== "string" || !document.companyCode.trim()) {
    errors.push("Company code is required.");
  }

  if (typeof document.currency !== "string" || !/^[A-Z]{3}$/.test(document.currency)) {
    errors.push("Currency must be a three-letter uppercase code.");
  }

  if (!Array.isArray(document.lines) || document.lines.length < 2) {
    errors.push("A journal entry must contain at least two line items.");
  }

  const lines = Array.isArray(document.lines) ? document.lines : [];
  const accountIndex = new Map(
    accounts
      .filter((account) => account && typeof account.accountNumber === "string")
      .map((account) => [account.accountNumber, account]),
  );

  lines.forEach((line, index) => {
    const lineNumber = index + 1;

    if (!line || typeof line !== "object" || Array.isArray(line)) {
      errors.push(`Line ${lineNumber}: a valid line item is required.`);
      return;
    }

    if (typeof line.accountNumber !== "string" || !line.accountNumber.trim()) {
      errors.push(`Line ${lineNumber}: G/L account is required.`);
    } else {
      const account = accountIndex.get(line.accountNumber);
      if (!account) {
        errors.push(`Line ${lineNumber}: G/L account ${line.accountNumber} does not exist.`);
      } else if (account.active === false) {
        errors.push(`Line ${lineNumber}: G/L account ${line.accountNumber} is inactive.`);
      }
    }

    const debitIsValid = Number.isSafeInteger(line.debitMinor) && line.debitMinor >= 0;
    const creditIsValid = Number.isSafeInteger(line.creditMinor) && line.creditMinor >= 0;

    if (!debitIsValid) {
      errors.push(`Line ${lineNumber}: debit must be a non-negative safe integer in minor currency units.`);
    }
    if (!creditIsValid) {
      errors.push(`Line ${lineNumber}: credit must be a non-negative safe integer in minor currency units.`);
    }

    if (debitIsValid && creditIsValid) {
      const hasDebit = line.debitMinor > 0;
      const hasCredit = line.creditMinor > 0;
      if (hasDebit === hasCredit) {
        errors.push(`Line ${lineNumber}: enter an amount on exactly one side (debit or credit).`);
      }
    }
  });

  const totals = lines.every(
    (line) =>
      line &&
      Number.isSafeInteger(line.debitMinor) &&
      line.debitMinor >= 0 &&
      Number.isSafeInteger(line.creditMinor) &&
      line.creditMinor >= 0,
  )
    ? calculateJournalTotals(lines)
    : { debitMinor: null, creditMinor: null };

  if (
    totals.debitMinor !== null &&
    totals.debitMinor !== totals.creditMinor
  ) {
    errors.push("Total debits must equal total credits.");
  }

  if (
    totals.debitMinor !== null &&
    (!Number.isSafeInteger(totals.debitMinor) || !Number.isSafeInteger(totals.creditMinor))
  ) {
    errors.push("Journal totals exceed the supported safe-integer range.");
  }

  return { valid: errors.length === 0, errors, totals };
}

import test from "node:test";
import assert from "node:assert/strict";
import { calculateJournalTotals, validateJournalEntry } from "../src/core/accounting/journal-entry.mjs";

const accounts = [
  { accountNumber: "100000", active: true },
  { accountNumber: "200000", active: true },
  { accountNumber: "300000", active: false },
];

const balancedDocument = {
  companyCode: "1000",
  currency: "INR",
  lines: [
    { accountNumber: "100000", debitMinor: 125000, creditMinor: 0 },
    { accountNumber: "200000", debitMinor: 0, creditMinor: 125000 },
  ],
};

test("calculates debit and credit totals in integer minor units", () => {
  assert.deepEqual(calculateJournalTotals(balancedDocument.lines), {
    debitMinor: 125000,
    creditMinor: 125000,
  });
});

test("accepts a balanced journal entry with active accounts", () => {
  const result = validateJournalEntry(balancedDocument, accounts);
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, []);
});

test("rejects an unbalanced journal entry", () => {
  const document = structuredClone(balancedDocument);
  document.lines[1].creditMinor = 124999;
  const result = validateJournalEntry(document, accounts);
  assert.equal(result.valid, false);
  assert.ok(result.errors.includes("Total debits must equal total credits."));
});

test("rejects a missing or inactive G/L account", () => {
  const missing = structuredClone(balancedDocument);
  missing.lines[0].accountNumber = "999999";
  assert.match(validateJournalEntry(missing, accounts).errors.join(" "), /does not exist/);

  const inactive = structuredClone(balancedDocument);
  inactive.lines[0].accountNumber = "300000";
  assert.match(validateJournalEntry(inactive, accounts).errors.join(" "), /is inactive/);
});

test("rejects negative, fractional and unsafe amounts", () => {
  for (const amount of [-1, 1.25, Number.MAX_SAFE_INTEGER + 1]) {
    const document = structuredClone(balancedDocument);
    document.lines[0].debitMinor = amount;
    assert.equal(validateJournalEntry(document, accounts).valid, false);
  }
});

test("requires at least two lines and exactly one non-zero side per line", () => {
  const oneLine = { ...balancedDocument, lines: [balancedDocument.lines[0]] };
  assert.match(validateJournalEntry(oneLine, accounts).errors.join(" "), /at least two/);

  const bothSides = structuredClone(balancedDocument);
  bothSides.lines[0].creditMinor = 1;
  assert.match(validateJournalEntry(bothSides, accounts).errors.join(" "), /exactly one side/);
});

test("rejects invalid company code and currency", () => {
  const document = { ...balancedDocument, companyCode: "", currency: "rupees" };
  const errors = validateJournalEntry(document, accounts).errors.join(" ");
  assert.match(errors, /Company code is required/);
  assert.match(errors, /three-letter uppercase code/);
});

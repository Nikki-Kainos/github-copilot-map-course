/**
 * Exercise 2 — Effective Prompting kata.
 *
 * The task is the SAME for all three attempts:
 *   Parse a CSV of test run results and return only the rows where a given
 *   column matches a given value (e.g. status = "failed").
 *
 * Solve it three times with increasing prompt quality, then record your
 * observations in RESULTS.md.
 *
 * A row is represented as a Record<string, string> keyed by the header names.
 */

export type CsvRow = Record<string, string>;

// =====================================================================
// === Attempt 1 — Minimal prompt =====================================
// Write the barest possible comment above the function and let Copilot
// complete it with minimal guidance.
// =====================================================================
export function filterCsvAttempt1(
  csv: string,
  column: string,
  value: string,
): CsvRow[] {
  const lines = csv.trim().split(/\r?\n/);
  if (!csv.trim() || lines.length < 2) return [];

  const headers = lines[0].split(",").map((header) => header.trim());
  if (!headers.includes(column)) return [];

  return lines.slice(1).filter(Boolean).map((line) => {
    const values = line.split(",").map((item) => item.trim());
    return Object.fromEntries(
      headers.map((header, index) => [header, values[index] ?? ""]),
    ) as CsvRow;
  }).filter((row) => row[column] === value);
}

// =====================================================================
// === Attempt 2 — Add specifics ======================================
// Describe inputs, outputs, and edge cases (headers, empty lines,
// whitespace trimming) before implementing.
// =====================================================================
export function filterCsvAttempt2(
  csv: string,
  column: string,
  value: string,
): CsvRow[] {
  const lines = csv.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  if (lines.length < 2) return [];

  const headers = lines[0].split(",").map((header) => header.trim());
  const columnIndex = headers.indexOf(column.trim());
  if (columnIndex === -1) return [];

  return lines.slice(1)
    .map((line) => line.split(",").map((item) => item.trim()))
    .map((values) => Object.fromEntries(
      headers.map((header, index) => [header, values[index] ?? ""]),
    ) as CsvRow)
    .filter((row) => row[headers[columnIndex]] === value.trim());
}

// =====================================================================
// === Attempt 3 — Full signature, types & examples ===================
// Provide a complete JSDoc block with @param, @returns and @example,
// plus explicit types, then implement.
// =====================================================================
/**
 * TODO: replace this stub with your high-quality prompt and implementation.
 *
 * @param csv    - Raw CSV text. The first line is the header row.
 * @param column - The header name to match against.
 * @param value  - The exact value the column must equal.
 * @returns The matching rows as objects keyed by header name.
 * @example
 *   filterCsvAttempt3("testName,status\nlogin test,passed\ncheckout test,failed", "status", "failed")
 *   // => [{ testName: "checkout test", status: "failed" }]
 */
export function filterCsvAttempt3(
  csv: string,
  column: string,
  value: string,
): CsvRow[] {
  const records = parseCsv(csv);
  if (records.length < 2) return [];

  const headers = records[0].map((header) => header.trim());
  const columnIndex = headers.indexOf(column.trim());
  if (columnIndex === -1) return [];

  return records.slice(1)
    .map((record) => Object.fromEntries(
      headers.map((header, index) => [header, record[index] ?? ""]),
    ) as CsvRow)
    .filter((row) => row[headers[columnIndex]] === value.trim());
}

function parseCsv(csv: string): string[][] {
  const records: string[][] = [];
  let record: string[] = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < csv.length; index += 1) {
    const character = csv[index];
    if (character === '"') {
      if (quoted && csv[index + 1] === '"') {
        field += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (character === "," && !quoted) {
      record.push(field.trim());
      field = "";
    } else if ((character === "\n" || character === "\r") && !quoted) {
      if (character === "\r" && csv[index + 1] === "\n") index += 1;
      record.push(field.trim());
      if (record.some((item) => item !== "")) records.push(record);
      record = [];
      field = "";
    } else {
      field += character;
    }
  }

  if (field !== "" || record.length > 0) {
    record.push(field.trim());
    if (record.some((item) => item !== "")) records.push(record);
  }
  return records;
}

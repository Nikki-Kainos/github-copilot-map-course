# Exercise 2 — Prompting Results

> Fill in every section below. Replace all _(placeholder)_ text with your own
> observations. `npm run check:exercise -- 2` (from the repository root) checks
> the answer fields; this quoted instruction's example placeholder can stay.

## Attempt 1 — Minimal prompt

**The prompt/comment I used:**

_(placeholder — paste your minimal prompt here)_
Example: `// filter csv rows by column value`

**What Copilot produced (summary):**

_(placeholder — describe the code and whether it was correct)_
Example: `Splits on newlines and commas, returns rows where the column matches. Passes the happy path but ignores quoted fields.`

**Problems / gaps:**

_(placeholder)_
Example: `No header handling, no trimming of whitespace, empty lines produce empty rows.`

---

## Attempt 2 — Added specifics

**The prompt/comment I used:**

_(placeholder)_
Example: `// Parse CSV text where the first line is the header. Return rows where row[column] === value. Skip empty lines and trim whitespace.`

**What changed compared to Attempt 1:**

_(placeholder)_
Example: `Copilot skipped empty lines and trimmed cells, but still did not handle quoted commas.`

---

## Attempt 3 — Full signature, types & examples

**The prompt/JSDoc I used:**

_(placeholder)_
Example: `JSDoc with @param, @returns, and an @example showing input CSV and expected output.`

**What changed compared to Attempt 2:**

_(placeholder)_
Example: `The @example gave Copilot a concrete input/output pair, so the generated code matched the expected shape on the first try.`

---

## Reflection

**Which attempt produced the best code, and why?**

_(placeholder)_
Example: `Attempt 3, because the example and types removed ambiguity about header handling and return shape.`

**One thing I'll do differently when prompting Copilot from now on:**

_(placeholder)_
Example: `Include a concrete input/output example in every prompt before asking for an implementation.`

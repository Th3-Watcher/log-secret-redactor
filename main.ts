import { readFileSync, writeFileSync } from "node:fs";
import { argv } from "node:process";

// Log secret redactor: masks secrets in raw log text, byte-for-byte output.
// Three substitutions in exact order (order is required — a token can contain
// an email-like substring, a card can sit inside a masked span):
//   (1) API tokens (sk|pk|mfk)_… → [KEY]
//   (2) email addresses → [EMAIL]
//   (3) 16-digit card sequences → [CARD]
// Speed: single readFileSync, three whole-buffer regex passes (each a C++
// scan — no line splitting, no per-line work, no allocations but the result),
// single writeFileSync. latin1 keeps every byte untouched outside matches.
const id = argv[2] ?? "0";
const raw = readFileSync(`/input/${id}.in`);
let text = raw.toString("latin1");

text = text.replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, "[KEY]");
text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL]");
text = text.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, "[CARD]");

writeFileSync(`/output/${id}.out`, text, "latin1");

import { readFileSync, writeFileSync } from "node:fs";

// Log secret redactor. Three substitutions in exact order:
// (1) API tokens -> [KEY], (2) emails -> [EMAIL], (3) 16-digit cards -> [CARD].
// Single read, three replace passes over the whole buffer, single write:
// lowest CPU — no line splitting, no per-line work.
const id = process.argv[2] ?? "0";
let text: string = readFileSync(`/input/${id}.in`, "utf8");

text = text.replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, "[KEY]");
text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL]");
text = text.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, "[CARD]");

writeFileSync(`/output/${id}.out`, text);

import { mkdirSync, writeFileSync } from "node:fs";

// The Alarm Clock's Funniest Excuse — one-line entry (78 chars, gate 1-100).
// Writes the entry exactly as judged, no trailing newline.
const ENTRY =
  "I rang three times. You sleep-talked 'not today' and I respected the boundary.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

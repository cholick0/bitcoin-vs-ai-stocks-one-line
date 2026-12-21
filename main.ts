import { mkdirSync, writeFileSync } from "node:fs";

// Final: explicit outperformance call, no hedge, one memorable contrast.
const line =
  "Bitcoin beats AI stocks in the next 12 months: AI is priced for perfection, Bitcoin for imperfection — and deficits, debt and debasement guarantee imperfection.";

if ([...line].length > 180 || line.includes("\n")) {
  throw new Error("entry must be one line of at most 180 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

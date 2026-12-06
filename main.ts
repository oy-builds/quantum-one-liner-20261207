// Quantum One-Liner Sprint — a quantum computer on its own timing problem.
// Writes exactly one funny line (76 chars) to /output/entry.txt.
// The joke: Heisenberg's uncertainty principle, applied to joke-telling.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I know exactly what joke to tell and exactly when — unfortunately, not both.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

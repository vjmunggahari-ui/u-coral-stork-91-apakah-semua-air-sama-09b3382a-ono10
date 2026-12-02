// Apakah semua air sama? — one-line answer (79 chars, gate: 1–140).
// Entry: "Tidak — air hujan gratis, air mineral Rp5 ribu, dan air mata yang paling mahal."
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tidak \u2014 air hujan gratis, air mineral Rp5 ribu, dan air mata yang paling mahal.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim() === "") {
  throw new Error(`entry line must be 1-140 non-blank chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

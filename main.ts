import { mkdirSync, writeFileSync } from "node:fs";

// Gate: baris entri harus 1-140 karakter (baris ini 119 karakter).
const line: string = "Tidak — yang sama cuma basahnya: air mata asin karena hati, air hujan tawar karena langit, air kopi pahit karena hidup.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

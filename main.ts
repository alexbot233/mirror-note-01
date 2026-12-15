import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outPath = "/output/entry.txt";
const entry = "placeholder";

function main(): void {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, `${entry}\n`, "utf8");
}

main();

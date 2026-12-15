import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outPath = "/output/entry.txt";
const entry = "You're gorgeous. The empty toilet roll didn't get that way by magic, love.";

function main(): void {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, `${entry}\n`, "utf8");
}

main();

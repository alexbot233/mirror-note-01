import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_FILE = "/output/entry.txt";

// A little love, a little accountability.
const composeMirrorNote = (): string =>
  "You're gorgeous. The empty toilet roll didn't get that way by magic, love.";

const writeNoteToFile = (filePath: string, note: string): void => {
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, `${note}\n`, "utf8");
};

const main = (): void => {
  writeNoteToFile(OUTPUT_FILE, composeMirrorNote());
};

main();

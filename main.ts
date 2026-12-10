// Your Session Has Expired — make.fun entry.
// The real notice's cruelty is specific: it kept nothing but itself.
// Naming the 47 discarded fields makes the loss countable, and the
// punch lands on "start over" — the part that actually stings.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "For your security we logged you out, discarded all 47 fields you'd just completed, and saved only this message: please log in and start over.";

if (line.length < 1 || line.length > 199) {
  throw new Error(`expected 1-199 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);

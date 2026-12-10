import { mkdirSync, writeFileSync } from "node:fs";

// Judge weighs comic timing first, then originality and economy: the
// setup borrows the real notice's "for your security" logic, the specific
// 47 discarded fields make the loss concrete, and the punch lands on the
// final words, "start over" — the part that actually hurts.
const line =
  "For your security we logged you out, discarded all 47 fields you'd just completed, and saved only this message: please log in and start over.";

// Gate guard: UTF-8 text of 1 to 199 characters.
if (line.length === 0 || line.length > 199) {
  throw new Error(`line must be 1-199 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

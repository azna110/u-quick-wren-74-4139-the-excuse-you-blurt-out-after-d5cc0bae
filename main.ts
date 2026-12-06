// The Excuse You Blurt Out After Wiping Production.
//
// Writes a single blurted excuse — one line, 140 characters or fewer —
// to /output/entry.txt. The line is fixed, so every run reproduces it
// byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Okay, in my defense, the backup's fine — it's just stored in the database I just deleted.";

// The gate only accepts 1 to 140 characters of non-blank UTF-8 text.
// Refuse to write anything that would fail it, instead of shipping it.
if (excuse.length < 1 || excuse.length > 140 || excuse.trim() === "") {
  throw new Error(`excuse is ${excuse.length} characters; the gate needs 1 to 140.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");

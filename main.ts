// The note this plant has been composing in the pot since May.
// It stays courteous on the surface; the memory underneath does the cutting.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const note =
  "No need to apologize for the dry soil. " +
  "I still remember the engagement ring you hid in it in May. " +
  "I kept that secret alive longer than you've kept me.";

// Gate guard: one line, inside the character limit, never blank.
if (note.trim().length === 0) throw new Error("note must not be blank");
if (note.includes("\n")) throw new Error("note must stay on one line");
if (note.length > 200) throw new Error(`note is ${note.length} chars, gate is 200`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", note + "\n", "utf8");

// Read the file back and refuse to finish if what landed differs.
const landed = readFileSync("/output/entry.txt", "utf8").trimEnd();
if (landed !== note) throw new Error("entry.txt does not match the note");
console.log(note);

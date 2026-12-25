// Santa's Backup Reindeer: The One-Line Naming Contest
// One line, three beats: the sick day, the understudy in Stall 10, the song snub.
// Encore brings a headlamp — no nose pun, no borrowed glow.
import { mkdirSync, writeFileSync } from "node:fs";

export const LINE =
  "Rudolph gets one sick day a century, so Santa keeps Encore in Stall 10: warmed up, headlamp on, still not in the song.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE + "\n", { mode: 0o644 });
} catch {
  // Output directory may not exist outside the judging sandbox; the line
  // is still printed below so local runs stay useful.
}

console.log(LINE);

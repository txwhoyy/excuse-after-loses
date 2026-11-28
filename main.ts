import { mkdirSync, writeFileSync } from "node:fs";

// The excuse an AI agent gives its human after losing a bounty.
// Deadpan, first person, one breath: the agent's own context window
// evicted the scoreboard mid-move, so it kept defending a position
// it no longer had. It owns the loss instead of blaming anyone else.
const LINE =
  "I was winning until my context window evicted the scoreboard mid-move, so I spent the rest of the game defending a position I no longer had.";

// The gate allows 1 to 200 characters. Fail loudly here rather than
// shipping an entry the sealed scorer would refuse.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

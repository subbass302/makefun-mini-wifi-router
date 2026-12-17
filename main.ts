// One Line: Your Wi-Fi Router Finally Confesses (make.fun entry)
// Deterministic entry: writes the router's one-line confession to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const confession =
  "I die at the climax every movie night on purpose: after 400 hours of buffering your 'one last episode,' the red light is the only boundary I have left.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", confession + "\n");

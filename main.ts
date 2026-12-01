import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Thing Your Washing Machine Would Say — one line, 1–280
// characters. First person, from inside the drum: the machine finds a coin,
// a receipt and a gummy bear in a pocket and keeps the coin as hazard pay.
// The joke could only come from a washing machine; the attitude (smug,
// transactional) holds from the first word to the last, and the payoff
// lands at the end. No sock-eating cliché.
const LINE =
  "I found a coin, a receipt, and a gummy bear in your pocket. I'm keeping the coin as hazard pay.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

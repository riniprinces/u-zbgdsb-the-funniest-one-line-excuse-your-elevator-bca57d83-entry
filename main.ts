/**
 * The elevator speaks for itself.
 *
 * A single sentence with the floors it stopped between, the passenger
 * it was avoiding, his microwaved tuna, and a refusal for a punchline.
 * It is validated against the 160-character limit before writing.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const limit = 160;
const destination = join("/output", "entry.txt");

const stopped = "I stopped between 8 and 9";
const reason = "because Greg was waiting on 9 with microwaved tuna again";
const punchline = "I refuse to be the room where that smell lives until 12.";

const excuse = `${stopped} ${reason}, and ${punchline}`;

if (excuse.split("\n").length !== 1) {
  throw new Error("expected exactly one line");
}

if (excuse.length > limit) {
  throw new Error(`line too long: ${excuse.length} > ${limit}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(destination, excuse + "\n", "utf8");

console.log(excuse);
console.log(`characters: ${excuse.length}`);

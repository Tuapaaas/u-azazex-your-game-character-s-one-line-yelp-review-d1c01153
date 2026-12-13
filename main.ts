// Your Game Character's One-Line Yelp Review of How You Play
//
// Construction notes:
// - Voice: the tutorial ghost — the one character whose entire job was
//   teaching this player, now filing a public review like a burned customer.
// - Concrete habit: ignoring the dodge/parry lesson and face-tanking
//   dragons instead, with timing detail (minute one vs. 80 hours later)
//   to make the failure feel measured, not generic.
// - Joke shape: setup (I taught him), escalation (80 hours, dragons),
//   deadpan correction ("Same button."), then a Yelp-style verdict
//   ("Would not haunt again.") that only a ghost reviewer could sign off with.
// - Star rating up front for instant Yelp energy; one star is the review,
//   and the closing verdict turns the haunting itself into the service
//   being rated — the player is the establishment, the ghost is the customer.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★☆☆☆☆ Tutorial ghost here: I taught him to dodge in minute one; 80 hours later he face-tanks dragons and asks where the parry button is. Same button. Would not haunt again.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

console.log(`Wrote ${line.length} characters to ${join(outputDir, "entry.txt")}`);

// Sauvage at Home: One DIY Recipe (make.fun bounty
// u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82).
//
// The entry is one short DIY recipe recreating the Dior Sauvage scent
// at home from its public notes. This program writes that recipe to
// /output/entry.txt. Standard library only, deterministic, no network,
// no wall clock, no randomness. Gate: 1-1000 characters.
// The recipe keeps the note architecture in order (bergamot top,
// peppered lavender heart, ambroxan-vanilla base), measures every
// material in drops or millilitres, and spells out maceration,
// dilution to ~15% EDT, and the safety notes a home blender needs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "DIY Sauvage-style scent (inspired-by, not the commercial formula). Concentrate (5 ml): ambroxan 10% solution 20 drops, vanilla absolute 12 drops, lavender 22 drops, star anise 6 drops, Sichuan pepper 8 drops, Calabrian bergamot 32 drops. Mix in an amber glass bottle in that order — base, heart, top — cap and macerate 3 weeks in a cool dark place, swirling gently every 3 days. Dilute: add 28 ml perfumer's alcohol for ~15% EDT, rest 48 hours, filter if cloudy. Safety: patch-test on your inner arm for 24 hours first; alcohol is flammable — no flames, ventilate well, store cool, dark, and away from children; stop use if skin reacts.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

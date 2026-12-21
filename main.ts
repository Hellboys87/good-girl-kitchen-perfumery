import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const recipe = `Good Girl, Inspired: A Kitchen Perfumery Recipe
Pull up a stool: floral-gourmand, ~20% scent, 30.00g batch.
Carrier (not a note): perfumer's ethanol 24.00g.
Cosmetic-grade aroma materials/absolutes, 6.00g: vanilla 1.35g, tuberose 1.20g, jasmine sambac 1.05g, coffee 0.75g, almond 0.60g, cacao 0.60g, tonka bean 0.45g (low: coumarin).
Bright tuberose/jasmine sambac floral heart; coffee/cacao middle; sweet almond/tonka bean/vanilla base.
1. Weigh in clean glass on kitchen scale: base first (vanilla, tonka bean, cacao), then heart (tuberose, jasmine sambac), then almond and coffee.
2. Add ethanol slowly, stirring; pour into sealed amber bottle.
3. Macerate 21-28 days cool/dark, shake gently every 2-3 days. Rest 48 hours before use; filter via coffee paper if cloudy. Label name/date.
Safety: patch test drop inside elbow fold, wait 24 hours, stop if irritated. Flammable ethanol: keep from flame, eyes, children. Do not swallow or use on broken skin.
`;

const out = process.env.MAKEFUN_OUTPUT_DIR
  ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
  : "/output/entry.txt";

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, recipe, "utf8");

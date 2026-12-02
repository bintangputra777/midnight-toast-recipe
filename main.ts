import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: tightened steps for beginner clarity and added vivid shatter/flood contrast for the sweet-salty twist, keeping exact amounts and timings.
const recipe = `2 A.M. Cinnamon-Butter Crunch Toast

1 thick slice sourdough (or white bread)
1 tbsp salted butter, softened
1 tsp brown sugar
1/4 tsp ground cinnamon
Pinch flaky salt

1. Toast on medium 2 min: crisp golden edges, soft middle.
2. Butter edge-to-edge at once; rest 20 sec so it sinks in.
3. Mix sugar + cinnamon; dust evenly over butter.
4. Broil 30-45 sec until sugar melts, bubbles, and sets glassy.
5. Salt pinch on top. Eat standing in the dark kitchen — first bite shatters sweet, then salty cinnamon butter floods in.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(recipe);

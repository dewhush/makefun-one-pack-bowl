// One Pack, One Seriously Upgraded Bowl: writes the recipe to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Boil noodles 2 min in 400ml water; drain half. Off heat, stir in seasoning, 1 tsp peanut butter, chili crisp, soy, and a slice of cheese until glossy. Top with a jammy 6-min egg, spring onions, crushed peanuts, sesame oil. Eat now, thank me later.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${[...line].length} chars`);

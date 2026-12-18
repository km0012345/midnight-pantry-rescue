// Entrypoint for the Midnight Pantry Rescue Recipe Cards bounty:
// writes the recipe card to /output/entry.txt for the gate
// (1-1000 characters; the card itself targets 600-950) and judge.
import { mkdirSync, writeFileSync } from "node:fs";

// Trimmed from the first draft (976 characters, over the 950 target):
// tighter method wording, same exact ratios, lands near 880.
const card = `MIDNIGHT TUNA AGLIO E OLIO (serves 1, 12 min)
Ingredients: 90g spaghetti; 3 tbsp olive oil; 2 garlic cloves, sliced;
1/2 tsp chilli flakes; 80g tinned tuna, drained; 1 tsp lemon juice
(or 1/2 tsp vinegar); 2 tbsp breadcrumbs; salt; black pepper.
Ratio: pasta : oil : tuna = 90g : 45ml : 80g.
Method:
1. Boil pasta in 1L water + 2 tsp salt, 1 minute shy of packet time.
2. Meanwhile toast crumbs in 1 tbsp oil, medium heat, 2 min till golden;
tip onto a plate.
3. Same pan, low heat: 2 tbsp oil + garlic + chilli, 90 seconds, pale
gold, never brown.
4. Add tuna in flakes, warm 1 min, splash in 120ml pasta water.
5. Drain pasta into pan; toss hard 60 seconds till glossy. Add lemon,
10 twists of pepper, taste for salt.
6. Bowl, shower with crumbs, eat now.
Swaps: 100g tinned chickpeas for tuna; 1/2 tsp garlic powder for garlic.
Pro tip: pasta water is the sauce — add a spoon at a time while tossing
and the oil turns silky, not pooled.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", card + "\n");

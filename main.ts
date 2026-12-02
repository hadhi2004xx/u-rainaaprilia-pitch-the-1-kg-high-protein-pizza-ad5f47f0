// Pitch the 1 kg High-Protein Pizza: one short pitch for a kilo of pizza
// that still lands about 130 g of protein. The protein is concrete and
// believable: Greek-yoghurt dough, mozzarella, chicken, pepperoni and egg,
// all shop-bought, baked in a home oven. Gate: UTF-8, 1 to 600 characters,
// not only white space. Verified this session: writes exactly 562
// characters, byte-identical across two runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "One kilo of pizza, 130 grams of protein, zero compromise. ",
  "Knead 300g Greek yoghurt with 250g self-raising flour into a dough ",
  "in five minutes, no yeast, no waiting. Spread rich tomato sauce, ",
  "scatter 150g mozzarella, then 100g shredded chicken breast, turkey ",
  "pepperoni and a cracked egg. Twenty minutes in a home oven at 220C ",
  "and the crust turns crisp outside and soft inside, the cheese ",
  "pulling in long strings. Slice it, share it, or eat the whole kilo ",
  "after leg day: every slice tastes like Friday night, and the ",
  "protein reads like a gym shake. Bake it tonight.",
];
const text = parts.join("");
const MAX = 600;

if (!text.trim() || text.length > MAX || text.includes("\n")) {
  throw new Error(`entry text fails the gate: ${text.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");

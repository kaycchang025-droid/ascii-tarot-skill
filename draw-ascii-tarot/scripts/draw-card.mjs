#!/usr/bin/env node
import { randomInt } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const deckPath = path.resolve(here, "../references/major-arcana.json");
const args = process.argv.slice(2);
const wantsJson = args.includes("--json");
const countIndex = args.indexOf("--count");
const count = countIndex === -1 ? Number.NaN : Number(args[countIndex + 1]);

if (
  !wantsJson ||
  args.length !== 3 ||
  countIndex === -1 ||
  !Number.isInteger(count) ||
  count < 1 ||
  count > 3
) {
  console.error(
    "Usage: node draw-card.mjs --count <1|2|3> --json",
  );
  process.exit(1);
}

const deck = JSON.parse(fs.readFileSync(deckPath, "utf8"));
if (!Array.isArray(deck.cards) || deck.cards.length !== 22) {
  throw new Error("Deck must contain exactly 22 cards.");
}

const remaining = [...deck.cards];
const cards = [];

for (let index = 0; index < count; index += 1) {
  const cardIndex = randomInt(remaining.length);
  cards.push(remaining.splice(cardIndex, 1)[0]);
}

process.stdout.write(`${JSON.stringify({ count, cards })}\n`);

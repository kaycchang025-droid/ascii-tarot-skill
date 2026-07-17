#!/usr/bin/env node
import { randomInt } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const deckPath = path.resolve(here, "../references/major-arcana.json");
const args = process.argv.slice(2);
const wantsJson = args.includes("--json");
const spreadIndex = args.indexOf("--spread");
const spread = spreadIndex === -1 ? null : args[spreadIndex + 1];
const drawCounts = {
  single: 1,
  situation: 3,
  relationship: 3,
  decision: 3,
};

if (
  !wantsJson ||
  args.length !== 3 ||
  spreadIndex === -1 ||
  !Object.hasOwn(drawCounts, spread)
) {
  console.error(
    "Usage: node draw-card.mjs --spread <single|situation|relationship|decision> --json",
  );
  process.exit(1);
}

const deck = JSON.parse(fs.readFileSync(deckPath, "utf8"));
if (!Array.isArray(deck.cards) || deck.cards.length !== 22) {
  throw new Error("Deck must contain exactly 22 cards.");
}

const remaining = [...deck.cards];
const cards = [];

for (let index = 0; index < drawCounts[spread]; index += 1) {
  const cardIndex = randomInt(remaining.length);
  cards.push(remaining.splice(cardIndex, 1)[0]);
}

process.stdout.write(`${JSON.stringify({ spread, cards })}\n`);

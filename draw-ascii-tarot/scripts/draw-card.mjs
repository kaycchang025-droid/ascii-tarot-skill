#!/usr/bin/env node
import { randomInt } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const deckPath = path.resolve(here, "../references/major-arcana.json");
const wantsJson = process.argv.includes("--json");

if (!wantsJson || process.argv.length !== 3) {
  console.error("Usage: node draw-card.mjs --json");
  process.exit(1);
}

const deck = JSON.parse(fs.readFileSync(deckPath, "utf8"));
if (!Array.isArray(deck.cards) || deck.cards.length !== 22) {
  throw new Error("Deck must contain exactly 22 cards.");
}

const card = deck.cards[randomInt(deck.cards.length)];
process.stdout.write(`${JSON.stringify(card)}\n`);

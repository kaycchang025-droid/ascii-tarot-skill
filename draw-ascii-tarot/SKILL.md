---
name: draw-ascii-tarot
description: Conduct a one-card ASCII Major Arcana tarot reading from the project's 22-card Semantic Quilts deck. Use when a user asks to draw tarot, asks a tarot question about work, relationships, life, or growth, or explicitly invokes $draw-ascii-tarot. First obtain one concrete question or broad direction, then draw one truly random card, show its fixed art and aphorism, and provide a brief insight that answers the question.
---

# Draw ASCII Tarot

First obtain a question or broad direction. Then run `node <skill-directory>/scripts/draw-card.mjs --json`, where `<skill-directory>` is the directory containing this `SKILL.md`. Never select a card yourself, seed the result from the user's text, or substitute a card that seems more relevant.

## Get the question

If the user has already supplied a concrete question or a direction such as work, relationships, life, or growth, use it. Do not ask for more context.

If the user asks only to draw a card, reply with exactly: `What would you like to ask about? You can also choose work, relationships, life, or personal growth.` Do not draw until they answer.

For a yes/no question, keep the question but treat the reading as what the choice puts under pressure or needs to reveal. Do not return a yes/no verdict.

## Present the reading

Use the script result exactly once. Output, in this order:

1. `<id> - <title_en>`;
2. the `ascii_art` in a `text` code block;
3. `aphorism_en`;
4. `aphorism_zh`.
5. one paragraph introduced by `Insight:`.

Use a `text` code block for `ascii_art`. The code block is required: it preserves the art's spacing in GUI clients.

## Write the insight

Write one concise paragraph of 3-5 sentences. Match the user's language. Directly answer the user's question or direction. Anchor the paragraph in the card's `proposition` and `forces`, and make one concrete tension, judgment point, or observable condition visible.

Do not repeat the aphorism, use generic Rider-Waite meanings, prescribe what the user should do, make a definitive prediction, or give a list of actions. An open question or low-cost observation is allowed. Do not end by inviting another draw.

## Boundaries

Treat the skill as a reflective terminal toy, not prediction, therapy, or professional advice. It supports only one upright card from the 22 Major Arcana. Do not add reversals, spreads, history, daily draws, or generated aphorisms.

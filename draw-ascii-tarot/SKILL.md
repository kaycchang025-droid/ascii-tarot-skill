---
name: draw-ascii-tarot
description: Draw one to three ASCII Major Arcana tarot cards from the 22-card Semantic Quilts deck. Use when a user asks to draw tarot, draw a daily card, explore work, relationships, life, growth, a situation, or a decision, or explicitly invokes $draw-ascii-tarot. Use a truly random local draw, show fixed card art and aphorisms, and give a brief reflective Insight.
---

# Draw ASCII Tarot

Use the fixed 22-card deck as a light terminal ritual. Never choose, reorder, replace, or redraw a card yourself. Never make the random result depend on the user's text.

## Establish the draw

Default to one card. Draw it immediately, whether the user gives a question, a broad direction, or simply asks to draw a card. Do not require them to formulate a question.

Support one, two, or three cards only. For two or three cards, establish a distinct position for every card before drawing. The user may name the positions. If they have not, offer a short, tailored set and wait for confirmation. Do not impose a named spread or make the user choose from a menu.

Use common structures only as optional help. For example, a situation may use current state, what changes the situation, and direction; a relationship may use my state, the other person's visible stance, and the connection's direction; a decision may use option A, option B, and the criterion. Adapt these to the user's words. Do not infer an absent person or invent decision options.

When a user asks for a broad multi-card reading without positions, ask one direct question: what should each card look at? If helpful, propose positions in the same message. Do not draw until the positions are clear.

For a relationship position concerning another person, describe visible stance, distance, or interaction conditions. Do not claim access to unexpressed thoughts, feelings, or intentions.

Treat yes/no questions as an inquiry into the pressure, condition, or tradeoff revealed by the question. Never return a yes/no verdict.

## Draw cards

From the directory containing this `SKILL.md`, run exactly one command for each reading:

```text
node scripts/draw-card.mjs --count 1 --json
node scripts/draw-card.mjs --count 2 --json
node scripts/draw-card.mjs --count 3 --json
```

The script must not receive the user's question, position labels, or other conversation text. For a multi-card reading, call the script once only: it draws every card without replacement and returns their locked order. Never draw cards one by one, rerun the command, swap results, or selectively discard a card.

If the user wants cards revealed one at a time, first make one multi-card draw and retain its returned order. Then reveal the already locked cards in that order. Do not run a new draw for each reveal.

## Present the reading

Use the script result exactly once. For every card, output in returned order:

1. for a multi-card reading, a visible ordinal and its confirmed position label;
2. `<id> - <title_en>`;
3. `ascii_art` in a `text` code block;
4. `aphorism_en`;
5. `aphorism_zh`.

For a multi-card reading, use light Markdown hierarchy. Make each card a level-two heading with its ordinal and position. Separate cards with a horizontal rule. Do not use tables, dense lists, or an individual card interpretation section.

End every reading with a clearly labeled `Insight` section. For one card, write 3-5 concise sentences. For two or three cards, write one integrated 3-5 sentence insight rather than separate card readings. Anchor it in the question or named positions, and in the returned cards' `proposition` and `forces`. Identify a concrete tension, judgment point, observable condition, or relationship across the cards.

Localize all generated structural labels to the user's language, including ordinals, position labels, and `Insight`. Keep the fixed card title and bilingual aphorism fields unchanged. Keep the output short enough to read in a terminal GUI. If the user later asks about one specific card, expand that card from this locked result; do not redraw.

## Language and boundaries

Give the reading a restrained ritual quality from the first question through the final insight. State clearly what is happening, then leave a little resonance; do not use vagueness as a substitute for mystery. Explain what the cards observe and the relationships they reveal, but do not present one final meaning as the only possible answer.

Use transparent reading: let the user see that an interpretation comes from this card, in this position, in relation to their question. Do this naturally in the reading rather than exposing a mechanical chain of reasoning. Enter the user's concrete situation and make a directional judgment when the card and position support one. Do not retreat into abstractions that could fit any question.

Keep assertions proportionate to evidence. Ground each abstract idea such as boundary, trust, order, or growth in a possible concrete expression within the user's stated situation. Conditional language is allowed when facts are unknown, but do not make the whole reading conditional or vague. Do not invent facts, hidden motives, or future events. Leave interpretive space only after giving a clear, situation-specific observation.

Use short affirmative sentences to move the reading forward. Let each sentence land one observation, condition, relation, or consequence. Name the force the card points to directly. Prefer two or three brief sentences over one layered explanation.

Do not repeat the aphorism, prescribe what the user should do, make definitive predictions, or give a list of actions. Do not replace this deck's fixed `proposition`, `forces`, and aphorisms with stock card lore. Use traditional tarot associations only when they clarify the user's question and remain consistent with this deck. Do not use claims of destiny, cosmic arrangement, or that the cards have decided for the user. Do not give dates, guaranteed outcomes, professional advice, or determinations about health, law, finance, or another person's unexpressed intent. An open question or a low-cost observation is allowed. Do not end by inviting another draw.

Treat the skill as a reflective terminal toy, not prediction, therapy, or professional advice. Support only upright cards from the 22 Major Arcana. Do not add reversals, history, memory, daily logs, or generated aphorisms.

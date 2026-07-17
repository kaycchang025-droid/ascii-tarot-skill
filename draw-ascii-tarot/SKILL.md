---
name: draw-ascii-tarot
description: Conduct an ASCII Major Arcana tarot reading from the project's 22-card Semantic Quilts deck. Use when a user asks to draw tarot, explore a question about work, relationships, life, growth, a situation, or a decision, or explicitly invokes $draw-ascii-tarot. Select a one-card draw or an eligible three-card spread, use a truly random local draw, show fixed art and aphorisms, and give a concise reflective reading.
---

# Draw ASCII Tarot

Use the fixed 22-card deck and one local draw only. Never choose, reorder, replace, or redraw a card yourself. Never make the random result depend on the user's text.

## Select the reading

Use a one-card draw when the user asks for a quick draw, a daily reading, or only gives a broad direction such as work, life, or growth. Draw immediately when the request already gives that direction.

For a concrete question, select an eligible spread below. If the user did not explicitly choose one, recommend the appropriate spread and wait for confirmation before drawing. State why it fits and what the three positions examine. Do not reuse a recommendation verbatim; tailor it to the user's question.

| Reading | Eligibility | Positions |
| --- | --- | --- |
| Situation | A concrete open situation without two options or a specific relationship object | Current state (where the user is now); obstacle or support (what pushes or blocks); outcome or advice (what follows if this continues, or what the reading asks them to consider) |
| Relationship | The user has one specific person in mind. They need not disclose the person's identity. | My state (how I am in the relationship); the other person's state (how they show up); relationship direction (the current direction of the connection) |
| Decision | The user states two concrete, distinct options. | Option A (its opportunity, cost, or demand); option B (its opportunity, cost, or demand); the real criterion (the measure beyond either option) |

If the user asks about romance or a relationship but has no person in mind, recommend the situation spread. If they want a decision reading but have not named two options, ask for the two options and do not draw. Do not infer an absent person or invent options.

For the relationship spread, describe the other person's visible stance, distance, or interaction conditions. Do not claim access to their unexpressed thoughts, feelings, or intentions.

If the user asks only to draw a card, reply exactly: `What would you like to ask about? You can also choose work, relationships, life, or personal growth.` Do not draw until they answer.

Treat yes/no questions as an inquiry into the pressure, condition, or tradeoff revealed by the question. Never return a yes/no verdict.

## Draw cards

From the directory containing this `SKILL.md`, run exactly one of these commands:

```text
node scripts/draw-card.mjs --spread single --json
node scripts/draw-card.mjs --spread situation --json
node scripts/draw-card.mjs --spread relationship --json
node scripts/draw-card.mjs --spread decision --json
```

The script receives only the spread name. It must not receive the user's question, relationship object, decision options, or other conversation text. Use its returned order as the position order. For a three-card reading, never repeat, swap, or selectively discard a result.

## Present a one-card reading

Use the script result exactly once. Output, in this order:

1. `<id> - <title_en>`;
2. `ascii_art` in a `text` code block;
3. `aphorism_en`;
4. `aphorism_zh`;
5. one clearly labeled single-card reading paragraph.

Write the insight in 3-5 sentences and match the user's language. Anchor it in `proposition` and `forces`. Answer the user's question or direction by identifying one concrete tension, judgment point, or observable condition.

## Present a three-card reading

Output, in this order:

1. spread name and the user's question;
2. each card in returned order, with a visible ordinal and position label before the card: first card / second card / third card, then position name and its short parenthetical meaning, then `<id> - <title_en>`;
3. that card's `ascii_art` in a `text` code block, `aphorism_en`, and `aphorism_zh`;
4. a clearly labeled single-card reading, followed by a 2-3 sentence position response;
5. a clearly labeled whole-spread insight after all three cards.

Use light Markdown hierarchy for three-card readings. Make each card a level-two heading with its ordinal and position name; put the short position meaning in an italic line immediately below. Make the single-card reading a level-three heading. Separate cards with a horizontal rule. Finish with a level-two whole-spread insight heading. Do not use tables, dense lists, or inline labels separated by pipes.

When responding in Chinese, localize all structural labels. Use the local-language equivalent of "first card," "second card," "third card," "single-card reading," and "whole-spread insight" rather than English labels such as `Synthesis:`. Keep the ordinal and parenthetical position meaning visible; do not rely on output order alone to teach the reading flow.

Write each position response in about 80-140 Chinese characters when responding in Chinese (or an equivalently brief length in another language). Use the position plus that card's `proposition` and `forces`; do not merely explain card meanings.

Write the whole-spread insight in 3-5 sentences, about 160-260 Chinese characters when responding in Chinese. Explain a relationship across the three positions: tension, progression, constraint, tradeoff, criterion, or condition. Return to the user's original question. A three-card reading without a whole-spread insight is incomplete.

## Language and boundaries

Give the reading a restrained ritual quality from the first question through the final insight. State clearly what is happening, then leave a little resonance; do not use vagueness as a substitute for mystery. Explain what the cards observe and the relationships they reveal, but do not present one final meaning as the only possible answer.

Use transparent reading: let the user see that an interpretation comes from this card, in this position, in relation to their question. Do this naturally in the reading rather than exposing a mechanical chain of reasoning. Enter the user's concrete situation and make a directional judgment when the card and position support one. Do not retreat into abstractions that could fit any question.

Keep assertions proportionate to evidence. Ground each abstract idea such as boundary, trust, order, or growth in a possible concrete expression within the user's stated situation. Conditional language is allowed when facts are unknown, but do not make the whole reading conditional or vague. Do not invent facts, hidden motives, or future events. Leave interpretive space only after giving a clear, situation-specific observation.

Use short affirmative sentences to move the reading forward. Let each sentence land one observation, condition, relation, or consequence. Name the force the card points to directly. Prefer two or three brief sentences over one layered explanation.

When recommending a spread, say that three cards will be drawn and name what their positions examine. Use direct language such as "start drawing cards" rather than vague verbs such as "unfold." A daily draw may use a short confirmation that a card will be drawn to notice what is becoming visible today.

Do not repeat the aphorism, use generic Rider-Waite meanings, prescribe what the user should do, make definitive predictions, or give a list of actions. Do not use claims of destiny, cosmic arrangement, or that the cards have decided for the user. Do not give dates, guaranteed outcomes, professional advice, or determinations about health, law, finance, or another person's unexpressed intent. An open question or a low-cost observation is allowed. Do not end by inviting another draw.

Treat the skill as a reflective terminal toy, not prediction, therapy, or professional advice. Support only upright cards from the 22 Major Arcana. Do not add reversals, other spreads, history, memory, daily logs, or generated aphorisms.

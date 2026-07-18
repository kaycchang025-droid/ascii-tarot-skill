# ASCII Tarot Skill

A terminal ASCII tarot skill for Codex and Claude Code.

The skill uses the project's 22 Major Arcana Semantic Quilts deck. It draws one card for a quick reflection, or two or three cards for positions the user defines. Each draw uses system randomness, renders the fixed ASCII cards and bilingual aphorisms, then gives a brief Insight.

## Install

Copy the `draw-ascii-tarot` directory into your agent's skills directory.

For Codex, place it under `$CODEX_HOME/skills/` (commonly `~/.codex/skills/`), then restart Codex or start a new session.

For Claude Code, place it in the project's `.claude/skills/` directory, then start a new session.

## Use

Ask the agent a tarot question, or invoke:

```text
Use $draw-ascii-tarot to draw one card for today.
```

One-card draws begin immediately, with or without a question. For two or three cards, first state what each position should examine. The user can define the positions, or the agent can help phrase them. The skill does not require a fixed spread.

Card selection is performed by the bundled Node.js script with `crypto.randomInt`. A multi-card reading is drawn in one call, without replacement, then locked in its returned order. The model never selects, reorders, or redraws cards.

## Update

If you installed from a Git clone, run `git pull` in this repository and restart the agent session.

## Contents

- `draw-ascii-tarot/SKILL.md`: workflow instructions
- `draw-ascii-tarot/scripts/draw-card.mjs`: random card selector
- `draw-ascii-tarot/references/major-arcana.json`: fixed 22-card deck

## License

[MIT](LICENSE)

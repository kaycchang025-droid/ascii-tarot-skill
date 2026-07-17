# ASCII Tarot Skill

A terminal ASCII tarot skill for Codex and Claude Code.

The skill uses the project's 22 Major Arcana Semantic Quilts deck. It can draw one card for a quick reflection, or guide an eligible three-card situation, relationship, or decision reading. Each draw uses system randomness, renders the fixed ASCII cards and bilingual aphorisms, then gives a brief, structured reading.

## Install

Copy the `draw-ascii-tarot` directory into your agent's skills directory.

For Codex, place it under `$CODEX_HOME/skills/` (commonly `~/.codex/skills/`), then restart Codex or start a new session.

For Claude Code, place it in the project's `.claude/skills/` directory, then start a new session.

## Use

Ask the agent a tarot question, or invoke:

```text
Use $draw-ascii-tarot to explore whether I should stay in my current job or accept a new offer.
```

The skill keeps one-card draws for daily or broad questions. For a concrete situation, a relationship with one specific person, or two defined options, it can recommend a three-card spread and waits for confirmation before drawing.

Card selection is performed by the bundled Node.js script with `crypto.randomInt`. Three-card draws are without replacement. The model never selects, reorders, or redraws cards.

## Update

If you installed from a Git clone, run `git pull` in this repository and restart the agent session.

## Contents

- `draw-ascii-tarot/SKILL.md`: workflow instructions
- `draw-ascii-tarot/scripts/draw-card.mjs`: random card selector
- `draw-ascii-tarot/references/major-arcana.json`: fixed 22-card deck

## License

[MIT](LICENSE)

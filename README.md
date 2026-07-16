# ASCII Tarot Skill

A one-card ASCII tarot skill for Codex and Claude Code.

The skill asks for a question or broad direction, draws one of 22 Major Arcana cards with system randomness, renders the fixed ASCII card and bilingual aphorism, then gives a short insight grounded in that card's composition.

## Install

Copy the `draw-ascii-tarot` directory into your agent's skills directory.

For Codex, place it under `$CODEX_HOME/skills/` (commonly `~/.codex/skills/`), then restart Codex or start a new session.

For Claude Code, place it in the project's `.claude/skills/` directory, then start a new session.

## Use

Ask the agent to draw a tarot card, or invoke:

```text
Use $draw-ascii-tarot to explore a question about work, relationships, life, or personal growth.
```

The card selection is performed by the bundled Node.js script with `crypto.randomInt`. The model does not choose the card.

## Update

If you installed from a Git clone, run `git pull` in this repository and restart the agent session.

## Contents

- `draw-ascii-tarot/SKILL.md`: workflow instructions
- `draw-ascii-tarot/scripts/draw-card.mjs`: random card selector
- `draw-ascii-tarot/references/major-arcana.json`: fixed 22-card deck

## License

[MIT](LICENSE)

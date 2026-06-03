# fantasy-world-cup-skill

Your own FIFA World Cup fantasy copilot.

Built for any local agent harness, this skill uses Tinyfish for live research and gives you the player intelligence, fantasy strategy, and game-rule context needed to make sharper calls on squad building, transfers, captaincy, likely starters, differentials, and player comparisons.

## Setup

### 1. Clone the repo

```bash
git clone https://github.com/manavm12/fantasy-world-cup-skill.git
cd fantasy-world-cup-skill
```

### 2. Install Tinyfish CLI

This repo uses Tinyfish through the terminal.

```bash
npm install -g @tiny-fish/cli
```

### 3. Authenticate Tinyfish

Use interactive login:

```bash
tinyfish auth login
```

Or use an API key:

```bash
export TINYFISH_API_KEY=your_key_here
```

API keys: `https://agent.tinyfish.ai/api-keys`

Verify setup:

```bash
tinyfish --help
tinyfish auth status
```

### 4. Generate the FIFA data

```bash
npm run sync:fifa
```

This writes local FIFA fantasy files for players, squads, and rounds.

Check freshness:

```bash
npm run check:data
```

### 5. Add the skill to your harness

Copy the contents of:

- `skill/fantasy-world-cup/`

into whatever location your harness uses for local skills, prompts, or reusable agent instructions.

Your harness should be able to:

- load `SKILL.md`
- read local files
- run local shell commands
- run the Tinyfish CLI

### 6. Use it

Load the skill in your harness and ask normal questions like:

- `help me build my team`
- `build from scratch with 100m and aggressive picks`
- `best cheap defenders for the next round`
- `compare Lautaro Martinez vs Isak`
- `give me a safer version of this squad`

## What It Does

The skill uses two sources:

- local FIFA data for stable facts like prices, positions, squads, statuses, and fixtures
- Tinyfish for live context like likely starters, injuries, suspensions, lineup previews, coach quotes, and fresh form signals

It is designed to personalize itself early in the conversation. It will usually try to understand:

- safe vs balanced vs aggressive style
- short-term vs longer-horizon planning
- scratch build vs draft optimization vs squad review
- concise answers vs more explanation

If the user does not specify preferences, the default style is balanced but slightly aggressive, next-round focused, and concise.

## How It Thinks About Picks

The skill is built around fantasy scoring, not just lineup prediction.

- `GK` and `DEF` are prioritized around clean-sheet odds first
- `MID` and `FWD` are prioritized around goal involvement and set-piece duty first
- expected minutes still matter, but they are not enough on their own
- form, average points, recent returns, fixture quality, role security, and tournament context all matter

The goal is to find players who are likely to score fantasy points, not just players who are likely to appear.

## What’s Included

- `skill/fantasy-world-cup/SKILL.md`
  Core behavior, strategy, workflow, and rules.
- `skill/fantasy-world-cup/references/schema.md`
  FIFA dataset shape and common joins.
- `skill/fantasy-world-cup/references/game-rules.md`
  Condensed official game rules, scoring, transfers, boosters, and captaincy logic.
- `scripts/sync-fifa-to-json.mjs`
  Pulls the FIFA fantasy JSON locally.
- `scripts/check-data-status.mjs`
  Checks whether the local cache exists and how old it is.

## Requirements

- Node.js 18+
- a local agent harness
- Tinyfish CLI for live research

## Notes

- Some harnesses block outbound network access by default. If that happens, the FIFA sync may need an approved retry with network access.
- Tinyfish may install with a Node engine warning on some systems. If the CLI still runs, it is usable.
- For freshness-sensitive questions, the skill is designed to prefer authenticated Tinyfish research before giving a final answer.

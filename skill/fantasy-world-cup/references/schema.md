# FIFA JSON Schema

The local cache consists of three raw FIFA fantasy JSON files:

- `data/players.json`
- `data/squads.json`
- `data/rounds.json`

Use these files as the source of truth for stable fantasy facts.

## players.json

Each player object includes fields such as:

- `id`
- `firstName`
- `lastName`
- `knownName`
- `squadId`
- `position`
- `price`
- `status`
- `matchStatus`
- `percentSelected`
- `roundsSelected`
- `stats.totalPoints`
- `stats.avgPoints`
- `stats.form`
- `stats.lastRoundPoints`
- `stats.roundPoints`
- `stats.nextFixtureFromActiveRound`
- `stats.nextFixtureFromScheduledRound`
- `oneToWatch`
- `oneToWatchText`
- `qualificationRoundIds`
- `fifaId`

## squads.json

Each squad object includes fields such as:

- `id`
- `name`
- `group`
- `abbr`
- `isEliminated`

## rounds.json

Each round object includes fields such as:

- `id`
- `status`
- `startDate`
- `endDate`
- `stage`
- `tournaments`

Each tournament object includes fields such as:

- `id`
- `date`
- `status`
- `homeSquadId`
- `awaySquadId`
- `homeSquadName`
- `awaySquadName`
- `homeSquadAbbr`
- `awaySquadAbbr`
- `homeScore`
- `awayScore`
- `homePenaltyScore`
- `awayPenaltyScore`

## Practical joins

Use these joins when reasoning:

- `players[].squadId` -> `squads[].id`
- `players[].stats.nextFixtureFromScheduledRound` -> `rounds[].tournaments[].id`
- `players[].stats.nextFixtureFromActiveRound` -> `rounds[].tournaments[].id`

If a player price or fixture is mentioned in an answer, verify it against these local files first.

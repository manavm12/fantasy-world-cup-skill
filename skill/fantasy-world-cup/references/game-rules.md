# FIFA World Cup Fantasy 2026 Rules Summary

Condensed reference of the official rules for use inside the skill.

## Registration

- the game is free
- saving a team requires a FIFA account login

## Squad creation

- starting budget: `100.0m`
- squad size: `15`
- composition:
  - `2 GK`
  - `5 DEF`
  - `5 MID`
  - `3 FWD`

## Valid formations

- `4-4-2`
- `4-3-3`
- `4-5-1`
- `3-4-3`
- `3-5-2`
- `5-4-1`
- `5-3-2`

## Country limits by stage

- Group Stage: `3`
- Round of 32: `3`
- Round of 16: `4`
- Quarter-finals: `5`
- Semi-finals: `6`
- Final: `8`

## Budget

- player prices are fixed for the tournament
- budget increases by `5.0m` at the knockout phase once Round 3 locks and Round of 32 transfers open

## Captains

- captain gets double points
- if the captain plays `0` minutes, the vice-captain gets double instead
- this vice-captain fallback is lost if the user makes manual live-round changes
- live-round captain changes are allowed if the old captain has completed their match and the new one has not yet played

## Substitutions

- before lockout, starting XI and bench can be rearranged freely if the formation remains valid
- bench players score points but those points do not count unless they are subbed in
- auto-subs only happen if there were no manual live-round changes
- manual live-round subs require:
  - the outgoing starting player is not currently live
  - the incoming bench player has not yet played
  - the resulting formation is valid
- once a player who has completed their match is manually removed from the XI, they cannot be restored later in that round

## Boosters

### Wildcard

- unlimited transfers in one eligible round
- not usable for the first group-stage match or the Round of 32
- irreversible after confirmation

### 12th Man

- one extra player scores for the team in a round
- cannot already be in the squad
- ignores budget and country limits
- cannot be captained, substituted, or transferred

### Maximum Captain

- doubles the highest scorer in the starting XI automatically

### Qualification Booster

- available from the Round of 32 onward
- gives `+2` to starting XI players who progress or win the final
- player must play at least `1` minute
- the captain's qualification bonus is not doubled

### Mystery Booster

- revealed from the knockout phase onward per game rules

General booster rules:

- one booster at a time
- each booster can be used once
- all except Wildcard can be deactivated before round lock

## Transfers

- Pre-tournament: unlimited
- Before Matchday 2: `2`
- Before Matchday 3: `2`
- Before Round of 32: unlimited
- Before Round of 16: `4`
- Before Quarter-finals: `4`
- Before Semi-finals: `5`
- Before Final: `6`

Additional rules:

- one group-stage transfer can roll to the next group-stage round
- no carry from Round 3 into the Round of 32 because that window is unlimited
- extra transfers cost `-3` points each
- confirmed transfers cannot be reversed
- transfers during a live round apply only to the next round

## Lockout

- transfers use a fixed round lockout
- live team management uses rolling player lock logic

## Scoring

### All players

- appearance up to 60 minutes: `+1`
- appearance 60+ minutes: `+1`
- assist: `+3`
- yellow card: `-1`
- red card: `-2`
- own goal: `-2`
- winning a penalty: `+2`
- conceding a penalty: `-1`

### Goalkeepers

- clean sheet with 60+ minutes: `+5`
- first goal conceded: `0`
- each additional goal conceded: `-1`
- goal scored: `+9`
- penalty save: `+3`
- every 3 saves: `+1`

### Defenders

- clean sheet with 60+ minutes: `+5`
- first goal conceded: `0`
- each additional goal conceded: `-1`
- goal scored: `+7`

### Midfielders

- clean sheet with 60+ minutes: `+1`
- goal scored: `+6`
- every 3 tackles: `+1`
- every 2 chances created: `+1`

### Forwards

- goal scored: `+5`
- every 2 shots on target: `+1`

## Bonus points

- direct free-kick goal: `+1` extra
- scouting bonus: `+2` if the player scores more than 4 points and is selected by fewer than 5 percent of teams

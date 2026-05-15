# Story Design Guidelines

This engine is meant for roguelite interactive fiction: the reader repeats runs, learns the rules of the story world, earns meta rewards, and unlocks new ways through later attempts.

## Core Principle

Keep major story outcomes understandable.

Randomness can make each run feel alive, but it should not make the reader feel that their choices did not matter. Important outcomes should come from accumulated choices, stats, flags, items, and prior run upgrades.

Use this rule:

```text
Core progress: guaranteed
Core branches: condition-based
Side branches: may be random
Reward size: may be random
Ending logic: choice/stat/flag based
```

## Randomness

Good randomness changes the route the reader wants to take in this run.

Examples:

```text
Reward amount is charm +1 or charm +2.
A helper appears in this run.
A side clue appears.
A shop price is discounted.
A small bonus memory reward appears.
The run starts with a minor trait.
```

Risky randomness decides the story instead of the reader.

Avoid:

```text
A major confession succeeds or fails by pure chance.
A main route is blocked only by random chance.
An ending is chosen by a single roll.
A prepared build becomes meaningless because of bad luck.
```

Recommended pattern:

```text
Choice direction: fixed
Reward amount: random allowed
Side events: random allowed
Major success/failure: condition-based
```

## Choice Results

Before the reader chooses, it is okay to be a little unfriendly. Do not reveal every calculation.

After the result, be clear.

The result screen should explain why the reader got that outcome:

```text
Result: The prince believed your story.

Checks:
Courage 4 >= 3: success
Grace 3 >= 3: success
promisedMidnight == true: success

Rewards:
Trust +2
Memory +1
```

This creates the roguelite learning loop. The reader understands what to improve next time.

## Same Choice, Different Outcome

The same visible choice may lead to different outcomes depending on stats, flags, items, and meta upgrades.

Good:

```text
- Tell the prince the truth
  => courage >= 3 and grace >= 3 and promisedMidnight == true -> confession_success
  => courage >= 3 -> confession_partial
  => else -> confession_fail
```

This keeps the prose readable while giving the game meaningful depth.

## Rewards

Random rewards are useful because they change the shape of a run.

Good:

```text
- Practice court etiquette
  -> etiquette_practice
  + grace 1..2
```

The player may think:

```text
I got grace +2 this run, so I can enter the palace route early.
I got grace +1 this run, so I should take another detour first.
```

That kind of adaptation is desirable.

## Choice Availability

Locked choices can be hidden or shown disabled.

For literary scenes, hiding locked choices can preserve immersion.

For roguelite scenes, showing disabled choices can teach the player what to aim for.

Recommended default:

```text
Main emotional choices: hide if unavailable
Build/route choices: show disabled with requirement
Secret choices: hide until discovered
```

## Long And Short Scenes

Do not make every page long. Repetition becomes tiring.

Recommended pacing:

```text
70% short scenes: 500-900 Korean characters
20% medium scenes: 900-1500 Korean characters
10% long scenes: 1500-2500 Korean characters
```

Use long scenes for:

```text
Entering a new world
First appearance of an important character
Before a major choice
After accumulated choices reveal consequences
Near an ending
```

Use short scenes for:

```text
Immediate reactions
Small decisions
Reward feedback
Route transitions
Run-to-run variation
```

## Choice Types

Mix choice types so the reader is not only choosing directions.

Use:

```text
Action choice: Open the door / Return home
Emotion choice: Swallow the anger / Speak honestly
Observation choice: Inspect the ribbon / Study the footprints
Relationship choice: Ask for help / Solve it alone
Value choice: Keep the promise / Take the chance
Build choice: Train grace / Search for clues
Risk choice: Take a safe reward / Try for a rare side route
```

The best choices define who the protagonist is becoming.

## Meta Progression

A run has temporary state:

```text
Current scene
Current stats
Current flags
Current route
Run seed
```

The library/shop has permanent state:

```text
Memory points
Purchased upgrades
Unlocked hints
Unlocked starting bonuses
Discovered endings
```

At the start of a run:

```text
starting stats = book base stats + purchased upgrades + run modifiers
```

Meta upgrades should open new routes, reduce friction, or expose more information. They should not remove all uncertainty.

## Design Summary

Use randomness as a route shaper, not as the author of the story.

The reader should feel:

```text
My choices mattered.
My build changed this run.
My bad luck gave me a different plan, not a pointless failure.
I understand why this result happened.
Next run, I know what I want to try.
```

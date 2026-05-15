# Product Core Values

## Product Statement

This project is a roguelite visual novel engine.

Core phrase:

```text
A visual novel that makes you stronger the more you read.
```

Korean product phrase:

```text
읽을수록 강해지는 비주얼 노벨
```

The player reads, chooses, fails, remembers, upgrades, and returns. Repetition should not feel like rereading the same text. It should feel like entering the same story with sharper senses, better preparation, and new emotional possibilities.

## Core Fantasy

The player should feel:

```text
I understand this world better than before.
My previous choices still matter.
My failures became resources.
My next run starts from memory, not from zero.
The same scene can become different because I changed.
```

The fantasy is not raw power. It is narrative growth.

## Author Philosophy

AI can improve production speed, but the fun depends on the author.

The author is not only writing prose. In this format, the author also acts like a board game designer:

```text
They design rules.
They tune rewards.
They decide what failure teaches.
They shape repeat play.
They balance visible and hidden information.
They decide which choices express character.
They decide which systems support the theme.
```

AI may draft branches, options, and variations. The author gives them meaning.

Core rule:

```text
AI creates production volume.
The author creates taste, theme, and play value.
```

This product should be designed as a creative pipeline for authors, not as a replacement for authors.

## Genre Blend

The product combines:

```text
Visual novel: character, mood, emotion, art, dialogue
Interactive fiction: branching scenes, meaningful choices, text-driven causality
Roguelite: repeat runs, meta progression, upgrades, route planning
Gamebook: conditions, stats, flags, hidden routes
Experimental minigames: short interactive events tied to story state
```

The engine should not become a generic RPG engine. Its center is still narrative.

## Design Pillars

### 1. Choice Creates Identity

Choices should not only move the player to another scene.

They should answer:

```text
Who is the protagonist becoming?
What kind of reader is playing this run?
What value is being expressed?
```

Good choices include:

```text
Act bravely
Stay graceful
Observe quietly
Ask for help
Protect a promise
Risk a better route
Accept a smaller reward
```

### 2. Repetition Creates Power

Each run should create some kind of lasting value.

Examples:

```text
Memory points
Discovered endings
Unlocked hints
Starting stat upgrades
Known routes
Character relationship knowledge
Shop purchases
New interpretation of old scenes
```

A failed run is still progress.

### 3. Randomness Shapes Runs, Not Meaning

Randomness is useful when it changes the route or build of a run.

Good randomness:

```text
Reward amount varies.
A helper appears.
A side clue appears.
A shop price changes.
A bonus reward triggers.
```

Dangerous randomness:

```text
A major confession succeeds by pure chance.
A core route is randomly blocked.
A prepared build becomes meaningless.
An ending is decided by a single roll.
```

Rule:

```text
Major story meaning should be condition-based.
Run texture and rewards may be random.
```

### 4. Results Must Be Understandable

Before a choice, the game may hide some information.

After a choice, the result should be understandable.

The player should be able to learn:

```text
Which stat mattered?
Which flag mattered?
Which reward was random?
Which route could have happened?
Why did this outcome happen?
What should I try next run?
```

Non-100% chances should be visible in the UI.

### 5. Reading Rhythm Matters

Not every scene should be long.

Recommended pacing:

```text
Short scenes: frequent
Medium scenes: common
Long scenes: reserved for immersion, major turns, endings
```

Long prose invites the player into the world. Choices let the player breathe inside it.

### 6. Minigames Must Serve the Story

Minigames are allowed and encouraged, but they must not feel like unrelated interruptions.

Good minigames:

```text
Sewing a dress
Dancing at the ball
Reading expressions in dialogue
Escaping a locked attic
Remembering clues from previous runs
Choosing under time pressure
```

Each minigame should connect to:

```text
Stats
Flags
Memory points
Route access
Relationship state
Run rewards
```

Failure should not hard-stop the story. It should produce consequences, alternate routes, or memory rewards.

### 7. Story Remains Primary

The system should support emotion, not replace it.

Avoid turning every scene into optimization.

The player should sometimes choose because:

```text
It feels right.
They care about a character.
They want to protect a promise.
They are curious.
They want to see who the protagonist becomes.
```

Build planning is important, but emotional choice is the soul of the product.

### 8. Leveling Is Narrative Design

Stats are not just numbers.

They are a way to express what the protagonist has practiced, protected, or become.

Examples:

```text
Courage: speaking before fear finishes the sentence
Wit: noticing what others ignore
Grace: staying whole under pressure
Kindness: creating routes through relationships
```

Leveling should create new narrative possibilities, not only larger numbers.

Good leveling:

```text
Unlocks a new way to speak.
Reveals a different interpretation of a scene.
Lets the same choice produce a different outcome.
Opens a relationship route.
Makes a previous failure understandable.
```

Bad leveling:

```text
Only adds bigger rewards.
Makes one stat always best.
Turns every choice into obvious optimization.
Breaks the character's emotional arc.
```

### 9. Roles Matter

Each book should define the player's possible roles.

In a Cinderella book, possible roles may include:

```text
Survivor
Strategist
Witness
Reformer
Lover
Craftsperson
Fairy apprentice
Public voice
```

Different stats and choices should support different roles.

The player should not feel that every run is chasing the same build. They should feel that each run explores a different way for the protagonist to live.

## Progression Model

There are two layers of progression.

Run state:

```text
Current scene
Current stats
Current flags
Current route
Current random rewards
Current minigame results
```

Meta state:

```text
Memory points
Purchased upgrades
Discovered endings
Unlocked hints
Unlocked starting bonuses
Known route information
```

Run state resets on a new run. Meta state persists.

## Shop Philosophy

The shop should sell better beginnings, not guaranteed endings.

Good shop upgrades:

```text
Starting courage +1
Starting wit +1
Reveal partial failed requirements
Detect hidden clues earlier
Increase chance of side reward
Start with a known item clue
Unlock alternate opening scene
```

Avoid:

```text
Buy true ending directly
Remove all failed choices
Make every route visible immediately
Turn uncertainty into solved math
```

The shop should create new plans, not delete the story.

## UI Values

The UI should support both public reading and quiet reading.

Modes:

```text
Library mode: book list, search, book menu, shop
Reader mode: visual novel style with cover/art/stats
Stealth text mode: quiet text-heavy interface
```

Stats and memory points should be visible during play because they affect choices.

Locked or conditional choices may be shown or hidden depending on design:

```text
Build/route choices: often show requirement
Emotional choices: often hide if unavailable
Secret choices: hide until discovered
```

## Content Values

Stories should support:

```text
Emotional routes
Build routes
Relationship routes
Secret routes
Failure routes
Partial success routes
Multiple endings
Second-run reinterpretation
```

The same scene should be able to mean something different on a later run.

## Development Priorities

Build in this order:

```text
1. Stable story format
2. Reliable parser and validation
3. Book library and book menu
4. Save/continue/new run
5. Stats, flags, and conditional choices
6. Memory points and shop upgrades
7. Random rewards and chance route display
8. Result explanation screen
9. Conditional outcomes for same visible choice
10. Minigame API
11. Authoring tools and story validation reports
```

## Non-Negotiables

Do not break these:

```text
The reader's choices must matter.
Failure must teach or reward something.
Major story outcomes must be explainable.
Randomness must not erase preparation.
The story must remain emotionally readable.
The same book folder must remain portable.
Common engine code and book-specific content must stay separated.
```

## Short Pitch

```text
읽을수록 강해지는 비주얼 노벨.
선택은 기억이 되고, 기억은 다음 회차의 힘이 된다.
```

## Longer Pitch

```text
Read, choose, fail, remember, and return stronger.
This is a roguelite visual novel where every run changes what you notice, what you can choose, and who the protagonist can become.
```

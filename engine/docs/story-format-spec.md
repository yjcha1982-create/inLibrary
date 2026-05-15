# Story Format Specification

This document defines the standard `.story` manuscript format used by the shared engine.

The goal is simple:

```text
Authors write readable story documents.
The engine parses those documents into scenes, choices, conditions, effects, and routes.
```

## Book Package Layout

Each book lives under `books/<book-id>/`.

```text
books/
  cinderella/
    book.config.js
    book.css
    chapters/
      chapter-01.story
      chapter-02.story
    assets/
      images/
        cover.svg
        kitchen.svg
      audio/
      fonts/
```

Only book-specific files should be placed inside a book folder.

Shared viewer logic belongs in `engine/`.

## Book Config

Each book must provide `book.config.js`.

```js
window.BOOK_CONFIG = {
  id: "cinderella",
  kind: "Book Package",
  title: "신데렐라",
  subtitle: "재투성이의 선택",
  cover: "assets/images/cover.svg",
  start: "ch01_001_ash_morning",
  customCss: "book.css",
  chapters: [
    "chapters/chapter-01.story"
  ],
  stats: {
    kindness: 1,
    courage: 1,
    wit: 1,
    grace: 1
  },
  flags: {
    hasBlueRibbon: false
  },
  statLabels: {
    kindness: "상냥함",
    courage: "용기",
    wit: "기지",
    grace: "품위"
  }
};
```

Required fields:

```text
id
title
cover
start
chapters
stats
flags
statLabels
```

Optional fields:

```text
kind
subtitle
customCss
theme
```

## Chapter File

Chapter files use the `.story` extension.

Example:

```text
:: ch01_001_ash_morning
# 부엌의 새벽
@image assets/images/kitchen.svg

부엌은 아직 밤의 끝을 붙잡고 있었다.

신데렐라는 물동이를 들어 올리며 창문에 비친 자기 얼굴을 보았다.

- 조용히 불을 살리고 아침 준비를 시작한다
  -> ch01_002_breakfast_order
  + kindness 1
  + grace 1

- 먼저 창밖의 낯선 마차 소리를 확인한다
  -> ch01_003_window_sound
  + wit 1
```

## Scene Syntax

A scene starts with `::`.

```text
:: scene_id
```

A scene title starts with `#`.

```text
# Scene Title
```

A scene image starts with `@image`.

```text
@image assets/images/kitchen.svg
```

Scene body is plain prose until the first choice.

```text
Paragraph one.

Paragraph two.
```

A blank line separates paragraphs.

## Scene Id Policy

Scene ids must be unique within the book.

Use lowercase ASCII ids.

Recommended pattern:

```text
ch<chapter-number>_<scene-number>_<short_slug>
```

Examples:

```text
ch01_001_ash_morning
ch01_002_breakfast_order
ch02_014_palace_gate
ch03_030_midnight_choice
```

Rules:

```text
Use only lowercase letters, numbers, and underscores.
Do not use spaces.
Do not use Korean characters in ids.
Do not rename ids after publishing unless you also migrate save data.
Use stable ids even if scene order changes.
```

Bad:

```text
Scene 1
부엌의새벽
ch1-1
morning
```

Good:

```text
ch01_001_ash_morning
```

## Choice Syntax

A choice starts with `-`.

```text
- Choice text
```

Each choice should usually contain:

```text
-> target_scene_id
```

Example:

```text
- 정문으로 나가 배달원을 맞이한다
  -> ch01_004_invitation_arrives
  + courage 1
```

Choice text should be written as something the protagonist intentionally does, feels, observes, or risks.

Prefer:

```text
- 아무렇지 않은 척 웃는다
- 언니의 표정을 먼저 살핀다
- 자정의 약속을 지킨다
```

Avoid vague choices:

```text
- 계속한다
- 다음
- 선택지 1
```

## Choice Id Policy

Current engine-generated choices do not require explicit choice ids.

If explicit choice ids are added later, use:

```text
scene_id__a
scene_id__b
scene_id__secret_01
```

Do not use choice ids for prose. Use them only for analytics, achievements, or migration.

## Conditions

A condition starts with `?`.

```text
? wit >= 2
? hasBlueRibbon == true
```

Supported operators:

```text
>=
<=
>
<
==
!=
```

Stat condition:

```text
? courage >= 3
```

Flag condition:

```text
? promisedMidnight == true
```

Multiple conditions may be stacked.

```text
- 왕자에게 진실을 말한다
  ? courage >= 3
  ? grace >= 3
  ? promisedMidnight == true
  -> ch03_021_confession_success
```

All stacked conditions must pass.

## Effects

Stat effects start with `+`.

```text
+ courage 1
+ grace -1
```

The first token is the stat key. The second token is the amount.

Flag effects start with `!`.

```text
! hasBlueRibbon true
! promisedMidnight true
! metFairy false
```

Effects are applied after the reader selects the choice.

## Random Reward Notation

Random stat range:

```text
+ charm 1..2
```

Meaning:

```text
Gain charm randomly between 1 and 2.
```

Chance stat reward:

```text
% 35 + memory 1
```

Meaning:

```text
35% chance to gain memory +1.
```

Chance route:

```text
% 25 -> rare_scene_id
```

Meaning:

```text
25% chance to go to rare_scene_id.
If it does not happen, the normal -> target is used.
```

Display rule:

```text
Any non-100% chance should be shown in the choice UI.
100% fixed effects do not need a chance label.
```

Current engine status:

```text
Fixed stat effects are supported.
Random stat ranges are supported.
Chance stat rewards are supported.
Chance routes are supported.
```

## Conditional Outcomes

Planned standard:

```text
- 왕자에게 진실을 말한다
  => courage >= 3 and grace >= 3 -> ch03_confession_success
  => courage >= 3 -> ch03_confession_partial
  => else -> ch03_confession_fail
```

Current engine status:

```text
One choice currently supports one target via ->.
Conditional outcome parsing is planned.
```

Until conditional outcomes are implemented, model each outcome as a separate conditioned choice or route through a judgment scene.

Current supported workaround:

```text
- 왕자에게 진실을 말한다
  ? courage >= 3
  ? grace >= 3
  -> ch03_confession_success

- 왕자에게 진실을 말한다
  ? courage >= 3
  -> ch03_confession_partial
```

Use this carefully, because duplicate visible choices can confuse readers if requirements are hidden.

## Images

Images are book-specific assets.

Put images here:

```text
books/<book-id>/assets/images/
```

Reference images from `.story` files using paths relative to the book root:

```text
@image assets/images/kitchen.svg
```

Cover image is set in `book.config.js`:

```js
cover: "assets/images/cover.svg"
```

Recommended image roles:

```text
cover.svg or cover.jpg: library and cover display
scene images: one per location, chapter, or major state
item images: optional future use
ending images: optional future use
```

Naming policy:

```text
Use lowercase ASCII filenames.
Use hyphens or underscores.
Keep names semantic.
```

Good:

```text
palace_gate.jpg
blue_ribbon.png
midnight_stairs.svg
```

Bad:

```text
image1.png
새 이미지.png
final FINAL 2.jpg
```

Recommended formats:

```text
SVG: simple generated placeholder art, icons, diagrams
JPG: painterly/full-scene illustrations
PNG: transparent items, UI pieces
WEBP: compressed production images
```

Do not place engine UI images inside a book folder unless they are unique to that book.

## Custom Book UI

Book-specific styling goes in:

```text
books/<book-id>/book.css
```

Use it for:

```text
book color palette
special cover treatment
book-specific typography
scene mood tweaks
```

Do not redefine core layout unless the book really needs a unique interface.

Shared UI behavior belongs in:

```text
engine/style.css
engine/app.js
```

## Library Registration

Books appear on the main page through:

```text
books/library.js
```

Example:

```js
window.BOOK_LIBRARY = [
  {
    id: "cinderella",
    title: "신데렐라",
    subtitle: "재투성이의 선택",
    cover: "assets/images/cover.svg",
    tags: ["sample", "branching", "fairy-tale"]
  }
];
```

The `id` must match the folder name:

```text
books/cinderella/
```

## Stats

Stats are numeric run values.

Use stats for abilities, personality direction, or build shape.

Examples:

```text
kindness
courage
wit
grace
charm
trust
```

Guidelines:

```text
Keep initial stat count small: 3 to 6 stats.
Use clear stat labels.
Avoid overlapping stats that mean almost the same thing.
Make each stat open different kinds of choices.
```

## Flags

Flags are true/false or simple state values.

Use flags for:

```text
item ownership
promises
past decisions
discovered clues
met characters
route markers
```

Examples:

```text
hasBlueRibbon
promisedMidnight
metFairy
foundHiddenThread
```

Naming policy:

```text
Use camelCase for flags.
Use clear verbs: has, met, found, promised, unlocked.
```

## Comments

Lines starting with `//` are comments.

```text
// This route teaches the player that wit opens investigation choices.
```

Comments are ignored by the parser.

## Current Supported Directives

The current parser supports:

```text
:: scene_id
# title
@image path
- choice text
? condition
-> target_scene_id
+ stat amount
+ stat min..max
% chance + stat amount
% chance -> target_scene_id
! flag value
// comment
```

The current parser does not yet support:

```text
@pace
@type
@audio
+ stat 1..2
=> conditional outcomes
shop definitions
meta upgrades
```

These are planned concepts and should be documented before implementation.

## Minimal Valid Scene

```text
:: ch01_001_start
# Start
@image assets/images/cover.svg

The story begins here.

- Continue
  -> ch01_002_next
```

## Author Checklist

Before adding a chapter:

```text
Every scene has a unique id.
Every scene has a title.
Every scene has body text.
Every choice has a target.
Every target id exists.
Every stat used in conditions/effects exists in book.config.js.
Every flag used in conditions/effects exists in book.config.js.
Every image path exists under the book folder.
Important outcomes are condition-based, not pure random.
Reward randomness, if used later, explains itself after the result.
```

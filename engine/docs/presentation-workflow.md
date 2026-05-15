# Presentation Workflow

This document explains how to turn the project documents into a presentation, narrated overview, or pitch video.

## Goal

Create a clear presentation for:

```text
Product concept
Prototype demo
Game direction
Authoring pipeline
AI-assisted production
Commercial potential
```

Core message:

```text
읽을수록 강해지는 비주얼 노벨
A visual novel that makes you stronger the more you read.
```

## Source Documents

Use these files as the source set:

```text
engine/docs/product-core-values.md
engine/docs/story-design-guidelines.md
engine/docs/story-format-spec.md
engine/docs/author-role-and-balance.md
```

Optional sample sources:

```text
books/cinderella/book.config.js
books/cinderella/chapters/chapter-01.story
books/cinderella/chapters/chapter-07.story
```

Do not upload every chapter unless the presentation is specifically about the sample story. For product pitching, the common docs are enough.

## Recommended Tool Flow

### 1. NotebookLM

Use NotebookLM first when you want source-grounded explanation.

Good for:

```text
Audio Overview
Video Overview
Briefing document
Mind map
Presentation narration practice
Understanding the docs as a whole
```

Recommended workflow:

```text
1. Create a new notebook.
2. Upload the common docs.
3. Ask for a product briefing.
4. Generate an Audio Overview.
5. Generate a Video Overview if available.
6. Listen/watch and note what feels unclear.
7. Revise docs or pitch outline.
```

NotebookLM is especially useful because it explains from uploaded sources instead of inventing a generic pitch.

Note:

```text
Free accounts may have source count and generation limits.
Feature availability can vary by account, region, and rollout.
```

### 2. Gamma

Use Gamma when you want a fast slide deck draft.

Good for:

```text
Pitch deck draft
Product overview slides
Internal concept presentation
Exporting PDF/PPTX drafts
```

Suggested input:

```text
Use the 10-slide pitch outline below.
Keep slides concise.
Use a dark library / visual novel / manuscript mood.
Avoid generic startup stock imagery.
```

### 3. Canva / Google Slides / PowerPoint

Use these for final cleanup.

Good for:

```text
Manual design polish
Screenshots
Branding
Final slide alignment
Export for sharing
```

Google Slides is the safest free final editor.

## Suggested 10-Slide Deck

### Slide 1: Title

```text
읽을수록 강해지는 비주얼 노벨
```

Subtitle:

```text
선택은 기억이 되고, 기억은 다음 회차의 힘이 된다.
```

### Slide 2: Problem

```text
Most visual novels are consumed once.
Most AI-generated stories lack designed replay value.
Most interactive fiction is hard for authors to scale.
```

### Slide 3: Concept

```text
A library where every book can become a roguelite visual novel.
```

### Slide 4: Core Loop

```text
Read
Choose
Fail or succeed
Earn memory
Upgrade
Return stronger
Unlock new scenes
```

### Slide 5: Why It Is Different

```text
The same scene changes because the reader changed.
Stats, flags, memory, and shop upgrades reshape later runs.
```

### Slide 6: Author + AI Pipeline

```text
AI drafts branches.
The author designs meaning, balance, voice, and play value.
```

### Slide 7: Sample Book

```text
Cinderella as a public-domain sample.
Original respect:
ball, midnight, fairy godmother, glass slipper.

Expanded routes:
atelier, public record, reform, fairy apprentice, relationship.
```

### Slide 8: Engine Structure

```text
engine/
books/
  cinderella/
    book.config.js
    chapters/*.story
    assets/
```

### Slide 9: Expansion Potential

```text
Public-domain classics
Original works
Web novel adaptations
Author collaboration
Paid book packs
DLC routes
```

### Slide 10: Closing

```text
Every book can be read.
Some books can be played.
This library makes reading itself a progression system.
```

## Suggested Voiceover Structure

Use this if recording manually or prompting NotebookLM.

```text
1. Start with the phrase: 읽을수록 강해지는 비주얼 노벨.
2. Explain the core loop in one sentence.
3. Explain why repetition is meaningful.
4. Explain the author role.
5. Show the Cinderella sample.
6. Explain scalability through the library model.
7. Close with commercial potential.
```

## NotebookLM Prompt

Paste this as a custom prompt:

```text
Create a Korean presentation-style overview of this project.
Explain it as a product pitch, not as a technical manual.
Emphasize the phrase "읽을수록 강해지는 비주얼 노벨".
Cover the core loop, author + AI workflow, roguelite visual novel structure, Cinderella sample, and expansion potential.
Keep the tone clear, confident, and suitable for a 5-7 minute narrated overview.
```

For Video Overview:

```text
Generate a Korean narrated slide-style video.
Use concise slide text.
Explain the product concept visually.
Do not over-focus on implementation details.
Include the library model and public-domain classic expansion.
```

## Gamma Prompt

```text
Create a 10-slide Korean pitch deck for a roguelite visual novel library product.

Core phrase:
읽을수록 강해지는 비주얼 노벨

Use these sections:
1. Title
2. Problem
3. Concept
4. Core Loop
5. What Makes It Different
6. Author + AI Pipeline
7. Cinderella Sample
8. Engine / Book Structure
9. Expansion Potential
10. Closing

Design mood:
quiet digital library, visual novel, manuscript, game UI, elegant but not childish.

Avoid:
generic startup stock photos, overly cute fairy-tale style, busy slides.
```

## What To Avoid

Avoid saying:

```text
AI writes the game automatically.
```

Prefer:

```text
AI accelerates branching production.
Authors design meaning, balance, and fun.
```

Avoid overpromising:

```text
Any book can instantly become a great game.
```

Prefer:

```text
The engine and AI pipeline make adaptation faster, but author review and game design remain essential.
```

## Final Positioning

Short:

```text
읽을수록 강해지는 비주얼 노벨
```

Medium:

```text
책을 읽고, 선택하고, 실패하고, 기억을 얻어 다시 강해지는 로그라이트 비주얼 노벨 도서관.
```

Long:

```text
Public-domain classics, original stories, and web novels can become replayable visual novels through a shared engine, author-guided design, and AI-assisted branching production.
```

# KOLC Dice Pool Prototype Plan

## Goal

Build a shareable Vite/React static web prototype of Derek's dice-placement conflict idea.

The prototype should let players roll colored polyhedral dice, assign those dice to clocks or targets, and resolve a conflict round without needing a backend, account system, or installed app.

## Core Design Question

- [ ] Does rolling first, then collaboratively placing dice onto clocks, create interesting tactical decisions quickly?

Everything else should stay secondary until this loop feels good.

## Prototype Scope

### In Scope

- [ ] Prebuilt sample encounter
- [ ] Three or four sample characters with fixed dice pools
- [ ] Roll all player dice at once
- [ ] Select or drag dice onto targets
- [ ] Validate placement rules
- [ ] Advance clocks based on die color
- [ ] Trigger unresolved threat consequences at end of round
- [ ] Show a clear event log
- [ ] Reset encounter
- [ ] Start next round
- [ ] Build as a static web app suitable for itch.io or GitHub Pages

### Out Of Scope For First Prototype

- [ ] Multiplayer networking
- [ ] User accounts
- [ ] Backend server
- [ ] Database
- [ ] Full character creation
- [ ] Campaign saving
- [ ] Custom encounter editor
- [ ] Complete RPG rules text
- [ ] Final visual design

## Core Rules For Prototype

### Dice

Dice have two axes:

- [ ] Color determines effect.
- [ ] Size and rolled value determine whether the die can be placed.

Effect values:

- [ ] White die = 1 progress
- [ ] Red die = 3 progress
- [ ] Black die = 5 progress

Supported die sizes:

- [ ] d6
- [ ] d8
- [ ] d10
- [ ] d12

Placement rule:

- [ ] A die can be placed on a target if its rolled value is greater than or equal to the target threshold.

Example:

- [ ] A black d6 that rolls `4` can be placed on a threshold `4` target and deals `5` progress.
- [ ] A white d10 that rolls `8` is easier to place but only deals `1` progress.

### Targets And Clocks

Targets should support:

- [ ] ID
- [ ] Name
- [ ] Clock size
- [ ] Current progress
- [ ] Threshold
- [ ] Optional allowed die colors
- [ ] Optional lock requirements
- [ ] Optional end-of-round consequence
- [ ] Completed state

## Sample Encounter

Use a combat encounter first because it is easiest to understand visually.

### Sample Characters

- [ ] Barbarian: few black dice, high impact
- [ ] Rogue: many white dice, flexible low impact
- [ ] Fighter: mixed white/red dice
- [ ] Cleric or Marshal: support-focused dice and one support ability

### Sample Targets

- [ ] Orc Shaman: low threshold, dangerous consequence
- [ ] Orc Bodyguard: must be bypassed before the shaman can be damaged
- [ ] Orc Warrior A: basic clock
- [ ] Orc Warrior B: basic clock
- [ ] Incoming Threat: defense clock players can spend dice on to reduce end-of-round damage

## Interface Plan

### Main Screen

- [ ] Top bar with round number
- [ ] Roll button
- [ ] End round button
- [ ] Reset encounter button
- [ ] Left area with player panels and dice trays
- [ ] Center encounter board with clocks and targets
- [ ] Right area with rules summary
- [ ] Right area with event log
- [ ] Bottom area or inline controls for support actions

### Interaction

Start with click-to-place because it is simpler and more reliable than drag-and-drop, especially on mobile.

- [ ] Click a die to select it
- [ ] Click a target to attempt placement
- [ ] Show selected die state clearly
- [ ] Reject invalid placement with a short explanation
- [ ] Allow placed dice to be reviewed
- [ ] Decide whether placed dice can be undone during the same round

Invalid placement messages:

- [ ] "Needs 4+"
- [ ] "Requires red or black die"
- [ ] "Locked by Bodyguard"
- [ ] "Die has already been placed"
- [ ] "Target is already complete"

## Tech Plan

Use:

- [ ] Vite
- [ ] React
- [ ] TypeScript
- [ ] Plain CSS or CSS modules
- [ ] No backend
- [ ] No database

Suggested file structure:

```text
src/
  App.tsx
  main.tsx
  styles.css
  game/
    types.ts
    dice.ts
    rules.ts
    sampleEncounter.ts
  components/
    DiceTray.tsx
    Die.tsx
    TargetClock.tsx
    EncounterBoard.tsx
    EventLog.tsx
    PlayerPanel.tsx
```

Keep game logic separate from React components so the rules are easy to test and change.

## Initial Data Model

```ts
type DieColor = "white" | "red" | "black";
type DieSize = 6 | 8 | 10 | 12;

type Die = {
  id: string;
  ownerId: string;
  color: DieColor;
  size: DieSize;
  value: number | null;
  placedOn?: string;
};

type Target = {
  id: string;
  name: string;
  threshold: number;
  clockMax: number;
  progress: number;
  allowedColors?: DieColor[];
  lockedBy?: string[];
  consequence?: string;
};
```

## Milestones

### 1. Project Scaffold

- [ ] Create Vite/React/TypeScript app
- [ ] Add basic app layout
- [ ] Add sample data
- [ ] Add initial styling
- [ ] Confirm production build works

### 2. Dice Rolling

- [ ] Render sample characters
- [ ] Render character dice pools
- [ ] Roll all dice
- [ ] Show die color
- [ ] Show die size
- [ ] Show rolled value
- [ ] Prevent placement before dice are rolled

### 3. Placement Rules

- [ ] Select die
- [ ] Select target
- [ ] Validate threshold
- [ ] Validate allowed colors
- [ ] Validate lock state
- [ ] Validate completed targets
- [ ] Apply progress from die color
- [ ] Mark die as placed
- [ ] Log successful placements
- [ ] Log rejected placements

### 4. Clocks And Consequences

- [ ] Render target clocks visually
- [ ] Show current progress and max progress
- [ ] Mark completed targets
- [ ] Resolve end-of-round consequences
- [ ] Skip consequences from completed targets
- [ ] Reset placed dice at start of next round
- [ ] Increment round counter

### 5. Support Actions

- [ ] Add reroll one die ability
- [ ] Add upgrade one die color ability
- [ ] Add trade die size for color effect ability
- [ ] Track limited-use support resources
- [ ] Log support action usage

### 6. Shareable Build

- [ ] Build static app
- [ ] Confirm app works from production build
- [ ] Prepare itch.io upload zip
- [ ] Document itch.io upload steps
- [ ] Optionally configure GitHub Pages

## Open Design Questions

- [ ] Should placed dice be undoable before ending the round?
- [ ] Should players roll once per round or once per character turn?
- [ ] Should support abilities happen before rolling, after rolling, or both?
- [ ] Should enemies deal consequences automatically, or should players have defense clocks to prevent them?
- [ ] Should overkill be wasted, spill over, or trigger bonus effects?
- [ ] Should locks require any die, a specific color, or progress on a separate clock?
- [ ] Should the round timer be part of the first playable version or added after the core loop works?
- [ ] How much fiction text should each placement require, if any?

## Sharing Target

Primary sharing target:

- [ ] Itch.io browser-playable HTML app

Secondary sharing target:

- [ ] GitHub Pages

Reasoning:

- Itch.io is easiest for Discord sharing because people can click one link and play in the browser.
- GitHub Pages is useful later if the source is public and updates should publish directly from the repo.

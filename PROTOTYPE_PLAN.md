# KOLC Dice Pool Prototype Plan

## Goal

Build a shareable Vite/React static web prototype of Derek's dice-placement conflict idea.

The prototype should let players roll colored polyhedral dice, assign those dice to clocks or targets, and resolve a conflict round without needing a backend, account system, or installed app.

## Core Design Question

- [ ] Does rolling first, then collaboratively placing dice onto clocks, create interesting tactical decisions quickly?

Everything else should stay secondary until this loop feels good.

## Prototype Scope

### In Scope

- [x] Prebuilt sample encounter
- [x] Three or four sample characters with fixed dice pools
- [x] Roll all player dice at once
- [x] Select or drag dice onto targets
- [x] Validate placement rules
- [x] Advance clocks based on die color
- [x] Trigger unresolved threat consequences at end of round
- [x] Show a clear event log
- [x] Reset encounter
- [x] Start next round
- [x] Build as a static web app suitable for itch.io or GitHub Pages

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

- [x] Color determines effect.
- [x] Size and rolled value determine whether the die can be placed.

Effect values:

- [x] White die = 1 progress
- [x] Red die = 3 progress
- [x] Black die = 5 progress

Supported die sizes:

- [x] d6
- [x] d8
- [x] d10
- [x] d12

Placement rule:

- [x] A die can be placed on a target if its rolled value is greater than or equal to the target threshold.

Example:

- [x] A black d6 that rolls `4` can be placed on a threshold `4` target and deals `5` progress.
- [x] A white d10 that rolls `8` is easier to place but only deals `1` progress.

### Targets And Clocks

Targets should support:

- [x] ID
- [x] Name
- [x] Clock size
- [x] Current progress
- [x] Threshold
- [x] Optional allowed die colors
- [x] Optional lock requirements
- [x] Optional end-of-round consequence
- [x] Completed state

## Sample Encounter

Use a combat encounter first because it is easiest to understand visually.

### Sample Characters

- [x] Barbarian: few black dice, high impact
- [x] Rogue: many white dice, flexible low impact
- [x] Fighter: mixed white/red dice
- [ ] Cleric or Marshal: support-focused dice and one support ability

### Sample Targets

- [x] Orc Shaman: low threshold, dangerous consequence
- [x] Orc Bodyguard: must be bypassed before the shaman can be damaged
- [x] Orc Warrior A: basic clock
- [x] Orc Warrior B: basic clock
- [x] Incoming Threat: defense clock players can spend dice on to reduce end-of-round damage

## Interface Plan

### Main Screen

- [x] Top bar with round number
- [x] Roll button
- [x] End round button
- [x] Reset encounter button
- [x] Left area with player panels and dice trays
- [x] Center encounter board with clocks and targets
- [x] Right area with rules summary
- [x] Right area with event log
- [ ] Bottom area or inline controls for support actions

### Interaction

Start with click-to-place because it is simpler and more reliable than drag-and-drop, especially on mobile.

- [x] Click a die to select it
- [x] Click a target to attempt placement
- [x] Show selected die state clearly
- [x] Reject invalid placement with a short explanation
- [x] Allow placed dice to be reviewed
- [ ] Decide whether placed dice can be undone during the same round

Invalid placement messages:

- [x] "Needs 4+"
- [x] "Requires red or black die"
- [x] "Locked by Bodyguard"
- [x] "Die has already been placed"
- [x] "Target is already complete"

## Tech Plan

Use:

- [x] Vite
- [x] React
- [x] TypeScript
- [x] Plain CSS or CSS modules
- [x] No backend
- [x] No database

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

- [x] Create Vite/React/TypeScript app
- [x] Add basic app layout
- [x] Add sample data
- [x] Add initial styling
- [x] Confirm production build works

### 2. Dice Rolling

- [x] Render sample characters
- [x] Render character dice pools
- [x] Roll all dice
- [x] Show die color
- [x] Show die size
- [x] Show rolled value
- [x] Prevent placement before dice are rolled

### 3. Placement Rules

- [x] Select die
- [x] Select target
- [x] Validate threshold
- [x] Validate allowed colors
- [x] Validate lock state
- [x] Validate completed targets
- [x] Apply progress from die color
- [x] Mark die as placed
- [x] Log successful placements
- [x] Log rejected placements

### 4. Clocks And Consequences

- [x] Render target clocks visually
- [x] Show current progress and max progress
- [x] Mark completed targets
- [x] Resolve end-of-round consequences
- [x] Skip consequences from completed targets
- [x] Reset placed dice at start of next round
- [x] Increment round counter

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

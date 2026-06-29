import { useMemo, useState } from "react";
import EncounterBoard from "./components/EncounterBoard";
import EventLog from "./components/EventLog";
import PlayerPanel from "./components/PlayerPanel";
import { rollDicePool } from "./game/dice";
import { getDieEffect, getPlacementError, isTargetComplete } from "./game/rules";
import {
  initialEventLog,
  samplePlayers,
  sampleTargets,
} from "./game/sampleEncounter";
import type { Die, EventLogEntry, Player, Target } from "./game/types";

function clonePlayers(): Player[] {
  return samplePlayers.map((player) => ({
    ...player,
    dice: player.dice.map((die) => ({ ...die })),
  }));
}

function cloneTargets(): Target[] {
  return sampleTargets.map((target) => ({ ...target }));
}

function createLogEntry(message: string): EventLogEntry {
  return {
    id: `${Date.now()}-${crypto.randomUUID()}`,
    message,
  };
}

function App() {
  const [round, setRound] = useState(1);
  const [players, setPlayers] = useState<Player[]>(() => clonePlayers());
  const [targets, setTargets] = useState<Target[]>(() => cloneTargets());
  const [selectedDieId, setSelectedDieId] = useState<string | null>(null);
  const [eventLog, setEventLog] =
    useState<EventLogEntry[]>(initialEventLog);

  const hasRolled = useMemo(
    () => players.some((player) => player.dice.some((die) => die.value !== null)),
    [players],
  );

  const selectedDie = useMemo(
    () => findDie(players, selectedDieId),
    [players, selectedDieId],
  );

  function addLogEntry(message: string) {
    setEventLog((currentLog) => [createLogEntry(message), ...currentLog]);
  }

  function handleRollAllDice() {
    setPlayers((currentPlayers) =>
      currentPlayers.map((player) => ({
        ...player,
        dice: rollDicePool(player.dice),
      })),
    );

    setSelectedDieId(null);
    addLogEntry(`Round ${round}: all player dice rolled.`);
  }

  function handleResetEncounter() {
    setRound(1);
    setPlayers(clonePlayers());
    setTargets(cloneTargets());
    setSelectedDieId(null);
    setEventLog([
      createLogEntry("Encounter reset."),
      ...initialEventLog,
    ]);
  }

  function handleEndRound() {
    const consequenceMessages = targets
      .filter((target) => !isTargetComplete(target) && target.consequence)
      .map((target) => `${target.name}: ${target.consequence}`);

    const nextRound = round + 1;

    setRound(nextRound);
    setSelectedDieId(null);
    setPlayers((currentPlayers) =>
      currentPlayers.map((player) => ({
        ...player,
        dice: player.dice.map((die) => ({
          ...die,
          value: null,
          placedOn: undefined,
        })),
      })),
    );
    setTargets((currentTargets) =>
      currentTargets.map((target) =>
        target.resetEachRound ? { ...target, progress: 0 } : target,
      ),
    );
    setEventLog((currentLog) => [
      createLogEntry(`Round ${round} ends. Round ${nextRound} begins.`),
      ...consequenceMessages.map((message) => createLogEntry(message)),
      ...(consequenceMessages.length === 0
        ? [createLogEntry("No unresolved threats remain.")]
        : []),
      ...currentLog,
    ]);
  }

  function handleSelectDie(die: Die) {
    if (die.value === null) {
      addLogEntry(`Roll ${describeDie(die)} before placing it.`);
      return;
    }

    if (die.placedOn) {
      addLogEntry(`${describeDie(die)} has already been placed.`);
      return;
    }

    setSelectedDieId((currentId) => (currentId === die.id ? null : die.id));
  }

  function handleSelectTarget(targetId: string) {
    const target = targets.find((candidate) => candidate.id === targetId);

    if (!target) {
      return;
    }

    if (!selectedDie) {
      addLogEntry(
        hasRolled ? "Select a die before choosing a target." : "Roll dice before placing them.",
      );
      return;
    }

    const placementError = getPlacementError(selectedDie, target, targets);

    if (placementError) {
      addLogEntry(`${target.name}: ${placementError}.`);
      return;
    }

    const effect = getDieEffect(selectedDie);
    const owner = players.find((player) => player.id === selectedDie.ownerId);
    const nextProgress = Math.min(target.progress + effect, target.clockMax);

    setTargets((currentTargets) =>
      currentTargets.map((candidate) =>
        candidate.id === target.id
          ? { ...candidate, progress: nextProgress }
          : candidate,
      ),
    );

    setPlayers((currentPlayers) =>
      currentPlayers.map((player) => ({
        ...player,
        dice: player.dice.map((die) =>
          die.id === selectedDie.id ? { ...die, placedOn: target.id } : die,
        ),
      })),
    );

    setSelectedDieId(null);
    addLogEntry(
      `${owner?.name ?? "A player"} placed ${describeDie(selectedDie)} on ${
        target.name
      } for ${effect} progress.`,
    );
  }

  return (
    <main className="app-shell">
      <section className="intro">
        <p className="eyebrow">KOLC Dice Pool Prototype</p>
        <h1>Dice Placement Conflict Board</h1>
        <p>
          A Vite, React, and TypeScript scaffold for testing colored polyhedral
          dice, thresholds, clocks, and simultaneous player placement.
        </p>
      </section>

      <section className="control-bar" aria-label="Round controls">
        <div>
          <span>Round</span>
          <strong>{round}</strong>
        </div>
        <button type="button" onClick={handleRollAllDice}>
          Roll All Dice
        </button>
        <button type="button" onClick={handleEndRound}>
          End Round
        </button>
        <button type="button" onClick={handleResetEncounter}>
          Reset
        </button>
      </section>

      <div className="prototype-grid">
        <section className="player-list" aria-label="Sample characters">
          {players.map((player) => (
            <PlayerPanel
              key={player.id}
              onSelectDie={handleSelectDie}
              player={player}
              selectedDieId={selectedDieId}
            />
          ))}
        </section>

        <EncounterBoard
          hasRolled={hasRolled}
          onSelectTarget={handleSelectTarget}
          targets={targets}
        />

        <aside className="side-panel">
          <section className="status-panel" aria-labelledby="status-heading">
            <h2 id="status-heading">Scaffold Ready</h2>
            <ul>
              <li>React app entrypoint is wired.</li>
              <li>TypeScript build configuration is in place.</li>
              <li>Sample characters and targets are loaded.</li>
              <li>
                {hasRolled
                  ? "Dice are rolled and ready for placement rules."
                  : "Roll dice before placing them on targets."}
              </li>
            </ul>
          </section>

          <section className="rules-panel" aria-labelledby="rules-heading">
            <h2 id="rules-heading">Rules Summary</h2>
            <ul>
              <li>White dice add 1 progress.</li>
              <li>Red dice add 3 progress.</li>
              <li>Black dice add 5 progress.</li>
              <li>Rolled value must meet or beat the target TN.</li>
            </ul>
          </section>

          <EventLog entries={eventLog} />
        </aside>
      </div>
    </main>
  );
}

function findDie(players: Player[], dieId: string | null): Die | null {
  if (!dieId) {
    return null;
  }

  for (const player of players) {
    const die = player.dice.find((candidate) => candidate.id === dieId);

    if (die) {
      return die;
    }
  }

  return null;
}

function describeDie(die: Die): string {
  const value = die.value === null ? "unrolled" : `showing ${die.value}`;
  return `${die.color} d${die.size} ${value}`;
}

export default App;

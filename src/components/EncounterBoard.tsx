import type { Target } from "../game/types";
import TargetClock from "./TargetClock";

type EncounterBoardProps = {
  hasRolled: boolean;
  onSelectTarget: (targetId: string) => void;
  targets: Target[];
};

function EncounterBoard({ hasRolled, onSelectTarget, targets }: EncounterBoardProps) {
  return (
    <section className="board" aria-label="Encounter board">
      {!hasRolled ? (
        <div className="board-callout">Roll dice before placing them on clocks.</div>
      ) : null}
      {targets.map((target) => (
        <TargetClock
          key={target.id}
          onSelectTarget={onSelectTarget}
          target={target}
        />
      ))}
    </section>
  );
}

export default EncounterBoard;

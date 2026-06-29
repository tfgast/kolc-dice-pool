import { isTargetComplete } from "../game/rules";
import type { Target } from "../game/types";

type TargetClockProps = {
  onSelectTarget: (targetId: string) => void;
  target: Target;
};

function TargetClock({ onSelectTarget, target }: TargetClockProps) {
  const progress = Math.min(target.progress, target.clockMax);
  const isComplete = isTargetComplete(target);

  return (
    <button
      className={`target-clock ${isComplete ? "target-complete" : ""}`}
      onClick={() => onSelectTarget(target.id)}
      type="button"
    >
      <div className="target-header">
        <h2>{target.name}</h2>
        <span>TN {target.threshold}</span>
      </div>
      <div
        className="clock-track"
        aria-label={`${target.name} progress ${progress} of ${target.clockMax}`}
      >
        {Array.from({ length: target.clockMax }, (_, index) => (
          <span
            className={index < progress ? "clock-segment filled" : "clock-segment"}
            key={`${target.id}-${index}`}
          />
        ))}
      </div>
      {target.allowedColors ? (
        <p>Requires {target.allowedColors.join(" or ")} dice.</p>
      ) : null}
      {target.lockedBy ? <p>Locked until: {target.lockedBy.join(", ")}</p> : null}
      {target.consequence ? <p>{target.consequence}</p> : null}
      {target.resetEachRound ? <p>Resets each round.</p> : null}
    </button>
  );
}

export default TargetClock;

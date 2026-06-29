import { EFFECT_BY_COLOR } from "./dice";
import type { Die, Target } from "./types";

export function isTargetComplete(target: Target): boolean {
  return target.progress >= target.clockMax;
}

export function isTargetLocked(target: Target, targets: Target[]): boolean {
  return Boolean(
    target.lockedBy?.some((lockId) => {
      const lock = targets.find((candidate) => candidate.id === lockId);
      return lock && !isTargetComplete(lock);
    }),
  );
}

export function getPlacementError(
  die: Die,
  target: Target,
  targets: Target[],
): string | null {
  if (die.value === null) {
    return "Die has not been rolled";
  }

  if (die.placedOn) {
    return "Die has already been placed";
  }

  if (isTargetComplete(target)) {
    return "Target is already complete";
  }

  if (isTargetLocked(target, targets)) {
    return "Locked by Bodyguard";
  }

  if (target.allowedColors && !target.allowedColors.includes(die.color)) {
    return `Requires ${target.allowedColors.join(" or ")} die`;
  }

  if (die.value < target.threshold) {
    return `Needs ${target.threshold}+`;
  }

  return null;
}

export function getDieEffect(die: Die): number {
  return EFFECT_BY_COLOR[die.color];
}


import type { Die as DieModel } from "../game/types";

type DieProps = {
  die: DieModel;
  isSelected: boolean;
  onSelect: (die: DieModel) => void;
};

function Die({ die, isSelected, onSelect }: DieProps) {
  return (
    <button
      className={`die die-${die.color} ${die.value === null ? "die-unrolled" : ""} ${
        die.placedOn ? "die-placed" : ""
      } ${isSelected ? "die-selected" : ""}`}
      onClick={() => onSelect(die)}
      title={`${die.color} d${die.size}`}
      type="button"
    >
      <span className="die-size">d{die.size}</span>
      <strong>{die.value ?? "-"}</strong>
    </button>
  );
}

export default Die;

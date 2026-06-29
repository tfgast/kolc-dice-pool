import type { Die as DieModel } from "../game/types";
import Die from "./Die";

type DiceTrayProps = {
  dice: DieModel[];
  onSelectDie: (die: DieModel) => void;
  selectedDieId: string | null;
};

function DiceTray({ dice, onSelectDie, selectedDieId }: DiceTrayProps) {
  return (
    <div className="dice-tray">
      {dice.map((die) => (
        <Die
          die={die}
          isSelected={selectedDieId === die.id}
          key={die.id}
          onSelect={onSelectDie}
        />
      ))}
    </div>
  );
}

export default DiceTray;

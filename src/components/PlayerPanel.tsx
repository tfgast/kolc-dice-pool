import type { Player } from "../game/types";
import DiceTray from "./DiceTray";

type PlayerPanelProps = {
  onSelectDie: (die: Player["dice"][number]) => void;
  player: Player;
  selectedDieId: string | null;
};

function PlayerPanel({ onSelectDie, player, selectedDieId }: PlayerPanelProps) {
  return (
    <article className="player-panel">
      <div>
        <h2>{player.name}</h2>
        <p>{player.role}</p>
      </div>
      <DiceTray
        dice={player.dice}
        onSelectDie={onSelectDie}
        selectedDieId={selectedDieId}
      />
    </article>
  );
}

export default PlayerPanel;

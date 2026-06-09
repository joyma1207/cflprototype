import { useState } from "react";
import ScoreboardCard from "./ScoreboardCard";

export default function ScoreboardRail({ games, onGameClick }) {
  const [idx, setIdx] = useState(0);
  if (!games?.length) return null;

  const game = games[idx];
  const prev = () => setIdx((i) => (i - 1 + games.length) % games.length);
  const next = () => setIdx((i) => (i + 1) % games.length);

  return (
    <div className="scoreboard-widget">
      <button
        type="button"
        className="scoreboard-nav scoreboard-nav-prev"
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        aria-label="Previous game"
      >
        ‹
      </button>
      <ScoreboardCard game={game} onClick={() => onGameClick?.(game)} />
      <button
        type="button"
        className="scoreboard-nav scoreboard-nav-next"
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        aria-label="Next game"
      >
        ›
      </button>
    </div>
  );
}

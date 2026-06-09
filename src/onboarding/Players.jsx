import { useState } from "react";
import { PLAYERS, TOP_PLAYERS, playerById, teamById } from "../data";
import { PlayerAvatar } from "../components/Badge";
import { Icon } from "../icons";

function PlayerRow({ players, selected, onToggle }) {
  if (players.length === 0) return <div className="player-empty">No players to show here.</div>;
  return (
    <div className="player-row">
      {players.map((p) => {
        const isSel = selected.has(p.id);
        return (
          <button
            key={p.id}
            className={"player-pick" + (isSel ? " selected" : "")}
            onClick={() => onToggle(p.id)}
          >
            <div style={{ position: "relative" }}>
              <PlayerAvatar player={p} />
              <span className="player-badge-add">+</span>
              <span className="player-badge-check">{Icon.check}</span>
            </div>
            <span className="player-pick-name">{p.short}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function Players({ teams, selected, onToggle }) {
  const [query, setQuery] = useState("");

  const onYourTeams = PLAYERS.filter((p) => teams.has(p.team));
  const topPlayers = TOP_PLAYERS.map(playerById).filter(Boolean);

  const q = query.trim().toLowerCase();
  const searchResults = q
    ? PLAYERS.filter(
        (p) => p.name.toLowerCase().includes(q) || teamById(p.team)?.full.toLowerCase().includes(q)
      )
    : null;

  return (
    <>
      <div className="ob-head">
        <h1>Follow players</h1>
        <p>Get alerts, highlights, and stats for the stars you want to track all season.</p>
        <span className="ob-count">
          {selected.size === 0 ? "Optional — pick your favourites" : `${selected.size} player${selected.size > 1 ? "s" : ""} followed`}
        </span>
      </div>

      <div className="player-search">
        {Icon.search}
        <input
          placeholder="Search players"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {searchResults ? (
        <div className="player-section">
          <div className="player-section-title">Results</div>
          <PlayerRow players={searchResults} selected={selected} onToggle={onToggle} />
        </div>
      ) : (
        <>
          {onYourTeams.length > 0 && (
            <div className="player-section">
              <div className="player-section-title">On your teams</div>
              <PlayerRow players={onYourTeams} selected={selected} onToggle={onToggle} />
            </div>
          )}
          <div className="player-section">
            <div className="player-section-title">Most followed players</div>
            <PlayerRow players={topPlayers} selected={selected} onToggle={onToggle} />
          </div>
          <div className="player-section">
            <div className="player-section-title">Around the league</div>
            <PlayerRow
              players={PLAYERS.filter((p) => !teams.has(p.team)).slice(0, 12)}
              selected={selected}
              onToggle={onToggle}
            />
          </div>
        </>
      )}
      <div className="bottom-space" />
    </>
  );
}

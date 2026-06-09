import { STANDINGS, teamById } from "../data";
import { TeamBadge } from "./Badge";

function teamRecord(teamId) {
  for (const div of ["West", "East"]) {
    const r = STANDINGS[div].find((row) => row.team === teamId);
    if (r) return `${r.w}-${r.l}-${r.t}`;
  }
  return "0-0-0";
}

function headerLines(game) {
  if (game.dateLine && game.timeLine) return { date: game.dateLine, time: game.timeLine };
  if (game.status === "LIVE") return { date: "LIVE", time: game.clock, live: true };
  if (game.status === "FINAL") {
    const parts = (game.date || "").split(",");
    return { date: (parts[0] || "FINAL").toUpperCase(), time: "FINAL" };
  }
  const raw = game.date || "";
  const [dayPart, timePart] = raw.split("·").map((s) => s.trim());
  return {
    date: dayPart ? dayPart.replace(",", "").toUpperCase() : "UPCOMING",
    time: timePart ? timePart.toUpperCase().replace(" ", "") : "",
  };
}

function scoreDisplay(game, side) {
  if (game.status === "UPCOMING") return "–";
  const val = side === "away" ? game.awayScore : game.homeScore;
  return val != null ? String(val) : "–";
}

function TeamLine({ teamId, game, side }) {
  const team = teamById(teamId);
  if (!team) return null;
  const final = game.status === "FINAL";
  const won =
    final &&
    (side === "away" ? game.awayScore > game.homeScore : game.homeScore > game.awayScore);
  const lost = final && !won && game.awayScore !== game.homeScore;

  return (
    <div className={"scoreboard-team" + (lost ? " dim" : "") + (won ? " winner" : "")}>
      <TeamBadge teamId={teamId} className="scoreboard-logo" />
      <div className="scoreboard-team-meta">
        <span className="scoreboard-abbr">{team.abbr}</span>
        <span className="scoreboard-record">{teamRecord(teamId)}</span>
      </div>
      <div className={"scoreboard-score-box" + (game.status === "LIVE" ? " live" : "")}>
        {scoreDisplay(game, side)}
      </div>
    </div>
  );
}

export default function ScoreboardCard({ game, onClick }) {
  const away = teamById(game.away);
  const home = teamById(game.home);
  const { date, time, live } = headerLines(game);
  if (!away || !home) return null;

  return (
    <div className="scoreboard-card" onClick={onClick} role={onClick ? "button" : undefined}>
      <div className="scoreboard-card-head">
        <span className={"scoreboard-date" + (live ? " live" : "")}>
          {live && <span className="pulse" />}
          {date}
        </span>
        <span className="scoreboard-time">{time}</span>
      </div>

      <div className="scoreboard-card-body">
        <div className="scoreboard-teams">
          <TeamLine teamId={game.home} game={game} side="home" />
          <TeamLine teamId={game.away} game={game} side="away" />
          <div className="scoreboard-actions">
            <span className="scoreboard-action">Tickets</span>
            <span className="scoreboard-action">GameTracker</span>
          </div>
        </div>

        <div className="scoreboard-sponsor">
          <span className="scoreboard-sponsor-label">Presented by</span>
          <span className="scoreboard-sponsor-brand">theScore Bet</span>
          <span className="scoreboard-sponsor-legal">iGaming Ontario · 19+</span>
          {game.broadcast && <span className="scoreboard-sponsor-net">{game.broadcast}</span>}
        </div>
      </div>
    </div>
  );
}

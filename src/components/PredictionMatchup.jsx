import { useState } from "react";
import { teamById } from "../data";
import { TeamBadge } from "./Badge";

export default function PredictionMatchup({ awayId, homeId, poll = [50, 50] }) {
  const away = teamById(awayId);
  const home = teamById(homeId);
  const [pcts, setPcts] = useState(poll);
  const [picked, setPicked] = useState(null);
  const [awayPct, homePct] = pcts;

  function pick(teamId, e) {
    e.stopPropagation();
    e.preventDefault();
    if (picked) return;
    const idx = teamId === awayId ? 0 : 1;
    const next = [...pcts];
    next[idx] += 7;
    const total = next.reduce((a, b) => a + b, 0);
    setPcts(next.map((v) => Math.round((v / total) * 100)));
    setPicked(teamId);
  }

  if (!away || !home) return null;

  function renderCard(teamId, pct, label) {
    const isPicked = picked === teamId;
    const isDim = picked && !isPicked;

    return (
      <button
        type="button"
        className={
          "prediction-card" +
          (isPicked ? " picked" : "") +
          (isDim ? " dim" : "") +
          (picked ? " voted" : "")
        }
        onClick={(e) => pick(teamId, e)}
        onPointerDown={(e) => e.stopPropagation()}
        aria-label={picked ? `${label}, ${pct}% of fans` : `Vote for ${label}`}
        aria-disabled={picked || undefined}
      >
        <div className="prediction-logo-wrap">
          <TeamBadge teamId={teamId} className="prediction-logo" />
        </div>
        <span className={"prediction-team-btn" + (picked ? " has-result" : "")}>
          {picked && (
            <span
              className={"prediction-team-fill" + (isPicked ? " picked-fill" : "")}
              style={{ width: pct + "%" }}
            />
          )}
          <span className="prediction-team-label">{picked ? `${pct}%` : label}</span>
        </span>
      </button>
    );
  }

  return (
    <div className={"prediction-matchup" + (picked ? " voted" : "")}>
      <h2 className="prediction-title">
        WHO&apos;S COMING
        <br />
        OUT ON TOP?
      </h2>

      <div className="prediction-cards">
        {renderCard(awayId, awayPct, away.name)}
        {renderCard(homeId, homePct, home.name)}
      </div>

      <p className="prediction-hint">
        {picked ? "Tap the background to continue" : "Vote to see results"}
      </p>
    </div>
  );
}

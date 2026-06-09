import { useState } from "react";
import { SCOREBOARD, STANDINGS, teamById } from "../data";
import { TeamBadge } from "../components/Badge";
import ScoreboardCard from "../components/ScoreboardCard";

function StandingsTable({ division, primaryTeam }) {
  return (
    <>
      <div className="standings-section-label">{division} Division</div>
      <div className="standings-table">
        <div className="standings-row header">
          <div />
          <div>Team</div>
          <div style={{ textAlign: "center" }}>W</div>
          <div style={{ textAlign: "center" }}>L</div>
          <div style={{ textAlign: "center" }}>T</div>
          <div style={{ textAlign: "center" }}>PTS</div>
        </div>
        {STANDINGS[division].map((row, i) => {
          const team = teamById(row.team);
          const mine = row.team === primaryTeam;
          return (
            <div className={"standings-row" + (mine ? " mine" : "")} key={row.team}>
              <div className="standings-rank">{i + 1}</div>
              <div className="standings-team-wrap">
                <TeamBadge teamId={row.team} />
                <span className="standings-team">{team.city}</span>
              </div>
              <div className="standings-num">{row.w}</div>
              <div className="standings-num">{row.l}</div>
              <div className="standings-num">{row.t}</div>
              <div className="standings-pts">{row.pts}</div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default function Schedule({ teams, primaryTeam }) {
  const [tab, setTab] = useState("upcoming");
  const followed = [...teams].map(teamById).filter(Boolean);

  const recordOf = (id) => {
    for (const div of ["West", "East"]) {
      const idx = STANDINGS[div].findIndex((r) => r.team === id);
      if (idx >= 0) {
        const r = STANDINGS[div][idx];
        return `${r.w}–${r.l} · ${idx + 1}${["st", "nd", "rd", "th", "th"][idx]} in ${div}`;
      }
    }
    return "";
  };

  return (
    <div id="schedule-screen" className="tab-screen active">
      <div className="schedule-header">
        <div className="schedule-tabs">
          <button className={"sched-tab" + (tab === "upcoming" ? " active" : "")} onClick={() => setTab("upcoming")}>
            Scores
          </button>
          <button className={"sched-tab" + (tab === "standings" ? " active" : "")} onClick={() => setTab("standings")}>
            Standings
          </button>
          <button className={"sched-tab" + (tab === "myteams" ? " active" : "")} onClick={() => setTab("myteams")}>
            My Teams
          </button>
        </div>
      </div>

      {tab === "upcoming" && (
        <div className="score-list">
          {SCOREBOARD.map((g) => (
            <div className="score-list-item" key={g.id}>
              <ScoreboardCard game={g} />
              <div className="slg-venue">{g.venue}</div>
            </div>
          ))}
          <div className="bottom-space" />
        </div>
      )}

      {tab === "standings" && (
        <div style={{ paddingBottom: 16 }}>
          <StandingsTable division="West" primaryTeam={primaryTeam} />
          <StandingsTable division="East" primaryTeam={primaryTeam} />
          <div className="bottom-space" />
        </div>
      )}

      {tab === "myteams" && (
        <div style={{ paddingTop: 4 }}>
          {followed.length === 0 && (
            <div className="player-empty" style={{ padding: 20 }}>
              You're not following any teams yet.
            </div>
          )}
          {followed.map((t) => (
            <div className={"team-summary-card" + (t.id === primaryTeam ? " primary" : "")} key={t.id}>
              <div className="tsc-top">
                <TeamBadge teamId={t.id} />
                <div>
                  <div className="tsc-name">{t.full}</div>
                  <div className="tsc-record">{recordOf(t.id)}</div>
                </div>
              </div>
              <div className="tsc-next">Next: home game this weekend · TSN</div>
              <div className="game-cta" style={{ margin: "12px 0 0" }}>
                Buy Tickets on Ticketmaster
              </div>
            </div>
          ))}
          <div className="bottom-space" />
        </div>
      )}
    </div>
  );
}

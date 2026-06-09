import { teamById, playerById } from "../data";
import { TeamBadge } from "../components/Badge";

export default function Profile({ teams, players, league, setLeague, goTab }) {
  const followedTeams = [...teams].map(teamById).filter(Boolean);
  const followedPlayers = [...players].map(playerById).filter(Boolean);

  return (
    <div id="profile-screen" className="tab-screen active">
      <div className="profile-header">
        <div className="profile-avatar">JT</div>
        <div>
          <div className="profile-name">Jake Thompson</div>
          <div className="profile-since">
            {followedTeams[0]?.name || "CFL"} fan · Member since 2021
          </div>
          <div className="profile-badges">
            <span className="badge-pill red">SHARP FAN</span>
            <span className="badge-pill gray">12 GAME STREAK</span>
          </div>
        </div>
      </div>

      <div className="profile-stats">
        <div className="profile-stat">
          <div className="profile-stat-num">847</div>
          <div className="profile-stat-label">Fan points</div>
        </div>
        <div className="profile-stat">
          <div className="profile-stat-num">71%</div>
          <div className="profile-stat-label">Pick accuracy</div>
        </div>
        <div className="profile-stat">
          <div className="profile-stat-num">#38</div>
          <div className="profile-stat-label">Leaderboard</div>
        </div>
      </div>

      <div className="following-section">
        <div className="following-title">Following · Teams</div>
        <div className="following-chips">
          {followedTeams.map((t) => (
            <div className="following-chip team" key={t.id}>
              <TeamBadge teamId={t.id} className="dot" />
              {t.name}
            </div>
          ))}
          <div className="following-chip" onClick={() => goTab("editTeams")} style={{ cursor: "pointer" }}>
            + Edit teams
          </div>
        </div>
      </div>

      <div className="following-section" style={{ paddingTop: 16 }}>
        <div className="following-title">Following · Players</div>
        <div className="following-chips">
          {followedPlayers.length === 0 && (
            <div className="following-chip">No players yet</div>
          )}
          {followedPlayers.map((p) => (
            <div className="following-chip" key={p.id}>
              {p.name}
            </div>
          ))}
        </div>
      </div>

      <div className="section-header">
        <span className="section-title">Notifications</span>
      </div>
      <div className="prefs-list">
        {[
          ["games", "Game alerts", "Scores, TDs, final score"],
          ["news", "Breaking news", "Trades, injuries, signings"],
          ["predictions", "Prediction reminders", "Before each game"],
          ["sponsor", "Sponsor offers", "Win bonuses, promotions"],
        ].map(([key, label, sub]) => (
          <div className="pref-row" key={key} onClick={() => setLeague(key, !league[key])} style={{ cursor: "pointer" }}>
            <div>
              <div className="pref-label">{label}</div>
              <div className="pref-sub">{sub}</div>
            </div>
            <div className={"toggle" + (league[key] ? "" : " off")} />
          </div>
        ))}
      </div>
      <div className="bottom-space" />
    </div>
  );
}

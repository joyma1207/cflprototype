import { teamById } from "../data";
import { TeamBadge } from "../components/Badge";
import { Icon } from "../icons";

function Row({ icon, label, sub, on, onToggle }) {
  return (
    <div className="notif-row" onClick={onToggle} style={{ cursor: "pointer" }}>
      {icon}
      <div className="notif-row-text">
        <div className="lbl">{label}</div>
        {sub && <div className="sub">{sub}</div>}
      </div>
      <div className={"toggle" + (on ? "" : " off")} />
    </div>
  );
}

export default function Notifications({ teams, league, setLeague, teamPrefs, setTeamPref }) {
  const followed = [...teams].map(teamById).filter(Boolean);

  const cflIcon = (
    <div className="notif-icon" style={{ background: "var(--cfl-red)" }}>CFL</div>
  );

  return (
    <>
      <div className="notif-hero">
        <div className="notif-ghost">ALERTS</div>
        <div className="notif-bell">{Icon.bell}</div>
        <h1>Stay in the loop</h1>
        <p>Never miss a moment. We'll only send the notifications you choose — turn off anything you don't want.</p>
      </div>

      <div className="notif-group">
        <div className="notif-group-title">League Alerts</div>
        <div className="notif-card">
          <Row
            icon={cflIcon}
            label="Breaking News"
            sub="Trades, signings, injuries & editors' picks"
            on={league.news}
            onToggle={() => setLeague("news", !league.news)}
          />
          <Row
            icon={cflIcon}
            label="Games & Stats"
            sub="Scores, final results & stat milestones"
            on={league.games}
            onToggle={() => setLeague("games", !league.games)}
          />
          <Row
            icon={cflIcon}
            label="Prediction Reminders"
            sub="Make your picks before each kickoff"
            on={league.predictions}
            onToggle={() => setLeague("predictions", !league.predictions)}
          />
          <Row
            icon={cflIcon}
            label="Sponsor Offers"
            sub="Win bonuses & member promotions"
            on={league.sponsor}
            onToggle={() => setLeague("sponsor", !league.sponsor)}
          />
        </div>
      </div>

      {followed.length > 0 && (
        <div className="notif-group">
          <div className="notif-group-title">Team Alerts</div>
          <div className="notif-card">
            {followed.map((t) => (
              <Row
                key={t.id}
                icon={<TeamBadge teamId={t.id} className="notif-icon" />}
                label={t.full}
                sub="Game start, scoring plays, final score & team news"
                on={teamPrefs[t.id] !== false}
                onToggle={() => setTeamPref(t.id, !(teamPrefs[t.id] !== false))}
              />
            ))}
          </div>
        </div>
      )}
      <div className="bottom-space" />
    </>
  );
}

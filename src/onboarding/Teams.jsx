import { TEAMS } from "../data";
import { TeamBadge } from "../components/Badge";
import { Icon } from "../icons";

const DIVISIONS = ["West", "East"];

export default function Teams({ selected, onToggle }) {
  return (
    <>
      <div className="ob-head">
        <h1>Follow your teams</h1>
        <p>
          Pick your favourite teams, and we'll tailor your stories, news, and your experience. This step is
          optional - you can always add teams later.
        </p>
      </div>

      {DIVISIONS.map((div) => (
        <div key={div}>
          <div className="division-label">{div} Division</div>
          <div className="team-grid">
            {TEAMS.filter((t) => t.division === div).map((team) => {
              const isSel = selected.has(team.id);
              return (
                <button
                  key={team.id}
                  className={"team-pick" + (isSel ? " selected" : "")}
                  onClick={() => onToggle(team.id)}
                >
                  <TeamBadge teamId={team.id} className="team-badge">
                    <span className="team-check">{Icon.check}</span>
                  </TeamBadge>
                  <span className="team-pick-name">{team.full}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <div className="bottom-space" />
    </>
  );
}

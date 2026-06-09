import { teamById, playerInitials } from "../data";

export const logoSrc = (teamId) => `/logos/${teamId}.png`;

// Team badge = logo clipped inside a white circle; children (e.g. check) sit outside the clip.
export function TeamBadge({ teamId, className = "mini-badge", style = {}, children }) {
  const team = teamById(teamId);
  if (!team) return null;
  const shell = children != null ? " team-badge-shell" : "";
  return (
    <div className={`${className}${shell}`.trim()} style={style}>
      <div className="team-logo-clip">
        <img src={logoSrc(teamId)} alt="" className="team-logo-img" draggable={false} />
      </div>
      {children}
    </div>
  );
}

// Player circle: initials + small team logo at bottom-right.
export function PlayerAvatar({ player, className = "player-avatar" }) {
  const team = teamById(player.team);
  return (
    <div className={className}>
      <span className="player-initials">{playerInitials(player.name)}</span>
      {team && <TeamBadge teamId={team.id} className="player-avatar-team" />}
    </div>
  );
}

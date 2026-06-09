import { TeamBadge, PlayerAvatar } from "../components/Badge";

function DualTeamAvatar({ away, home }) {
  return (
    <div className="story-dual-avatar">
      <TeamBadge teamId={away} className="story-dual-logo story-dual-away" />
      <TeamBadge teamId={home} className="story-dual-logo story-dual-home" />
    </div>
  );
}

function StoryAvatar({ story }) {
  if (story.kind === "live") {
    return (
      <div className="story-live-avatar">
        <TeamBadge teamId={story.live.away} className="story-live-logo story-live-away" />
        <TeamBadge teamId={story.live.home} className="story-live-logo story-live-home" />
        <span className="story-live-pill">LIVE</span>
      </div>
    );
  }
  if (story.avatar === "player" && story.player) {
    return <PlayerAvatar player={story.player} className="story-feed-avatar story-feed-player" />;
  }
  if (story.avatar === "predictions") {
    return (
      <div className="story-feed-avatar story-feed-predictions">
        <span>🎯</span>
      </div>
    );
  }
  if (story.avatar === "fantasy") {
    return (
      <div className="story-feed-avatar story-feed-fantasy">
        <span>🏆</span>
      </div>
    );
  }
  if (story.avatar === "team" || story.kind === "team") {
    const teamId = story.teams?.[0];
    if (teamId) return <TeamBadge teamId={teamId} className="story-avatar" />;
  }
  const [a, b] = story.teams || [];
  if (a && b && story.avatar === "dual") return <DualTeamAvatar away={a} home={b} />;
  if (a && b) return <DualTeamAvatar away={a} home={b} />;
  if (a) return <TeamBadge teamId={a} className="story-avatar" />;
  return (
    <div className="story-feed-avatar story-feed-cfl">
      <span>CFL</span>
    </div>
  );
}

export default function StoriesRow({ stories, seen, onOpenStory }) {
  return (
    <div className="stories-row">
      {stories.map((story, i) => {
        const isLive = story.kind === "live";
        const isSeen = seen.has(story.id);
        return (
          <button key={story.id} className="story-item" onClick={() => onOpenStory(i)}>
            <div
              className={
                "story-ring" +
                (isLive ? " live" : "") +
                (isSeen && !isLive ? " seen" : "")
              }
            >
              <StoryAvatar story={story} />
            </div>
            <span className="story-label">{story.label}</span>
          </button>
        );
      })}
    </div>
  );
}

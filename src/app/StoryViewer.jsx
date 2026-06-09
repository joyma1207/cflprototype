import { useEffect, useRef, useState } from "react";
import { teamById } from "../data";
import { TeamBadge, PlayerAvatar } from "../components/Badge";
import HighlightImageSlide from "../components/HighlightImageSlide";
import PlayByPlaySlide from "../components/PlayByPlaySlide";
import PredictionMatchup from "../components/PredictionMatchup";
import { Icon } from "../icons";

export default function StoryViewer({ stories, startIndex, onClose, onSeen }) {
  const [setIdx, setSetIdx] = useState(startIndex);
  const [slide, setSlide] = useState(0);
  const timer = useRef(null);

  const story = stories[setIdx];
  const slides = story?.slides || [];
  const content = slides[slide];
  const isMatchup = content?.type === "matchup";
  const isPlayByPlay = content?.type === "playbyplay";
  const isHighlightImage = content?.type === "highlightimage";
  const isPredictionsStory = story?.kind === "predictions";
  const showTicketCta = isPredictionsStory && isMatchup;
  const footerCtaLabel = showTicketCta
    ? "Buy Your Ticket Now"
    : isMatchup
      ? null
      : content?.footerCta || content?.cta || story?.ctaLabel || null;
  const showFooterCta = !!footerCtaLabel;
  const canAutoAdvance = !isMatchup;

  useEffect(() => {
    if (story?.id) onSeen?.(story.id);
  }, [story?.id, onSeen]);

  useEffect(() => {
    clearTimeout(timer.current);
    if (!canAutoAdvance) return;
    timer.current = setTimeout(() => nav(1), 4200);
    return () => clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setIdx, slide, canAutoAdvance]);

  function handleMatchupBgClick(e) {
    if (e.target.closest(".prediction-card, .story-ticket-footer, .story-ticket-btn")) return;
    const { left, width } = e.currentTarget.getBoundingClientRect();
    nav((e.clientX - left) / width < 0.35 ? -1 : 1);
  }

  function nav(dir) {
    clearTimeout(timer.current);
    const next = slide + dir;
    if (next >= slides.length) {
      if (setIdx < stories.length - 1) {
        setSetIdx(setIdx + 1);
        setSlide(0);
      } else onClose();
    } else if (next < 0) {
      if (setIdx > 0) {
        const prev = stories[setIdx - 1];
        setSetIdx(setIdx - 1);
        setSlide((prev.slides?.length || 1) - 1);
      } else onClose();
    } else {
      setSlide(next);
    }
  }

  if (!story || !content) return null;

  const matchupBg =
    isMatchup &&
    `linear-gradient(165deg, ${teamById(content.away)?.color || "#161616"} 0%, #0a0a0a 35%, ${teamById(content.home)?.color || "#006341"} 100%)`;

  const bg =
    story.kind === "live"
      ? `linear-gradient(160deg, ${teamById(story.live.away)?.color || "#24563B"} 0%, ${teamById(story.live.home)?.color || "#A6192E"} 45%, #0a0a0e 85%)`
      : isMatchup
        ? matchupBg
        : isPlayByPlay
          ? "linear-gradient(180deg, #eef0f4 0%, #e2e5ea 100%)"
          : isHighlightImage
            ? "#000"
            : "linear-gradient(160deg, #1a1a22 0%, #0a0a0e 75%)";

  const whoName = story.viewerTitle || story.label;

  const headerTeams =
    isMatchup && content.away && content.home ? (
      <div className="story-who-live">
        <TeamBadge teamId={content.away} className="story-who-avatar" />
        <TeamBadge teamId={content.home} className="story-who-avatar" />
      </div>
    ) : null;

  return (
    <div
      className={
        "story-viewer" +
        (isMatchup ? " story-viewer-matchup" : "") +
        (isPredictionsStory ? " story-viewer-predictions" : "") +
        (showFooterCta ? " story-viewer-cta" : "") +
        (isPlayByPlay ? " story-viewer-playbyplay" : "") +
        (isHighlightImage ? " story-viewer-highlight-image" : "")
      }
    >
      <div className="story-progress-bars">
        {slides.map((_, i) => (
          <div className="story-prog-bar" key={i}>
            <div
              className={
                "story-prog-fill" +
                (i < slide ? " done" : i === slide && canAutoAdvance ? " active" : i === slide ? " done" : "")
              }
              key={`${setIdx}-${slide}-${i}`}
            />
          </div>
        ))}
      </div>

      <div className="story-header-row">
        <div className="story-who">
          {story.kind === "live" ? (
            <div className="story-who-live">
              <TeamBadge teamId={story.live.away} className="story-who-avatar" />
              <TeamBadge teamId={story.live.home} className="story-who-avatar" />
            </div>
          ) : headerTeams ? (
            headerTeams
          ) : story.avatar === "player" && story.player ? (
            <PlayerAvatar player={story.player} className="story-who-avatar story-who-player" />
          ) : story.teams?.length >= 2 && story.avatar === "dual" ? (
            <div className="story-who-live">
              <TeamBadge teamId={story.teams[0]} className="story-who-avatar" />
              <TeamBadge teamId={story.teams[1]} className="story-who-avatar" />
            </div>
          ) : story.teams?.[0] ? (
            <TeamBadge teamId={story.teams[0]} className="story-who-avatar" />
          ) : story.kind === "predictions" ? (
            <div className="story-who-avatar story-who-cfl">CFL</div>
          ) : story.kind === "fantasy" ? (
            <div className="story-who-avatar story-who-fantasy">🏆</div>
          ) : (
            <div className="story-who-avatar story-who-cfl">CFL</div>
          )}
          <div>
            <div className="story-who-name">{whoName}</div>
            {!isMatchup && (
              <div className="story-who-time">
                {story.kind === "live" ? "Live now" : "Just now"}
              </div>
            )}
          </div>
        </div>
        <div className="story-close" onClick={onClose}>
          {Icon.close}
        </div>
      </div>

      <div
        className={"story-bg" + (isMatchup ? " story-bg-matchup-wrap" : "")}
        style={{ background: bg }}
        onClick={isMatchup ? handleMatchupBgClick : undefined}
      >
        {isMatchup && <div className="story-sparkle" aria-hidden="true" />}
        {!isMatchup && (
          <>
            <div className="story-tap-left" onClick={() => nav(-1)} />
            <div className="story-tap-right" onClick={() => nav(1)} />
          </>
        )}
        <div
          className={
            "story-bg-content" +
            (isMatchup ? " story-bg-matchup" : "") +
            (isPlayByPlay ? " story-bg-playbyplay" : "") +
            (isHighlightImage ? " story-bg-highlight-image" : "")
          }
        >
          {isMatchup ? (
            <PredictionMatchup
              key={`${content.away}-${content.home}`}
              awayId={content.away}
              homeId={content.home}
              poll={content.poll}
            />
          ) : isHighlightImage ? (
            <HighlightImageSlide src={content.image} alt={content.alt} />
          ) : isPlayByPlay ? (
            <PlayByPlaySlide
              title={content.title}
              situation={content.situation}
              clock={content.clock}
              down={content.down}
              detail={content.detail}
              timestamp={content.timestamp}
            />
          ) : (
            <>
              <div className="story-emoji">{content.emoji}</div>
              <div className="story-big-text">{content.title}</div>
              <div className="story-body-text">{content.body}</div>
            </>
          )}
        </div>
      </div>

      {showFooterCta && (
        <div className="story-ticket-footer" onClick={(e) => e.stopPropagation()}>
          <button type="button" className="story-ticket-btn">
            {footerCtaLabel}
          </button>
        </div>
      )}
    </div>
  );
}

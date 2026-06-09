import { useState } from "react";
import { SCOREBOARD, teamById } from "../data";
import { TeamBadge } from "../components/Badge";
import CorporatePartners from "../components/CorporatePartners";
import ScoreboardRail from "../components/ScoreboardRail";
import StoriesRow from "./StoriesRow";

const FEED_TABS = ["Latest", "Following", "Catch Up", "Standings"];

export default function Home({ stories, primaryTeam, seen, onOpenStory, goTab }) {
  const [feedTab, setFeedTab] = useState("Latest");
  const live = SCOREBOARD.find((g) => g.status === "LIVE");
  const pt = teamById(primaryTeam);

  return (
    <div id="home-screen" className="tab-screen active">
      <div className="feed-tabs">
        {FEED_TABS.map((t) => (
          <button
            key={t}
            className={"feed-tab" + (feedTab === t ? " active" : "")}
            onClick={() => (t === "Standings" ? goTab("schedule") : setFeedTab(t))}
          >
            {t}
          </button>
        ))}
      </div>

      <StoriesRow stories={stories} seen={seen} onOpenStory={onOpenStory} />

      {/* Scoreboard rail */}
      <div className="section-header" style={{ paddingBottom: 6 }}>
        <span className="section-title">Scoreboard</span>
        <span className="section-link" onClick={() => goTab("schedule")}>
          Full schedule
        </span>
      </div>
      <ScoreboardRail games={SCOREBOARD} onGameClick={() => goTab("schedule")} />

      {/* Live banner for followed/primary game */}
      {live && (
        <div className="live-banner" onClick={() => goTab("moments")}>
          <div className="live-top">
            <div className="live-dot">
              <span className="pulse" /> Live now
            </div>
            <div className="live-quarter">{live.clock}</div>
          </div>
          <div className="live-scores">
            <div className="live-team">
              <TeamBadge teamId={live.away} />
              <div className="live-team-name">{teamById(live.away).name}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="live-score-num">{live.awayScore}</div>
              <div className="live-score-sep">–</div>
              <div className="live-score-num">{live.homeScore}</div>
            </div>
            <div className="live-team">
              <TeamBadge teamId={live.home} />
              <div className="live-team-name">{teamById(live.home).name}</div>
            </div>
          </div>
          <div className="live-bottom">
            <div className="live-pill primary">Watch Highlights</div>
            <div className="live-pill">Play-by-play</div>
            <div className="live-pill">Stats</div>
          </div>
        </div>
      )}

      {/* Sponsor strip */}
      <div className="sponsor-strip">
        <span className="sponsor-badge">Presented by</span>
        <div className="sponsor-divider" />
        <span className="sponsor-text">Replay of the drive — 3rd & 2 conversion keeps it alive</span>
        <span className="sponsor-logo">RBC</span>
      </div>

      {/* News */}
      <div className="section-header">
        <span className="section-title">{feedTab === "Following" ? "From your teams" : "Latest News"}</span>
        <span className="section-link">See all</span>
      </div>
      <div className="news-card">
        <div className="news-card-img">🏈</div>
        <div className="news-card-body">
          <div className="news-tag">Your team · {pt?.abbr || "CFL"}</div>
          <div className="news-title">
            {pt ? `${pt.name} surge in the standings after a statement win` : "Around the CFL: Week 1 storylines to watch"}
          </div>
          <div className="news-meta">2 min ago · TSN</div>
        </div>
      </div>
      <div className="news-card">
        <div className="news-card-img">📊</div>
        <div className="news-card-body">
          <div className="news-tag">West Division</div>
          <div className="news-title">Stampeders clinch a playoff spot with a commanding win over the Elks</div>
          <div className="news-meta">18 min ago · CFL.ca</div>
        </div>
      </div>
      <div className="news-card">
        <div className="news-card-img">🎙️</div>
        <div className="news-card-body">
          <div className="news-tag">Interview</div>
          <div className="news-title">"We knew we had to run the ball more in the second half"</div>
          <div className="news-meta">35 min ago · CFL.ca</div>
        </div>
      </div>

      {/* Pre-game CTA */}
      <div className="engage-card" onClick={() => goTab("schedule")} style={{ cursor: "pointer" }}>
        <div className="engage-label">Next game · {pt?.abbr || "SSK"}</div>
        <div className="engage-question">{pt ? `${pt.name} are home next — will you be there?` : "Your next game — will you be there?"}</div>
        <div className="dual-cta">
          <div className="fill">Buy Tickets</div>
          <div className="ghost">Set Reminder</div>
        </div>
      </div>

      <CorporatePartners />

      <div className="bottom-space" />
    </div>
  );
}

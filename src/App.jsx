import { useMemo, useState } from "react";
import { buildStoryFeed } from "./data";
import { StatusBar, CflShield, Icon } from "./icons";

import Welcome from "./onboarding/Welcome";
import Teams from "./onboarding/Teams";
import Players from "./onboarding/Players";
import Notifications from "./onboarding/Notifications";
import AllSet from "./onboarding/AllSet";

import Home from "./app/Home";
import Moments from "./app/Moments";
import Schedule from "./app/Schedule";
import Shop from "./app/Shop";
import Profile from "./app/Profile";
import StoryViewer from "./app/StoryViewer";

// onboarding steps: 0 welcome, 1 teams, 2 players, 3 notifications, 4 all set
const STEP_TITLES = { 1: "Step 1 of 3", 2: "Step 2 of 3", 3: "Step 3 of 3" };

export default function App() {
  const [phase, setPhase] = useState("onboarding");
  const [leaving, setLeaving] = useState(false);
  const [step, setStep] = useState(0);

  const [teams, setTeams] = useState(() => new Set());
  const [players, setPlayers] = useState(() => new Set());
  const [league, setLeagueState] = useState({
    news: true,
    games: true,
    predictions: true,
    sponsor: false,
  });
  const [teamPrefs, setTeamPrefs] = useState({});

  const [tab, setTab] = useState("home");
  const [story, setStory] = useState({ open: false, index: 0 });
  const [seen, setSeen] = useState(() => new Set());

  const setLeague = (k, v) => setLeagueState((p) => ({ ...p, [k]: v }));
  const setTeamPref = (id, v) => setTeamPrefs((p) => ({ ...p, [id]: v }));

  const toggleTeam = (id) =>
    setTeams((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  const togglePlayer = (id) =>
    setPlayers((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const primaryTeam = [...teams][0] || "ssk";

  const storyFeed = useMemo(() => buildStoryFeed(teams, players), [teams, players]);

  const alertCount = useMemo(() => {
    let c = Object.values(league).filter(Boolean).length;
    c += [...teams].filter((id) => teamPrefs[id] !== false).length;
    return c;
  }, [league, teams, teamPrefs]);

  function finishOnboarding() {
    setLeaving(true);
    setTimeout(() => setPhase("app"), 430);
  }

  function goBack() {
    if (step > 1) setStep(step - 1);
    else setStep(0);
  }

  function openStory(index) {
    setStory({ open: true, index });
  }
  function markSeen(id) {
    setSeen((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
  }

  function goTab(name) {
    if (name === "editTeams") {
      // jump back into the team picker from Profile
      setPhase("onboarding");
      setStep(1);
      setLeaving(false);
      return;
    }
    setTab(name);
  }

  // ─────────────────────────────── ONBOARDING ───────────────────────────────
  const renderOnboarding = () => {
    const showChrome = step >= 1 && step <= 3;
    return (
      <div className={"ob" + (leaving ? " leaving" : "")}>
        <StatusBar />

        {showChrome && (
          <>
            <div className="ob-top">
              <button className="ob-back" onClick={goBack}>
                {Icon.back}
              </button>
              <span className="ob-title">{STEP_TITLES[step]}</span>
              <span className="ob-top-spacer" aria-hidden="true" />
            </div>
            <div className="ob-progress">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={"ob-progress-seg" + (s < step ? " done" : s === step ? " active" : "")}
                >
                  <span className="fill" />
                </div>
              ))}
            </div>
          </>
        )}

        <div className="ob-body">
          {step === 0 && <Welcome onStart={() => setStep(1)} />}
          {step === 1 && <Teams selected={teams} onToggle={toggleTeam} />}
          {step === 2 && <Players teams={teams} selected={players} onToggle={togglePlayer} />}
          {step === 3 && (
            <Notifications
              teams={teams}
              league={league}
              setLeague={setLeague}
              teamPrefs={teamPrefs}
              setTeamPref={setTeamPref}
            />
          )}
          {step === 4 && (
            <AllSet
              teamCount={teams.size}
              playerCount={players.size}
              alertCount={alertCount}
              onEnter={finishOnboarding}
            />
          )}
        </div>

        {step === 1 && (
          <div className="ob-footer">
            <button className="ob-cta" onClick={() => setStep(2)}>
              {teams.size === 0 ? "Skip for now" : "Continue"}
            </button>
          </div>
        )}
        {step === 2 && (
          <div className="ob-footer">
            <button className="ob-cta" onClick={() => setStep(3)}>
              Continue
            </button>
          </div>
        )}
        {step === 3 && (
          <div className="ob-footer">
            <button className="ob-cta dark" onClick={() => setStep(4)}>
              Enable Notifications
            </button>
            <button
              className="ob-secondary"
              onClick={() => {
                setLeagueState({ news: false, games: false, predictions: false, sponsor: false });
                setTeamPrefs(Object.fromEntries([...teams].map((id) => [id, false])));
                setStep(4);
              }}
            >
              Not now
            </button>
          </div>
        )}
      </div>
    );
  };

  // ─────────────────────────────── APP ───────────────────────────────
  const renderApp = () => (
    <>
      <StatusBar />
      <div className="app-header">
        <span className="app-logo">
          <CflShield size={26} /> CFL
        </span>
        <div className="header-icons">
          {Icon.bell}
          <div className="header-avatar">JT</div>
        </div>
      </div>

      <div className={"screen-content" + (tab === "moments" ? " screen-content-moments" : "")} key={tab}>
        {tab === "home" && (
          <Home
            stories={storyFeed}
            primaryTeam={primaryTeam}
            seen={seen}
            onOpenStory={openStory}
            goTab={goTab}
          />
        )}
        {tab === "moments" && <Moments />}
        {tab === "schedule" && <Schedule teams={teams} primaryTeam={primaryTeam} />}
        {tab === "shop" && <Shop primaryTeam={primaryTeam} />}
        {tab === "profile" && (
          <Profile teams={teams} players={players} league={league} setLeague={setLeague} goTab={goTab} />
        )}
      </div>

      <div className="bottom-tabs">
        {[
          ["home", "Home", Icon.home],
          ["moments", "Moments", Icon.moments],
          ["schedule", "Schedule", Icon.schedule],
          ["shop", "Shop", Icon.shop],
          ["profile", "Profile", Icon.profile],
        ].map(([id, label, icon]) => (
          <button key={id} className={"tab-btn" + (tab === id ? " active" : "")} onClick={() => setTab(id)}>
            {icon}
            {label}
          </button>
        ))}
      </div>

      {story.open && (
        <StoryViewer
          stories={storyFeed}
          startIndex={story.index}
          onClose={() => setStory({ open: false, index: 0 })}
          onSeen={markSeen}
        />
      )}
    </>
  );

  return (
    <div className="stage">
      <div className="device-wrap">
        <div className="device">
          <div className="notch" />
          {phase === "onboarding" ? renderOnboarding() : renderApp()}
        </div>
      </div>
    </div>
  );
}

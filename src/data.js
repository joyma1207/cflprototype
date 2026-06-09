// CFL league data for the prototype.
// Logos are rendered as colored badges (abbr + team color) — no external assets needed.

export const TEAMS = [
  // West Division
  { id: "bc", abbr: "BC", name: "Lions", city: "BC", full: "BC Lions", division: "West", color: "#F35B22", color2: "#231F20" },
  { id: "cgy", abbr: "CGY", name: "Stampeders", city: "Calgary", full: "Calgary Stampeders", division: "West", color: "#C8102E", color2: "#000000" },
  { id: "edm", abbr: "EDM", name: "Elks", city: "Edmonton", full: "Edmonton Elks", division: "West", color: "#24563B", color2: "#FFB81C" },
  { id: "ssk", abbr: "SSK", name: "Roughriders", city: "Saskatchewan", full: "Saskatchewan Roughriders", division: "West", color: "#006341", color2: "#FFFFFF" },
  { id: "wpg", abbr: "WPG", name: "Blue Bombers", city: "Winnipeg", full: "Winnipeg Blue Bombers", division: "West", color: "#003E7E", color2: "#FFB81C" },
  // East Division
  { id: "ham", abbr: "HAM", name: "Tiger-Cats", city: "Hamilton", full: "Hamilton Tiger-Cats", division: "East", color: "#161616", color2: "#FFB81C" },
  { id: "mtl", abbr: "MTL", name: "Alouettes", city: "Montreal", full: "Montreal Alouettes", division: "East", color: "#006BA6", color2: "#C8102E" },
  { id: "ott", abbr: "OTT", name: "Redblacks", city: "Ottawa", full: "Ottawa Redblacks", division: "East", color: "#A6192E", color2: "#000000" },
  { id: "tor", abbr: "TOR", name: "Argonauts", city: "Toronto", full: "Toronto Argonauts", division: "East", color: "#002B5C", color2: "#6CACE4" },
];

export const teamById = (id) => TEAMS.find((t) => t.id === id);

export const PLAYERS = [
  { id: "harris", name: "Trevor Harris", short: "T. Harris", pos: "QB", team: "ssk" },
  { id: "ouellette", name: "A.J. Ouellette", short: "A. Ouellette", pos: "RB", team: "ssk" },
  { id: "emilus", name: "Samuel Emilus", short: "S. Emilus", pos: "WR", team: "ssk" },
  { id: "collaros", name: "Zach Collaros", short: "Z. Collaros", pos: "QB", team: "wpg" },
  { id: "oliveira", name: "Brady Oliveira", short: "B. Oliveira", pos: "RB", team: "wpg" },
  { id: "schoen", name: "Dalton Schoen", short: "D. Schoen", pos: "WR", team: "wpg" },
  { id: "kelly", name: "Chad Kelly", short: "C. Kelly", pos: "QB", team: "tor" },
  { id: "coxie", name: "Damonte Coxie", short: "D. Coxie", pos: "WR", team: "tor" },
  { id: "grant", name: "Janarion Grant", short: "J. Grant", pos: "WR", team: "tor" },
  { id: "rourke", name: "Nathan Rourke", short: "N. Rourke", pos: "QB", team: "bc" },
  { id: "hollins", name: "Alexander Hollins", short: "A. Hollins", pos: "WR", team: "bc" },
  { id: "alexander", name: "Davis Alexander", short: "D. Alexander", pos: "QB", team: "mtl" },
  { id: "philpot", name: "Tyson Philpot", short: "T. Philpot", pos: "WR", team: "mtl" },
  { id: "maier", name: "Jake Maier", short: "J. Maier", pos: "QB", team: "cgy" },
  { id: "begelton", name: "Reggie Begelton", short: "R. Begelton", pos: "WR", team: "cgy" },
  { id: "blm", name: "Bo Levi Mitchell", short: "B. Mitchell", pos: "QB", team: "ham" },
  { id: "white", name: "Tim White", short: "T. White", pos: "WR", team: "ham" },
  { id: "brown", name: "Dru Brown", short: "D. Brown", pos: "QB", team: "ott" },
  { id: "hardy", name: "Justin Hardy", short: "J. Hardy", pos: "WR", team: "ott" },
  { id: "ford", name: "Tre Ford", short: "T. Ford", pos: "QB", team: "edm" },
  { id: "gittens", name: "Kurleigh Gittens Jr.", short: "K. Gittens Jr.", pos: "WR", team: "edm" },
];

export const playersByTeam = (teamId) => PLAYERS.filter((p) => p.team === teamId);
export const playerById = (id) => PLAYERS.find((p) => p.id === id);

// League-wide "Most Followed Players" (order matters for the carousel)
export const TOP_PLAYERS = ["rourke", "collaros", "kelly", "harris", "oliveira", "blm", "maier", "alexander"];

export const playerInitials = (name) => {
  const parts = name.replace(/Jr\.?/i, "").trim().split(" ");
  const first = parts[0]?.[0] || "";
  const last = parts[parts.length - 1]?.[0] || "";
  return (first + last).toUpperCase();
};

// Scoreboard — CFL schedule card reference layout.
export const SCOREBOARD = [
  { id: "g1", status: "LIVE", clock: "3rd · 6:42", home: "ssk", away: "wpg", homeScore: 17, awayScore: 14, venue: "Mosaic Stadium · Regina, SK", broadcast: "TSN" },
  { id: "g2", status: "FINAL", dateLine: "SAT JUN 6", timeLine: "FINAL", home: "cgy", away: "edm", homeScore: 21, awayScore: 10, venue: "McMahon Stadium · Calgary, AB", broadcast: "TSN" },
  { id: "g3", status: "FINAL", dateLine: "SAT JUN 6", timeLine: "FINAL", home: "tor", away: "ott", homeScore: 30, awayScore: 24, venue: "BMO Field · Toronto, ON", broadcast: "TSN" },
  { id: "g4", status: "UPCOMING", dateLine: "THU JUN 4", timeLine: "7:30PM EDT", home: "mtl", away: "ham", homeScore: null, awayScore: null, venue: "Percival Molson Stadium · Montreal, QC", broadcast: "TSN" },
  { id: "g5", status: "UPCOMING", dateLine: "FRI JUN 12", timeLine: "9:00PM EDT", home: "bc", away: "ssk", homeScore: null, awayScore: null, venue: "BC Place · Vancouver, BC", broadcast: "TSN" },
];

// Standings
export const STANDINGS = {
  West: [
    { team: "wpg", w: 10, l: 3, t: 0, pts: 20 },
    { team: "bc", w: 8, l: 5, t: 0, pts: 16 },
    { team: "cgy", w: 7, l: 6, t: 0, pts: 14 },
    { team: "ssk", w: 7, l: 6, t: 0, pts: 14 },
    { team: "edm", w: 4, l: 9, t: 0, pts: 8 },
  ],
  East: [
    { team: "tor", w: 9, l: 4, t: 0, pts: 18 },
    { team: "mtl", w: 8, l: 5, t: 0, pts: 16 },
    { team: "ham", w: 5, l: 8, t: 0, pts: 10 },
    { team: "ott", w: 3, l: 10, t: 0, pts: 6 },
  ],
};

// Story content per team (3 slides each generated in the viewer)
export const STORY_CONTENT = {
  ssk: [
    { emoji: "🏈", title: "RIDERS LEAD AT THE HALF", body: "Saskatchewan up 17–14 on Winnipeg. Harris 18/24 for 224 yards.", cta: "Watch highlights" },
    { emoji: "📋", title: "INJURY REPORT", body: "Emilus listed as FULL. Ouellette questionable with an ankle.", cta: "Full report" },
    { emoji: "🎟️", title: "NEXT HOME GAME", body: "Riders host BC on Jun 12. Limited tickets remaining.", cta: "Buy tickets" },
  ],
  wpg: [
    { emoji: "💪", title: "BOMBERS DEPTH CHART", body: "Oliveira starts at RB. Schoen leads the West in receiving yards.", cta: "Depth chart" },
    { emoji: "📊", title: "COLLAROS WATCH", body: "Zach Collaros nears 3,000 passing yards on the season.", cta: "Stat centre" },
    { emoji: "🎟️", title: "SEASON TICKETS", body: "2026 memberships now on sale at IG Field.", cta: "Learn more" },
  ],
  cgy: [
    { emoji: "🏆", title: "STAMPS CLINCH PLAYOFF SPOT", body: "Calgary secures a West berth with a 21–10 win over Edmonton.", cta: "Watch recap" },
    { emoji: "🎙️", title: "MAIER POST-GAME", body: "“We executed when it mattered.” Jake Maier on the win.", cta: "Watch interview" },
    { emoji: "📅", title: "SCHEDULE DROP", body: "Calgary's remaining home slate announced.", cta: "See schedule" },
  ],
  tor: [
    { emoji: "⚡", title: "ARGOS TOP REDBLACKS 30–24", body: "Chad Kelly throws for 3 TDs in a Toronto win.", cta: "Highlights" },
    { emoji: "📋", title: "INJURY REPORT", body: "Coxie FULL. Grant questionable with a hamstring.", cta: "Full report" },
    { emoji: "🎟️", title: "DOUBLE BLUE NIGHT", body: "Fan appreciation game next Saturday at BMO Field.", cta: "Buy tickets" },
  ],
  ham: [
    { emoji: "🐯", title: "TIGER-CATS ALL-STAR NOD", body: "Tim White earns an East All-Star selection.", cta: "All-Stars" },
    { emoji: "🎙️", title: "BO LEVI SPEAKS", body: "Mitchell on the second-half push for the playoffs.", cta: "Watch" },
    { emoji: "🎟️", title: "TICATS TICKETS", body: "Grab seats for the next home game at Hamilton Stadium.", cta: "Buy tickets" },
  ],
  mtl: [
    { emoji: "🦅", title: "ALS SIGN EXTENSION", body: "Davis Alexander locked up through 2027.", cta: "Full story" },
    { emoji: "📊", title: "PHILPOT ON FIRE", body: "Tyson Philpot leads the East in receptions.", cta: "Stat centre" },
    { emoji: "🎟️", title: "MONTREAL HOSTS HAMILTON", body: "Sunday at Percival Molson Stadium.", cta: "Buy tickets" },
  ],
  edm: [
    { emoji: "🦌", title: "ELKS NAME INTERIM OC", body: "Edmonton shakes up the offence ahead of Week 14.", cta: "Read more" },
    { emoji: "📋", title: "FORD UPDATE", body: "Tre Ford returns to full practice this week.", cta: "Injury report" },
    { emoji: "🎟️", title: "COMMONWEALTH NIGHT", body: "Next home game tickets on sale now.", cta: "Buy tickets" },
  ],
  bc: [
    { emoji: "🦁", title: "ROURKE'S RETURN", body: "Nathan Rourke throws 4 TDs in a statement win.", cta: "Highlights" },
    { emoji: "📊", title: "LEAGUE LEADERS", body: "BC's offence ranks #1 in yards per game.", cta: "Stat centre" },
    { emoji: "🎟️", title: "BC PLACE HOSTS SSK", body: "Friday night football in Vancouver.", cta: "Buy tickets" },
  ],
  ott: [
    { emoji: "🔴", title: "REDBLACKS SCHEDULE", body: "Ottawa announces eight home games at TD Place.", cta: "See schedule" },
    { emoji: "🎙️", title: "DRU BROWN", body: "Brown on bouncing back after a tough road loss.", cta: "Watch" },
    { emoji: "🎟️", title: "TD PLACE TICKETS", body: "Group packages now available.", cta: "Buy tickets" },
  ],
};

// MTL play-by-play highlight slides (HAM @ MTL).
export const MTL_PLAY_HIGHLIGHTS = [
  {
    type: "highlightimage",
    image: "/highlights/mtl-philpot-catch.png",
    alt: "Tyson Philpot one-handed catch — Catch of the Year in Week 1",
  },
  {
    type: "highlightimage",
    image: "/highlights/mtl-robert-kennedy.png",
    alt: "Robert Kennedy changed the game in Week 1",
  },
  {
    type: "playbyplay",
    title: "FIELD GOAL — GOOD",
    situation: "1ST & 9 at HAM 9",
    clock: "00:00",
    detail:
      "#19 J. Maltos field goal attempt from 17 Yds is GOOD. Hold: #36 J. Zema, Long Snap: #50 L. Bourassa",
    timestamp: "00:00",
  },
  {
    type: "playbyplay",
    title: "FIELD GOAL — GOOD",
    situation: "3RD & 8 at HAM 21",
    clock: "00:00",
    detail:
      "#19 J. Maltos field goal attempt from 29 Yds is GOOD. Hold: #36 J. Zema, Long Snap: #50 L. Bourassa",
    timestamp: "00:00",
  },
  {
    type: "playbyplay",
    title: "CONVERT — GOOD",
    detail:
      "#19 J. Maltos kick attempt is good. Hold: #36 J. Zema, Long Snap: #50 L. Bourassa",
    timestamp: "11:59",
  },
  {
    type: "playbyplay",
    title: "TOUCHDOWN",
    situation: "2ND & 3 at HAM 6",
    clock: "12:09",
    down: "1ST DOWN",
    detail:
      "Shotgun formation. #10 D. Alexander pass complete short left to #6 T. Philpot. Caught at the HAM-08 for a 6-yard gain to the HAM00 for a TOUCHDOWN.",
    timestamp: "12:16",
  },
];

// Curated home feed stories (row labels + viewer slides).
const FEED_SLIDES = {
  live: [
    { emoji: "🔴", title: "LIVE — EDM VS OTT", body: "Elks and Redblacks in a tight battle. Tap for live scoring and drive updates.", cta: "Watch live" },
    { emoji: "📊", title: "DRIVE UPDATE", body: "Edmonton in the red zone. Third and goal from the 4-yard line.", cta: "Play-by-play" },
    { emoji: "🎯", title: "RED ZONE", body: "Elks set up at the Ottawa 4. All three timeouts remain for Edmonton.", cta: "Watch live" },
  ],
  highlights: [
    { emoji: "🎬", title: "WEEK 1 HIGHLIGHTS", body: "Every big play from your teams — touchdowns, picks, and game-winners.", cta: "Watch reel" },
    { emoji: "⚡", title: "TOP CATCH", body: "The play everyone is talking about from opening weekend.", cta: "Replay" },
    { emoji: "🔥", title: "MUST-SEE MOMENTS", body: "60 seconds of the best action from Week 1.", cta: "See more" },
  ],
  recap: [
    { emoji: "📰", title: "WEEK 1 RECAP", body: "How your teams finished opening weekend — scores, standouts, and what's next.", cta: "Read recap" },
    { emoji: "🎙️", title: "COACH SOUND BITES", body: "Post-game quotes from both sidelines.", cta: "Listen" },
    { emoji: "📅", title: "LOOKING AHEAD", body: "Week 2 matchups and storylines for the teams you follow.", cta: "Preview" },
  ],
  player: [
    { emoji: "⭐", title: "PLAYER SPOTLIGHT", body: "Every touch, target, and tackle from their latest outing.", cta: "Watch plays" },
    { emoji: "📊", title: "STAT LINE", body: "Full box score breakdown and season trends.", cta: "Stat centre" },
    { emoji: "🎬", title: "BEST PLAYS", body: "Highlights package — ranked by fan votes.", cta: "See top 5" },
  ],
  predictions: [
    { emoji: "🎯", title: "WEEK 2 PREDICTIONS", body: "Who wins this week? Make your picks and earn fan points before kickoff.", cta: "Make picks" },
    { emoji: "📈", title: "PICK ACCURACY", body: "See how you stack up against other fans in your league.", cta: "Leaderboard" },
    { emoji: "🏆", title: "LOCK OF THE WEEK", body: "Our editors' strongest Week 2 call — agree or disagree?", cta: "Vote now" },
  ],
  week2Matchups: [
    { type: "matchup", away: "ham", home: "wpg", poll: [43, 57] },
    { type: "matchup", away: "tor", home: "mtl", poll: [58, 42] },
    { type: "matchup", away: "bc", home: "ssk", poll: [51, 49] },
  ],
  inside: [
    { emoji: "🎥", title: "INSIDE ACCESS", body: "Locker room, practice field, and game-day mic'd up moments.", cta: "Watch" },
    { emoji: "👥", title: "BEHIND THE SCENES", body: "What your teams are working on ahead of the next game.", cta: "See more" },
    { emoji: "🎙️", title: "EXCLUSIVE CLIP", body: "Never-before-seen footage from inside the organization.", cta: "Play" },
  ],
  fantasy: [
    {
      emoji: "🏈",
      title: "CFL FANTASY",
      body: "Set your Week 2 lineup before kickoff. Lock in your starters and bench.",
      cta: "Play Now",
    },
    {
      emoji: "📈",
      title: "WEEK 1 STANDINGS",
      body: "See how your squad stacked up — top scorers, busts, and waiver targets.",
      cta: "View league",
    },
    {
      emoji: "⭐",
      title: "START / SIT",
      body: "Expert picks for every position heading into Week 2.",
      cta: "Read more",
    },
  ],
};

const CURATED_TEAM_IDS = new Set(["mtl", "cgy", "edm", "ott"]);

function teamSlides(teamId, fallback) {
  return STORY_CONTENT[teamId]?.length ? STORY_CONTENT[teamId] : fallback;
}

export function buildStoryFeed(followedTeamIds, followedPlayerIds) {
  const alexander =
    playerById("alexander") ||
    [...followedPlayerIds].map(playerById).find((p) => p?.team === "mtl") ||
    playerById("harris");

  const followed = [...followedTeamIds];
  const [r1, r2] = FEED_SLIDES.recap;

  const stories = [
    {
      id: "live-edm-ott",
      label: "EDM vs OTT",
      kind: "live",
      live: { away: "edm", home: "ott" },
      slides: FEED_SLIDES.live,
      viewerTitle: "EDM vs OTT",
    },
    {
      id: "hl-mtl",
      label: "MTL Highlights",
      kind: "highlights",
      teams: ["mtl"],
      avatar: "team",
      slides: MTL_PLAY_HIGHLIGHTS,
      viewerTitle: "MTL Highlights",
      ctaLabel: "Watch Game Here",
    },
    {
      id: "hl-cgy",
      label: "CGY Highlights",
      kind: "highlights",
      teams: ["cgy"],
      avatar: "team",
      slides: [...FEED_SLIDES.highlights.slice(1, 3), r2],
      viewerTitle: "CGY Highlights",
    },
    {
      id: "player-alexander",
      label: "D. Alexander Plays",
      kind: "player",
      teams: ["mtl"],
      player: alexander,
      avatar: "player",
      slides: FEED_SLIDES.player.map((s) =>
        s.title === "PLAYER SPOTLIGHT"
          ? { ...s, title: "D. ALEXANDER — SPOTLIGHT" }
          : s
      ),
      viewerTitle: "D. Alexander Plays",
    },
    {
      id: "w2-pred",
      label: "Week 2 Predictions",
      kind: "predictions",
      avatar: "predictions",
      slides: FEED_SLIDES.week2Matchups,
      viewerTitle: "Week 2 Predictions",
    },
    {
      id: "inside-mtl",
      label: "Inside MTL",
      kind: "inside",
      teams: ["mtl"],
      avatar: "team",
      slides: [...FEED_SLIDES.inside, r1],
      viewerTitle: "Inside MTL",
    },
    {
      id: "inside-cgy",
      label: "Inside CGY",
      kind: "inside",
      teams: ["cgy"],
      avatar: "team",
      slides: [...FEED_SLIDES.inside, r2],
      viewerTitle: "Inside CGY",
    },
    {
      id: "w1-recap",
      label: "Week 1 Recap",
      kind: "recap",
      teams: ["mtl", "cgy"],
      avatar: "dual",
      slides: FEED_SLIDES.recap,
      viewerTitle: "Week 1 Recap",
    },
    {
      id: "cfl-fantasy",
      label: "CFL Fantasy",
      kind: "fantasy",
      avatar: "fantasy",
      slides: FEED_SLIDES.fantasy,
      viewerTitle: "CFL Fantasy",
    },
  ];

  // Other followed teams — label is the team name (e.g. Roughriders, Argonauts).
  let otherIds = followed.filter((id) => !CURATED_TEAM_IDS.has(id));
  if (otherIds.length === 0) {
    otherIds = ["ssk", "tor", "wpg", "bc", "ham"];
  }

  for (const teamId of otherIds) {
    const team = teamById(teamId);
    if (!team) continue;
    stories.push({
      id: `team-${teamId}`,
      label: team.name,
      kind: "team",
      teams: [teamId],
      avatar: "team",
      slides: teamSlides(teamId, FEED_SLIDES.highlights),
      viewerTitle: team.full,
    });
  }

  return stories;
}

// Corporate partners (CFL.ca reference grid).
export const CORPORATE_PARTNERS = [
  { id: "amsoil", name: "AMSOIL" },
  { id: "anytime", name: "Anytime Fitness" },
  { id: "baffin", name: "Baffin" },
  { id: "belgard", name: "Belgard" },
  { id: "budlight", name: "Bud Light", accent: "#003DA5" },
  { id: "choice", name: "Choice Hotels Canada" },
  { id: "dki", name: "DKI" },
  { id: "embark", name: "embark", style: "lowercase" },
  { id: "kpmg", name: "KPMG", accent: "#00338D" },
  { id: "kyndryl", name: "kyndryl", style: "lowercase" },
  { id: "london", name: "London Drugs" },
  { id: "mobil", name: "Mobil", accent: "#E4002B" },
  { id: "netreturn", name: "NET RETURN" },
  { id: "newera", name: "New Era" },
  { id: "nofrills", name: "No Frills", accent: "#FFD200" },
  { id: "oktire", name: "OK Tire" },
  { id: "olddutch", name: "Old Dutch" },
  { id: "pathways", name: "Pathways Alliance" },
  { id: "pepsi", name: "PEPSI", accent: "#004B93" },
  { id: "princess", name: "Princess Auto" },
  { id: "purolator", name: "Purolator", accent: "#00529B" },
  { id: "redtag", name: "redtag.ca", style: "lowercase" },
  { id: "rheem", name: "Rheem" },
  { id: "securian", name: "Securian Financial" },
  { id: "sirius", name: "SiriusXM" },
  { id: "supplement", name: "Supplement King", dark: true },
  { id: "telus", name: "TELUS", accent: "#4B286D" },
  { id: "timber", name: "Timber Mart" },
  { id: "tooniebet", name: "ToonieBet" },
  { id: "westjet", name: "WestJet", accent: "#00A4E4" },
  { id: "worldvision", name: "World Vision" },
  { id: "yukon", name: "Yukon" },
];

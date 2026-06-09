import { useState } from "react";
import { Icon } from "../icons";

const MOMENTS = [
  {
    bg: "linear-gradient(135deg, #0a1628 0%, #1a0a08 100%)",
    emoji: "🏈",
    tag: "● Live · TD Alert",
    title: "TOUCHDOWN — 32-YARD STRIKE!",
    sub: "Saskatchewan takes the lead with 6:42 left in the 3rd quarter. Riders 17 – Bombers 14.",
    likes: "2.4k",
    comments: "341",
  },
  {
    bg: "linear-gradient(135deg, #0a1a0a 0%, #001a10 100%)",
    emoji: "📊",
    tag: "Scotiabank Replay",
    title: "THE PERFECT BALL — WATCH THE REPLAY",
    sub: "His best game of the year. Tap to see the full drive from every angle.",
    likes: "1.8k",
    comments: "198",
    btns: ["Watch replay", "Full stats"],
  },
  {
    bg: "linear-gradient(135deg, #1a0a0a 0%, #2a0808 100%)",
    emoji: "🏆",
    tag: "Around the CFL",
    title: "STAMPS 21 – ELKS 10 · FINAL",
    sub: "Calgary clinches a West Division playoff spot. McMahon Stadium erupts.",
    likes: "976",
    comments: "87",
  },
  {
    bg: "linear-gradient(135deg, #001020 0%, #0a1830 100%)",
    emoji: "🎙️",
    tag: "Post-game · Coach interview",
    title: "\"WE BELIEVED IN THIS TEAM ALL WEEK\"",
    sub: "The head coach on the comeback win, a record-setting night, and what's ahead.",
    likes: "1.2k",
    comments: "234",
    btns: ["Watch interview"],
  },
];

function MomentAction({ icon, label, likeable }) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(label);
  function toggle() {
    if (!likeable) return;
    if (!liked) {
      const n = parseFloat(label) * (label.includes("k") ? 1000 : 1) + 1;
      setCount(n >= 1000 ? (n / 1000).toFixed(1) + "k" : String(n));
    } else setCount(label);
    setLiked(!liked);
  }
  return (
    <div className={"moment-action" + (liked ? " liked" : "")} onClick={toggle}>
      {icon}
      <span>{count}</span>
    </div>
  );
}

export default function Moments() {
  return (
    <div id="moments-screen" className="tab-screen active">
      <div className="moments-feed">
        {MOMENTS.map((m, i) => (
          <div className="moment-card" key={i} style={{ background: m.bg }}>
            <div className="moment-bg">{m.emoji}</div>
            <div className="moment-overlay" />
            <div className="moment-content">
              <span className="moment-tag">{m.tag}</span>
              <div className="moment-title">{m.title}</div>
              <div className="moment-sub">{m.sub}</div>
              {m.btns && (
                <div className="moment-btns">
                  {m.btns.map((b, bi) => (
                    <div key={b} className={bi === 0 ? "fill" : "ghost"}>
                      {b}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="moment-actions">
              <MomentAction icon={Icon.heart} label={m.likes} likeable />
              <MomentAction icon={Icon.comment} label={m.comments} />
              <MomentAction icon={Icon.share} label="Share" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

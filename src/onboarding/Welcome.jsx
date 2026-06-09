import { CflShield } from "../icons";

export default function Welcome({ onStart }) {
  return (
    <div className="welcome">
      <div className="welcome-grain" />
      <div className="welcome-shield">
        <CflShield size={92} />
      </div>
      <div className="welcome-content">
        <div className="welcome-kicker">Canadian Football League</div>
        <h1 className="welcome-title">
          Your league.<br />Your <em>game night.</em>
        </h1>
        <p className="welcome-sub">
          Scores, stories, highlights, and tickets — all in one place. Let's set
          up your feed in three quick steps.
        </p>
        <div className="welcome-actions">
          <button className="ob-cta" onClick={onStart}>
            Get Started
          </button>
          <span className="welcome-signin">
            Already a member? <b>Sign in</b>
          </span>
        </div>
      </div>
    </div>
  );
}

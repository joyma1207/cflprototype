import { Icon } from "../icons";

export default function AllSet({ teamCount, playerCount, alertCount, onEnter }) {
  return (
    <div className="allset">
      <div className="allset-check">{Icon.check}</div>
      <h1>You're all set</h1>
      <p>Your feed is personalized and your alerts are live. Welcome to game night.</p>
      <div className="allset-summary">
        <div className="allset-stat">
          <div className="num">{teamCount}</div>
          <div className="lbl">Teams</div>
        </div>
        <div className="allset-stat">
          <div className="num">{playerCount}</div>
          <div className="lbl">Players</div>
        </div>
        <div className="allset-stat">
          <div className="num">{alertCount}</div>
          <div className="lbl">Alerts on</div>
        </div>
      </div>
      <div className="allset-cta">
        <button className="ob-cta" onClick={onEnter}>
          Enter the app
        </button>
      </div>
    </div>
  );
}

import { teamById } from "../data";
import { TeamBadge } from "../components/Badge";

const MERCH = [
  { emoji: "🧢", name: "Sideline Cap", price: "$39.99" },
  { emoji: "👕", name: "Home Jersey", price: "$129.99" },
  { emoji: "🧣", name: "Grey Cup Scarf", price: "$34.99" },
  { emoji: "🏆", name: "Grey Cup Replica", price: "$89.99" },
];

export default function Shop({ primaryTeam }) {
  const pt = teamById(primaryTeam);
  return (
    <div id="shop-screen" className="tab-screen active">
      <div className="shop-hero">
        <div className="shop-hero-eyebrow">
          {pt ? `${pt.name} Win Bonus` : "Win Bonus"} · Tonight Only
        </div>
        <div className="shop-hero-title">20% Off All {pt?.abbr || "CFL"} Merch</div>
        <div className="shop-hero-cta">Shop Now →</div>
      </div>

      <div className="section-header">
        <span className="section-title">Tickets</span>
      </div>
      <div className="team-summary-card" style={{ margin: "0 16px 4px" }}>
        <div className="tsc-top">
          {pt ? <TeamBadge teamId={pt.id} /> : null}
          <div>
            <div className="tsc-name">Next home game</div>
            <div className="tsc-record">This weekend · TSN</div>
          </div>
        </div>
      </div>
      <div className="game-cta">Buy Tickets on Ticketmaster</div>

      <div className="section-header">
        <span className="section-title">Fan Gear</span>
        <span className="section-link">See all</span>
      </div>
      <div className="merch-grid">
        {MERCH.map((m) => (
          <div className="merch-item" key={m.name}>
            <div className="merch-img">{m.emoji}</div>
            <div className="merch-body">
              <div className="merch-name">{pt?.abbr || "CFL"} {m.name}</div>
              <div className="merch-price">{m.price}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="bottom-space" />
    </div>
  );
}

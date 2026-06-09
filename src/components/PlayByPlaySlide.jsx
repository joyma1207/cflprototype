export default function PlayByPlaySlide({ title, situation, clock, down, detail, timestamp }) {
  return (
    <div className="pbp-slide">
      {title && <p className="pbp-headline">{title}</p>}
      <div className="pbp-card">
        <div className="pbp-card-body">
          {situation && <p className="pbp-situation">{situation}</p>}
          <p className="pbp-detail">{detail}</p>
          {(clock || down) && (
            <div className="pbp-badges">
              {clock && <span className="pbp-badge">{clock}</span>}
              {down && <span className="pbp-badge pbp-badge--down">{down}</span>}
            </div>
          )}
        </div>
        <div className="pbp-rail" aria-hidden="true">
          <span className="pbp-rail-time">{timestamp}</span>
        </div>
      </div>
    </div>
  );
}

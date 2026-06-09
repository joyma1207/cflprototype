import { useEffect, useRef } from "react";
import { CORPORATE_PARTNERS } from "../data";

const LOOP = [...CORPORATE_PARTNERS, ...CORPORATE_PARTNERS];
const SPEED = 0.45;

export default function CorporatePartners() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const runningRef = useRef(false);
  const pausedRef = useRef(false);
  const rafRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scrollRoot = section.closest(".screen-content");

    function tick() {
      if (!runningRef.current || pausedRef.current || !track) return;
      track.scrollLeft += SPEED;
      const half = track.scrollWidth / 2;
      if (half > 0 && track.scrollLeft >= half) {
        track.scrollLeft -= half;
      }
      rafRef.current = requestAnimationFrame(tick);
    }

    function start() {
      if (runningRef.current) return;
      runningRef.current = true;
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(tick);
    }

    function stop() {
      runningRef.current = false;
      cancelAnimationFrame(rafRef.current);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
      },
      {
        root: scrollRoot,
        threshold: 0.2,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(section);

    const pause = () => {
      pausedRef.current = true;
    };
    const resume = () => {
      pausedRef.current = false;
      if (runningRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    track.addEventListener("mouseenter", pause);
    track.addEventListener("mouseleave", resume);
    track.addEventListener("touchstart", pause, { passive: true });
    track.addEventListener("touchend", resume, { passive: true });

    return () => {
      observer.disconnect();
      stop();
      track.removeEventListener("mouseenter", pause);
      track.removeEventListener("mouseleave", resume);
      track.removeEventListener("touchstart", pause);
      track.removeEventListener("touchend", resume);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="corporate-partners"
      aria-labelledby="corporate-partners-title"
    >
      <h2 id="corporate-partners-title" className="corporate-partners-title">
        Corporate Partners
      </h2>
      <div className="partners-carousel-mask">
        <div className="partners-carousel" ref={trackRef} role="list" aria-label="Corporate partners">
          {LOOP.map((p, i) => (
            <div
              key={`${p.id}-${i}`}
              role="listitem"
              className={
                "partner-chip" +
                (p.dark ? " partner-chip--dark" : "") +
                (p.style === "lowercase" ? " partner-chip--lower" : "")
              }
              style={p.accent ? { "--partner-accent": p.accent } : undefined}
            >
              <span className="partner-name">{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

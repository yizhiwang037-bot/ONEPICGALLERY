"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";

type Artwork = { src: string; title: string; position: string; ratio: number };

type Props = {
  category: "LANDSCAPE" | "PORTRAIT";
  subtitle: string;
  works: Artwork[];
};

export default function ArtworkSeries({ category, subtitle, works }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const transitionTimer = useRef<number | null>(null);
  const repeated = useMemo(() => [...works, ...works], [works]);

  const changeActive = useCallback((nextIndex: number) => {
    if (transitioning) return;
    setTransitioning(true);
    transitionTimer.current = window.setTimeout(() => {
      setActive(nextIndex);
      setTransitioning(false);
      transitionTimer.current = null;
    }, 560);
  }, [transitioning]);

  const close = useCallback(() => {
    if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current);
    transitionTimer.current = null;
    setTransitioning(false);
    setActive(null);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let position = track.scrollLeft;
    const move = () => {
      position += 0.225;
      if (position >= track.scrollWidth / 2) position = 0;
      track.scrollLeft = position;
      frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") changeActive((active + 1) % works.length);
      if (event.key === "ArrowLeft") changeActive((active - 1 + works.length) % works.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, changeActive, close, works.length]);

  useEffect(() => () => {
    if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current);
  }, []);

  const next = () => {
    if (active !== null) changeActive((active + 1) % works.length);
  };

  return (
    <main className="series-page" id="top">
      <header className="home-header artwork-header">
        <a className="home-wordmark" href="/" aria-label="ONEPIC GALLERY home"><span>ONEPIC</span><span>GALLERY</span></a>
        <nav className="home-nav" aria-label="Primary navigation"><a href="/">HOME</a><a href="/about">ABOUT</a><a className="is-active" href="/artworks">ARTWORKS</a><a href="/commercial">COMMERCIAL</a><a href="/info">INFO</a></nav>
      </header>

      <section className="series-heading">
        <div><a href="/artworks">← ALL ARTWORKS</a><p>{subtitle}</p></div>
        <h1>{category}</h1>
        <span>MOVE HORIZONTALLY · HOVER · CLICK TO ENLARGE</span>
      </section>

      <section
        className="waterfall-viewport"
        ref={trackRef}
        aria-label={`${category} artworks`}
      >
        <div className="waterfall-track">
          {repeated.map((work, index) => {
            const original = index % works.length;
            return (
              <button
                className="waterfall-card"
                key={`${work.src}-${index}`}
                style={{ "--artwork-ratio": work.ratio } as CSSProperties}
                onClick={() => setActive(original)}
              >
                <span className="waterfall-image"><img src={work.src} alt={work.title} style={{ objectPosition: work.position }} /></span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="series-names">
        <p>SERIES INDEX</p>
        {["YUN NAN MEMORIES", "SERIES 02 — TO BE NAMED", "SERIES 03 — TO BE NAMED", "SERIES 04 — TO BE NAMED"].map((name, index) => (
          <div key={name}><span>0{index + 1}</span><p>{name}</p></div>
        ))}
      </section>

      <footer className="artworks-footer"><a href="/artworks">← BACK TO ARTWORKS</a><a href="#top">BACK TO TOP ↑</a></footer>

      {active !== null && (
        <div className={`series-lightbox${transitioning ? " is-transitioning" : ""}`} role="dialog" aria-modal="true" aria-label={`${works[active].title} enlarged`}>
          <button className="series-close" onClick={close}>CLOSE ×</button>
          <button className="series-large" onClick={next} aria-label="Next artwork">
            <img src={works[active].src} alt={works[active].title} style={{ objectPosition: works[active].position }} />
          </button>
          <div className="series-lightbox-meta"><span>{String(active + 1).padStart(2, "0")} / {String(works.length).padStart(2, "0")}</span><p>{works[active].title}</p><span>CLICK IMAGE FOR NEXT →</span></div>
        </div>
      )}
    </main>
  );
}

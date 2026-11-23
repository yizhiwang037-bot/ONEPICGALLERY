"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { LandscapeSeries } from "./landscapeData";

export default function LandscapeDetail({ series }: { series: LandscapeSeries }) {
  const [active, setActive] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const transitionTimer = useRef<number | null>(null);

  const changeActive = useCallback((nextIndex: number) => {
    if (transitioning) return;
    setTransitioning(true);
    transitionTimer.current = window.setTimeout(() => {
      setActive(nextIndex);
      setTransitioning(false);
      transitionTimer.current = null;
    }, 560);
  }, [transitioning]);

  const next = useCallback(() => changeActive((active + 1) % series.images.length), [active, changeActive, series.images.length]);
  const previous = useCallback(() => changeActive((active - 1 + series.images.length) % series.images.length), [active, changeActive, series.images.length]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, previous]);

  useEffect(() => () => {
    if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current);
  }, []);

  const image = series.images[active];

  return (
    <main className="landscape-detail" id="top">
      <header className="landscape-detail-head">
        <a href="/artworks/landscape">← BACK TO SERIES</a>
        <p>{series.name}</p>
        <span>{String(active + 1).padStart(2, "0")} / {String(series.images.length).padStart(2, "0")}</span>
      </header>

      <section className="landscape-detail-stage" aria-live="polite">
        <button className="landscape-detail-previous" onClick={previous} aria-label="Previous image" />
        <button className={`landscape-detail-image${transitioning ? " is-transitioning" : ""}`} onClick={next} aria-label="Next image">
          <img src={image.src} alt={image.alt} style={{ objectPosition: image.position }} />
        </button>
        <button className="landscape-detail-next" onClick={next} aria-label="Next image" />
      </section>

      <footer className="landscape-detail-foot"><span>← PREVIOUS</span><span>CLICK IMAGE FOR NEXT</span><span>NEXT →</span></footer>
    </main>
  );
}

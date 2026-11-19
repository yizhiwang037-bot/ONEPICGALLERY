"use client";

import { useEffect, useState } from "react";
import type { LandscapeSeries } from "./landscapeData";

export default function LandscapeDetail({ series }: { series: LandscapeSeries }) {
  const [active, setActive] = useState(0);
  const next = () => setActive((current) => (current + 1) % series.images.length);
  const previous = () => setActive((current) => (current - 1 + series.images.length) % series.images.length);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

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
        <button className="landscape-detail-image" onClick={next} aria-label="Next image">
          <img key={image.src} src={image.src} alt={image.alt} style={{ objectPosition: image.position }} />
        </button>
        <button className="landscape-detail-next" onClick={next} aria-label="Next image" />
      </section>

      <footer className="landscape-detail-foot"><span>← PREVIOUS</span><span>CLICK IMAGE FOR NEXT</span><span>NEXT →</span></footer>
    </main>
  );
}

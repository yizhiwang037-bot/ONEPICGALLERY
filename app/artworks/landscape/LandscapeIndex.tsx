"use client";

import { useEffect, useMemo, useRef } from "react";
import type { CSSProperties } from "react";
import { landscapeSeries } from "./landscapeData";
import EventMenu from "../../components/EventMenu";

export default function LandscapeIndex() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const repeated = useMemo(() => [...landscapeSeries, ...landscapeSeries], []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let position = viewport.scrollLeft;
    const move = () => {
      if (!paused.current) {
        position += 0.14;
        if (position >= viewport.scrollWidth / 2) position = 0;
        viewport.scrollLeft = position;
      } else {
        position = viewport.scrollLeft;
      }
      frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <main className="series-page landscape-index" id="top">
      <header className="home-header artwork-header">
        <a className="home-wordmark" href="/" aria-label="ONEPIC GALLERY home"><span>ONEPIC</span><span>GALLERY</span></a>
        <nav className="home-nav" aria-label="Primary navigation"><a href="/">HOME</a><a href="/about">ABOUT</a><a className="is-active" href="/artworks">ARTWORKS</a><EventMenu /><a href="/commercial">COMMERCIAL</a><a href="/info">INFO</a></nav>
      </header>

      <section className="landscape-index-head">
        <a href="/artworks">← ALL ARTWORKS</a>
        <p>LANDSCAPE</p>
        <span>NATURE · LIGHT · TIME</span>
      </section>

      <section
        className="landscape-strip"
        ref={viewportRef}
        onPointerEnter={() => { paused.current = true; }}
        onPointerLeave={() => { paused.current = false; }}
        aria-label="Landscape series"
      >
        <div className="landscape-strip-track">
          {repeated.map((series, index) => (
            <a className="series-index-card" href={`/artworks/landscape/${series.slug}`} key={`${series.slug}-${index}`} style={{ "--cover-ratio": series.cover.ratio } as CSSProperties}>
              <img src={series.cover.src} alt={series.cover.alt} style={{ objectPosition: series.cover.position }} />
              <span>{series.name}</span>
            </a>
          ))}
        </div>
      </section>

      <div className="landscape-index-foot"><span>HOVER TO PAUSE</span><span>SELECT A SERIES</span></div>
      <section className="series-names">
        <p>SERIES INDEX</p>
        {landscapeSeries.map((series, index) => (
          <a href={`/artworks/landscape/${series.slug}`} key={series.slug}><span>{String(index + 1).padStart(2, "0")}</span><p>{series.name}</p><em>VIEW SERIES</em></a>
        ))}
      </section>
      <footer className="artworks-footer"><a href="/artworks">← BACK TO ARTWORKS</a><a href="#top">BACK TO TOP ↑</a></footer>
    </main>
  );
}

"use client";

import { useEffect, useMemo, useRef } from "react";
import type { CSSProperties } from "react";
import EventMenu from "../components/EventMenu";

type SeriesCard = {
  slug: string;
  name: string;
  href: string;
  cover: { src: string; alt: string; position?: string; ratio: number };
};

type Props = {
  category: "LANDSCAPE" | "PORTRAIT" | "BODY";
  subtitle: string;
  series: SeriesCard[];
};

export default function ArtworkSeries({ category, subtitle, series }: Props) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const repeated = useMemo(() => [...series, ...series], [series]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let position = viewport.scrollLeft;
    const move = () => {
      position += 0.18;
      if (position >= viewport.scrollWidth / 2) position = 0;
      viewport.scrollLeft = position;
      frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <main className="series-page" id="top">
      <header className="home-header artwork-header">
        <a className="home-wordmark" href="/" aria-label="ONEPIC GALLERY home"><span>ONEPIC</span><span>GALLERY</span></a>
        <nav className="home-nav" aria-label="Primary navigation"><a href="/">HOME</a><a href="/about">ABOUT</a><a className="is-active" href="/artworks">ARTWORKS</a><EventMenu /><a href="/commercial">COMMERCIAL</a><a href="/info">INFO</a></nav>
      </header>

      <section className="series-heading">
        <div><a href="/artworks">← ALL ARTWORKS</a><p>{subtitle}</p></div>
        <h1>{category}</h1>
        <span>SELECT A SERIES · CLICK TO OPEN</span>
      </section>

      <section className="landscape-strip" ref={viewportRef} aria-label={`${category} series`}>
        <div className="landscape-strip-track">
          {repeated.map((item, index) => (
            <a className="series-index-card" href={item.href} key={`${item.slug}-${index}`} style={{ "--cover-ratio": item.cover.ratio } as CSSProperties}>
              <img src={item.cover.src} alt={item.cover.alt} style={{ objectPosition: item.cover.position }} />
              <span>{item.name}</span>
            </a>
          ))}
        </div>
      </section>

      <div className="landscape-index-foot"><span>AUTOPLAY · MOVE HORIZONTALLY</span><span>SELECT A SERIES</span></div>

      <section className="series-names">
        <p>SERIES INDEX</p>
        {series.map((item, index) => (
          <a href={item.href} key={item.slug}><span>{String(index + 1).padStart(2, "0")}</span><p>{item.name}</p><em>VIEW SERIES</em></a>
        ))}
      </section>

      <footer className="artworks-footer"><a href="/artworks">← BACK TO ARTWORKS</a><a href="#top">BACK TO TOP ↑</a></footer>
    </main>
  );
}

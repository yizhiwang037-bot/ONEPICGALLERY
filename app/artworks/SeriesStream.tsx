"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import EventMenu from "../components/EventMenu";

export type SeriesStreamImage = {
  src: string;
  alt: string;
  position?: string;
};

type Props = {
  category: "LANDSCAPE" | "PORTRAIT" | "BODY";
  seriesName: string;
  backHref: string;
  images: SeriesStreamImage[];
};

export default function SeriesStream({ category, seriesName, backHref, images }: Props) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const transitionTimer = useRef<number | null>(null);
  const repeated = useMemo(() => [...images, ...images], [images]);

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

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") changeActive((active + 1) % images.length);
      if (event.key === "ArrowLeft") changeActive((active - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, changeActive, close, images.length]);

  useEffect(() => () => {
    if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current);
  }, []);

  const next = () => {
    if (active !== null) changeActive((active + 1) % images.length);
  };

  return (
    <main className="series-page series-stream-page" id="top">
      <header className="home-header artwork-header">
        <a className="home-wordmark" href="/" aria-label="ONEPIC GALLERY home"><span>ONEPIC</span><span>GALLERY</span></a>
        <nav className="home-nav" aria-label="Primary navigation"><a href="/">HOME</a><a href="/about">ABOUT</a><a className="is-active" href="/artworks">ARTWORKS</a><EventMenu /><a href="/commercial">COMMERCIAL</a><a href="/info">INFO</a></nav>
      </header>

      <section className="series-heading series-stream-heading">
        <div><a href={backHref}>← BACK TO {category}</a><p>{category}</p></div>
        <h1>{seriesName}</h1>
        <span>{String(images.length).padStart(2, "0")} WORKS · CLICK TO ENLARGE</span>
      </section>

      <section className="waterfall-viewport" ref={viewportRef} aria-label={`${seriesName} artworks`}>
        <div className="waterfall-track">
          {repeated.map((image, index) => {
            const original = index % images.length;
            return (
              <button className="series-flow-card" key={`${image.src}-${index}`} onClick={() => setActive(original)} aria-label={`Open ${seriesName} artwork ${original + 1}`}>
                <img src={image.src} alt={image.alt} style={{ objectPosition: image.position }} />
              </button>
            );
          })}
        </div>
      </section>

      <div className="landscape-index-foot"><span>AUTOPLAY · MOVE HORIZONTALLY</span><span>CLICK IMAGE TO ENLARGE</span></div>
      <footer className="artworks-footer"><a href={backHref}>← BACK TO {category}</a><a href="#top">BACK TO TOP ↑</a></footer>

      {active !== null && (
        <div className={`series-lightbox${transitioning ? " is-transitioning" : ""}`} role="dialog" aria-modal="true" aria-label={`${seriesName} artwork enlarged`}>
          <button className="series-close" onClick={close}>CLOSE ×</button>
          <button className="series-large" onClick={next} aria-label="Next artwork">
            <img src={images[active].src} alt={images[active].alt} style={{ objectPosition: images[active].position }} />
          </button>
          <div className="series-lightbox-meta"><span>{String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span><p>{seriesName}</p><span>CLICK IMAGE FOR NEXT →</span></div>
        </div>
      )}
    </main>
  );
}

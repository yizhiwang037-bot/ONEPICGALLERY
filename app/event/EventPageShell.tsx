import type { ReactNode } from "react";
import EventMenu from "../components/EventMenu";

export default function EventPageShell({ children }: { children?: ReactNode }) {
  return (
    <main className="event-page" id="top">
      <header className="home-header event-header">
        <a className="home-wordmark" href="/" aria-label="ONEPIC GALLERY home">
          <span>ONEPIC</span><span>GALLERY</span>
        </a>
        <nav className="home-nav" aria-label="Primary navigation">
          <a href="/">HOME</a>
          <a href="/about">ABOUT</a>
          <a href="/artworks">ARTWORKS</a>
          <EventMenu active />
          <a href="/commercial">COMMERCIAL</a>
          <a href="/info">INFO</a>
        </nav>
      </header>
      <section className="event-empty" aria-label="Event page content">
        {children}
      </section>
    </main>
  );
}

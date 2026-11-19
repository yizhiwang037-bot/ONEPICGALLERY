"use client";

import { useEffect, useState } from "react";

const slides = [
  { src: "/home/gallery-01.jpg", alt: "ONEPIC Gallery interior with a framed portrait and warm light", position: "50% 58%" },
  { src: "/home/gallery-02.jpg", alt: "Artworks displayed inside ONEPIC Gallery", position: "50% 64%" },
  { src: "/home/gallery-03.jpg", alt: "A wide view of the ONEPIC Gallery interior", position: "50% 58%" },
  { src: "/home/gallery-04.jpg", alt: "Sunlight entering the gallery through tall wooden windows", position: "50% 54%" },
  { src: "/home/gallery-05.jpg", alt: "The ONEPIC Gallery entrance in evening light", position: "50% 54%" },
];

export default function Home() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="home-page" id="top">
      <header className="home-header">
        <a className="home-wordmark" href="/" aria-label="ONEPIC GALLERY home">
          <span>ONEPIC</span><span>GALLERY</span>
        </a>
        <nav className="home-nav" aria-label="Primary navigation">
          <a className="is-active" href="/" aria-current="page">HOME</a>
          <a href="/about">ABOUT</a>
          <a href="/artworks">ARTWORKS</a>
          <a href="/commercial">COMMERCIAL</a>
          <a href="/info">INFO</a>
        </nav>
      </header>

      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-copy">
          <p className="home-kicker">Photography · Art · Visual Creation</p>
          <h1 id="home-title">ONEPIC<br />GALLERY</h1>
          <p className="home-statement">
            Photography has never been just about portraits;<br />
            it is a dialogue we have with nature, life, and time.
          </p>
          <a className="home-explore" href="/artworks">Explore more <span aria-hidden="true">↗</span></a>
        </div>

        <div className="home-slideshow" aria-live="off">
          {slides.map((slide, index) => (
            <img
              className={index === active ? "is-visible" : ""}
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              style={{ objectPosition: slide.position }}
              loading={index === 0 ? "eager" : "lazy"}
            />
          ))}
          <div className="home-counter" aria-hidden="true">
            <span>{String(active + 1).padStart(2, "0")}</span><i /><span>{String(slides.length).padStart(2, "0")}</span>
          </div>
        </div>
      </section>

      <footer className="home-footer" id="contact">
        <div><span>EMAIL</span><a href="mailto:545895927@qq.com">545895927@qq.com</a></div>
        <div>
          <span>RED NOTE</span>
          <p className="red-note-links">
            <a href="https://www.xiaohongshu.com/user/profile/5acb3749e8ac2b06f85e1b5c?xsec_token=ABe5UFKV_heT8iUncrKFk40vr1EeKQ2EsTDuw6aAweYAg%3D&xsec_source=pc_search" target="_blank" rel="noopener noreferrer">@ONEPIC GALLERY 卢伟</a><br />
            <a href="https://www.xiaohongshu.com/user/profile/666a91a700000000070059e1?xsec_token=ABTre5PIqidOkUsJouo3ks0S006sCgnhw3SMDWbDPY3RI%3D&xsec_source=pc_search" target="_blank" rel="noopener noreferrer">@ONEPIC 壹件艺术品肖像</a>
          </p>
        </div>
        <div><span>LOCATION</span><p>HANGZHOU杭州<br />NANJING南京</p></div>
        <a className="home-back" href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}

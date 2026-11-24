"use client";

import { useEffect, useState } from "react";
import EventMenu from "../components/EventMenu";

const archive = [
  { label: "展览现场 · 01", src: "/info/exhibition-01.jpg", position: "50% 50%" },
  { label: "展览现场 · 02", src: "/info/exhibition-02.jpg", position: "50% 50%" },
  { label: "展览现场 · 03", src: "/info/exhibition-03.jpg", position: "50% 50%" },
  { label: "伦敦设计周 · 04", src: "/info/exhibition-04.jpg", position: "50% 58%" },
  { label: "伦敦设计周 · 05", src: "/info/exhibition-05.jpg", position: "50% 50%" },
];

const exhibitions = [
  { year: "2025", title: "「国际摄影大展」", location: "平遥" },
  { year: "2025", title: "「海这边看海那边—台湾百年摄影的演变与对望」影展", location: "泉州" },
  { year: "2026", title: "「南博国际影展」", location: "大理" },
  { year: "2026", title: "「時尚流聲：穿在身上的語言」影展", location: "中国台湾" },
  { year: "2026", title: "伦敦设计周展览《万物共生 SYMBIOSIS》", location: "英国伦敦" },
  { year: "2026", title: "利东秋季拍卖会", location: "", detail: "《万物共生》系列、《流动的生命》入选" },
];

export default function InfoPage() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((active + 1) % archive.length);
      if (event.key === "ArrowLeft") setActive((active - 1 + archive.length) % archive.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  const move = (direction: number) => {
    if (active === null) return;
    setActive((active + direction + archive.length) % archive.length);
  };

  return (
    <main className="info-page" id="top">
      <header className="site-header info-header">
        <a className="wordmark" href="/" aria-label="返回 ONEPIC GALLERY 首页">
          <span>ONEPIC</span><span>GALLERY</span>
        </a>
        <nav aria-label="主要导航">
          <a href="/about">ABOUT</a>
          <a href="/artworks">ARTWORKS</a>
          <EventMenu />
          <a href="/commercial">COMMERCIAL</a>
          <a className="active-nav" href="/info" aria-current="page">INFO</a>
        </nav>
        <span className="header-note">WEI LU · 卢伟</span>
      </header>

      <section className="info-hero">
        <div className="info-identity">
          <p className="eyebrow">ONEPIC GALLERY · FOUNDER</p>
          <h1>卢伟<br /><em>WEI LU</em></h1>
          <p>PHOTOGRAPHER &amp; ARTIST</p>
        </div>
      </section>

      <section className="portrait-stage">
        <figure className="founder-portrait">
          <img src="/info/founder-lu-wei.jpg" alt="创始人卢伟使用大画幅相机进行摄影创作" />
          <figcaption>卢伟 · LU WEI</figcaption>
        </figure>
      </section>

      <section className="biography" id="biography">
        <div className="bio-heading">
          <p className="section-index">01 / STATEMENT</p>
          <h2>自序</h2>
        </div>
        <div className="bio-copy">
          <p className="bio-lead">
            我的摄影，从来不只是关于人像，<br />
            它是我与自然，生命和时间的对话。<br />
            每一次按下快门，都是对这三种永恒力量的探索。
          </p>
          <p>
            作为一名坚持用胶片和大画幅拍摄的摄影师，选择用最传统的工艺来创作；
            选择一种生活的节奏，去探索更广阔的感知。我始终相信，摄影不只是瞬间的记录，
            而是自我内心的哲思，是时间的沉淀，是一场守护心念的修行。
          </p>
          <p className="bio-quote">“如果它是一张作品，那它最终的命运一定是要挂在墙上的。”——卢伟</p>
        </div>
      </section>

      <section className="exhibitions">
        <div className="exhibition-heading">
          <p className="section-index">02 / SELECTED EXHIBITIONS</p>
        </div>
        <div className="exhibition-stories" aria-label="展览经历">
          {exhibitions.map((exhibition) => (
            <article className="exhibition-story" key={`${exhibition.year}-${exhibition.title}`}>
              <span>{exhibition.year}</span>
              <p>{exhibition.title}{exhibition.location && <small>{exhibition.location}</small>}</p>
              {exhibition.detail && <small className="exhibition-detail">{exhibition.detail}</small>}
            </article>
          ))}
        </div>
      </section>

      <section className="archive" aria-label="展览影像">
        <div className="archive-viewport">
          <div className="archive-track">
            {[...archive, ...archive].map((item, index) => (
              <button
                className="archive-item"
                key={`${item.label}-${index}`}
                onClick={() => setActive(index % archive.length)}
                aria-label={`放大查看${item.label}`}
                aria-hidden={index >= archive.length}
                tabIndex={index >= archive.length ? -1 : 0}
              >
                <img src={item.src} alt={index < archive.length ? item.label : ""} style={{ objectPosition: item.position }} />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="info-end">
        <p>ONEPIC GALLERY</p>
        <h2>艺术发生于作品，<br />也发生于时间。</h2>
        <a className="text-link" href="mailto:545895927@qq.com">联系艺廊 <span aria-hidden="true">↗</span></a>
      </section>

      <footer className="info-footer">
        <a className="wordmark" href="/"><span>ONEPIC</span><span>GALLERY</span></a>
        <span>© 2026 ONEPIC GALLERY</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>

      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="展览照片大图预览" onClick={() => setActive(null)}>
          <button className="lightbox-close" onClick={() => setActive(null)} aria-label="关闭大图预览">CLOSE ×</button>
          <button className="lightbox-prev" onClick={(e) => { e.stopPropagation(); move(-1); }} aria-label="上一张">←</button>
          <div className="lightbox-image" onClick={(e) => e.stopPropagation()} role="img" aria-label={archive[active].label}>
            <img src={archive[active].src} alt={archive[active].label} style={{ objectPosition: archive[active].position }} />
          </div>
          <button className="lightbox-next" onClick={(e) => { e.stopPropagation(); move(1); }} aria-label="下一张">→</button>
          <p>{String(active + 1).padStart(2, "0")} / {String(archive.length).padStart(2, "0")}</p>
        </div>
      )}
    </main>
  );
}

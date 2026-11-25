"use client";

import { useCallback, useEffect, useRef, useState } from "react";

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
  { year: "2026", title: "伦敦设计周展览《万物共生 SYMBIOSIS》", location: "英国伦敦", href: "https://www.justartcollective.com/articles/exhibition-residual-what-never-stays" },
  { year: "2026", title: "利东秋季拍卖会", location: "", detail: "《万物共生》系列、《流动的生命》入选", href: "https://auction.lidong-auction.com/sessionDetail?auction_special_id=8610" },
];

export default function ExhibitionsArchive() {
  const [active, setActive] = useState<number | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const changeActive = useCallback((next: number) => {
    if (transitioning) return;
    setTransitioning(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => { setActive((next + archive.length) % archive.length); setTransitioning(false); }, 560);
  }, [transitioning]);
  const close = useCallback(() => { if (timer.current) clearTimeout(timer.current); setTransitioning(false); setActive(null); }, []);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") changeActive(active + 1);
      if (event.key === "ArrowLeft") changeActive(active - 1);
    };
    window.addEventListener("keydown", onKey); document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [active, changeActive, close]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  return <>
    <section className="event-exhibitions-head"><p>EVENT / EXHIBITIONS</p><h1>SELECTED<br />EXHIBITIONS</h1><span>展览与公共呈现<br />EXHIBITIONS &amp; PUBLIC PRESENTATIONS</span></section>
    <section className="event-exhibitions-list" aria-label="展览经历">
      {exhibitions.map((item, index) => <article key={`${item.year}-${item.title}`}><span>{String(index + 1).padStart(2, "0")}</span><time>{item.year}</time><div><h2>{item.href ? <a href={item.href} target="_blank" rel="noreferrer">{item.title}</a> : item.title}</h2>{item.detail && <p>{item.detail}</p>}</div><em>{item.location || "ONEPIC GALLERY"}</em></article>)}
    </section>
    <section className="event-exhibition-archive" aria-label="展览影像">
      <div className="event-exhibition-label"><p>EXHIBITION ARCHIVE</p><span>点击图片查看 / CLICK TO VIEW</span></div>
      <div className="archive-viewport"><div className="archive-track">
        {[...archive, ...archive].map((item, index) => <button className="archive-item" key={`${item.label}-${index}`} onClick={() => setActive(index % archive.length)} aria-label={`放大查看${item.label}`} aria-hidden={index >= archive.length} tabIndex={index >= archive.length ? -1 : 0}><img src={item.src} alt={index < archive.length ? item.label : ""} style={{ objectPosition:item.position }} /></button>)}
      </div></div>
    </section>
    {active !== null && <div className={`series-lightbox exhibition-lightbox${transitioning ? " is-transitioning" : ""}`} role="dialog" aria-modal="true" aria-label="展览照片大图预览">
      <button className="series-close" onClick={close} aria-label="关闭大图预览">CLOSE ×</button>
      <button className="series-large" onClick={() => changeActive(active + 1)} aria-label="下一张展览照片"><img src={archive[active].src} alt={archive[active].label} style={{ objectPosition:archive[active].position }} /></button>
      <div className="series-lightbox-meta"><span>EXHIBITION ARCHIVE</span><p>{String(active + 1).padStart(2, "0")} / {String(archive.length).padStart(2, "0")}</p><span>CLICK / ARROW KEYS TO NAVIGATE</span></div>
    </div>}
  </>;
}

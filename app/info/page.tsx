"use client";

import { useEffect, useState } from "react";

const archive = [
  { label: "展览现场照片 01", tone: "archive-tone-one" },
  { label: "展览现场照片 02", tone: "archive-tone-two" },
  { label: "展览现场照片 03", tone: "archive-tone-three" },
  { label: "展览现场照片 04", tone: "archive-tone-four" },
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
          <a href="/#works">ARTWORKS</a>
          <a href="/#commercial">COMMERCIAL</a>
          <a className="active-nav" href="/info" aria-current="page">INFO</a>
          <a href="/#contact">CONTACT</a>
        </nav>
        <span className="header-note">WEI LU · 卢伟</span>
      </header>

      <section className="info-hero">
        <div className="founder-portrait image-placeholder" role="img" aria-label="创始人卢伟肖像待补充">
          <span>FOUNDER PORTRAIT · TO BE PLACED</span>
        </div>
        <div className="info-identity">
          <p className="eyebrow">Founder · Photographer · Artist</p>
          <h1>WEI LU<br /><em>卢伟</em></h1>
          <div className="identity-line" />
          <p>ONEPIC GALLERY 创始人<br />摄影艺术家</p>
          <a className="text-link" href="#biography">阅读个人简介 <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className="biography" id="biography">
        <div className="bio-heading">
          <p className="section-index">01 / BIOGRAPHY</p>
          <h2>关于卢伟</h2>
        </div>
        <div className="bio-copy">
          <p className="bio-lead">
            四十余年来，卢伟持续以摄影探索人与自然、生命及时间之间的关系。
          </p>
          <p>
            个人简介正文将在资料确认后补充。这里将介绍艺术家的创作经历、对大画幅胶片与传统摄影工艺的坚持、
            长期关注的主题，以及创立 ONEPIC GALLERY 的背景。页面将以中文为主，并为英文简介保留对应位置。
          </p>
          <p className="pending-note">BIOGRAPHY TEXT · 待补充正式个人简介</p>
        </div>
        <aside className="profile-card" aria-label="艺术家资料">
          <p>PROFILE</p>
          <dl>
            <div><dt>NAME</dt><dd>Wei Lu · 卢伟</dd></div>
            <div><dt>ROLE</dt><dd>Founder / Artist</dd></div>
            <div><dt>BASED IN</dt><dd>Hangzhou, China</dd></div>
            <div><dt>MEDIUM</dt><dd>Photography</dd></div>
            <div><dt>EMAIL</dt><dd><a href="mailto:545895927@qq.com">545895927@qq.com</a></dd></div>
          </dl>
        </aside>
      </section>

      <section className="exhibitions">
        <div className="exhibition-heading">
          <p className="section-index">02 / SELECTED EXHIBITIONS</p>
          <h2>展览经历</h2>
          <p>正式展览名称、年份、城市与场馆将在资料确认后按时间倒序录入。</p>
        </div>
        <div className="exhibition-list" aria-label="展览经历待补充">
          {["20—", "20—", "20—", "20—"].map((year, index) => (
            <div className="exhibition-row" key={index}>
              <span>{year}</span>
              <p>展览名称待补充</p>
              <p>城市 / 场馆</p>
              <i>{String(index + 1).padStart(2, "0")}</i>
            </div>
          ))}
        </div>
      </section>

      <section className="archive">
        <div className="archive-heading">
          <p className="section-index">03 / EXHIBITION ARCHIVE</p>
          <h2>展览影像</h2>
          <p>点击图片可打开大图预览。正式版本将按展览项目分组，并补充时间、地点与图片说明。</p>
        </div>
        <div className="archive-grid">
          {archive.map((item, index) => (
            <button className={`archive-item ${item.tone}`} key={item.label} onClick={() => setActive(index)} aria-label={`放大查看${item.label}`}>
              <span>{item.label}</span><i>VIEW +</i>
            </button>
          ))}
        </div>
      </section>

      <section className="info-end">
        <p>ONEPIC GALLERY</p>
        <h2>艺术发生于作品，<br />也发生于时间。</h2>
        <a className="text-link" href="/#contact">联系艺廊 <span aria-hidden="true">↗</span></a>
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
          <div className={`lightbox-image ${archive[active].tone}`} onClick={(e) => e.stopPropagation()} role="img" aria-label={archive[active].label}>
            <span>{archive[active].label} · IMAGE TO BE PLACED</span>
          </div>
          <button className="lightbox-next" onClick={(e) => { e.stopPropagation(); move(1); }} aria-label="下一张">→</button>
          <p>{String(active + 1).padStart(2, "0")} / {String(archive.length).padStart(2, "0")}</p>
        </div>
      )}
    </main>
  );
}

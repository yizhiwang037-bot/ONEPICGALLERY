"use client";

import { useState } from "react";

const fashionImages = Array.from({ length: 8 }, (_, index) =>
  `/event/news/fashion-in-flux/${String(index + 1).padStart(2, "0")}.jpg`,
);

export default function NewsArchive() {
  const [openNews, setOpenNews] = useState<"01" | "02" | null>(null);
  const [previewNews, setPreviewNews] = useState<"01" | "02" | null>(null);

  const toggleNews = (news: "01" | "02") => {
    setOpenNews((current) => (current === news ? null : news));
    setPreviewNews(null);
  };

  return (
    <article className="news-archive">
      <section className={`news-archive-stage${previewNews && !openNews ? " has-preview" : ""}`} aria-label="NEWS archive">
        <div className="news-archive-label">
          <span>NEWS</span>
          <span>ONEPIC GALLERY · ARCHIVE</span>
        </div>

        <figure className="news-hover-preview" aria-hidden="true">
          <img
            src={previewNews === "02" ? "/event/news/fashion-in-flux/01.jpg" : "/event/news/lidong-auction.jpg"}
            alt=""
          />
        </figure>

        <div className="news-list">
          <div className="news-item-row">
            <div className="news-item-meta">
              <p>NEWS · 01</p>
              <span>2026 · AUCTION</span>
            </div>

            <div
              className="news-item-title"
              tabIndex={0}
              onMouseEnter={() => setPreviewNews("01")}
              onMouseLeave={() => setPreviewNews(null)}
              onFocus={() => setPreviewNews("01")}
              onBlur={() => setPreviewNews(null)}
            >
              <h1>2026利东秋拍<br />《流动的生命》&amp;《万物共生》系列作品</h1>
              <span className="news-preview-hint">HOVER TO PREVIEW</span>
            </div>

            <p className="news-title-en">2026 LIDONG AUTUMN AUCTION<br />THE FLOW OF LIFE &amp; SYMBIOSIS</p>

            <button
              className={`news-expand-button${openNews === "01" ? " is-open" : ""}`}
              type="button"
              aria-expanded={openNews === "01"}
              aria-controls="news-detail-01"
              aria-label={openNews === "01" ? "收起 NEWS 01 详情" : "展开 NEWS 01 详情"}
              onClick={() => toggleNews("01")}
            >
              <span aria-hidden="true">{openNews === "01" ? "−" : "+"}</span>
            </button>
          </div>

          <div className="news-item-row">
            <div className="news-item-meta">
              <p>NEWS · 02</p>
              <span>2026 · EXHIBITION</span>
            </div>

            <div
              className="news-item-title"
              tabIndex={0}
              onMouseEnter={() => setPreviewNews("02")}
              onMouseLeave={() => setPreviewNews(null)}
              onFocus={() => setPreviewNews("02")}
              onBlur={() => setPreviewNews(null)}
            >
              <h1>2026台北展·时尚流声<br />穿在身上的语言</h1>
              <span className="news-preview-hint">HOVER TO PREVIEW</span>
            </div>

            <p className="news-title-en">FASHION IN FLUX<br />THE LANGUAGE WE WEAR</p>

            <button
              className={`news-expand-button${openNews === "02" ? " is-open" : ""}`}
              type="button"
              aria-expanded={openNews === "02"}
              aria-controls="news-detail-02"
              aria-label={openNews === "02" ? "收起 NEWS 02 详情" : "展开 NEWS 02 详情"}
              onClick={() => toggleNews("02")}
            >
              <span aria-hidden="true">{openNews === "02" ? "−" : "+"}</span>
            </button>
          </div>
        </div>
      </section>

      <div className={`news-detail-shell${openNews === "01" ? " is-open" : ""}`} id="news-detail-01" aria-hidden={openNews !== "01"} inert={openNews !== "01"}>
        <div className="news-detail">
          <div className="news-detail-inner">
            <section className="news-work news-work-symbiosis">
              <figure>
                <img src="/artworks/portrait/symbiosis/02.jpg" alt="万物共生系列·02 SYMBIOSIS·02" />
                <figcaption className="news-lot-link">
                  <a href="https://auction.lidong-auction.com/lot?auction_goods_id=12679" target="_blank" rel="noreferrer">点击跳转详情</a>
                </figcaption>
              </figure>
              <div className="news-work-copy">
                <p className="news-work-index">WORK 01 / SYMBIOSIS</p>
                <h2>万物共生系列·02<br /><em>SYMBIOSIS·02</em></h2>
                <div className="news-copy-columns">
                  <p>该系列将人体与植物并置：芭蕉花沿人物脊背垂落，植物茎节与人体脊柱在画面中形成彼此呼应的生命轴线，仿佛植物从身体内部自然生长而出。作为孕育果实的生命器官，芭蕉花指向生长、繁衍与延续；人体则成为承载自然、记忆与时间的场域。卢伟借由这种近乎融合的视觉关系，消解人与自然之间清晰的界限，提示不同生命形态背后共同的生长轨迹。作品曾于2026年大理南博国际影展展出。</p>
                  <p lang="en">SYMBIOSIS brings the human body and plant life into a single visual relationship: a banana blossom descends along the figure’s back, while the plant’s segmented stem echoes the human spine, forming a shared axis of life—as if the plant were growing naturally from within the body. As an organ that bears fruit, the blossom suggests growth, reproduction, and continuity; the human body becomes a site that carries nature, memory, and time. Through this near-fusion of human and plant forms, Lu Wei dissolves the boundary between humanity and nature, revealing a shared trajectory of growth across different forms of life. The work was exhibited at the Dali Nanbo International Photo Festival in 2026.</p>
                </div>
              </div>
            </section>

            <section className="news-work news-work-flow">
              <div className="news-work-copy">
                <p className="news-work-index">WORK 02 / THE FLOW OF LIFE</p>
                <h2>流动的生命系列<br /><em>THE FLOW OF LIFE</em></h2>
                <div className="news-copy-columns">
                  <p>作品将人体转化为近似山川起伏的自然形态，肌肤的细微纹理亦如时间冲刷留下的河床。作品以低缓细腻的灰阶呈现人体，光影沿身体缓慢游移，卢伟将人体置于自然与时间的观看维度之中，使身体成为生命持续变化的载体。光线掠过背脊，如河流经过大地，在身体上留下时间的痕迹。生命由此被理解为一种不断生成、不断流动的过程。作品曾于2025年平遥国际摄影大展展出。</p>
                  <p lang="en">The work transforms the human body into natural forms reminiscent of undulating landscapes, with the textured surface of the skin evoking a riverbed shaped by the passage of time. Rendered in a subtle, nuanced grayscale, light and shadow drift slowly across the body, turning the form itself into a manifestation of light—a vessel for the continuous evolution of life. As light glides over the spine—much like a river traversing the earth—it leaves behind the imprints of time. In this way, life is understood as a process of perpetual becoming and constant flow. The work was exhibited at the 2025 Pingyao International Photography Festival.</p>
                </div>
              </div>
              <figure>
                <img src="/event/news/flow-of-life.jpg" alt="流动的生命系列作品" />
                <figcaption className="news-lot-link">
                  <a href="https://auction.lidong-auction.com/lot?auction_goods_id=12680" target="_blank" rel="noreferrer">点击跳转详情</a>
                </figcaption>
              </figure>
            </section>

            <section className="news-auction-closing" aria-labelledby="auction-details-title">
              <div className="news-auction-details">
                <p className="news-auction-kicker">AUCTION INFORMATION</p>
                <h2 id="auction-details-title">利东秋季影像拍卖</h2>
                <dl>
                  <div>
                    <dt>影像拍卖</dt>
                    <dd>12月12日13:00（北京时间）<br />06:00（中欧时）</dd>
                  </div>
                  <div>
                    <dt>拍卖地点</dt>
                    <dd>杭州良渚文化艺术中心（大屋顶）</dd>
                  </div>
                </dl>
              </div>
              <figure className="news-auction-poster">
                <img src="/event/news/lidong-auction.jpg" alt="利东秋季影像拍卖 2026年12月12日海报" />
                <figcaption><span>LIDONG AUTUMN AUCTION</span><span>2026.12.12</span></figcaption>
              </figure>
            </section>

            <footer className="news-story-foot">
              <span>ONEPIC GALLERY · NEWS ARCHIVE</span>
              <a href="#top">BACK TO TOP ↑</a>
            </footer>
          </div>
        </div>
      </div>

      <div className={`news-detail-shell${openNews === "02" ? " is-open" : ""}`} id="news-detail-02" aria-hidden={openNews !== "02"} inert={openNews !== "02"}>
        <div className="news-detail">
          <div className="news-detail-inner news02-detail">
            <section className="news02-intro" aria-labelledby="fashion-title">
              <div className="news02-heading">
                <p className="news-work-index">TAIPEI · 2026 / EXHIBITION</p>
                <h2 id="fashion-title">2026台北展·时尚流声<br />穿在身上的语言</h2>
                <p className="news02-title-en" lang="en">Fashion in Flux：The Language We Wear</p>
              </div>
              <div className="news02-copy">
                <p>本次参展系列作品《当下的绽放》从摄影与时尚交会的视角出发，探讨身体如何在影像之中被看见、被记住，也如何逐渐成为承载文化意义与时代经验的存在。透过这些作品，我们重新思考一个看似日常却深刻的问题：我们如何穿着自己，又如何在他人的目光之中，慢慢看见自己。</p>
                <p lang="en">This exhibition explores the intersection of photography and fashion, examining how the body is perceived and remembered within images—and how it gradually evolves into a vessel for cultural meaning and the experiences of an era. Through these works, we are invited to reconsider a question that is seemingly mundane yet profoundly significant: how do we dress ourselves, and how—through the gaze of others—do we come to see ourselves?</p>
              </div>
            </section>

            <section className="news02-gallery" aria-label="《当下的绽放》系列作品横向播放">
              <div className="news02-track">
                {[0, 1].map((sequence) => (
                  <div className="news02-sequence" key={sequence} aria-hidden={sequence === 1}>
                    {fashionImages.map((src, index) => (
                      <figure className="news02-frame" key={`${sequence}-${src}`}>
                        <img src={src} alt={sequence === 0 ? `《当下的绽放》系列作品 ${String(index + 1).padStart(2, "0")}` : ""} />
                      </figure>
                    ))}
                  </div>
                ))}
              </div>
            </section>

            <section className="news02-closing" aria-labelledby="fashion-details-title">
              <div className="news-auction-details news02-details">
                <p className="news-auction-kicker">EXHIBITION INFORMATION</p>
                <h2 id="fashion-details-title">时尚流声：穿在身上的语言</h2>
                <dl>
                  <div>
                    <dt>展期</dt>
                    <dd>2026.10.27—2027.3.14</dd>
                  </div>
                  <div>
                    <dt>地点</dt>
                    <dd>台北国家摄影文化中心<br />201—203 展览室</dd>
                  </div>
                  <div>
                    <dt>開館</dt>
                    <dd>週二至週日 10:00—18:00</dd>
                  </div>
                  <div>
                    <dt>休館</dt>
                    <dd>週一 · 除夕 · 初一</dd>
                  </div>
                </dl>
              </div>
              <figure className="news02-poster">
                <img src="/event/news/fashion-in-flux/poster.png" alt="Fashion in Flux 时尚流声：穿在身上的语言 展览主视觉海报" />
                <figcaption className="news-lot-link">
                  <a href="https://ncpi.ntmofa.gov.tw/News_Content_OnlineExhibitionPic.aspx?n=8005&amp;s=263486" target="_blank" rel="noreferrer">点击跳转官网</a>
                </figcaption>
              </figure>
            </section>

            <footer className="news-story-foot">
              <span>ONEPIC GALLERY · NEWS ARCHIVE · 02</span>
              <a href="#top">BACK TO TOP ↑</a>
            </footer>
          </div>
        </div>
      </div>
    </article>
  );
}

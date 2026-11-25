import EventMenu from "../components/EventMenu";

export default function InfoPage() {
  return (
    <main className="info-page" id="top">
      <header className="site-header info-header">
        <a className="wordmark" href="/" aria-label="返回 ONEPIC GALLERY 首页"><span>ONEPIC</span><span>GALLERY</span></a>
        <nav aria-label="主要导航">
          <a href="/about">ABOUT</a><a href="/artworks">ARTWORKS</a><EventMenu />
          <a href="/commercial">COMMERCIAL</a><a className="active-nav" href="/info" aria-current="page">INFO</a>
        </nav>
        <span className="header-note">WEI LU · 卢伟</span>
      </header>

      <section className="info-hero"><div className="info-identity">
        <p className="eyebrow">ONEPIC GALLERY · FOUNDER</p>
        <h1>卢伟<br /><em>WEI LU</em></h1><p>PHOTOGRAPHER &amp; ARTIST</p>
      </div></section>

      <section className="founder-profile" id="biography">
        <figure className="founder-portrait">
          <img src="/info/founder-lu-wei.jpg" alt="创始人卢伟使用大画幅相机进行摄影创作" />
          <figcaption>卢伟 · LU WEI</figcaption>
        </figure>

        <div className="biography">
          <div className="bio-heading"><h2>自序</h2><p>ARTIST STATEMENT</p></div>
          <div className="bio-bilingual">
            <div className="bio-copy" lang="zh-CN">
              <p className="bio-lead">我的摄影，从来不只是关于人像，<br />它是我与自然，生命和时间的对话。<br />每一次按下快门，都是对这三种永恒力量的探索。</p>
              <p>作为一名坚持用胶片和大画幅拍摄的摄影师，选择用最传统的工艺来创作；选择一种生活的节奏，去探索更广阔的感知。我始终相信，摄影不只是瞬间的记录，而是自我内心的哲思，是时间的沉淀，是一场守护心念的修行。</p>
              <p className="bio-quote">“如果它是一张作品，那它最终的命运一定是要挂在墙上的。”——卢伟</p>
            </div>
            <div className="bio-copy bio-copy-en" lang="en">
              <p className="bio-lead">My photography has never been only about portraiture. It is a dialogue I hold with nature, life, and time. Every release of the shutter is an exploration of these three eternal forces.</p>
              <p>As a photographer committed to film and large-format cameras, I choose to create through the most traditional processes. I choose a rhythm of life through which to explore a broader field of perception. I have always believed that photography is not merely a record of an instant, but an inward philosophy, a sedimentation of time, and a practice of staying true to one’s conviction.</p>
              <p className="bio-quote">“If it is a work of art, its eventual destiny must be to hang on a wall.” — Lu Wei</p>
            </div>
          </div>
        </div>
      </section>

      <section className="info-end"><p>ONEPIC GALLERY</p><h2>艺术发生于作品，<br />也发生于时间。</h2><a className="text-link" href="mailto:545895927@qq.com">联系艺廊 <span aria-hidden="true">↗</span></a></section>
      <footer className="info-footer"><a className="wordmark" href="/"><span>ONEPIC</span><span>GALLERY</span></a><span>© 2026 ONEPIC GALLERY</span><a href="#top">BACK TO TOP ↑</a></footer>
    </main>
  );
}

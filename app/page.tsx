const Arrow = () => <span aria-hidden="true">↗</span>;

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="/" aria-label="ONEPIC GALLERY 首页">
          <span>ONEPIC</span>
          <span>GALLERY</span>
        </a>
        <nav aria-label="主要导航">
          <a href="#works">ARTWORKS</a>
          <a href="#commercial">COMMERCIAL</a>
          <a href="/info">INFO</a>
          <a href="#contact">CONTACT</a>
        </nav>
        <span className="header-note">HANGZHOU · CHINA</span>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Photography · Art · Visual Creation</p>
          <h1>ONEPIC<br />GALLERY</h1>
          <p className="hero-cn">摄影艺术与视觉创作</p>
          <p className="hero-intro">
            以摄影为媒介，关注自然、生命与时间。<br />
            现阶段呈现创始人卢伟的艺术实践，并开展品牌影像合作。
          </p>
          <a className="text-link" href="#works">探索作品 <Arrow /></a>
        </div>
        <div className="hero-art artwork-frame" role="img" aria-label="卢伟代表作品位置">
          <div className="image-placeholder landscape-tone">
            <span>SELECTED WORK · IMAGE TO BE PLACED</span>
          </div>
          <p><span>Selected work</span><span>Wei Lu · 卢伟</span></p>
        </div>
        <div className="scroll-mark"><span>SCROLL</span><i /></div>
      </section>

      <section className="statement" id="about">
        <p className="section-index">01 / ABOUT</p>
        <div>
          <h2>一间关于影像、时间<br />与真实观看的艺廊。</h2>
          <p>
            ONEPIC GALLERY 是位于杭州的独立摄影艺术空间。由摄影艺术家卢伟创立，
            以艺术作品为核心，在传统摄影工艺与当代视觉表达之间持续探索。
          </p>
          <a className="text-link" href="/info">了解艺廊与艺术家 <Arrow /></a>
        </div>
      </section>

      <section className="works" id="works">
        <div className="section-heading">
          <p className="section-index">02 / SELECTED ARTWORKS</p>
          <h2>作品不是装饰，<br />而是一种凝视。</h2>
          <a className="text-link" href="#all-works">查看全部作品 <Arrow /></a>
        </div>

        <article className="work-card work-large">
          <div className="image-placeholder portrait-tone"><span>PORTRAIT SERIES · IMAGE</span></div>
          <div className="work-meta"><h3>PORTRAITS</h3><p>肖像艺术</p><span>01</span></div>
        </article>

        <article className="work-card work-small" id="all-works">
          <div className="image-placeholder nature-tone"><span>LANDSCAPE SERIES · IMAGE</span></div>
          <div className="work-meta"><h3>LANDSCAPES</h3><p>自然风景</p><span>02</span></div>
        </article>
      </section>

      <section className="commercial" id="commercial">
        <div className="commercial-image image-placeholder studio-tone" role="img" aria-label="商业视觉案例位置">
          <span>COMMERCIAL CASE · IMAGE</span>
        </div>
        <div className="commercial-copy">
          <p className="section-index">03 / COMMERCIAL</p>
          <h2>将艺术视角，<br />带入品牌叙事。</h2>
          <p>
            为品牌提供广告摄影、视觉创作与跨界合作。我们从真实的观看与长期的摄影经验出发，
            建立克制、准确且具有时间感的视觉表达。
          </p>
          <ul>
            <li><span>01</span> 广告与品牌摄影</li>
            <li><span>02</span> 视觉创意与内容合作</li>
            <li><span>03</span> 艺术家跨界项目</li>
          </ul>
          <a className="button-link" href="mailto:545895927@qq.com">发起合作咨询 <Arrow /></a>
        </div>
      </section>

      <section className="founder" aria-labelledby="founder-name">
        <div>
          <p className="section-index">04 / FOUNDER</p>
          <h2 id="founder-name">卢伟<br /><em>Wei Lu</em></h2>
        </div>
        <blockquote>
          “摄影从来不只是关于人物或风景本身，<br />
          而是一场自我与自然、生命、时间之间的对话。”
        </blockquote>
        <div className="founder-note">
          <p>
          ONEPIC GALLERY 创始人、摄影艺术家。四十余年来持续以大画幅胶片及传统摄影工艺进行创作。
          </p>
          <a className="founder-link" href="/info">VIEW INFO <Arrow /></a>
        </div>
      </section>

      <footer id="contact">
        <div className="footer-lead">
          <p>ARTWORK ENQUIRIES<br />COMMERCIAL COLLABORATIONS</p>
          <a href="mailto:545895927@qq.com">LET&apos;S TALK <Arrow /></a>
        </div>
        <div className="footer-grid">
          <div><span>EMAIL</span><a href="mailto:545895927@qq.com">545895927@qq.com</a></div>
          <div><span>XIAOHONGSHU</span><p>@ONEPIC GALLERY 卢伟<br />@ONEPIC 壹件艺术品肖像</p></div>
          <div><span>LOCATION</span><p>Hangzhou, China<br />杭州 · 中国</p></div>
        </div>
        <div className="footer-bottom"><span>© 2026 ONEPIC GALLERY</span><a href="#top">BACK TO TOP ↑</a></div>
      </footer>
    </main>
  );
}

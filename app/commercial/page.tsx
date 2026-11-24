import EventMenu from "../components/EventMenu";

export default function CommercialPage() {
  return (
    <main className="about-page" id="top">
      <header className="home-header about-header">
        <a className="home-wordmark" href="/" aria-label="ONEPIC GALLERY home">
          <span>ONEPIC</span><span>GALLERY</span>
        </a>
        <nav className="home-nav" aria-label="Primary navigation">
          <a href="/">HOME</a>
          <a href="/about">ABOUT</a>
          <a href="/artworks">ARTWORKS</a>
          <EventMenu />
          <a className="is-active" href="/commercial" aria-current="page">COMMERCIAL</a>
          <a href="/info">INFO</a>
        </nav>
      </header>

      <section className="about-contact" aria-labelledby="commercial-title">
        <div className="about-title">
          <p>ABOUT / CONTACT</p>
          <h1 id="commercial-title">Contact Us<span>联系我们</span></h1>
        </div>

        <div className="about-message">
          <div className="about-copy">
            <p lang="zh-CN">感谢您访问 ONEPIC GALLERY 官网。如果您想讨论您即将进行拍摄的项目，请参阅下面的联系方式部分。</p>
            <p lang="en">Thank you for visiting ONEPIC GALLERY. If you’d like to discuss your upcoming project, please reach out through our contact information below.</p>
          </div>
          <div className="about-contact-row">
            <span>项目联系<br /><em>CONNECT</em></span>
            <a href="mailto:545895927@qq.com">545895927@qq.com</a>
          </div>
        </div>

        <figure className="about-image about-image-small">
          <img src="/about/gallery-entry.jpg" alt="ONEPIC GALLERY 入口与植物在夕阳下的光影" />
          <figcaption>ONEPIC GALLERY · HANGZHOU</figcaption>
        </figure>

        <figure className="about-image about-image-main">
          <img src="/about/interior-window.jpg" alt="ONEPIC GALLERY 室内窗边的自然光与空间陈设" />
          <figcaption>SPACE · LIGHT · TIME</figcaption>
        </figure>
      </section>
    </main>
  );
}

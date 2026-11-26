import EventMenu from "../components/EventMenu";

export default function AboutPage() {
  return (
    <main className="about-page" id="top">
      <header className="home-header about-header">
        <a className="home-wordmark" href="/" aria-label="ONEPIC GALLERY home">
          <span>ONEPIC</span><span>GALLERY</span>
        </a>
        <nav className="home-nav" aria-label="Primary navigation">
          <a href="/">HOME</a>
          <a className="is-active" href="/about" aria-current="page">ABOUT</a>
          <a href="/artworks">ARTWORKS</a>
          <EventMenu />
          <a href="/commercial">COMMERCIAL</a>
          <a href="/info">INFO</a>
        </nav>
      </header>

      <section className="about-contact" aria-labelledby="about-title">
        <div className="about-title">
          <p>ABOUT / CONTACT</p>
          <h1 id="about-title">Contact Us<span>联系我们</span></h1>
        </div>

        <div className="about-message">
          <div className="about-copy">
            <p lang="zh-CN">坐落于西山脚下，隐于绿植与青山之间。没有城市的喧嚣，只有时间缓慢流淌的声音。</p>
            <p lang="zh-CN">肖像、器物、空间、影像——不同的媒介，记录着不同的时间和场域。</p>
            <p lang="zh-CN">ONEPIC GALLERY 容纳艺术，也容纳生活；连接传统与当代，也连接艺术家与公众。</p>
            <p lang="zh-CN">我们希望，ONEPIC GALLERY 不只是一间艺廊，更是一处可以观看、交流与停留的美学空间。</p>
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

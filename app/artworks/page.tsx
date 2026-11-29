import EventMenu from "../components/EventMenu";

const categories = [
  {
    title: "LANDSCAPE",
    note: "NATURE · LANDSCAPE",
    href: "/artworks/landscape",
    image: "/home/gallery-05.jpg",
    alt: "Landscape series preview",
    position: "45% 52%",
  },
  {
    title: "PORTRAIT",
    note: "PEOPLE · PORTRAIT",
    href: "/artworks/portrait",
    image: "/home/gallery-01.jpg",
    alt: "Portrait series preview",
    position: "48% 58%",
  },
  {
    title: "BODY",
    note: "BODY · FORM · NATURE",
    href: "/artworks/body",
    image: "/artworks/body/symbiosis/01.jpg",
    alt: "Body series preview from 万物共生 SYMBIOSIS",
    position: "50% 50%",
  },
];

export default function ArtworksPage() {
  return (
    <main className="artworks-page" id="top">
      <header className="home-header artwork-header">
        <a className="home-wordmark" href="/" aria-label="ONEPIC GALLERY home"><span>ONEPIC</span><span>GALLERY</span></a>
        <nav className="home-nav" aria-label="Primary navigation">
          <a href="/">HOME</a><a href="/about">ABOUT</a><a className="is-active" href="/artworks" aria-current="page">ARTWORKS</a><EventMenu /><a href="/commercial">COMMERCIAL</a><a href="/info">INFO</a>
        </nav>
      </header>

      <div className="artworks-intro">
        <p>SELECTED ARTWORKS</p>
        <span>03 CATEGORIES</span>
      </div>

      <section className="category-grid" aria-label="Artwork categories">
        {categories.map((category, index) => (
          <a className="category-card" href={category.href} key={category.title}>
            <div className="category-image">
              <img src={category.image} alt={category.alt} style={{ objectPosition: category.position }} />
              <span>VIEW SERIES ↗</span>
            </div>
            <div className="category-meta">
              <p>{category.note}</p>
              <h1>{category.title}</h1>
              <span>0{index + 1}</span>
            </div>
          </a>
        ))}
      </section>

      <footer className="artworks-footer"><span>ONEPIC GALLERY · ARTWORK ARCHIVE</span><a href="#top">BACK TO TOP ↑</a></footer>
    </main>
  );
}

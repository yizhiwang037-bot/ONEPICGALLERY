import ArtworkSeries from "../ArtworkSeries";

const works = [
  { src: "/artworks/portrait/yun-nan-memories/01.jpg", title: "YUN NAN MEMORIES", position: "50% 50%", ratio: 1080 / 1440 },
  { src: "/artworks/portrait/yun-nan-memories/02.jpg", title: "YUN NAN MEMORIES", position: "50% 50%", ratio: 1500 / 1493 },
  { src: "/artworks/portrait/yun-nan-memories/03.jpg", title: "YUN NAN MEMORIES", position: "50% 50%", ratio: 1500 / 1486 },
  { src: "/artworks/portrait/yun-nan-memories/04.jpg", title: "YUN NAN MEMORIES", position: "50% 50%", ratio: 1500 / 1479 },
  { src: "/artworks/portrait/yun-nan-memories/05.jpg", title: "YUN NAN MEMORIES", position: "50% 50%", ratio: 1500 / 1479 },
  { src: "/artworks/portrait/yun-nan-memories/06.jpg", title: "YUN NAN MEMORIES", position: "50% 50%", ratio: 1080 / 1440 },
  { src: "/artworks/portrait/symbiosis/01.jpg", title: "万物共生 SYMBIOSIS", position: "50% 50%", ratio: 1500 / 1201 },
  { src: "/artworks/portrait/symbiosis/02.jpg", title: "万物共生 SYMBIOSIS", position: "50% 50%", ratio: 1500 / 1855 },
  { src: "/artworks/portrait/symbiosis/03.jpg", title: "万物共生 SYMBIOSIS", position: "50% 50%", ratio: 1500 / 1875 },
  { src: "/artworks/portrait/symbiosis/04.jpg", title: "万物共生 SYMBIOSIS", position: "50% 50%", ratio: 1500 / 1875 },
  { src: "/artworks/portrait/symbiosis/05.jpg", title: "万物共生 SYMBIOSIS", position: "50% 50%", ratio: 1500 / 1900 },
  { src: "/artworks/portrait/symbiosis/06.jpg", title: "万物共生 SYMBIOSIS", position: "50% 50%", ratio: 1500 / 1876 },
  { src: "/artworks/portrait/classic/01.jpg", title: "CLASSIC", position: "50% 50%", ratio: 1500 / 1863 },
  { src: "/artworks/portrait/classic/02.jpg", title: "CLASSIC", position: "50% 50%", ratio: 1500 / 1875 },
  { src: "/artworks/portrait/classic/03.jpg", title: "CLASSIC", position: "50% 50%", ratio: 1500 / 1875 },
  { src: "/artworks/portrait/classic/04.jpg", title: "CLASSIC", position: "50% 50%", ratio: 1500 / 1862 },
  { src: "/artworks/portrait/classic/05.jpg", title: "CLASSIC", position: "50% 50%", ratio: 1500 / 1866 },
  { src: "/artworks/portrait/classic/06.jpg", title: "CLASSIC", position: "50% 50%", ratio: 1500 / 1875 },
  { src: "/artworks/portrait/classic/07.jpg", title: "CLASSIC", position: "50% 50%", ratio: 1500 / 1875 },
];

export default function PortraitPage() {
  return <ArtworkSeries category="PORTRAIT" subtitle="PEOPLE · PRESENCE · MEMORY" works={works} />;
}

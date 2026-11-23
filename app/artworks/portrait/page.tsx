import ArtworkSeries from "../ArtworkSeries";

const works = [
  { src: "/artworks/portrait/yun-nan-memories/01.jpg", title: "YUN NAN MEMORIES", position: "50% 50%", ratio: 1080 / 1440 },
  { src: "/artworks/portrait/yun-nan-memories/02.jpg", title: "YUN NAN MEMORIES", position: "50% 50%", ratio: 1500 / 1493 },
  { src: "/artworks/portrait/yun-nan-memories/03.jpg", title: "YUN NAN MEMORIES", position: "50% 50%", ratio: 1500 / 1486 },
  { src: "/artworks/portrait/yun-nan-memories/04.jpg", title: "YUN NAN MEMORIES", position: "50% 50%", ratio: 1500 / 1479 },
  { src: "/artworks/portrait/yun-nan-memories/05.jpg", title: "YUN NAN MEMORIES", position: "50% 50%", ratio: 1500 / 1479 },
  { src: "/artworks/portrait/yun-nan-memories/06.jpg", title: "YUN NAN MEMORIES", position: "50% 50%", ratio: 1080 / 1440 },
];

export default function PortraitPage() {
  return <ArtworkSeries category="PORTRAIT" subtitle="PEOPLE · PRESENCE · MEMORY" works={works} />;
}

import ArtworkSeries from "../ArtworkSeries";

const works = [
  { src: "/artworks/portrait/yun-nan-memories/01.jpg", title: "YUN NAN MEMORIES", position: "50% 50%" },
  { src: "/artworks/portrait/yun-nan-memories/02.jpg", title: "YUN NAN MEMORIES", position: "50% 50%" },
  { src: "/artworks/portrait/yun-nan-memories/03.jpg", title: "YUN NAN MEMORIES", position: "50% 50%" },
  { src: "/artworks/portrait/yun-nan-memories/04.jpg", title: "YUN NAN MEMORIES", position: "50% 50%" },
  { src: "/artworks/portrait/yun-nan-memories/05.jpg", title: "YUN NAN MEMORIES", position: "50% 50%" },
  { src: "/artworks/portrait/yun-nan-memories/06.jpg", title: "YUN NAN MEMORIES", position: "50% 50%" },
];

export default function PortraitPage() {
  return <ArtworkSeries category="PORTRAIT" subtitle="PEOPLE · PRESENCE · MEMORY" works={works} />;
}

import ArtworkSeries from "../ArtworkSeries";

const works = [
  { src: "/home/gallery-05.jpg", title: "Untitled Landscape I", position: "46% 52%" },
  { src: "/home/gallery-03.jpg", title: "Untitled Landscape II", position: "50% 42%" },
  { src: "/home/gallery-04.jpg", title: "Untitled Landscape III", position: "54% 50%" },
  { src: "/home/gallery-02.jpg", title: "Untitled Landscape IV", position: "45% 58%" },
  { src: "/home/gallery-01.jpg", title: "Untitled Landscape V", position: "50% 42%" },
];

export default function LandscapePage() {
  return <ArtworkSeries category="LANDSCAPE" subtitle="NATURE · LIGHT · TIME" works={works} />;
}

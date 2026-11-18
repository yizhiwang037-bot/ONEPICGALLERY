import ArtworkSeries from "../ArtworkSeries";

const works = [
  { src: "/home/gallery-01.jpg", title: "Untitled Portrait I", position: "50% 58%" },
  { src: "/home/gallery-02.jpg", title: "Untitled Portrait II", position: "58% 62%" },
  { src: "/home/gallery-03.jpg", title: "Untitled Portrait III", position: "78% 58%" },
  { src: "/home/gallery-04.jpg", title: "Untitled Portrait IV", position: "40% 48%" },
  { src: "/home/gallery-05.jpg", title: "Untitled Portrait V", position: "50% 48%" },
];

export default function PortraitPage() {
  return <ArtworkSeries category="PORTRAIT" subtitle="PEOPLE · PRESENCE · MEMORY" works={works} />;
}

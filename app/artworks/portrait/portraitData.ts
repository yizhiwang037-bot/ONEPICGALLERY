export type PortraitImage = {
  src: string;
  alt: string;
  position?: string;
};

export type PortraitSeries = {
  slug: string;
  name: string;
  cover: PortraitImage & { ratio: number };
  images: PortraitImage[];
};

const yunNanImages: PortraitImage[] = [
  { src: "/artworks/portrait/yun-nan-memories/01.jpg", alt: "YUN NAN MEMORIES artwork 01" },
  { src: "/artworks/portrait/yun-nan-memories/02.jpg", alt: "YUN NAN MEMORIES artwork 02" },
  { src: "/artworks/portrait/yun-nan-memories/03.jpg", alt: "YUN NAN MEMORIES artwork 03" },
  { src: "/artworks/portrait/yun-nan-memories/04.jpg", alt: "YUN NAN MEMORIES artwork 04" },
  { src: "/artworks/portrait/yun-nan-memories/05.jpg", alt: "YUN NAN MEMORIES artwork 05" },
  { src: "/artworks/portrait/yun-nan-memories/06.jpg", alt: "YUN NAN MEMORIES artwork 06" },
];

const symbiosisImages: PortraitImage[] = [
  { src: "/artworks/portrait/symbiosis/01.jpg", alt: "万物共生 SYMBIOSIS artwork 01" },
  { src: "/artworks/portrait/symbiosis/02.jpg", alt: "万物共生 SYMBIOSIS artwork 02" },
  { src: "/artworks/portrait/symbiosis/03.jpg", alt: "万物共生 SYMBIOSIS artwork 03" },
  { src: "/artworks/portrait/symbiosis/04.jpg", alt: "万物共生 SYMBIOSIS artwork 04" },
  { src: "/artworks/portrait/symbiosis/05.jpg", alt: "万物共生 SYMBIOSIS artwork 05" },
  { src: "/artworks/portrait/symbiosis/06.jpg", alt: "万物共生 SYMBIOSIS artwork 06" },
];

const classicImages: PortraitImage[] = [
  { src: "/artworks/portrait/classic/01.jpg", alt: "CLASSIC artwork 01" },
  { src: "/artworks/portrait/classic/02.jpg", alt: "CLASSIC artwork 02" },
  { src: "/artworks/portrait/classic/03.jpg", alt: "CLASSIC artwork 03" },
  { src: "/artworks/portrait/classic/04.jpg", alt: "CLASSIC artwork 04" },
  { src: "/artworks/portrait/classic/05.jpg", alt: "CLASSIC artwork 05" },
  { src: "/artworks/portrait/classic/06.jpg", alt: "CLASSIC artwork 06" },
  { src: "/artworks/portrait/classic/07.jpg", alt: "CLASSIC artwork 07" },
];

const blackAndWhiteImages: PortraitImage[] = [
  { src: "/artworks/portrait/bw/01.jpg", alt: "黑白 B&W artwork 01" },
  { src: "/artworks/portrait/bw/02.jpg", alt: "黑白 B&W artwork 02" },
  { src: "/artworks/portrait/bw/03.jpg", alt: "黑白 B&W artwork 03" },
  { src: "/artworks/portrait/bw/04.jpg", alt: "黑白 B&W artwork 04" },
  { src: "/artworks/portrait/bw/05.jpg", alt: "黑白 B&W artwork 05" },
  { src: "/artworks/portrait/bw/06.jpg", alt: "黑白 B&W artwork 06" },
  { src: "/artworks/portrait/bw/07.jpg", alt: "黑白 B&W artwork 07" },
  { src: "/artworks/portrait/bw/08.jpg", alt: "黑白 B&W artwork 08" },
  { src: "/artworks/portrait/bw/09.jpg", alt: "黑白 B&W artwork 09" },
  { src: "/artworks/portrait/bw/10.jpg", alt: "黑白 B&W artwork 10" },
];

export const portraitSeries: PortraitSeries[] = [
  { slug: "yun-nan-memories", name: "YUN NAN MEMORIES", cover: { ...yunNanImages[0], ratio: 1080 / 1440 }, images: yunNanImages },
  { slug: "symbiosis", name: "万物共生 SYMBIOSIS", cover: { ...symbiosisImages[0], ratio: 1500 / 1201 }, images: symbiosisImages },
  { slug: "classic", name: "CLASSIC", cover: { ...classicImages[0], ratio: 1500 / 1863 }, images: classicImages },
  { slug: "bw", name: "黑白 B&W", cover: { ...blackAndWhiteImages[0], ratio: 1500 / 1890 }, images: blackAndWhiteImages },
];

export function findPortraitSeries(slug: string) {
  return portraitSeries.find((series) => series.slug === slug);
}

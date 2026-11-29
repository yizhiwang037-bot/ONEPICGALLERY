export type BodyImage = {
  src: string;
  alt: string;
  position?: string;
};

export type BodySeries = {
  slug: string;
  name: string;
  cover: BodyImage & { ratio: number };
  images: BodyImage[];
};

const symbiosisImages: BodyImage[] = [
  { src: "/artworks/body/symbiosis/01.jpg", alt: "万物共生 SYMBIOSIS artwork 01" },
  { src: "/artworks/body/symbiosis/02.jpg", alt: "万物共生 SYMBIOSIS artwork 02" },
  { src: "/artworks/body/symbiosis/03.jpg", alt: "万物共生 SYMBIOSIS artwork 03" },
  { src: "/artworks/body/symbiosis/04.jpg", alt: "万物共生 SYMBIOSIS artwork 04" },
  { src: "/artworks/body/symbiosis/05.jpg", alt: "万物共生 SYMBIOSIS artwork 05" },
  { src: "/artworks/body/symbiosis/06.jpg", alt: "万物共生 SYMBIOSIS artwork 06" },
];

export const bodySeries: BodySeries[] = [
  {
    slug: "symbiosis",
    name: "万物共生 SYMBIOSIS",
    cover: { ...symbiosisImages[0], ratio: 1500 / 1201 },
    images: symbiosisImages,
  },
];

export function findBodySeries(slug: string) {
  return bodySeries.find((series) => series.slug === slug);
}

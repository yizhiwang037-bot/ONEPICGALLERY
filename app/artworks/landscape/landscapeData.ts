export type LandscapeImage = {
  src: string;
  alt: string;
  position?: string;
};

export type LandscapeSeries = {
  slug: string;
  name: string;
  cover: LandscapeImage & { ratio: number };
  images: LandscapeImage[];
};

const images: LandscapeImage[] = [
  { src: "/home/gallery-05.jpg", alt: "Landscape study 01", position: "46% 52%" },
  { src: "/home/gallery-03.jpg", alt: "Landscape study 02", position: "50% 42%" },
  { src: "/home/gallery-04.jpg", alt: "Landscape study 03", position: "54% 50%" },
  { src: "/home/gallery-02.jpg", alt: "Landscape study 04", position: "45% 58%" },
  { src: "/home/gallery-01.jpg", alt: "Landscape study 05", position: "50% 42%" },
];

export const landscapeSeries: LandscapeSeries[] = [
  { slug: "series-01", name: "SERIES 01", cover: { ...images[0], ratio: 1802 / 2400 }, images },
  { slug: "series-02", name: "SERIES 02", cover: { ...images[1], ratio: 1802 / 2400 }, images: [images[1], images[2], images[3], images[4], images[0]] },
  { slug: "series-03", name: "SERIES 03", cover: { ...images[2], ratio: 1600 / 2400 }, images: [images[2], images[4], images[0], images[3], images[1]] },
  { slug: "series-04", name: "SERIES 04", cover: { ...images[3], ratio: 1600 / 2400 }, images: [images[3], images[0], images[4], images[1], images[2]] },
];

export function findLandscapeSeries(slug: string) {
  return landscapeSeries.find((series) => series.slug === slug);
}

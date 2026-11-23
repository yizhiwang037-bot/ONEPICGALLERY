import { notFound } from "next/navigation";
import SeriesStream from "../../SeriesStream";
import { findPortraitSeries, portraitSeries } from "../portraitData";

export function generateStaticParams() {
  return portraitSeries.map((series) => ({ slug: series.slug }));
}

export default async function PortraitSeriesPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const series = findPortraitSeries(slug);
  if (!series) notFound();
  return <SeriesStream category="PORTRAIT" seriesName={series.name} backHref="/artworks/portrait" images={series.images} />;
}

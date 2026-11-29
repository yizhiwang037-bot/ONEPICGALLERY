import { notFound } from "next/navigation";
import SeriesStream from "../../SeriesStream";
import { bodySeries, findBodySeries } from "../bodyData";

export function generateStaticParams() {
  return bodySeries.map((series) => ({ slug: series.slug }));
}

export default async function BodySeriesPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const series = findBodySeries(slug);
  if (!series) notFound();
  return <SeriesStream category="BODY" seriesName={series.name} backHref="/artworks/body" images={series.images} />;
}

import { notFound } from "next/navigation";
import LandscapeDetail from "../LandscapeDetail";
import { findLandscapeSeries, landscapeSeries } from "../landscapeData";

export function generateStaticParams() {
  return landscapeSeries.map((series) => ({ slug: series.slug }));
}

export default async function LandscapeSeriesPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const series = findLandscapeSeries(slug);
  if (!series) notFound();
  return <LandscapeDetail series={series} />;
}

import SeriesStream from "../SeriesStream";
import type { LandscapeSeries } from "./landscapeData";

export default function LandscapeDetail({ series }: { series: LandscapeSeries }) {
  return <SeriesStream category="LANDSCAPE" seriesName={series.name} backHref="/artworks/landscape" images={series.images} />;
}

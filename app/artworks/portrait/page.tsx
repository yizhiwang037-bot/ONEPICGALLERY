import ArtworkSeries from "../ArtworkSeries";
import { portraitSeries } from "./portraitData";

export default function PortraitPage() {
  const series = portraitSeries.map((item) => ({
    ...item,
    href: `/artworks/portrait/${item.slug}`,
  }));

  return <ArtworkSeries category="PORTRAIT" subtitle="PEOPLE · PRESENCE · MEMORY" series={series} />;
}

import ArtworkSeries from "../ArtworkSeries";
import { bodySeries } from "./bodyData";

export default function BodyPage() {
  const series = bodySeries.map((item) => ({
    ...item,
    href: `/artworks/body/${item.slug}`,
  }));

  return <ArtworkSeries category="BODY" subtitle="BODY · FORM · NATURE" series={series} />;
}

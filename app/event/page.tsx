import EventPageShell from "./EventPageShell";

export default function EventPage() {
  return (
    <EventPageShell>
      <section className="event-landing" aria-label="EVENT introduction">
        <img src="/event/event-landing.jpg" alt="黑白人像作品：人物侧卧于灰色背景中" />
        <div className="event-landing-shade" />
        <div className="event-landing-copy">
          <h1>The latest news on photography<br />and visual creation.</h1>
          <div className="event-landing-links" aria-label="EVENT sections">
            <a href="/event/exhibitions">EXHIBITIONS <span aria-hidden="true">→</span></a>
            <a href="/event/news">NEWS <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>
    </EventPageShell>
  );
}

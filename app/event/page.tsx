import EventPageShell from "./EventPageShell";

export default function EventPage() {
  return (
    <EventPageShell>
      <section className="event-landing" aria-label="EVENT introduction">
        <img src="/home/gallery-05.jpg" alt="ONEPIC GALLERY event image placeholder" />
        <div className="event-landing-shade" />
        <div className="event-landing-copy">
          <p>ABOUT</p>
          <h1>Photography, art<br />and visual creation.</h1>
          <a href="/info">VIEW FOUNDER INFO ↗</a>
        </div>
      </section>
    </EventPageShell>
  );
}

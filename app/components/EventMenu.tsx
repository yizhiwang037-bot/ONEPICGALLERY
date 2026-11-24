type EventMenuProps = {
  active?: boolean;
};

export default function EventMenu({ active = false }: EventMenuProps) {
  return (
    <div className={`nav-event${active ? " is-active" : ""}`}>
      <button
        className="nav-event-trigger"
        type="button"
        aria-haspopup="true"
        aria-label="Open event menu"
      >
        EVENT
      </button>
      <div className="nav-event-panel" aria-label="Event sections">
        <div className="nav-event-panel-inner">
          <a href="/event/exhibitions">EXHIBITIONS</a>
          <a href="/event/news">NEWS</a>
        </div>
      </div>
    </div>
  );
}

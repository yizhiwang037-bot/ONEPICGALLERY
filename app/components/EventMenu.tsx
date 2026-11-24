"use client";

import { useEffect, useRef, useState } from "react";

type EventMenuProps = {
  active?: boolean;
};

export default function EventMenu({ active = false }: EventMenuProps) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  const cancelClose = () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  const openMenu = () => {
    cancelClose();
    setOpen(true);
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpen(false), 260);
  };

  useEffect(() => () => cancelClose(), []);

  return (
    <div
      className={`nav-event${active ? " is-active" : ""}${open ? " is-open" : ""}`}
      onPointerEnter={openMenu}
      onPointerLeave={scheduleClose}
      onFocus={openMenu}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) scheduleClose();
      }}
    >
      <button
        className="nav-event-trigger"
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Open event menu"
        onClick={() => {
          cancelClose();
          setOpen(true);
        }}
      >
        EVENT
      </button>
      <div className="nav-event-panel" aria-label="Event sections" onPointerEnter={openMenu}>
        <div className="nav-event-panel-inner">
          <a href="/event/exhibitions">EXHIBITIONS</a>
          <a href="/event/news">NEWS</a>
        </div>
      </div>
    </div>
  );
}

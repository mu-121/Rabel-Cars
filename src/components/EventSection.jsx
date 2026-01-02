import React, { useRef } from "react";
import EventCard from "./EventCard.jsx";

export default function EventSection({
  title,
  items,
  accent = "--neon-cyan",
  isAuthenticated = false,
  onItemClick = null,
  onEdit = null,
  onDelete = null,
  showActions = false,
  currentUserId = null,
}) {
  const trackRef = useRef(null);

  const scrollByAmount = (delta) => {
    const node = trackRef.current;
    if (!node) return;
    node.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <div className="section">
      <div className="section__head">
        <h2 className="section__title" data-accent={accent}>
          {title}
        </h2>
        <div className="nav" aria-label={`${title} navigation`}>
          <button onClick={() => scrollByAmount(-360)} aria-label="Scroll left">
            ←
          </button>
          <button onClick={() => scrollByAmount(360)} aria-label="Scroll right">
            →
          </button>
        </div>
      </div>

      <div className="carousel">
        <div ref={trackRef} className="carousel__track">
          {items.map((item) => (
            <EventCard
              key={item.id}
              item={item}
              isAuthenticated={isAuthenticated}
              onOpenDetails={onItemClick}
              onEdit={onEdit}
              onDelete={onDelete}
              showActions={showActions}
              currentUserId={currentUserId}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

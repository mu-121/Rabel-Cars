import React from "react";
import { createPortal } from "react-dom";

export default function EventDetailsModal({ event, onClose }) {
  if (!event) return null;

  const formatDateTime = (value) => {
    if (!value) return "—";
    const d = new Date(value);
    if (isNaN(d.getTime())) return "—";
    const pad = (n) => String(n).padStart(2, "0");
    const day = pad(d.getDate());
    const month = pad(d.getMonth() + 1);
    const year = d.getFullYear();
    const hours = pad(d.getHours());
    const minutes = pad(d.getMinutes());
    return `${day}/${month}/${year}, ${hours}:${minutes}`;
  };

  return createPortal(
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-content event-details-modal">
        <div className="modal-header">
          <h2>{event.title}</h2>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="event-details__body">
          <div className="event-details__media">
            <img
              className="event-details__image"
              src={event.image}
              alt={event.title}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1600&auto=format&fit=crop";
              }}
            />
          </div>
          <div className="event-details__info">
            <div className="event-details__meta">
              <span className="badge" data-status={event.status}>
                {String(event.status || "").toUpperCase()}
              </span>
              <div className="meta-grid">
                <div className="meta-item">
                  <span className="meta-label">Start</span>
                  <span className="meta-value">
                    {event.startTime
                      ? formatDateTime(event.startTime)
                      : event.date
                      ? formatDateTime(event.date)
                      : "—"}
                  </span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Expiry</span>
                  <span className="meta-value">
                    {event.endTime ? formatDateTime(event.endTime) : "—"}
                  </span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Joined</span>
                  <span className="meta-value">
                    {typeof event.joinedCount === "number"
                      ? event.joinedCount
                      : 0}
                  </span>
                </div>
                {event.laps && (
                  <div className="meta-item">
                    <span className="meta-label">Laps</span>
                    <span className="meta-value">{event.laps}</span>
                  </div>
                )}
              </div>
            </div>
            <p className="event-details__description">{event.description}</p>
            {event.rules && (
              <div className="event-details__rules">
                <h3>Rules</h3>
                <ul>
                  {event.rules.maxPlayers != null && (
                    <li>Max Players: {event.rules.maxPlayers}</li>
                  )}
                  {event.rules.gameMode && (
                    <li>Mode: {event.rules.gameMode}</li>
                  )}
                  {event.rules.duration != null && (
                    <li>Duration: {event.rules.duration}s</li>
                  )}
                </ul>
              </div>
            )}
            {event.rewards && (
              <div className="event-details__rewards">
                <h3>Rewards</h3>
                <p>
                  {event.rewards.value} {event.rewards.type}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="modal-actions">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

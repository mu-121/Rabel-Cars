import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function EventCard({
  item,
  isAuthenticated = false,
  currentUserId = null,
  onEdit = null,
  onDelete = null,
  showActions = false,
  onOpenDetails = null,
}) {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);
  const handleImgError = (e) => {
    const fallbacks = [
      // racing/gaming car themed fallbacks
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=1600&auto=format&fit=crop",
    ];
    const currentSrc = e.currentTarget.src;
    const nextFallback = fallbacks.find(
      (fb) => !currentSrc.includes(fb.split("/")[4])
    );
    if (nextFallback && e.currentTarget.src !== nextFallback) {
      e.currentTarget.src = nextFallback;
    }
  };

  const handleCardClick = () => {
    if (onOpenDetails) {
      onOpenDetails(item);
      return;
    }
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    navigate("/events");
  };

  const handleMenuClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowMenu(!showMenu);
  };

  const handleEdit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onEdit && onEdit(item);
    setShowMenu(false);
  };

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onDelete && onDelete(item.id);
    setShowMenu(false);
  };

  // Temporarily show menu for all authenticated users for debugging
  const canModify = showActions && isAuthenticated && currentUserId;

  // TODO: Fix user.uid vs event.createdBy comparison
  // const user = JSON.parse(localStorage.getItem("user") || "{}");
  // const userUid = user.uid;
  // const eventCreatedBy = item.createdBy;
  // const canModify =
  //   showActions &&
  //   isAuthenticated &&
  //   currentUserId &&
  //   (userUid === eventCreatedBy || item.id.startsWith("custom_"));

  // Debug logging to see why menu is not showing
  console.log("EventCard Debug:", {
    itemTitle: item.title,
    showActions,
    isAuthenticated,
    currentUserId,
    itemId: item.id,
    canModify,
    isCustomEvent: item.id.startsWith("custom_"),
  });

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div
      className="card"
      data-status={item.status}
      onClick={handleCardClick}
      style={{ cursor: "pointer" }}
      aria-label={`${item.title} on ${item.date}`}
      onMouseDown={() => console.log("🖱️ Card mouse down")}
      onMouseUp={() => console.log("🖱️ Card mouse up")}
    >
      <span className="card__badge">{item.status.toUpperCase()}</span>

      {canModify && (
        <div className="card__menu" ref={menuRef}>
          <button
            className="card__menu-btn"
            onClick={handleMenuClick}
            aria-label="Event options"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="3" cy="8" r="1.5" fill="currentColor" />
              <circle cx="8" cy="8" r="1.5" fill="currentColor" />
              <circle cx="13" cy="8" r="1.5" fill="currentColor" />
            </svg>
          </button>

          {showMenu && (
            <div className="card__dropdown">
              <button onClick={handleEdit} className="dropdown-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M11.013 1.427a1.75 1.75 0 012.474 0l1.086 1.086a1.75 1.75 0 010 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 01-.927-.928l.929-3.25a1.75 1.75 0 01.445-.758l8.61-8.61z"
                    fill="currentColor"
                  />
                </svg>
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="dropdown-item dropdown-item--danger"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M5.5 5.5A.5.5 0 016 6v6a.5.5 0 01-1 0V6a.5.5 0 01.5-.5zm2.5 0a.5.5 0 01.5.5v6a.5.5 0 01-1 0V6a.5.5 0 01.5-.5zm3 .5a.5.5 0 00-1 0v6a.5.5 0 001 0V6z"
                    fill="currentColor"
                  />
                  <path
                    fillRule="evenodd"
                    d="M14.5 3a1 1 0 01-1 1H13v9a2 2 0 01-2 2H5a2 2 0 01-2-2V4h-.5a1 1 0 01-1-1V2a1 1 0 011-1H5a1 1 0 011-1h4a1 1 0 011 1h2.5a1 1 0 011 1v1zM4.118 4L4 4.059V13a1 1 0 001 1h6a1 1 0 001-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"
                    fill="currentColor"
                  />
                </svg>
                Delete
              </button>
            </div>
          )}
        </div>
      )}
      <img
        className="card__img"
        src={item.image}
        alt={item.title}
        loading="lazy"
        onError={handleImgError}
        referrerPolicy="no-referrer"
      />
      <div className="card__body">
        <h3 className="card__title">{item.title}</h3>
        <div className="card__meta">
          {new Date(item.date).toLocaleDateString()}
          {item.laps && <span className="card__laps">• {item.laps} Laps</span>}
        </div>
        <p className="card__desc">{item.description}</p>
      </div>
    </div>
  );
}

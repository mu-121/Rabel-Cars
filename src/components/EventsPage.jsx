import React, { useState, useEffect } from "react";
import { fetchEvents, deleteEvent } from "../services/eventService";
import EventCard from "./EventCard";
import CreateEventForm from "./CreateEventForm";
import { useToast } from "./Toast";

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // Fetch events from API on component mount
  useEffect(() => {
    const loadEvents = async () => {
      try {
        setLoading(true);
        const fetchedEvents = await fetchEvents();
        setEvents(fetchedEvents);
      } catch (error) {
        console.error("Failed to load events:", error);
        // Keep empty array on error
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, []);

  const handleEventCreated = async (newEvent) => {
    try {
      // Refresh the events list from API after creating/editing
      const fetchedEvents = await fetchEvents();
      setEvents(fetchedEvents);
      setEditingEvent(null);
      setShowCreateForm(false);
    } catch (error) {
      console.error("Error handling event creation:", error);
    }
  };

  const handleEditEvent = (event) => {
    setEditingEvent(event);
    setShowCreateForm(true);
  };

  const handleDeleteEvent = async (eventId) => {
    // Find the event to check ownership
    const eventToDelete = events.find((event) => event.id === eventId);

    if (!eventToDelete) {
      showToast("Event not found", "error");
      return;
    }

    // Check if user owns this event
    // Compare by email since user.uid and event.createdBy formats don't match
    const userEmail = user.email;
    const eventEmail = eventToDelete.email;

    if (userEmail !== eventEmail && !eventId.startsWith("custom_")) {
      showToast("You're not the creator of this event", "error");
      return;
    }

    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
        await deleteEvent(eventId);
        // Refresh the events list after successful deletion
        const fetchedEvents = await fetchEvents();
        setEvents(fetchedEvents);
        showToast("Event deleted successfully", "success");
      } catch (error) {
        console.error("Error deleting event:", error);
        showToast("Failed to delete event", "error");
      }
    }
  };

  const filteredEvents = events.filter((event) => {
    switch (activeTab) {
      case "upcoming":
        return event.status === "upcoming";
      case "current":
        return event.status === "current" || event.status === "ongoing";
      case "past":
        return event.status === "past";
      default:
        return true;
    }
  });

  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div className="events-page">
      {/* Header */}
      <header className="events-header">
        <div className="events-nav">
          <div className="brand">
            <span className="brand__dot" />
            Gaming Platform
          </div>
          <div className="nav-actions">
            <span className="user-welcome">Welcome, {user.email}</span>
            <button
              className="cta cta--primary"
              onClick={() => setShowCreateForm(true)}
            >
              Create Event
            </button>
            <button className="cta cta--secondary" onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Events Content */}
      <main className="events-main">
        <div className="container">
          <div className="events-intro">
            <h1 className="events-page-title">RC Games</h1>
            <p className="events-page-subtitle">
              Compete in the most exciting tournaments and create your own
              events
            </p>
          </div>

          {/* Event Tabs */}
          <div className="event-tabs">
            <button
              className={`tab ${activeTab === "all" ? "tab--active" : ""}`}
              onClick={() => setActiveTab("all")}
            >
              All Events
            </button>
            <button
              className={`tab ${activeTab === "upcoming" ? "tab--active" : ""}`}
              onClick={() => setActiveTab("upcoming")}
            >
              Upcoming
            </button>
            <button
              className={`tab ${activeTab === "current" ? "tab--active" : ""}`}
              onClick={() => setActiveTab("current")}
            >
              Live Events
            </button>
            <button
              className={`tab ${activeTab === "past" ? "tab--active" : ""}`}
              onClick={() => setActiveTab("past")}
            >
              Past Events
            </button>
          </div>

          {/* Events Grid */}
          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Loading events...</p>
            </div>
          ) : (
            <>
              <div className="events-grid">
                {filteredEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    item={event}
                    isAuthenticated={true}
                    currentUserId={user.uid}
                    onEdit={handleEditEvent}
                    onDelete={handleDeleteEvent}
                    showActions={true}
                  />
                ))}
              </div>

              {filteredEvents.length === 0 && (
                <div className="no-events">
                  <h3>No events found</h3>
                  <p>No events in this category yet.</p>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* Create Event Modal */}
      {showCreateForm && (
        <CreateEventForm
          onEventCreated={handleEventCreated}
          onClose={() => {
            setShowCreateForm(false);
            setEditingEvent(null);
          }}
          editingEvent={editingEvent}
        />
      )}
    </div>
  );
}

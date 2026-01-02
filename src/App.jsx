import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import EventSection from "./components/EventSection.jsx";
import Login from "./components/Login.jsx";
import EventsPage from "./components/EventsPage.jsx";
import CreateEventForm from "./components/CreateEventForm.jsx";
import EventDetailsModal from "./components/EventDetailsModal.jsx";
import UserProfileWidget from "./components/UserProfileWidget.jsx";
import { useToast } from "./components/Toast.jsx";
import { fetchEvents, deleteEvent } from "./services/eventService.js";

function LandingPage({ isAuthenticated }) {
  const [eventList, setEventList] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // Debug logging
  console.log("App.jsx Debug:", {
    user,
    userId: user?._id,
    isAuthenticated,
  });

  // Fetch events from API on component mount
  useEffect(() => {
    const loadEvents = async () => {
      try {
        setLoading(true);
        const events = await fetchEvents();
        setEventList(events);
      } catch (error) {
        console.error("Failed to load events:", error);
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, []);

  const upcoming = eventList.filter((e) => e.status === "upcoming");
  const current = eventList.filter(
    (e) => e.status === "current" || e.status === "ongoing"
  );
  const past = eventList.filter((e) => e.status === "past");

  const handleOpenCreate = () => {
    const isLoggedIn = Boolean(localStorage.getItem("user"));
    if (!isLoggedIn) {
      window.location.href = "/login";
      return;
    }
    setShowCreateForm(true);
  };

  const handleEventCreated = async () => {
    try {
      const events = await fetchEvents();
      setEventList(events);
      setEditingEvent(null);
      setShowCreateForm(false);
    } catch (error) {
      console.error("Error handling event creation:", error);
    }
  };

  const openDetails = (evt) => setSelectedEvent(evt);
  const closeDetails = () => setSelectedEvent(null);
  const openEditFromDetails = (evt) => {
    setSelectedEvent(null);
    setEditingEvent(evt);
    const isLoggedIn = Boolean(localStorage.getItem("user"));
    if (!isLoggedIn) {
      window.location.href = "/login";
      return;
    }
    setShowCreateForm(true);
  };

  const handleEditEvent = (event) => {
    setEditingEvent(event);
    const isLoggedIn = Boolean(localStorage.getItem("user"));
    if (!isLoggedIn) {
      window.location.href = "/login";
      return;
    }
    setShowCreateForm(true);
  };

  const handleDeleteEvent = async (eventId) => {
    // Find the event to check ownership
    const eventToDelete = eventList.find(
      (event) => event._id === eventId || event.id === eventId
    );

    console.log("Delete Event Debug:", {
      eventId,
      eventToDelete,
      userId: user?._id,
      eventCreatedBy: eventToDelete?.createdBy,
      ownershipMatch: eventToDelete?.createdBy === user?._id,
      isCustomEvent: eventId.startsWith("custom_"),
    });

    if (!eventToDelete) {
      showToast("Event not found", "error");
      return;
    }

    // Ownership check
    const userId = user?._id;
    const eventCreatedBy = eventToDelete.createdBy;

    if (userId !== eventCreatedBy && !eventId.startsWith("custom_")) {
      showToast("You're not the creator of this event", "error");
      return;
    }

    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
        await deleteEvent(eventToDelete); // pass the full event object
        const events = await fetchEvents();
        setEventList(events);
        showToast("Event deleted successfully", "success");
      } catch (error) {
        console.error("Error deleting event:", error);
        showToast("Failed to delete event", "error");
      }
    }
  };

  return (
    <div className="app" id="top">
      <NavBar />
      <UserProfileWidget isAuthenticated={isAuthenticated} />

      <main>
        <section id="events" className="events events--top">
          <div className="events__header">
            <h2 className="events__title">RV Events</h2>
            <div className="events__actions">
              <button className="cta cta--primary" onClick={handleOpenCreate}>
                Create Event
              </button>
            </div>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Loading events...</p>
            </div>
          ) : (
            <>
              <EventSection
                title="Upcoming Events"
                items={upcoming}
                accent="--accent-blue"
                isAuthenticated={isAuthenticated}
                onItemClick={openDetails}
                onEdit={handleEditEvent}
                onDelete={handleDeleteEvent}
                showActions={isAuthenticated}
                currentUserId={user?._id}
              />
              <EventSection
                title="Live Events"
                items={current}
                accent="--accent-green"
                isAuthenticated={isAuthenticated}
                onItemClick={openDetails}
                onEdit={handleEditEvent}
                onDelete={handleDeleteEvent}
                showActions={isAuthenticated}
                currentUserId={user?._id}
              />
              <EventSection
                title="Past Events"
                items={past}
                accent="--accent-purple"
                isAuthenticated={isAuthenticated}
                onItemClick={openDetails}
                onEdit={handleEditEvent}
                onDelete={handleDeleteEvent}
                showActions={isAuthenticated}
                currentUserId={user?._id}
              />
            </>
          )}
        </section>
      </main>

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

      {selectedEvent && (
        <EventDetailsModal event={selectedEvent} onClose={closeDetails} />
      )}
    </div>
  );
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      setIsAuthenticated(true);
    }
  }, []);

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<LandingPage isAuthenticated={isAuthenticated} />}
        />
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/" replace />
            ) : (
              <Login setIsAuthenticated={setIsAuthenticated} />
            )
          }
        />
        <Route
          path="/events"
          element={
            isAuthenticated ? <EventsPage /> : <Navigate to="/login" replace />
          }
        />
      </Routes>
    </Router>
  );
}

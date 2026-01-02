import React, { useState, useEffect } from "react";
import { useToast } from "./Toast.jsx";
import { createPortal } from "react-dom";
import { buildApiUrl, API_ENDPOINTS } from "../config/api.js";
import { createEvent, updateEvent } from "../services/eventService.js";

export default function CreateEventForm({
  onEventCreated,
  onClose,
  editingEvent = null,
}) {
  const { showToast } = useToast();
  // Helper function to format datetime for input
  const formatDateTimeForInput = (dateTimeString) => {
    if (!dateTimeString) return "";
    const date = new Date(dateTimeString);
    // Format as YYYY-MM-DDTHH:MM for datetime-local input
    return date.toISOString().slice(0, 16);
  };

  const [formData, setFormData] = useState(() => {
    if (editingEvent) {
      return {
        ...editingEvent,
        startTime: formatDateTimeForInput(
          editingEvent.startTime || editingEvent.date
        ),
        endTime: formatDateTimeForInput(editingEvent.endTime),
        rules: editingEvent.rules || {
          maxPlayers: 10,
          rankBased: true,
          gameMode: "battle-royale",
          duration: 300,
        },
        rewards: editingEvent.rewards || {
          type: "coins",
          value: 100,
        },
      };
    }
    return {
      name: "",
      laps: 1,
      startTime: "",
      endTime: "",
      status: "upcoming",
      picture: "",
      imageFile: null, // For file upload
      // Provide safe defaults so nested bindings don't crash
      rules: {
        maxPlayers: 10,
        rankBased: true,
        gameMode: "battle-royale",
        duration: 300,
      },
      rewards: {
        type: "coins",
        value: 100,
      },
    };
  });

  const [errors, setErrors] = useState({});

  // Update form data when editingEvent changes
  useEffect(() => {
    if (editingEvent) {
      console.log("Editing event data:", editingEvent);
      setFormData({
        ...editingEvent,
        startTime: formatDateTimeForInput(
          editingEvent.startTime || editingEvent.date
        ),
        endTime: formatDateTimeForInput(editingEvent.endTime),
        rules: editingEvent.rules || {
          maxPlayers: 10,
          rankBased: true,
          gameMode: "battle-royale",
          duration: 300,
        },
        rewards: editingEvent.rewards || {
          type: "coins",
          value: 100,
        },
      });
    } else {
      // Reset form for new event
      setFormData({
        name: "",
        laps: 1,
        startTime: "",
        endTime: "",
        status: "upcoming",
        picture: "",
        imageFile: null,
        rules: {
          maxPlayers: 10,
          rankBased: true,
          gameMode: "battle-royale",
          duration: 300,
        },
        rewards: {
          type: "coins",
          value: 100,
        },
      });
    }
  }, [editingEvent]);

  const gameModesOptions = [
    "battle-royale",
    "team-deathmatch",
    "capture-flag",
    "survival",
    "racing",
    "puzzle",
  ];

  const rewardTypes = ["coins", "trophy", "badge", "skin", "title"];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]:
            type === "checkbox"
              ? checked
              : type === "number"
              ? parseInt(value) || 0
              : value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]:
          type === "checkbox"
            ? checked
            : type === "number"
            ? parseInt(value) || 0
            : value,
      }));
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        // 5MB limit
        setErrors((prev) => ({
          ...prev,
          image: "Image size must be less than 5MB",
        }));
        return;
      }

      // Store the file for upload
      setFormData((prev) => ({
        ...prev,
        imageFile: file,
        picture: URL.createObjectURL(file), // For preview
      }));
      setErrors((prev) => ({ ...prev, image: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Basic validation
    if (!formData.name.trim()) {
      newErrors.name = "Event name is required";
    }

    if (!formData.laps || formData.laps < 1) {
      newErrors.laps = "Number of laps must be at least 1";
    }

    if (!formData.startTime) {
      newErrors.startTime = "Start time is required";
    }

    if (!formData.endTime) {
      newErrors.endTime = "End time is required";
    }

    if (formData.startTime && formData.endTime) {
      if (new Date(formData.startTime) >= new Date(formData.endTime)) {
        newErrors.endTime = "End time must be after start time";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const token = user.token;

      if (!token) {
        setError("Please login first to create events");
        setIsLoading(false);
        return;
      }

      let pictureUrl = formData.picture || "";

      // Create or update event
      console.log(editingEvent ? "Updating event..." : "Creating event...");

      const eventData = {
        name: formData.name,
        laps: formData.laps,
        startTime: formData.startTime,
        endTime: formData.endTime,
        status: formData.status,
        picture: pictureUrl,
      };

      console.log("Event data:", eventData);

      let result;
      if (editingEvent) {
        result = await updateEvent(editingEvent.id, eventData);
        console.log("Event updated successfully:", result);
      } else {
        result = await createEvent(eventData);
        console.log("Event created successfully:", result);
      }

      onEventCreated(result);

      showToast(
        editingEvent
          ? "Event updated successfully"
          : "Event created successfully",
        "success"
      );

      onClose();
    } catch (err) {
      console.error("Error creating event:", err);
      setError(err.message || "Failed to create event. Please try again.");
      showToast("Failed to create event", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return createPortal(
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{editingEvent ? "Edit Event" : "Create New Event"}</h2>
          <button type="button" className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <form className="create-event-form" onSubmit={handleSubmit}>
          {/* Basic Event Information */}
          <div className="form-section">
            <h3>Event Details</h3>

            <div className="form-group">
              <label htmlFor="name">Event Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter event name"
                className={errors.name ? "error" : ""}
              />
              {errors.name && (
                <span className="error-message">{errors.name}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="laps">Number of Laps *</label>
              <input
                type="number"
                id="laps"
                name="laps"
                value={formData.laps}
                onChange={handleInputChange}
                min="1"
                placeholder="Enter number of laps"
                className={errors.laps ? "error" : ""}
              />
              {errors.laps && (
                <span className="error-message">{errors.laps}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="image">Event Image</label>
              <div className="image-upload-container">
                <input
                  type="file"
                  id="image"
                  name="image"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="image-input"
                />
                <label htmlFor="image" className="image-upload-label">
                  {formData.picture ? (
                    <div className="image-preview">
                      <img src={formData.picture} alt="Event preview" />
                      <div className="image-overlay">
                        <span>Change Image</span>
                      </div>
                    </div>
                  ) : (
                    <div className="image-placeholder">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 2h12a2 2 0 012 2v16a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2z"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>Upload Image</span>
                      <small>Max 5MB, JPG/PNG</small>
                    </div>
                  )}
                </label>
                {errors.image && (
                  <span className="error-message">{errors.image}</span>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="startTime">Start Time *</label>
                <input
                  type="datetime-local"
                  id="startTime"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleInputChange}
                  className={errors.startTime ? "error" : ""}
                />
                {errors.startTime && (
                  <span className="error-message">{errors.startTime}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="endTime">End Time *</label>
                <input
                  type="datetime-local"
                  id="endTime"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleInputChange}
                  className={errors.endTime ? "error" : ""}
                />
                {errors.endTime && (
                  <span className="error-message">{errors.endTime}</span>
                )}
              </div>
            </div>
          </div>

          {/* Event Rules */}
          <div className="form-section">
            <h3>Game Rules</h3>

            <div className="form-group">
              <label htmlFor="rules.maxPlayers">Max Players *</label>
              <input
                type="number"
                id="rules.maxPlayers"
                name="rules.maxPlayers"
                value={formData.rules.maxPlayers}
                onChange={handleInputChange}
                min="2"
                max="100"
                className={errors.maxPlayers ? "error" : ""}
              />
              {errors.maxPlayers && (
                <span className="error-message">{errors.maxPlayers}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="rules.gameMode">Game Mode</label>
              <select
                id="rules.gameMode"
                name="rules.gameMode"
                value={formData.rules.gameMode}
                onChange={handleInputChange}
              >
                {gameModesOptions.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode
                      .split("-")
                      .map(
                        (word) => word.charAt(0).toUpperCase() + word.slice(1)
                      )
                      .join(" ")}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="rules.rankBased"
                  checked={formData.rules.rankBased}
                  onChange={handleInputChange}
                />
                <span className="checkbox-text">Rank-based matchmaking</span>
              </label>
            </div>
          </div>

          {/* Event Rewards */}
          <div className="form-section">
            <h3>Rewards</h3>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="rewards.type">Reward Type *</label>
                <select
                  id="rewards.type"
                  name="rewards.type"
                  value={formData.rewards.type}
                  onChange={handleInputChange}
                  className={errors.rewardType ? "error" : ""}
                >
                  {rewardTypes.map((type) => (
                    <option key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </option>
                  ))}
                </select>
                {errors.rewardType && (
                  <span className="error-message">{errors.rewardType}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="rewards.value">Reward Value *</label>
                <input
                  type="number"
                  id="rewards.value"
                  name="rewards.value"
                  value={formData.rewards.value}
                  onChange={handleInputChange}
                  min="1"
                  placeholder="Enter reward amount"
                  className={errors.rewardValue ? "error" : ""}
                />
                {errors.rewardValue && (
                  <span className="error-message">{errors.rewardValue}</span>
                )}
              </div>
            </div>
          </div>

          {/* Event Status */}
          {/* <div className="form-section">
            <h3>Event Status</h3>
            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleInputChange}
              >
                <option value="upcoming">Upcoming</option>
                <option value="ongoing">Ongoing</option>
                <option value="past">Past</option>
              </select>
            </div>
          </div> */}

          {/* Error Display */}
          {error && (
            <div
              className="error-message"
              style={{
                marginBottom: "1rem",
                padding: "0.75rem",
                backgroundColor: "#fee",
                border: "1px solid #fcc",
                borderRadius: "4px",
              }}
            >
              {error}
            </div>
          )}

          {/* Form Actions */}
          <div className="form-actions">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn--primary"
              disabled={isLoading}
            >
              {isLoading
                ? editingEvent
                  ? "Updating..."
                  : "Creating..."
                : editingEvent
                ? "Update Event"
                : "Create Event"}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}

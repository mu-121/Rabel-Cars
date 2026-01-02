import { buildApiUrl, API_ENDPOINTS } from "../config/api.js";
import { getRandomGamingImage } from "../data/gamingImages.js";

// Utility function to validate and get user token
const getValidToken = () => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const token = user.token;

  if (!token) {
    localStorage.removeItem("user");
    window.location.href = "/login";
    throw new Error("Authentication token not found. Redirecting to login.");
  }

  return token;
};

// Function to transform API event data to match our component structure
const transformEventData = (apiEvent) => {
  const normalizedStatus =
    apiEvent.status === "ongoing" ? "current" : apiEvent.status;

  return {
    id: apiEvent._id, // for frontend usage
    _id: apiEvent._id, // keep DB _id for API calls
    title: apiEvent.name,
    date: apiEvent.startTime,
    startTime: apiEvent.startTime,
    endTime: apiEvent.endTime,
    description: apiEvent.description || `${apiEvent.name}`,
    image: getRandomGamingImage(),
    link: "#",
    status: normalizedStatus,
    joinedCount: apiEvent.joinedUsers ? apiEvent.joinedUsers.length : 0,
    laps: apiEvent.laps,
    createdBy: apiEvent.createdBy,
    email: apiEvent.email,
    createdAt: apiEvent.createdAt,
    updatedAt: apiEvent.updatedAt,
  };
};

// Fetch all events
export const fetchEvents = async () => {
  try {
    const url = buildApiUrl(API_ENDPOINTS.GET_EVENTS);
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const transformedEvents = data.map(transformEventData);
    return transformedEvents;
  } catch (error) {
    console.error("Error fetching events:", error);
    return [];
  }
};

// Create event
export const createEvent = async (eventData) => {
  try {
    const token = getValidToken();

    const url = buildApiUrl(API_ENDPOINTS.CREATE_EVENT);
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };

    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(eventData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("user");
        window.location.href = "/login";
        throw new Error("Authentication failed. Please log in again.");
      }

      throw new Error(
        errorData.message || `HTTP error! status: ${response.status}`
      );
    }

    const data = await response.json();
    return transformEventData(data);
  } catch (error) {
    console.error("Error creating event:", error);
    throw error;
  }
};

// Update event
export const updateEvent = async (eventId, eventData) => {
  try {
    const token = getValidToken();

    const url = `${buildApiUrl(API_ENDPOINTS.UPDATE_EVENT)}/${eventId}`;
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };

    const response = await fetch(url, {
      method: "PATCH",
      headers,
      body: JSON.stringify(eventData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("user");
        window.location.href = "/login";
        throw new Error("Authentication failed. Please log in again.");
      }

      throw new Error(
        errorData.message || `HTTP error! status: ${response.status}`
      );
    }

    const data = await response.json();
    return transformEventData(data);
  } catch (error) {
    console.error("Error updating event:", error);
    throw error;
  }
};

// Delete event
export const deleteEvent = async (event) => {
  try {
    const token = getValidToken();
    const eventId = event._id; // use DB id

    const url = `${buildApiUrl(API_ENDPOINTS.DELETE_EVENT)}/${eventId}`;
    const headers = { Authorization: `Bearer ${token}` };

    const response = await fetch(url, { method: "DELETE", headers });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("user");
        window.location.href = "/login";
        throw new Error("Authentication failed. Please log in again.");
      }

      throw new Error(
        errorData.message || `HTTP error! status: ${response.status}`
      );
    }

    return true;
  } catch (error) {
    console.error("Error deleting event:", error);
    throw error;
  }
};

import { buildApiUrl, API_ENDPOINTS } from "../config/api.js";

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

// Fetch user profile
export const fetchUserProfile = async () => {
  try {
    const token = getValidToken();
    const url = buildApiUrl("/api/auth/profile");

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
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
    return data;
  } catch (error) {
    console.error("Error fetching user profile:", error);
    throw error;
  }
};

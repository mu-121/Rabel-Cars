import React, { useState, useEffect } from "react";
import { fetchUserProfile } from "../services/profileService.js";

export default function UserProfileWidget({ isAuthenticated }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      loadProfile();
    }
  }, [isAuthenticated]);

  const loadProfile = async () => {
    try {
      setLoading(true);
      setError("");
      const profileData = await fetchUserProfile();
      setProfile(profileData);
    } catch (err) {
      console.error("Error loading profile:", err);
      setError(err.message || "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) return null;

  return (
    <div className="user-profile-widget">
      <div
        className="profile-trigger"
        onClick={() => setIsExpanded(!isExpanded)}
        title="User Profile"
      >
        {loading ? (
          <div className="profile-loading">
            <div className="loading-spinner-small"></div>
          </div>
        ) : profile ? (
          <div className="profile-avatar-small">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </div>
        ) : (
          <div className="profile-avatar-small error">!</div>
        )}
      </div>

      {isExpanded && (
        <div className="profile-dropdown">
          <div className="profile-dropdown-content">
            {error ? (
              <div className="profile-error">
                <p>{error}</p>
                <button
                  className="btn btn--small btn--primary"
                  onClick={loadProfile}
                >
                  Retry
                </button>
              </div>
            ) : profile ? (
              <div className="simple-profile">
                <div className="simple-avatar">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <div className="simple-name">{profile.username || "User"}</div>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

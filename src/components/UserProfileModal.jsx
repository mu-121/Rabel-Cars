import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { fetchUserProfile } from "../services/profileService.js";

export default function UserProfileModal({ isOpen, onClose }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      loadProfile();
    }
  }, [isOpen]);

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

  if (!isOpen) return null;

  return createPortal(
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-content user-profile-modal">
        <div className="modal-header">
          <h2>User Profile</h2>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="user-profile__body">
          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Loading profile...</p>
            </div>
          ) : error ? (
            <div className="error-message">
              <p>{error}</p>
              <button className="btn btn--primary" onClick={loadProfile}>
                Retry
              </button>
            </div>
          ) : profile ? (
            <div className="profile-info">
              <div className="profile-avatar">
                <div className="avatar-placeholder">
                  {profile.username
                    ? profile.username.charAt(0).toUpperCase()
                    : "U"}
                </div>
              </div>
              <div className="profile-details">
                <h3 className="profile-username">
                  {profile.username || "User"}
                </h3>
                {profile.email && (
                  <p className="profile-email">{profile.email}</p>
                )}
                {profile.createdAt && (
                  <p className="profile-joined">
                    Joined: {new Date(profile.createdAt).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>
          ) : null}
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

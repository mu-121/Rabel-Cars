import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { buildApiUrl, API_ENDPOINTS } from "../config/api.js";

export default function Login({ setIsAuthenticated }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    username: "",
  });
  const [isSignUp, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      if (isSignUp) {
        if (!formData.username) {
          setError("Username is required for registration");
          setIsLoading(false);
          return;
        }

        const url = buildApiUrl(API_ENDPOINTS.REGISTER);
        console.log("Registering with URL:", url);
        console.log("Request body:", {
          email: formData.email,
          password: formData.password,
          username: formData.username,
        });

        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
            username: formData.username,
          }),
        });

        console.log("Response status:", response.status);
        console.log("Response headers:", response.headers);

        if (response.ok) {
          const data = await response.json();
          console.log("Registration successful:", data);
          setSuccess("Account created successfully! Please sign in.");
          setIsSignUp(false);

          setFormData({
            email: "",
            password: "",
            username: "",
          });
        } else {
          let errorMessage = "Registration failed. Please try again.";
          try {
            const data = await response.json();
            errorMessage = data.message || data.error || errorMessage;
            console.log("Registration error response:", data);
          } catch (parseError) {
            console.log("Could not parse error response:", parseError);
            errorMessage = `Server error (${response.status}): ${response.statusText}`;
          }
          setError(errorMessage);
        }
      } else {
        // Handle login with actual API
        const url = buildApiUrl(API_ENDPOINTS.LOGIN);
        console.log("Logging in with URL:", url);
        console.log("Request body:", {
          email: formData.email,
          password: formData.password,
        });

        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
        });

        console.log("Login response status:", response.status);
        console.log("Login response headers:", response.headers);

        if (response.ok) {
          const data = await response.json();
          console.log("Login successful:", data);

          const userData = {
            email: formData.email,
            uid: data.user?.id || data.id || "user_" + Date.now(),
            token: data.token || data.accessToken,
            ...data.user,
          };

          console.log("Saving user data to localStorage:", userData);
          localStorage.setItem("user", JSON.stringify(userData));

          // Verify token was saved
          const savedUser = JSON.parse(localStorage.getItem("user"));
          console.log("Token saved successfully:", !!savedUser.token);
          setIsAuthenticated(true);
          navigate("/");
        } else {
          let errorMessage = "Login failed. Please check your credentials.";
          try {
            const data = await response.json();
            errorMessage = data.message || data.error || errorMessage;
            console.log("Login error response:", data);
          } catch (parseError) {
            console.log("Could not parse login error response:", parseError);
            errorMessage = `Server error (${response.status}): ${response.statusText}`;
          }
          setError(errorMessage);
        }
      }
    } catch (err) {
      console.error("Auth error:", err);
      if (err.name === "TypeError" && err.message.includes("fetch")) {
        setError(
          `Cannot connect to server at ${buildApiUrl(
            API_ENDPOINTS.REGISTER
          )}. Please check if your backend is running on localhost:7000.`
        );
      } else if (err.name === "TypeError" && err.message.includes("CORS")) {
        setError(
          `CORS error: Your backend needs to allow requests from ${window.location.origin}. Please update your backend CORS settings.`
        );
      } else {
        setError(
          `Network error: ${err.message}. Please check your connection and try again.`
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-background">
        <div className="auth-grid" />
        <div className="auth-glow" />
      </div>

      <div className="auth-content">
        <div className="auth-card">
          <div className="auth-header">
            <div className="brand">
              <span className="brand__dot" />
              Gaming Platform
            </div>
            <h1 className="auth-title">
              {isSignUp ? "Create Account" : "Welcome Back"}
            </h1>
            <p className="auth-subtitle">
              {isSignUp
                ? "Join thousands of gamers competing in epic tournaments"
                : "Sign in to access exclusive RC gaming events"}
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {isSignUp && (
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your username"
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                placeholder="Enter your password"
              />
            </div>

            {isSignUp && (
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  required
                  placeholder="Confirm your password"
                />
              </div>
            )}

            {/* Error and Success Messages */}
            {error && (
              <div className="auth-message auth-message--error">{error}</div>
            )}
            {success && (
              <div className="auth-message auth-message--success">
                {success}
              </div>
            )}

            <button type="submit" className="auth-btn" disabled={isLoading}>
              {isLoading
                ? isSignUp
                  ? "Creating Account..."
                  : "Signing In..."
                : isSignUp
                ? "Create Account"
                : "Sign In"}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              {isSignUp ? "Already have an account?" : "Don't have an account?"}
              <button
                type="button"
                className="auth-link"
                onClick={() => setIsSignUp(!isSignUp)}
              >
                {isSignUp ? "Sign In" : "Sign Up"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

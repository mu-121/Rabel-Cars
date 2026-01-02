export const API_BASE_URL = ""; // Use proxy from vite.config.js

export const API_ENDPOINTS = {
  REGISTER: "/api/auth/register",
  LOGIN: "/api/auth/login",
  UPLOAD_SINGLE: "/api/upload/single",
  CREATE_EVENT: "/api/events",
  GET_EVENTS: "/api/events",
  UPDATE_EVENT: "/api/events",
  DELETE_EVENT: "/api/events",
};

export const buildApiUrl = (endpoint) => {
  return `${API_BASE_URL}${endpoint}`;
};

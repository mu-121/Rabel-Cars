# Troubleshooting Guide

## Registration Error: "Network error. Please check your connection and try again."

### Issue Identified: CORS Configuration

Your backend is running correctly and responding to requests, but there's a CORS (Cross-Origin Resource Sharing) issue.

**Current Situation:**

- Frontend running on: `http://localhost:3003`
- Backend running on: `http://localhost:7000`
- Backend CORS configured for: `http://localhost:3000`

### Solutions:

#### Option 1: Update Backend CORS Settings (Recommended)

Update your backend CORS configuration to allow requests from port 3003:

```javascript
// In your backend CORS configuration
const corsOptions = {
  origin: [
    "http://localhost:3000",
    "http://localhost:3001",
    "http://localhost:3002",
    "http://localhost:3003", // Add this line
    "http://localhost:5173", // Vite default port
  ],
  credentials: true,
};
```

Or for development, you can allow all localhost ports:

```javascript
const corsOptions = {
  origin: /^http:\/\/localhost:\d+$/,
  credentials: true,
};
```

#### Option 2: Force Frontend to Use Port 3000

Stop your current dev server and start it on port 3000:

```bash
npm run dev -- --port 3000
```

#### Option 3: Use Vite Proxy (Alternative)

Add a proxy configuration to your `vite.config.js`:

```javascript
export default {
  // ... existing config
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:7000",
        changeOrigin: true,
        secure: false,
      },
    },
  },
};
```

Then update your API config to use relative URLs:

```javascript
export const API_BASE_URL = ""; // Use relative URLs
```

### Testing the Fix

1. Try registering again after implementing one of the solutions above
2. Check the browser console for detailed error messages
3. The registration should work and show "Account created successfully!"

### Current Backend Response

Your backend is working correctly and returns:

- Status: 201 Created
- Response: `{"message":"User registered successfully","user":{...}}`

The only issue is the CORS configuration mismatch.

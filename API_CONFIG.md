# API Configuration

## Changing the Backend URL

To change the backend API URL for deployment, edit the `src/config/api.js` file:

### For Local Development (Current Setup)

```javascript
// Uses Vite proxy - no CORS issues
export const API_BASE_URL = "";
```

The Vite proxy in `vite.config.js` automatically forwards `/api/*` requests to `http://localhost:7000`.

### For Production Deployment

```javascript
export const API_BASE_URL = "https://your-backend-domain.com";
```

### For Staging Environment

```javascript
export const API_BASE_URL = "https://staging.your-backend-domain.com";
```

## Current API Endpoints

- **Registration**: `POST /api/auth/register`

  - Body: `{ "email": "user@example.com", "password": "password123", "username": "username" }`

- **Login**: `POST /api/auth/login` (placeholder - not implemented yet)

## Usage

The configuration is automatically imported and used in the Login component. No additional changes are needed in other files when updating the base URL.

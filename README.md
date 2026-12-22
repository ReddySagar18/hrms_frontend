# HRMS Frontend

React + Vite frontend for the Human Resource Management System API.

## Features
- Login with employee ID and password; stores the returned bearer token in session storage
- Role-specific HR and Employee route layouts
- HR screens for employee, department, designation, team, project and asset administration
- Employee dashboard reads profile, assigned projects and assigned assets from the API
- Shared API request helper attaches JWT and handles API errors / expired sessions
- Employee activation route is supported by backend API; activation UI integration should be verified in the running app

## Stack
React, React Router, Vite, JavaScript, CSS.

## Run locally
1. Install Node.js (LTS).
2. Install dependencies: `npm install`
3. Ensure backend is running at `http://127.0.0.1:8000`
4. Start dev server: `npm run dev`
5. Build production assets: `npm run build`
6. Lint: `npm run lint`

## API configuration
The API base URL is currently configured in `src/services/api.js` and `src/pages/login.jsx` for local development. Update both to the deployed API URL before deployment; ideally consolidate login to use the shared API client.

## Limitations to verify
- Password reset is not implemented; the page now gives honest HR-contact guidance.
- Employee dashboard depends on the logged-in employee ID being saved by login and on API response fields returned by backend.
- Validate all routes and CRUD flows against a running backend and real PostgreSQL data before presenting as production-ready.

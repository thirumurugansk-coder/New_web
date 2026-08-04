<<<<<<< HEAD
# TourSafe AI — Authentication & User Management

A production-ready authentication and user-management module for a Smart Tourism platform, built with the MERN stack + JWT + Google OAuth 2.0.

## Tech Stack
- **Frontend:** React.js (Vite), Tailwind CSS, React Router, Axios, Context API, Lucide React icons
- **Backend:** Node.js, Express.js
- **Database:** MongoDB + Mongoose
- **Auth:** JWT (access tokens) + Google OAuth 2.0 (Google Identity Services)
- **Security:** bcryptjs password hashing, httpOnly cookies, protected routes

## Folder Structure
```
toursafe-ai/
├── backend/
│   ├── config/db.js
│   ├── models/            # User, UserPreference, SavedTrip
│   ├── middleware/         # auth (JWT), errorHandler
│   ├── controllers/        # auth, user, preference, trip
│   ├── routes/             # auth, users, preferences, saved-trips
│   ├── utils/generateToken.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/     # Navbar, Sidebar, Footer, ProfileCard, TripCard,
    │   │                     ProtectedRoute, LoadingSpinner, Toast, Modal, DashboardLayout
    │   ├── pages/           # Landing, Login, Signup, Dashboard, Profile, Settings, SavedTrips
    │   ├── context/AuthContext.jsx
    │   ├── services/        # api.js, authService, userService, preferenceService, tripService
    │   ├── App.jsx, main.jsx, index.css
    ├── .env.example
    ├── tailwind.config.js
    └── package.json
```

## 1. Prerequisites
- Node.js 18+
- A MongoDB instance (local `mongod` or a free MongoDB Atlas cluster)
- A Google Cloud project with an OAuth 2.0 Client ID (for Google Sign-In)

## 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```
Edit `backend/.env`:
```
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb://127.0.0.1:27017/toursafe_ai
JWT_SECRET=replace_this_with_a_long_random_secret
JWT_EXPIRE=1d
JWT_EXPIRE_REMEMBER=30d
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
```
Start the API:
```bash
npm run dev      # nodemon, auto-restarts
# or
npm start
```
The API runs at `http://localhost:5000`. Visiting `/` should return `{ "success": true, "message": "TourSafe AI API is running" }`.

## 3. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
```
Edit `frontend/.env`:
```
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
```
Start the dev server:
```bash
npm run dev
```
The app runs at `http://localhost:5173`.

## 4. Setting up Google OAuth
1. Go to the [Google Cloud Console](https://console.cloud.google.com/) → APIs & Services → Credentials.
2. Create an **OAuth 2.0 Client ID** of type "Web application".
3. Add Authorized JavaScript origins: `http://localhost:5173`.
4. Copy the generated Client ID into **both** `backend/.env` (`GOOGLE_CLIENT_ID`) and `frontend/.env` (`VITE_GOOGLE_CLIENT_ID`).
5. The frontend loads the Google Identity Services script in `index.html` and renders the official Google button on the Login/Signup pages. The backend verifies the returned ID token server-side using `google-auth-library` before creating/linking the account.

## 5. API Reference

### Auth
| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Register with name, email, password, confirmPassword |
| POST | `/api/auth/login` | Login with email, password, rememberMe |
| POST | `/api/auth/google` | Login/register with a Google ID token (`{ credential }`) |
| POST | `/api/auth/logout` | Clear auth cookie |
| GET | `/api/auth/me` | Get current authenticated user (requires Bearer token) |

### Users
| Method | Route | Description |
|---|---|---|
| GET | `/api/users/:id` | Get a user's profile (self only) |
| PUT | `/api/users/:id` | Update name/phone/bio/country/profileImage/password |
| DELETE | `/api/users/:id` | Delete account and all related data |

### Preferences
| Method | Route | Description |
|---|---|---|
| GET | `/api/preferences` | Get the current user's travel preferences |
| POST | `/api/preferences` | Create preferences (first time) |
| PUT | `/api/preferences` | Update preferences (upserts) |

### Saved Trips
| Method | Route | Description |
|---|---|---|
| GET | `/api/saved-trips?search=` | List / search the current user's saved trips |
| POST | `/api/saved-trips` | Save a new trip |
| DELETE | `/api/saved-trips/:id` | Delete a saved trip |

All `/api/users`, `/api/preferences`, and `/api/saved-trips` routes are protected by the `protect` JWT middleware and require an `Authorization: Bearer <token>` header (the frontend Axios instance attaches this automatically).

## 6. Security Notes
- Passwords are hashed with bcrypt (10 salt rounds) and never returned in API responses.
- Password strength is validated both client-side (live meter) and server-side (min 8 chars, upper/lower/number).
- JWT tokens are issued with a short 1-day expiry by default, or 30 days when "Remember Me" is checked.
- Axios automatically logs the user out and redirects to `/login` when a request returns `401` (expired/invalid token) — this implements auto-logout after token expiry.
- On app load, `AuthContext` calls `GET /api/auth/me` if a token is present, implementing auto-login/session restore.
- All user-modifying routes double-check that the authenticated `req.user._id` matches the resource being modified.

## 7. Testing it end-to-end
1. Start MongoDB, then the backend (`npm run dev` in `backend/`), then the frontend (`npm run dev` in `frontend/`).
2. Visit `http://localhost:5173`, click **Get started**, and create an account — password strength is enforced live.
3. You'll be redirected to the Dashboard. Explore **Saved Trips** (create/search/delete), **Profile** (update info, password, and travel preferences), and **Settings** (dark mode, notifications, logout, delete account).
4. Refresh the page — you should remain logged in (auto-login). Log out and log back in with "Remember Me" checked to get a 30-day session.
5. Try the **Sign in with Google** button (requires a valid `GOOGLE_CLIENT_ID` configured in both `.env` files).

Both `backend` and `frontend` were verified to install and build/run without errors before delivery (`npm install` + `vite build` for the frontend, and a full module-load check for the backend).
=======
# My-First-Project
>>>>>>> c9d5ee0cbda8952e38cbd2fdc383efee9cfbf316

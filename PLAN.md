# Moodify - Mood-Based Music Recommendation System

## 1. Project Overview
Moodify is an intelligent music streaming companion that curates playlists based on the user's current emotional state. By leveraging the Spotify API, Moodify offers a seamless interface where users can simply select their mood (Happy, Sad, Energetic, Romantic) and instantly receive a tailored listening experience. The platform also tracks listening history to refine recommendations and provide user insights.

## 2. System Architecture

### Frontend (Client-Side)
- **Architecture**: Single Page Application (SPA).
- **Responsibility**: Handles UI rendering, state management (Auth, Player), and interactions with the Backend and Spotify Player SDK.
- **Communication**: communicating with Custom Backend (for user data/history) and Spotify Web API (for searching/playback).

### Backend (Server-Side)
- **Architecture**: RESTful API Service.
- **Responsibility**: 
  - User Authentication (JWT + Spotify OAuth flows).
  - Business Logic for mapping Moods -> Spotify Search Queries/Parameters.
  - History management (saving played tracks).
  - Proxying sensitive Spotify requests if needed (Token exchange).

### Database
- **Type**: NoSQL Document Store.
- **Entities**:
  - `Users`: Profile info, encryption credentials (if any), auth tokens.
  - `History`: Logs of songs played, timestamp, and associated mood.

## 3. Technology Stack

### Frontend
- **Framework**: React.js (via Vite for fast build tools).
- **Language**: JavaScript (ES6+).
- **Styling**: Tailwind CSS (for rapid, custom design) + Framer Motion (for premium animations).
- **State Management**: React Context API or Zustand.
- **HTTP Client**: Axios.
- **Icons**: Lucide-React or Heroicons.

### Backend
- **Runtime**: Node.js.
- **Framework**: Express.js.
- **Spotify Integration**: `spotify-web-api-node` (official wrapper).
- **Security**: `bcryptjs` (hashing), `jsonwebtoken` (JWT), `cors`, `dotenv`.

### Database
- **Engine**: MongoDB.
- **ODM**: Mongoose.

## 4. Feature Flow

1.  **Onboarding**:
    *   User lands on "Welcome" page with a glassmorphic background.
    *   User clicks "Login with Spotify" or "Sign Up" (Email/Password).
    *   *System authenticates and generates JWT.*

2.  **Dashboard (The Mood Selector)**:
    *   User sees a vibrant, animated grid of moods: **Happy ☀️**, **Sad 🌧️**, **Energetic ⚡**, **Romantic 🌹**.
    *   User selects a mood.

3.  **Recommendation Engine**:
    *   Frontend requests recommendations for the selected mood.
    *   Backend (or Frontend wrapper) calls Spotify API with specific `target_valence`, `target_energy`, `seed_genres` based on selection.
    *   *Result*: A list of tracks is returned.

4.  **Playback & Experience**:
    *   Custom Music Player Bar appears at the bottom.
    *   Background theme adapts to the selected mood (e.g., Blue/Rainy for Sad, Vibrant Yellow/Orange for Happy).
    *   Current song is logged to the database under User History.

5.  **History Loop**:
    *   User visits the "Profile" section.
    *   System fetches past sessions from MongoDB.
    *   Displays "Your Mood Timeline".

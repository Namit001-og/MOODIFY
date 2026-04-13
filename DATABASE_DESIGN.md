# Moodify Database Design

This document outlines the MongoDB schema design for the Moodify application. We will use Mongoose for data modeling.

## 1. Overview
The database will primarily store User Authentication data (linked to Spotify) and a detailed History of user interactions (Mood selections and songs played).

**Database Engine**: MongoDB
**ODM**: Mongoose

## 2. Collections

### A. Users Collection
Stores user profile information and authentication credentials required to interface with the Spotify API on their behalf.

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Yes | specialized Mongoose ID |
| `spotifyId` | String | Yes | Unique ID from Spotify. **Indexed** |
| `displayName` | String | Yes | User's public name |
| `email` | String | Yes | User's email |
| `avatarUrl` | String | No | URL to profile picture |
| `refreshToken`| String | Yes | **Critical.** Used to generate new Access Tokens without re-login. |
| `createdAt` | Date | Yes | Account creation timestamp (default: now) |

**Mongoose Schema Definition (Concept):**
```javascript
const UserSchema = new Schema({
  spotifyId: { type: String, required: true, unique: true },
  displayName: { type: String, required: true },
  email: { type: String, required: true },
  avatarUrl: { type: String },
  refreshToken: { type: String, required: true, select: false }, // content is protected
}, { timestamps: true });
```

### B. ListeningHistory Collection
One document per "Song Play" event. This allows strictly chronological ordering and easy querying for "Recently Played" or "Most Played by Mood".

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Yes | Unique ID |
| `userId` | ObjectId | Yes | Reference to **Users** collection. **Indexed** |
| `mood` | String | Yes | The mood selected during this playback (Happy, Sad, etc.) |
| `trackId` | String | Yes | Spotify Track ID (for deep linking) |
| `trackName` | String | Yes | Name of the song |
| `artistName` | String | Yes | Name of the artist |
| `albumCover` | String | No | URL to album art |
| `playedAt` | Date | Yes | Timestamp of when playback started |

**Mongoose Schema Definition (Concept):**
```javascript
const HistorySchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  mood: { type: String, required: true, enum: ['Happy', 'Sad', 'Energetic', 'Romantic'] },
  trackId: { type: String, required: true },
  trackName: { type: String, required: true },
  artistName: { type: String, required: true },
  albumCover: { type: String },
  playedAt: { type: Date, default: Date.now }
});

// Index for fast retrieval of a user's history
HistorySchema.index({ userId: 1, playedAt: -1 });
```

## 3. Relationships

1.  **User to History**: 
    *   **Type**: One-to-Many.
    *   **Implementation**: The `ListeningHistory` collection holds a `userId` Foreign Key. 
    *   **Query Pattern**: `History.find({ userId: currentUserId }).sort({ playedAt: -1 })` for getting the feed.

## 4. Derived Data (Optional/Future)
If performance becomes an issue with massive history logs, we can compute aggregations.

**MoodStats (Virtual/Computed)**:
*   Can calculate "Favorite Mood" by counting documents in `ListeningHistory` grouped by `mood`.

## 5. Security & Privacy
*   **Refresh Tokens**: Stored in `Users` collection. In a production environment, this field should be encrypted at rest.
*   **Data Access**: Users can only access `History` documents where `userId` matches their own session ID.

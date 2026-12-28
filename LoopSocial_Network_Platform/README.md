# LoopSocial — Task 4: Social Network Platform

A full-stack social networking platform built with **React + Vite**, **Node.js + Express**, **MongoDB + Mongoose**, **JWT authentication**, **Socket.IO**, and **Multer** for image/video uploads.

## Requirements covered

| Task requirement | Implementation |
|---|---|
| User profiles | Registration, login, profile display, editable name/bio/avatar, profile privacy |
| Posts | Create text posts with public/friends/private visibility; delete own posts |
| Comments | Add comments to accessible posts; comment notifications |
| Likes | Like/unlike posts; like notifications |
| Friend requests | Search users, send requests, accept/reject requests, mutual friends list |
| Real-time updates | Authenticated Socket.IO connection; live notifications and feed events |
| Notifications | Friend request, accepted request, like, and comment notifications; mark all read |
| Privacy settings | Public/friends-only profile, friend-request permissions, post visibility |
| Multimedia sharing | Upload image/video attachments and profile photos; served from backend uploads |

## Project structure

```text
LoopSocial_Network_Platform/
├── backend/
│   ├── src/config/              # MongoDB connection
│   ├── src/controllers/         # API business logic
│   ├── src/middleware/          # JWT auth and file uploads
│   ├── src/models/              # Mongoose schemas
│   ├── src/routes/              # REST API routes
│   ├── src/utils/               # Notification helper
│   ├── src/socket.js            # Socket.IO authentication and events
│   ├── uploads/                 # Uploaded media (created/used at runtime)
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/lib/api.js           # Axios client and media URL helper
    ├── src/App.jsx              # Application screens and interactions
    ├── src/main.jsx
    ├── src/styles.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Software needed

- Node.js 18+ (Node.js 20 LTS recommended)
- MongoDB Community Server running locally **or** a MongoDB Atlas database
- Visual Studio Code
- A modern browser (Chrome, Edge, Firefox)

## Step 1 — Configure and run backend

1. Extract the ZIP and open the extracted `LoopSocial_Network_Platform` folder in VS Code.
2. Open VS Code terminal and run:

   ```bash
   cd backend
   npm install
   ```

3. Create your environment file from the example:

   **Windows PowerShell**
   ```powershell
   Copy-Item .env.example .env
   ```
   **Windows CMD**
   ```cmd
   copy .env.example .env
   ```

4. Open `backend/.env` and set your MongoDB connection string. For a local MongoDB service, use:

   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/loopsocial
   JWT_SECRET=replace_this_with_a_long_random_secret_before_use
   CLIENT_URL=http://localhost:5173
   ```

   If you use MongoDB Atlas, replace `MONGODB_URI` with your own Atlas connection string. Do not share your database password and do not upload `.env` to GitHub.

5. Make sure MongoDB is running, then start the API:

   ```bash
   npm run dev
   ```

   Backend: `http://localhost:5000`  
   Health check: `http://localhost:5000/api/health`

## Step 2 — Run frontend

Open a **second** VS Code terminal (leave the backend terminal running):

```bash
cd frontend
npm install
npm run dev
```

Open the Vite address shown in the terminal, usually `http://localhost:5173`.

Optional: copy `frontend/.env.example` to `frontend/.env` if you need to change the API or Socket.IO server address.

## Step 3 — Test the application

1. Register a first account (name, username, email, password of at least 8 characters).
2. In a second browser/incognito window, register another account.
3. Use **Discover people** to search for the second account and send a friend request.
4. Sign in to the recipient account and accept the request under **Friends**.
5. Create posts with text and optionally attach an image or video (maximum 12 MB per file).
6. Test Public, Friends, and Only me visibility.
7. Like posts and add comments.
8. Open **Notifications** to see friend, like, and comment activity. Keep both accounts signed in to test real-time Socket.IO updates.
9. Open **Settings & privacy** to edit profile information and privacy options.

## API overview

All protected endpoints require `Authorization: Bearer <JWT>`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Current account |
| GET | `/api/users/search?q=` | Search users |
| GET | `/api/users/:id` | View profile |
| PATCH | `/api/users/me/profile` | Update name, bio, avatar |
| PATCH | `/api/users/me/privacy` | Update privacy settings |
| GET | `/api/users/friends` | List friends |
| GET | `/api/users/requests` | Incoming requests |
| POST | `/api/users/requests/:id` | Send friend request |
| PATCH | `/api/users/requests/:requestId` | Accept/reject request |
| DELETE | `/api/users/friends/:id` | Remove friend |
| GET | `/api/posts/feed` | Load feed |
| GET | `/api/posts/user/:id` | Load a user's posts |
| POST | `/api/posts` | Create text/media post |
| POST | `/api/posts/:id/like` | Like/unlike |
| POST | `/api/posts/:id/comments` | Add comment |
| DELETE | `/api/posts/:id` | Delete own post |
| GET | `/api/notifications` | List notifications |
| PATCH | `/api/notifications/all/read` | Mark all read |

## Real-time events

The frontend opens an authenticated Socket.IO connection using the user's JWT. Each connection joins a private `user:<id>` room. The server emits `notification:new`, `feed:new`, and `post:updated` events to the relevant connected account(s). The database and REST API remain the source of truth; refreshing the page reloads persisted content.

## Security and limitations

- Passwords are hashed with bcryptjs; plaintext passwords are not stored.
- JWTs expire after seven days and protected routes verify the token.
- Helmet, CORS, API rate limiting, input limits, Mongoose validation, and upload MIME/size checks are enabled.
- Only image and video MIME types in the allowlist are accepted; maximum upload size is 12 MB.
- This is an educational/local development project, not a production-hardened service. Before public deployment, add HTTPS, stronger rate limits, email verification, password reset, content moderation/reporting, malware scanning, cloud media storage, backups, and a formal privacy policy.
- `friendsOfFriends` friend-request privacy requires at least one mutual friend. The platform does not currently implement a separate friend-of-friend recommendation engine.
- The app requires a reachable MongoDB database. It does not run as a static `index.html` page.

## Troubleshooting

- **MongoDB connection failed:** start the local MongoDB service or verify the Atlas URI, password, and Network Access allowlist.
- **Failed to fetch:** check that the backend is running on port 5000 and frontend uses the correct API URL.
- **EADDRINUSE:** another program is using port 5000 or 5173; stop it or update the port configuration.
- **Uploads fail:** use a supported image/video type smaller than 12 MB.
- **Live status is offline:** confirm backend is running and the frontend Socket.IO URL points to it. Re-login after changing JWT settings.

## Screenshots for assignment submission

Capture genuine screenshots after running the project:
1. Registration/login screen.
2. Home feed with a created post.
3. Image/video post and playback/display.
4. Like and comment interaction.
5. Discover people and friend request.
6. Accepted friend request / friends list.
7. Notifications updating in real time (two accounts/browser sessions).
8. Profile editor and privacy settings.

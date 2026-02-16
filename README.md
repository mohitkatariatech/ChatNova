# ChatNova 💬

A full-stack real-time chat application built with the MERN stack (MongoDB, Express, React, Node.js) featuring instant messaging, user authentication, media sharing, and online status indicators.

![ChatNova](frontend/public/chat.png)

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [API Routes](#api-routes)
- [Socket Events](#socket-events)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [How It Works](#how-it-works)

---

## ✨ Features

- **Real-time Messaging** - Instant message delivery using Socket.io
- **User Authentication** - Secure signup/login with JWT tokens
- **Password Reset** - OTP-based password reset functionality
- **Media Sharing** - Share images, videos, and audio files
- **Online Status** - Real-time online/offline user indicators
- **User Profile** - Edit profile with profile picture upload
- **User Search** - Search for other users in the system
- **Responsive Design** - Beautiful UI with Tailwind CSS

---

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Real-time**: Socket.io
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer + Cloudinary
- **Email**: Nodemailer (for OTP)
- **Cookies**: cookie-parser

### Frontend
- **Framework**: React.js with Vite
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **Real-time Client**: Socket.io Client
- **Routing**: React Router DOM

---

## 📁 Project Structure

```
ChatNova/
├── README.md
├── backend/
│   ├── index.js                 # Server entry point
│   ├── package.json
│   ├── .env                     # Environment variables
│   ├── config/
│   │   ├── db.js                # MongoDB connection
│   │   ├── cloudinary.js        # Cloudinary config
│   │   ├── Mail.js              # Email sending config
│   │   └── token.js             # JWT token config
│   ├── controllers/
│   │   ├── auth.controllers.js  # Auth logic
│   │   ├── message.controllers.js # Message logic
│   │   └── user.controllers.js  # User logic
│   ├── middlewares/
│   │   ├── isAuth.js            # Auth middleware
│   │   └── multer.js            # File upload middleware
│   ├── models/
│   │   ├── user.model.js        # User schema
│   │   ├── message.model.js     # Message schema
│   │   └── conversation.model.js # Conversation schema
│   ├── routes/
│   │   ├── auth.routes.js       # Auth routes
│   │   ├── user.routes.js       # User routes
│   │   └── message.routes.js    # Message routes
│   ├── socket/
│   │   └── socket.js            # Socket.io setup
│   └── public/
│       └── .gitkeep
│
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── eslint.config.js
    ├── public/
    │   ├── chat.png
    │   └── vite.svg
    └── src/
        ├── main.jsx              # React entry point
        ├── App.jsx               # Main App component
        ├── index.css             # Global styles
        ├── App.css               # App styles
        ├── assets/
        │   ├── chat.png
        │   ├── dp.jpeg
        │   └── react.svg
        ├── components/
        │   ├── MessageArea.jsx       # Chat area component
        │   ├── ReceiverMessage.jsx   # Received message bubble
        │   ├── SenderMessage.jsx     # Sent message bubble
        │   └── SideBar.jsx           # User list sidebar
        ├── pages/
        │   ├── Home.jsx          # Main chat home page
        │   ├── Login.jsx         # Login page
        │   ├── SignUp.jsx        # Signup page
        │   ├── Profile.jsx       # Profile edit page
        │   └── ForgotPassword.jsx # Password reset page
        ├── hooks/
        │   ├── useCurrentUser.jsx   # Get current user
        │   ├── useMessage.jsx       # Message management
        │   └── useOtherUsers.jsx    # Get other users
        └── redux/
            ├── store.js          # Redux store
            ├── userSlice.js      # User state
            └── messageSlice.js  # Message state
```

---

## 🔌 API Routes

All API routes are prefixed with `/api`

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Body Parameters |
|--------|----------|-------------|------------------|
| POST | `/signup` | Register a new user | `name`, `email`, `password`, `profilePic` |
| POST | `/login` | Login user | `email`, `password` |
| GET | `/logout` | Logout user | - |
| POST | `/sendOtp` | Send OTP to email | `email` |
| POST | `/verifyOtp` | Verify OTP code | `email`, `otp` |
| POST | `/resetPassword` | Reset password | `email`, `password` |

### User Routes (`/api/user`)

| Method | Endpoint | Description | Headers |
|--------|----------|-------------|---------|
| GET | `/current` | Get current user | Authorization Token |
| GET | `/others` | Get all other users | Authorization Token |
| POST | `/profile` | Edit user profile | `image` (multipart) |
| GET | `/search` | Search users | `search` query param |

### Message Routes (`/api/message`)

| Method | Endpoint | Description | Parameters |
|--------|----------|-------------|------------|
| POST | `/send/:receiver` | Send a message | `receiver` (userId), `text`, `media` (optional) |
| GET | `/get/:receiver` | Get messages | `receiver` (userId) |

---

## ⚡ Socket Events

Socket.io is used for real-time communication. The server runs on the same port as the Express server.

### Client → Server Events

| Event | Description |
|-------|-------------|
| `connection` | Triggered when user connects (sends `userId` in query) |

### Server → Client Events

| Event | Description | Data |
|-------|-------------|------|
| `getOnlineUsers` | Emitted when users connect/disconnect | Array of online user IDs |

### Socket Implementation

```
javascript
// Mapping userId to socketId
const userSocketMap = {};

io.on("connection", (socket) => {
  const userId = socket.handshake.query.userId;
  
  if (userId) {
    userSocketMap[userId] = socket.id;
  }
  
  // Broadcast online users to all clients
  io.emit("getOnlineUsers", Object.keys(userSocketMap));
  
  socket.on("disconnect", () => {
    if (userId) {
      delete userSocketMap[userId];
    }
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Clone the Repository

```
bash
# Clone the repository
git clone <repository-url>
cd ChatNova
```

### Backend Setup

```
bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (see Environment Variables section)
# Start the backend server
npm start
# or
node index.js
```

The backend server will start on `http://localhost:8000`

### Frontend Setup

```
bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will start on `http://localhost:5173`

---

## 🔐 Environment Variables

### Backend (.env)

Create a `.env` file in the `backend` directory:

```
env
# Server
PORT=8000

# MongoDB
MONGO_URI=mongodb://localhost:27017/chatnova
# Or use MongoDB Atlas:
# MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/chatnova

# JWT
JWT_SECRET=your_jwt_secret_key_here

# Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email (for OTP)
MAIL_EMAIL=your_email@gmail.com
MAIL_PASSWORD=your_app_password

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

---

## 💡 How It Works

### 1. User Authentication

1. **Signup**: Users register with name, email, and password. A JWT token is generated and stored in cookies.
2. **Login**: Users login with email/password. On success, a JWT token is set as an HTTP-only cookie.
3. **Logout**: Clears the authentication cookie.
4. **Password Reset**: 
   - User enters email → OTP sent to their email
   - User verifies OTP → Can set new password

### 2. Real-time Messaging

1. **Connection**: When a user logs in, they connect to the Socket.io server with their userId
2. **Online Status**: The server maintains a map of connected users and broadcasts the list of online users to all clients
3. **Sending Messages**: 
   - Messages are sent via REST API (`POST /api/message/send/:receiver`)
   - The server saves the message to MongoDB
   - Using the socket map, the receiver's socket is found and they're notified
4. **Receiving Messages**: Clients listen for the message and update their UI in real-time

### 3. User Interactions

- **Get Users**: Fetch all users except the current user for the sidebar
- **Search**: Search users by name
- **Profile**: Upload profile picture using Multer + Cloudinary

### 4. Data Flow

```
User Login
    ↓
JWT Token (Cookie)
    ↓
Frontend stores user in Redux
    ↓
Socket Connection with userId
    ↓
Server maps userId → socketId
    ↓
Broadcast "getOnlineUsers"
    ↓
All clients update online status
```

---

## 📦 Additional Notes

- **Database**: MongoDB stores users, messages, and conversations
- **Media Files**: Images/videos are uploaded via Multer and stored in Cloudinary
- **Security**: 
  - JWT tokens in HTTP-only cookies
  - Protected routes with `isAuth` middleware
  - CORS configured for frontend origin only

---

## 🤝 Contributing

Feel free to fork this project and make your own changes!

---

## 📄 License

This project is licensed under the MIT License.

---

Built with ❤️ using MERN Stack

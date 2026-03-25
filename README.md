# WhatsApp Web Clone

This is a simplified full-stack clone of WhatsApp Web, built with React, Node.js, Express, Socket.IO, and MongoDB.

## Features
- **User Authentication**: Simple username-based login.
- **Chat Interface**: Two-panel layout showing active conversations and real-time chat history.
- **Real-Time Updates**: Bidirectional messaging using Socket.IO without page refreshes.
- **Persistence**: Chat messages and users are stored and retrieved from MongoDB.

## Project Structure
- `/frontend`: React application built with Vite, Tailwind CSS 4, and Axios.
- `/backend`: Node.js API with Express, Mongoose, and Socket.IO.

## Prerequisites
- Node.js (v18+ recommended)
- MongoDB running locally on default port `27017` OR a remote MongoDB connection string.

## Setup Instructions

### 1. Database Setup & Environment Variables
The application uses a local MongoDB database by default (`mongodb://127.0.0.1:27017/whatsapp-clone`).

If you are using Neon (Postgres) or an external MongoDB cluster, you must update the backend `.env` file:
Create `backend/.env` with the following:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/whatsapp-clone
```

### 2. Run the Backend
Open a terminal and navigate to the backend directory:
```bash
cd backend
npm install
npm install -D nodemon
npx nodemon server.js
# Or run: node server.js
```
The server will start on `http://localhost:5000`.

### 3. Run the Frontend
Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
npm install
npm run dev
```
The application will be accessible at `http://localhost:5173`.

### 4. Usage
To test the real-time functionality:
1. Open `http://localhost:5173` in two different browser windows or incognito tabs.
2. Log in with a different username in each window (e.g. "Alice" in one, "Bob" in the other).
3. Select the other user from the left sidebar and start sending messages.

## Pushing to a Repository

If you want to push this project to your own GitHub repository, follow these steps:

1. **Initialize Git** (if not already initialized):
   ```bash
   git init
   ```
2. **Add all files**:
   ```bash
   git add .
   ```
3. **Commit your changes**:
   ```bash
   git commit -m "Initial commit for WhatsApp Clone"
   ```
4. **Create a remote repository** on GitHub, GitLab, or Bitbucket.
5. **Link and push**:
   ```bash
   git branch -M main
   git remote add origin <your-repository-url>
   git push -u origin main
   ```

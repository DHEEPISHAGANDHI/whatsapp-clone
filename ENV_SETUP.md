# Environment Variables and Database Setup

This document outlines the necessary environment variables and database setup steps for running the WhatsApp Clone locally or in production.

## 1. Database Setup

The backend of this application requires a MongoDB database to store users and messages.

### Option A: Local MongoDB
1. Make sure you have [MongoDB Community Server](https://www.mongodb.com/try/download/community) installed and running on your local machine.
2. The default MongoDB connection string is `mongodb://127.0.0.1:27017/whatsapp-clone`.
3. You don't need any special authentication for a default local setup as long as your MongoDB service is running on the default port (27017).

### Option B: MongoDB Atlas (Cloud)
1. If you prefer using a cloud database, create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Once your cluster is ready, click **Connect** and choose **Connect your application**.
3. Copy the provided connection string (it will look something like `mongodb+srv://<username>:<password>@cluster0.mongodb.net/whatsapp-clone`).
4. Replace `<username>` and `<password>` with your actual database user credentials.

## 2. Environment Variables

Environment variables are used to securely configure the backend without hardcoding sensitive information like database credentials into the source code.

### Backend Setup

1. Navigate to the `backend` directory.
2. Create a new file named `.env` in the root of the `backend` folder.
3. Open the `.env` file and add the following configuration:

```env
# The port on which the Express server will run
PORT=5000

# The MongoDB Connection URI
# Example for local MongoDB:
MONGO_URI=mongodb://127.0.0.1:27017/whatsapp-clone

# Example for MongoDB Atlas:
# MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/whatsapp-clone?retryWrites=true&w=majority
```

4. Save the file. The backend application will automatically load these variables using the `dotenv` package when you start it.

## 3. Frontend Setup

Currently, the frontend communicates with the backend via `http://localhost:5000`. If you choose to run the backend on a different port or deploy it remotely, you must update the API base URL in your frontend's Axios configuration and Socket.IO connection strings.

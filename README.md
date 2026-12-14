# Week 7 To-Do List REST API

## 1. Project Description

This project is a RESTful API developed using Node.js, Express.js, and MongoDB. It allows users to create, retrieve, filter, update, and delete tasks. MongoDB Atlas is used for persistent data storage.

## 2. Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Postman
- dotenv

## 3. Project Structure

```text
week7-todo-api/
├── config/
│   └── db.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── Task.js
├── routes/
│   └── taskRoutes.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
├── README.md
└── Week7-Todo-API.postman_collection.json
```

## 4. Installation and Setup

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Configure Environment Variables

Create a `.env` file in the project folder:

```env
PORT=5001
MONGODB_URI=your_mongodb_connection_string
```

Replace the example connection string with your actual MongoDB Atlas connection string. Never upload `.env` to GitHub.

### Step 3: Start the Server

```bash
npm run dev
```

The API runs at:

`http://localhost:5001`

## 5. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks?completed=true | Get completed tasks |
| GET | /api/tasks?completed=false | Get incomplete tasks |
| GET | /api/tasks/:id | Get a task by ID |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## 6. Database Design

MongoDB Atlas is used for persistent storage
# TaskFlow – Smart Task Management System 

TaskFlow is a full-stack MERN application that helps users organize, track, and manage their daily tasks through a simple and interactive workspace.

## Features

- User registration and login
- JWT-based authentication
- Create, view, update, and delete tasks
- Task status management: Pending, In Progress, Completed
- Task priority management: Low, Medium, High
- Optional task due dates
- Search tasks by title
- Filter tasks by status and priority
- Dashboard with task statistics and completion progress
- Responsive user interface

## Technology Stack

**Frontend**
- React
- Vite
- React Router
- Axios
- CSS
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- express-validator
- Helmet
- express-rate-limit

## Project Structure

```text
FRIGGA_TASKFLOW/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── validators/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Architecture

TaskFlow follows a client-server architecture.

1. React provides the user interface.
2. Axios sends HTTP requests to the Express backend.
3. Express routes receive and validate requests.
4. Authentication middleware protects task operations.
5. Controllers execute application logic.
6. Mongoose communicates with MongoDB.
7. The backend returns JSON responses to the frontend.

## Prerequisites

Install the following:

- Node.js and npm
- MongoDB Community Server
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd FRIGGA_TASKFLOW
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a template.

Configure your own values:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/taskflow
JWT_SECRET=your_own_secret
CLIENT_URL=http://localhost:5173
```

### 3. Start the backend

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

Health check:

`http://localhost:5000/api/health`

### 4. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

Register an account and log in to start managing tasks.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Log in |

### Tasks

All task endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get user's tasks |
| GET | `/api/tasks/:id` | Get a specific task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Security Measures

- Password hashing using bcryptjs
- JWT authentication
- Protected task routes
- User-specific task ownership checks
- Input validation using express-validator
- Authentication rate limiting
- Helmet security headers
- JSON request size limit
- Environment variables for sensitive configuration
- Safe error responses

## Testing

The following application workflows have been manually tested:

- User registration and login
- Task creation
- Task listing
- Task updates
- Task deletion
- Task persistence after page refresh
- Search and filtering
- Authentication protection
- Invalid registration input handling
- Authentication rate limiting

## AI Tools Usage

AI tools were used for technical discussions, architecture planning, learning, and troubleshooting during development. Code0 was used for architecture planning and a read-only security review. Implementation changes were reviewed and applied manually, then tested.

## Future Improvements

- Task categories and labels
- Task reminders
- Calendar integration
- Team collaboration
- Improved deployment and automated testing

## Author

Developed as a full-stack MERN project for a software development internship assessment.

## Application Screenshots

### Home Page
![TaskFlow Home](screenshot/home.png)

### Create Task
![Create Task](screenshot/create-task.png)

### My Tasks
![My Tasks](screenshot/my-tasks.png)

### Login
![Login](screenshot/login.png)

### Registration
![Registration](screenshot/register.png)

# Agent Management System

> **Note:** I built this project on a tight deadline — today was my last final exam and also the last day of submission. To save time, I kept all the styling inline within the React component files itself rather than creating separate CSS files. The functionality is complete and everything works as expected.

A simple MERN stack app where an admin can log in, manage agents, and upload CSV/XLS files to automatically distribute tasks among agents.

---

## Tech Stack

- **Backend** — Node.js, Express, MongoDB, Mongoose
- **Frontend** — React, Axios, React Router DOM
- **Auth** — JWT + HTTP-only cookies
- **File Upload** — Multer, csv-parser, xlsx

---

## Project Structure

```
project/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controller/
│   │   ├── auth.controller.js
│   │   ├── agent.controller.js
│   │   └── upload.controller.js
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   └── multer.js
│   ├── model/
│   │   ├── admin.js
│   │   ├── agent.js
│   │   └── taskmodel.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── agent.routes.js
│   │   └── upload.routes.js
│   ├── app.js
│   └── server.js
│
└── frontend/
    └── src/
        ├── api/
        │   └── axios.js
        ├── pages/
        │   ├── Login.jsx
        │   ├── Dashboard.jsx
        │   ├── Agents.jsx
        │   └── Upload.jsx
        └── App.jsx
```

---

## Setup

### Backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend root:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/agentdb
JWT_SECRET=your_secret_key
```

```bash
node server.js
```

### Frontend

```bash
cd frontend
cd inter
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and backend on `http://localhost:3000`.

---

## API Routes

### Auth

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register a new admin account |
| POST | `/api/auth/login` | Login — sets HTTP-only cookie |
| POST | `/api/auth/logout` | Logout — clears the cookie |

**Register request body:**
```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```

**Login request body:**
```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```

### Agents

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/agents` | Create a new agent |
| GET | `/api/get/agents` | Fetch all agents |

**Create agent request body:**
```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "mobile": "+919876543210",
  "password": "agent123"
}
```

### Upload

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/upload` | Upload a CSV or XLS file |

> All agent and upload routes are protected — login is required before accessing them.

---

## CSV File Format

The uploaded file must have exactly these three columns:

```
FirstName, Phone, Notes
Rahul, 9876543210, Call in the morning
Sara, 9123456789, Follow up needed
Ali, 9999999999, Evening preferred
```

Once uploaded, tasks are automatically distributed among all agents in a round-robin fashion. For example, if there are 3 agents and 9 tasks, each agent gets exactly 3 tasks.

---

## Auth Flow

Cookie-based auth was used because HTTP-only cookies are more secure than storing tokens in localStorage.

```
1. POST to /api/auth/login
2. Backend creates a JWT token
3. Token is set in an HTTP-only cookie
4. Browser automatically sends the cookie with every request
5. Middleware reads and verifies the token from the cookie
6. Token expires after 1 day — login again after that
```

---

## Important Notes

- The cookie is `httpOnly` so it won't show up in browser DevTools — this is intentional, not a bug
- Frontend and backend run on different ports, so CORS is configured with `credentials: true` — without this, cookies won't work
- Mobile numbers are stored with country code — format: `+91XXXXXXXXXX`
- Register an admin account first, then login — login won't work without registering first
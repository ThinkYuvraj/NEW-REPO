# Team Task Manager - Agile Project Management Portal

[![Team Task Manager CI/CD](https://github.com/ThinkYuvraj/Team-Task-Manager/actions/workflows/ci.yml/badge.svg)](https://github.com/ThinkYuvraj/Team-Task-Manager/actions/workflows/ci.yml)

Team Task Manager is a full-stack web application developed to help teams organize projects, assign tasks, monitor progress, and manage collaboration efficiently through a centralized workspace.

--------------------------------------------------

## LIVE DEPLOYMENT

**Frontend Application:** https://team-task-manager-526z.onrender.com

**Backend API:** https://team-task-manager-526z.onrender.com

--------------------------------------------------

## PROJECT OVERVIEW

The system consists of two independent applications:

### 1. **team-task-manager-frontend**
Built using React, TypeScript, and Vite for the client-side application.

### 2. **team-task-manager-backend**
Built using Express.js, TypeScript, MongoDB, and Mongoose for the REST API backend.

The frontend communicates with the backend through HTTP API requests. During local development, the frontend runs on `http://127.0.0.1:5173` while the backend runs on `http://localhost:5000`.

--------------------------------------------------

## CORE FEATURES

### USER AUTHENTICATION
- User registration with name, email, and password
- Secure login using JWT authentication
- Protected API routes
- Persistent login using browser local storage
- Authenticated user session refresh using `/api/auth/me`
- Logout functionality

### ROLE MANAGEMENT
- Support for admin and member roles
- Automatic assignment of the first registered user as administrator
- Global administrator access across projects and tasks
- Project-level role management

### PROJECT MANAGEMENT
- Create and manage projects
- Update project details
- Delete projects when authorized
- Add and remove project members
- Assign project roles
- Restrict removal of project creators

### TASK MANAGEMENT
- Create tasks under projects
- Assign tasks to project members
- Manage task priority levels: Low, Medium, High, Urgent
- Update task status: Pending, In Progress, Completed
- Edit and delete tasks based on permissions
- Search and filter tasks

### DASHBOARD
- Display project statistics
- Show completed, pending, and in-progress tasks
- Display recent activity logs
- Track project progress
- Support project-specific task views

### USER INTERFACE
- Responsive design
- Protected dashboard routes
- Light and dark mode support
- Client-side routing using React Router

--------------------------------------------------

## TECHNOLOGY STACK

### FRONTEND
- React v19.2.6
- TypeScript v6.0.2
- Vite v8.0.13
- React Router v7.15.1
- TanStack React Query v5.100.11
- Axios v1.16.1
- Vitest v4.1.10
- React Testing Library v16.3.2
- jsdom v29.1.1

### BACKEND
- Node.js v24.14.1+
- Express.js v5.2.1
- TypeScript v5.5.4
- MongoDB
- Mongoose v9.6.2
- JSON Web Tokens (JWT) v9.0.3
- bcryptjs v3.0.3
- Zod v4.4.3
- dotenv v17.4.2
- CORS v2.8.6

--------------------------------------------------

## FOLDER STRUCTURE

```
.
├── README.md
├── team-task-manager-backend/
│   ├── src/
│   │   ├── index.ts
│   │   ├── lib/
│   │   ├── middleware/
│   │   ├── models/
│   │   └── routes/
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
│
└── team-task-manager-frontend/
    ├── src/
    │   ├── auth/
    │   ├── pages/
    │   ├── ui/
    │   ├── App.tsx
    │   └── frontend-api.ts
    ├── package.json
    ├── vite.config.ts
    └── README.md
```

--------------------------------------------------

## ENVIRONMENT CONFIGURATION

### Backend Environment Variables

```env
PORT=5000
CORS_ORIGIN=https://team-task-manager-526z.onrender.com
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

### Frontend Environment Variables

```env
VITE_API_BASE=https://team-task-manager-526z.onrender.com
```

--------------------------------------------------

## INSTALLATION

### Install Backend Dependencies

```bash
cd team-task-manager-backend
npm install
```

### Install Frontend Dependencies

```bash
cd team-task-manager-frontend
npm install
```

--------------------------------------------------

## RUNNING THE APPLICATION

### Start Backend

```bash
cd team-task-manager-backend
npm run dev
```

Backend runs on: `http://localhost:5000`

### Start Frontend

```bash
cd team-task-manager-frontend
npm run dev
```

Frontend runs on: `http://127.0.0.1:5173`

--------------------------------------------------

## AVAILABLE SCRIPTS

### BACKEND

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `npm run dev` | Runs the backend in development mode using TypeScript |
| `build` | `npm run build` | Compiles the backend TypeScript source into the dist directory |
| `start` | `npm start` | Runs the compiled backend application from dist/index.js |

### FRONTEND

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `npm run dev` | Runs the Vite development server |
| `build` | `npm run build` | Builds the frontend for production |
| `lint` | `npm run lint` | Runs ESLint for the frontend codebase |
| `test` | `npm test` | Runs Vitest component unit tests |
| `preview` | `npm run preview` | Serves the production frontend build locally for preview |

--------------------------------------------------

## API ENDPOINTS

### SYSTEM ROUTES

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Returns API information and available endpoint groups |
| GET | `/health` | Returns backend health status |

### AUTHENTICATION ROUTES

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Registers a new user |
| POST | `/api/auth/login` | Authenticates an existing user |
| GET | `/api/auth/me` | Returns the authenticated user profile |
| GET | `/api/auth/users` | Returns searchable user records for assignment and membership workflows |

### PROJECT ROUTES

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | Lists accessible projects |
| POST | `/api/projects` | Creates a new project |
| PATCH | `/api/projects/:projectId` | Updates a project |
| DELETE | `/api/projects/:projectId` | Deletes a project and its tasks |
| POST | `/api/projects/:projectId/members` | Adds or updates a project member |
| PATCH | `/api/projects/:projectId/members/:userId` | Updates a member role |
| DELETE | `/api/projects/:projectId/members/:userId` | Removes a member from a project |

### TASK ROUTES

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks/dashboard` | Returns dashboard summaries, task activity, and progress data |
| GET | `/api/tasks` | Lists tasks for a selected project |
| POST | `/api/tasks` | Creates a new task |
| PATCH | `/api/tasks/:taskId` | Updates task details or status |
| DELETE | `/api/tasks/:taskId` | Deletes a task |

--------------------------------------------------

## BUILD VERIFICATION

Verify that both applications compile successfully:

```bash
cd team-task-manager-backend
npm run build

cd team-task-manager-frontend
npm run build
```

--------------------------------------------------

## CI/CD PIPELINE

The repository uses **GitHub Actions** for Continuous Integration and Continuous Deployment (CI/CD). The workflow configuration is defined in [.github/workflows/ci.yml](.github/workflows/ci.yml).

### Pipeline Structure & Workflow Diagram

```
                 ┌─────────────────────────────┐
                 │   Git Push / Pull Request   │
                 └──────────────┬──────────────┘
                                │
                        ┌───────┴───────┐
                        ▼               ▼
             ┌────────────────────┐   ┌────────────────────┐
             │   backend-ci       │   │   frontend-ci      │
             │                    │   │                    │
             │ • Node.js Setup    │   │ • Node.js Setup    │
             │ • Install npm deps │   │ • Install npm deps │
             │ • TypeScript Build │   │ • ESLint Check     │
             │   (npm run build)  │   │ • Component Tests  │
             │                    │   │   (npm test)       │
             │                    │   │ • Vite Build       │
             └──────────┬─────────┘   └─────────┬──────────┘
                        │                       │
                        └───────┬───────────────┘
                                │ (Both Pass on 'main')
                                ▼
                     ┌────────────────────┐
                     │   deploy-notify    │
                     │                    │
                     │ • Trigger Render   │
                     │   Deploy Hook      │
                     └────────────────────┘
```

### Pipeline Jobs Summary

| Job Name | Trigger | Description & Key Commands |
|----------|---------|----------------------------|
| **`backend-ci`** | Push / PR on `main`, `master` | Sets up Node.js 22, caches dependencies, runs `npm ci` in `team-task-manager-backend`, and compiles TypeScript via `npm run build`. |
| **`frontend-ci`** | Push / PR on `main`, `master` | Sets up Node.js 22, caches dependencies, runs `npm ci` in `team-task-manager-frontend`, checks linting (`npm run lint`), executes component tests (`npm test`), and builds Vite bundle (`npm run build`). |
| **`deploy-notify`** | Push on `main`, `master` (after CI succeeds) | Evaluates after both CI jobs complete successfully. Calls the Render deploy hook if the `RENDER_DEPLOY_HOOK_URL` secret is configured in repository settings. |

### Configuration & Secrets

- **Workflow File**: `.github/workflows/ci.yml`
- **Optional Repository Secret**: `RENDER_DEPLOY_HOOK_URL` (Set under **Repository Settings > Secrets and variables > Actions** to enable deploy hook triggers upon CI completion).

--------------------------------------------------

## DEPLOYMENT GUIDE

### Deploying to Render.com

#### Backend Deployment

1. Connect your GitHub repository to Render
2. Create a new **Web Service**
3. Configure the following:

   **Build Command:**
   ```bash
   npm install && npm run build
   ```

   **Start Command:**
   ```bash
   node team-task-manager-backend/dist/index.js
   ```

4. Add **Environment Variables:**
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRES_IN=7d
   CORS_ORIGIN=https://team-task-manager-526z.onrender.com
   PORT=5000
   ```

5. Deploy and monitor logs for any issues

#### Frontend Deployment

1. Create a new **Static Site** on Render
2. Connect your GitHub repository
3. Configure the following:

   **Build Command:**
   ```bash
   npm install && npm run build
   ```

   **Publish Directory:** `dist`

4. Add **Environment Variables:**
   ```
   VITE_API_BASE=https://team-task-manager-526z.onrender.com
   ```

5. Deploy

### Common Deployment Issues

| Issue | Solution |
|-------|----------|
| `Cannot find module 'dist/index.js'` | Ensure build command includes `npm run build` |
| MongoDB connection failed | Verify connection string and network access permissions |
| CORS errors | Ensure `CORS_ORIGIN` matches frontend domain exactly |
| Build fails | Run `npm run build` locally to verify TypeScript compilation |

--------------------------------------------------

## SECURITY NOTES

- Store sensitive configuration in environment variables
- Keep real `.env` files out of public repositories
- Use a strong `JWT_SECRET` for non-local environments
- Restrict `CORS_ORIGIN` to trusted frontend domains in production
- Use a secured MongoDB connection string with appropriate user permissions
- Regularly update dependencies: `npm audit` and `npm update`

--------------------------------------------------

## DEVELOPMENT WORKFLOW

### Local Setup

**Step 1: Clone the repository**
```bash
git clone https://github.com/ThinkYuvraj/Team-Task-Manager.git
cd Team-Task-Manager
```

**Step 2: Install dependencies**
```bash
# Backend
cd team-task-manager-backend
npm install

# Frontend (in separate terminal)
cd team-task-manager-frontend
npm install
```

**Step 3: Configure environment**

Create `.env` in `team-task-manager-backend/`:
```env
PORT=5000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
CORS_ORIGIN=http://localhost:5173
```

**Step 4: Run the application**

Terminal 1 - Backend:
```bash
cd team-task-manager-backend
npm run dev
```

Terminal 2 - Frontend:
```bash
cd team-task-manager-frontend
npm run dev
```

**Step 5: Access the app**

Open your browser and navigate to: `http://localhost:5173`

--------------------------------------------------

## CONTRIBUTING

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Commit with descriptive messages: `git commit -m "Add feature: description"`
5. Push to your fork and create a Pull Request

--------------------------------------------------

## TESTING

### Running Tests Locally

```bash
# Frontend component unit tests (Vitest + React Testing Library)
cd team-task-manager-frontend
npm test

# Backend build verification
cd team-task-manager-backend
npm run build
```

--------------------------------------------------

## REPOSITORY STATUS

This repository is actively maintained and deployed to production. For issues, feature requests, or suggestions, please open an issue on GitHub.

**Last Updated:** 2026-08-10

--------------------------------------------------

## SUPPORT & DOCUMENTATION

- **Backend README:** [team-task-manager-backend/README.md](./team-task-manager-backend/README.md)
- **Frontend README:** [team-task-manager-frontend/README.md](./team-task-manager-frontend/README.md)
- **Live Application:** https://team-task-manager-526z.onrender.com

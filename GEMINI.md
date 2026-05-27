# Project Overview: Todo Application

This project is a modern, full-stack Todo application with a React frontend and a Node.js/Express backend. It is designed to be lightweight and simple, using local file storage for data persistence.

## Architecture and Technologies

- **Frontend (`/todo-app/client`):**
    - **React (TypeScript):** UI library for building the interactive user interface.
    - **Vite:** Next-generation frontend tooling for fast development and building.
    - **Vanilla CSS:** Styled for a modern look with gradients, transitions, and responsive design.
- **Backend (`/todo-app/server`):**
    - **Node.js (Express):** Backend framework for handling RESTful API requests.
    - **TypeScript:** Ensures type safety across the server-side code.
    - **JSON File Storage:** Simple persistence using a local file (`server/data/todos.json`).
- **Communication:**
    - The frontend communicates with the backend via a RESTful API at `http://localhost:5000/api/todos`.

## 🛠 Engineering Standards & Validation

Before submitting any changes, it is **crucial** to validate them by running the full preflight check. This command will build the repository, check for type errors, and ensure the code is consistent.

To run the full suite of checks, execute the following command from the `todo-app` root:
```powershell
npm run preflight
```

## 🚀 Building and Running

Commands should be run from the `todo-app` root directory:

- **Install All Dependencies:** `npm run install:all`
- **Build All:** `npm run build:all` (Builds both client and server)
- **Build Frontend:** `npm run build`
- **Run in Development:** `npm run start` (Runs client and server concurrently)
- **Run in Debug Mode:** `npm run debug` (Enables Node.js inspector for the server)
- **Clean Artifacts:** `npm run clean` (Removes node_modules and build artifacts)

## Development Conventions

- **Type Safety:** TypeScript is used in both the client and server. Always define interfaces for data structures.
- **ESM Modules:** The project is configured to use ECMAScript Modules (`"type": "module"`).
- **API Endpoints:**
    - `GET /api/todos`: Fetch all todos.
    - `POST /api/todos`: Add a new todo.
    - `PATCH /api/todos/:id`: Toggle completion status.
    - `DELETE /api/todos/:id`: Remove a todo.
- **Preflight Check:** Always run `npm run preflight` before considering a task complete.

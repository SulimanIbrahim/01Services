# 01Services

A containerized web application composed of a FastAPI backend, a React frontend, and a MongoDB database, all fronted by an Nginx reverse proxy over HTTPS.

The stack is orchestrated via Docker Compose and is designed to make local development and deployment straightforward.

---

## Architecture

- **Nginx (reverse proxy)**
  - Listens on port **443** (HTTPS) on the host.
  - Serves the React SPA on `/` from the `frontend` service.
  - Proxies API requests to the FastAPI backend on `/api/`.
  - Proxies OpenAPI docs at `/docs` to the backend.
  - Proxies Mongo Express UI at `/mongo-express/`.
  - Generates a **self-signed certificate** at container startup.

- **Frontend (React, Create React App)**
  - Located in `Frontend/`.
  - Runs on internal port **3000**.
  - Communicates with the backend via `REACT_APP_API_URL` (see `.env`).

- **Backend (FastAPI)**
  - Located in `Backend/`.
  - Exposes REST APIs under `/api/`.
  - Uses MongoDB for persistence.
  - Provides OpenAPI documentation at `/docs` (proxied via Nginx).
  - Handles user authentication using JWTs, visitor/student accounts, and candidate CV management.

- **MongoDB**
  - Database for users and candidates.
  - Data persisted in a named Docker volume `mongo`.

- **Mongo Express**
  - Web UI for MongoDB.
  - Accessible via Nginx at `/mongo-express/`.

- **Docker Compose**
  - Defined in `docker-compose.yml`.
  - Wires all services together using the `services` network.
  - Uses named volumes for database, SSL certs, and frontend/backend node_modules.

---

## Project Structure

```text
01Services/
├── Backend/           # FastAPI application, MongoDB integration, auth, candidate APIs
├── Frontend/          # React SPA (Create React App)
├── MongoDB/           # MongoDB Docker build context
├── nginx/             # Nginx reverse proxy (conf + entrypoint for SSL)
├── docker-compose.yml # Orchestration of all services
├── Makefile           # Convenience targets for docker compose
├── .env.example       # Example environment configuration
└── README.md          # (This file)
```

---

## Tech Stack

- **Frontend**: React (Create React App), React Router, Bootstrap, Axios, Zustand.
- **Backend**: FastAPI, Uvicorn, Pydantic, PyMongo, JWT (PyJWT), Passlib, python-dotenv.
- **Database**: MongoDB + Mongo Express.
- **Reverse Proxy / SSL**: Nginx with self-signed certificate.
- **Containerization**: Docker & Docker Compose.

---

## Prerequisites

- **Docker** and **Docker Compose** installed.
- Optional but convenient:
  - **Make** (for using the `Makefile` shortcuts; typically on macOS/Linux or via WSL on Windows).

On Windows without `make`, use the raw `docker compose` commands.

---

## Configuration

1. **Create your `.env` file** in the project root based on `.env.example`:

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell, you can instead do:

   ```powershell
   Copy-Item .env.example .env
   ```

2. **Fill in the required environment variables** in `.env`:

   - **MongoDB / Mongo Express**
     - `MONGO_INITDB_ROOT_USERNAME`
     - `MONGO_INITDB_ROOT_PASSWORD`
     - `ME_CONFIG_MONGODB_URL`
     - `ME_CONFIG_MONGODB_ENABLE_ADMIN`
     - `ME_CONFIG_MONGODB_AUTH_DATABASE`
     - `ME_CONFIG_BASICAUTH_USERNAME`
     - `ME_CONFIG_BASICAUTH_PASSWORD`

   - **Frontend**
     - `REACT_APP_API_URL` – base URL for the API (for example, `https://localhost/api`).
     - `REACT_APP_API_KEY` – optional key if your frontend expects it.

   - **Backend / Auth (loaded via `dotenv`)**
     - `JWT_SECRET` – secret key used to sign JWTs (choose a strong random string).
     - `JWT_ALGORITHM` – typically `HS256`.
     - `ACCESS_TOKEN_EXPIRE_DAYS` – token lifetime (e.g. `30`).

   These are read by `Backend/auth.py` and `Backend/main.py`.

---

## Running the Stack with Docker

From the project root (`01Services/`):

### Using Docker Compose directly

```bash
docker compose up -d --build
```

This will:

- Build images for backend, frontend, nginx, and MongoDB.
- Start all services in the background.

To stop everything and remove containers (but keep volumes):

```bash
docker compose down
```

### Using the Makefile (macOS/Linux/WSL)

- **Start (detached)**:

  ```bash
  make up
  ```

- **Start with logs in the foreground**:

  ```bash
  make all-log
  ```

- **Build images only**:

  ```bash
  make build
  ```

- **Stop and remove containers + volumes from this compose file**:

  ```bash
  make down
  ```

- **Aggressive cleanup (all containers/images/volumes/networks)**:

  ```bash
  make clean   # or make fclean for full system prune
  ```

> Be careful with `make clean`/`make fclean` as they remove global Docker resources.

---

## Accessing the Application

Once the stack is running:

- **Frontend (React SPA)**
  - `https://localhost/`

- **API (FastAPI)** via Nginx
  - Base URL: `https://localhost/api/`

- **API documentation (Swagger UI)**
  - `https://localhost/docs`

- **Mongo Express UI**
  - `https://localhost/mongo-express/`

Because Nginx generates a **self-signed certificate**, your browser will likely warn that the connection is not trusted. You can continue after accepting the certificate in your browser for local development.

---

## API Reference (FastAPI)

Most endpoints follow a consistent envelope: `{ "status": "ok" | "error", "data": ..., "error": ... }`.
Success responses include `status: "ok"` with a `data` payload (object or list depending on the endpoint) and omit `error`.
Error responses include `status: "error"` with an `error` message and omit `data`. A few endpoints may return additional fields for compatibility.

Examples:
```json
{ "status": "ok", "data": { "token": "..." } }
{ "status": "error", "error": "Invalid credentials" }
```
JWTs for API authentication are issued by the backend using `JWT_SECRET`, `JWT_ALGORITHM` (default: `HS256`), and `ACCESS_TOKEN_EXPIRE_DAYS` (expiration in days, default: 30) from the `.env` file. Use a strong, randomly generated `JWT_SECRET`. Rotate tokens/secrets regularly in production.

### Authentication & session
> **Warning:** Tokens must be included in JSON request bodies or multipart form fields. Standard `Authorization` headers are not currently supported—this is a known limitation and less secure for production because bodies are more likely to be logged. Mitigate by filtering sensitive fields from logs and avoiding body logging in production.
- `POST /api/generate_visitor_account` – create a visitor account with `{ "username": "<name>", "days": <int> }`; returns `{ "status": "ok", "data": { "user": { "username": "...", "password": "...", "expires_at": "..." } } }`.
- `POST /api/login` – `{ "username": "...", "password": "..." }` → `{ token, user_type }`.
- `POST /api/student/login` – student-scoped token for the given credentials.
- `POST /api/is_logged_in` – `{ "token": "..." }` → `{ is_logged_in, user_type }`.
- `POST /api/logout` – invalidate a regular user token; student tokens simply return success.
- `POST /api/student/logout` – validate and clear a student token on the client side.

### Candidate data
- `POST /api/mongo/get_candidate` – body `{ "token": "...", "specialization": "<optional>" }`; returns `{ "status": "ok", "data": [candidate, ...] }` (filtered when specialization is provided). Requires a valid token (student tokens allowed).
- `POST /api/mongo/search_candidate` – body `{ "token": "...", "query": "<optional search text>" }`; regex search across name/email/phone/education/specialization, falls back to `get_candidate` when `query` is empty.
- `POST /api/mongo/download_cv` – body `{ "token": "...", "id": "<candidate_id>" }`; streams the candidate PDF (also exposed under `/api/static/`).
- `POST /api/create_candidate` – multipart form with:
  - `data`: JSON string matching the `Candidate` model fields (e.g. `name`, `email`, `nationality`, `phone`, `education`, `years_of_experience`, `specialization`, `DOB` in `YYYY-MM-DD` format). The optional fields `Photo` and `PhotoBack` must use exact capitalization to match existing dataset keys; this legacy casing is kept for compatibility with existing records.
  - `skills` is an array of strings. Example:
    ```json
    {
      "name": "Alice",
      "email": "alice@example.com",
      "specialization": "Backend",
      "skills": ["Python", "SQL"],
      "Photo": "path/to/photo.jpg",
      "PhotoBack": "path/to/photo_back.jpg"
    }
    ```
    (Omit `Photo`/`PhotoBack` if you do not store images.)
  - `file`: the CV upload
  Adds a new candidate and stores the uploaded CV.
- `POST /api/upload_cv` – multipart form with `token` and `cv` fields (`cv` is the file field name).
  - Authorization: only student tokens accepted; other token types receive a 401 even if otherwise valid.
  - Validation: intended for PDF uploads; no app-level size/type checks (still subject to server limits). Add validation before exposing publicly.
  - Response: `{ "status": "ok", "data": { "cv_path": "..." } }` on success.

### Health & utility
- `GET /api/` – greeting message.
- `GET /api/health` – liveness probe.
- `GET /api/mongo` – checks MongoDB connectivity.

---

## Development (Running Services Individually)

While Docker Compose is the recommended way to run the stack, you can work on services individually.

### Backend (FastAPI) locally

1. Create and activate a virtual environment (optional but recommended).
2. Install dependencies:

   ```bash
   cd Backend
   pip install -r requirements.txt
   ```

3. Ensure your `.env` file is configured (root `.env` or a local one loaded by `python-dotenv`).

4. Start the backend:

   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

5. Access docs directly (without Nginx): `http://localhost:8000/docs`.

### Frontend (React) locally

1. Install dependencies:

   ```bash
   cd Frontend
   npm install
   ```

2. Ensure `REACT_APP_API_URL` in your `.env` points to the backend (e.g. `http://localhost:8000/api`).

3. Start the development server:

   ```bash
   npm start
   ```

4. The app will be available on `http://localhost:3000/`.

---

## Troubleshooting

- **SSL / HTTPS warnings**
  - This is expected with the self-signed certificate in local development. Accept the certificate in your browser.

- **Backend cannot connect to MongoDB**
  - Double-check `ME_CONFIG_MONGODB_URL` and related MongoDB env vars.

- **Frontend cannot reach the API**
  - Ensure `REACT_APP_API_URL` is correct and that Docker services are up.

- **Token / auth issues**
  - Confirm `JWT_SECRET`, `JWT_ALGORITHM`, and `ACCESS_TOKEN_EXPIRE_DAYS` are set and that your tokens have not expired.

---

## Next Steps

- Add a dedicated **LICENSE** file once you choose a license.
- Extend this README with more detailed API or UI documentation as the project evolves.

# Lost & Found Management System — React + Java Spring Boot

This is a React/Spring Boot conversion of the uploaded Lost & Found Flask project. It includes the React UI, Java REST API, JPA models/repositories, file uploads, authentication, smart matching, claim workflows and admin APIs. The original stylesheet is carried forward as a styling reference and the UI retains the navy/purple visual direction.

## Stack
- Frontend: React 18, Vite, JavaScript, Lucide icons
- Backend: Java 17+, Spring Boot 3.4, Spring Web, Spring Security password encoder, Spring Data JPA
- Database: H2 file database by default for simple local startup; MySQL can be configured
- Uploaded images: `backend/uploads/` by default

## Prerequisites
Install Java 17 or newer, Maven 3.9 or newer, and Node.js 20 or newer. The first dependency installation requires an internet connection.

## Run on Windows (PowerShell)
### 1. Backend
```powershell
cd backend
mvn spring-boot:run
```
The API runs at `http://localhost:8080`. H2 data is stored under `backend/data/`.

### 2. Frontend (new terminal)
```powershell
cd frontend
npm install
npm run dev
```
Open the Vite URL printed in the terminal, usually `http://localhost:5173`.

## Create an administrator securely
Registration creates a normal user. To enable the local admin setup endpoint, set a one-time setup key before starting the backend:
```powershell
$env:ADMIN_SETUP_KEY = "replace-this-with-a-long-random-key"
cd backend
mvn spring-boot:run
```
In another terminal, replace the sample values and use the same key:
```powershell
$body = @{ name = "Project Admin"; email = "admin@example.com"; password = "Choose-A-Strong-Password-123" } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri http://localhost:8080/api/admin/create-admin -Headers @{ "X-Setup-Key" = "replace-this-with-a-long-random-key" } -ContentType "application/json" -Body $body
```
If you have already created a normal user with that email, use a different email for the admin account. Do not expose the setup key or leave this endpoint enabled in a public deployment.

## Configure MySQL (optional)
Create a database named `lost_found` in MySQL, then set these environment variables before starting the backend:
```text
DB_URL=jdbc:mysql://localhost:3306/lost_found
DB_USERNAME=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_DRIVER=com.mysql.cj.jdbc.Driver
```
H2 is the default, so MySQL is not required for local evaluation.

## API routes
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`
- `PUT /api/auth/profile`
- `GET /api/items` (supports `q`, `type`, `category`, `status`, `location`), `GET /api/items/{id}`
- `POST /api/items` (multipart; requires Bearer token), `PUT /api/items/{id}`, `POST /api/items/{id}/close`
- `GET /api/matches`
- `POST /api/items/{id}/claims`, `GET /api/claims/mine`, `POST /api/claims/{id}/cancel`
- `GET /api/admin/overview`, `POST /api/admin/claims/{id}/decision`, `DELETE /api/admin/items/{id}`
- `GET /api/analytics`, `GET /api/dashboard/stats`
- `POST /api/admin/create-admin` (requires `ADMIN_SETUP_KEY` and `X-Setup-Key`)
- `GET /api/health`

## Important migration notes
- The uploaded ZIP did not include your live populated SQLite database, so user accounts and existing reports from the running Flask app are not automatically migrated. Keep your original project and its database.
- The bearer sessions are held in backend memory and expire when the backend process restarts. This is appropriate for a local student project baseline, not a production identity system.
- The React app uses the Java API at `http://localhost:8080/api`.
- The API and frontend source are provided; dependency installation/build and end-to-end behavior must be verified on your machine because the build tools/dependency downloads were unavailable in this environment. Do not replace your working Flask project until you complete the checklist below.

## Local test checklist
1. Run `mvn spring-boot:run` and confirm `http://localhost:8080/api/health` returns `status: ok`.
2. Run `npm install` and `npm run build` from `frontend/`; resolve any dependency/build error before demoing.
3. Register a regular user and sign out/sign in.
4. Create Lost and Found reports with and without images; confirm photos load after refresh.
5. Search and filter reports; edit and close a report as its owner.
6. Create a second user and submit a claim on another user's Found report.
7. Create an admin using the setup endpoint; approve/reject a pending claim and confirm statuses update.
8. Check admin overview, analytics, profile settings, claim cancellation, and permission boundaries.

## Scope and honest status
This package is a source-code conversion baseline designed around the uploaded project, not a certified 1:1 migration. The original CSS has been included, but React uses converted markup, so pixel-identical UI parity must be visually checked. The provided ZIP did not contain the populated local database. The dependency install timed out in the build environment, so I cannot truthfully claim a successful full build or end-to-end test from here.

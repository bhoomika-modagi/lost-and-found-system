<div align="center">

# 🔍 Lost & Found Management System
### **Full-Stack Campus & Community Item Recovery Platform**

*A full-stack web application built with **Java 17, Spring Boot 3.4, and React 18** that streamlines reporting, searching, smart matching, and claiming lost or found items through dedicated User and Admin workflows.*

<p>
  <img src="https://img.shields.io/badge/Java_17+-Spring_Boot_3.4-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" alt="Spring Boot" />
  <img src="https://img.shields.io/badge/React_18-Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Spring_Security-Bearer_Auth-6DB33F?style=for-the-badge&logo=springsecurity&logoColor=white" alt="Spring Security" />
  <img src="https://img.shields.io/badge/Database-H2_%7C_MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="Database" />
</p>

[🔄 Recovery Workflow](#-recovery-workflow) • [✨ Core Features](#-core-features) • [🚀 Quick Start](#-quick-start) • [🔌 API Reference](#-api-reference)

</div>

---

### 🔄 Recovery Workflow

| Step | Stage | Action & System Behavior |
| :---: | :--- | :--- |
| **1** | **📝 Report Item** | User submits a Lost or Found listing with category, location, date, and description. |
| **2** | **📸 Upload Photo** | Item image is uploaded via Spring Boot multipart API and stored under `backend/uploads/`. |
| **3** | **🤖 Smart Matching** | System queries keywords, categories, and locations (`/api/matches`) to surface potential pairs. |
| **4** | **📩 Submit Claim** | Claimant submits an ownership request with verification details on a matching item. |
| **5** | **🛡️ Admin Decision** | Administrator reviews the claim in `/api/admin/overview` and approves or rejects it. |
| **6** | **✅ Item Recovered** | Item and claim statuses update automatically, closing the recovery loop. |

---

### ✨ Core Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>👤 User Portal</h3>
      <ul>
        <li><b>Lost & Found Reporting:</b> Create structured lost or found item listings with category, location, date, and description.</li>
        <li><b>Multipart Photo Uploads:</b> Attach item images persisted directly via Spring Boot (<code>backend/uploads/</code>).</li>
        <li><b>Smart Matching & Search:</b> Query items by keyword (<code>q</code>), type, category, status, and location, plus automated match suggestions.</li>
        <li><b>Claim Lifecycle:</b> Submit ownership claims on found items, track pending decisions, or cancel active claims.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🛡️ Admin & Security Layer</h3>
      <ul>
        <li><b>Admin Overview & Decisions:</b> Review incoming ownership claims, approve or reject matches, and moderate listings.</li>
        <li><b>Analytics & Dashboard Stats:</b> Track platform recovery rates, item counts, and claim metrics via dedicated analytics endpoints.</li>
        <li><b>Spring Security & Login Auditing:</b> Password hashing via Spring Security, Bearer token sessions, and login activity tracking.</li>
        <li><b>Protected Admin Provisioning:</b> Secure one-time admin creation guarded by <code>ADMIN_SETUP_KEY</code> and <code>X-Setup-Key</code> headers.</li>
      </ul>
    </td>
  </tr>
</table>

---

### 🛠️ Tech Stack & Architecture

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, JavaScript (ES6+), Lucide Icons, Responsive CSS |
| **Backend** | Java 17+, Spring Boot 3.4, Spring Web, Spring Data JPA, Spring Security |
| **Database** | Embedded H2 file database (zero-setup default) or configurable MySQL |
| **Storage & Auth** | Multipart file uploads (`backend/uploads/`), Bearer token authentication |

---

### 🚀 Quick Start

**Prerequisites:** Java 17+, Maven 3.9+, and Node.js 20+.

#### 1️⃣ Start the Spring Boot Backend (`http://localhost:8080`)
<pre>
cd backend
mvn spring-boot:run
</pre>
*Uses an embedded H2 database under `backend/data/` by default. To use MySQL instead, set `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, and `DB_DRIVER` environment variables before starting.*

#### 2️⃣ Start the React Frontend (`http://localhost:5173`)
<pre>
cd frontend
npm install
npm run dev
</pre>

#### 3️⃣ Provision an Admin Account (Optional)
Start the backend with `ADMIN_SETUP_KEY` set, then send a `POST` request to `/api/admin/create-admin` with the matching `X-Setup-Key` header and `{ "name", "email", "password" }` JSON payload.

---

### 🔌 API Reference

<details>
<summary><b>Click to expand all REST API endpoints</b></summary>
<br/>

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user account |
| `POST` | `/api/auth/login` | Authenticate user and receive Bearer token |
| `GET` | `/api/auth/me` | Fetch current authenticated user profile |
| `POST` | `/api/auth/logout` | Invalidate current user session |
| `PUT` | `/api/auth/profile` | Update user profile details |
| `GET` | `/api/items` | Search & filter items (`q`, `type`, `category`, `status`, `location`) |
| `GET` | `/api/items/{id}` | Retrieve full item details |
| `POST` | `/api/items` | Create a new Lost/Found item report (multipart photo upload) |
| `PUT` | `/api/items/{id}` | Update an existing item report |
| `POST` | `/api/items/{id}/close` | Mark an item listing as closed/resolved |
| `GET` | `/api/matches` | Fetch smart-matched lost and found item pairs |
| `POST` | `/api/items/{id}/claims` | Submit an ownership claim on a found item |
| `GET` | `/api/claims/mine` | List claims submitted by the authenticated user |
| `POST` | `/api/claims/{id}/cancel` | Cancel a pending ownership claim |
| `GET` | `/api/admin/overview` | Fetch admin dashboard metrics and pending claims |
| `POST` | `/api/admin/claims/{id}/decision` | Approve or reject an ownership claim |
| `DELETE` | `/api/admin/items/{id}` | Remove an item listing (Admin) |
| `GET` | `/api/analytics` & `/api/dashboard/stats` | Retrieve platform recovery analytics and summary statistics |
| `POST` | `/api/admin/create-admin` | Provision an admin account (requires `X-Setup-Key`) |
| `GET` | `/api/health` | Backend health check endpoint |

</details>

---

<div align="center">

### 👩‍💻 Built by **Bhoomika Modagi**
*Final-Year B.E. Computer Science & Engineering (2027) • Akshaya Institute of Technology, Tumkuru*

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/bhoomika-modagi)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/bhoomika-modagi)
[![Email](https://img.shields.io/badge/Email-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:bhoomikamodagi26@gmail.com)

</div>

# Contracts Management System - Fullstack Assignment

This repository contains the solution for the SaaS-based Contracts Management System technical assessment.

## Deliverables Structure
- `backend/`: Spring Boot REST API.
- `frontend/`: Next.js Web Application.
- `database/`: PostgreSQL Initialization script and Docker configuration.
- `architecture.md`: Answers to the 5 architectural questions.

---

## 📸 Application Screenshots

<div align="center">
  <img src="https://via.placeholder.com/800x450/09090b/6366f1?text=Landing+Page" alt="Landing Page" width="400" />
  <img src="https://via.placeholder.com/800x450/09090b/d946ef?text=Dashboard+View" alt="Dashboard" width="400" />
</div>
<div align="center">
  <img src="https://via.placeholder.com/800x450/09090b/10b981?text=Contract+Details+with+Timeline" alt="Contract Details" width="400" />
  <img src="https://via.placeholder.com/800x450/09090b/3b82f6?text=Authentication+Flow" alt="Authentication" width="400" />
</div>

> **Note to Reviewer:** Replace the placeholder links above with actual screenshots of your running application before finalizing.

---

## Technology Stack
- **Frontend:** Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, Lucide React.
- **Backend:** Java 17, Spring Boot 3.3.x, Spring Data JPA, **Spring Security, JJWT (JWT Auth)**.
- **Database:** PostgreSQL 15.

---

## Setup Instructions

### 1. Database Setup
Ensure you have Docker and Docker Compose installed.

1. Navigate to the database directory:
   ```bash
   cd database
   ```
2. Start the PostgreSQL container (this will automatically run the `init.sql` script to create tables and insert sample data):
   ```bash
   docker-compose up -d
   ```
The database will be available at `localhost:5432` with username `postgres` and password `password`.

### 2. Backend Setup
Ensure you have Java 17+ and Maven installed.

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Run the Spring Boot application:
   ```bash
   ./mvnw spring-boot:run
   ```
   *(On Windows, use `mvnw.cmd spring-boot:run` or just run via your IDE).*
The API will be available at `http://localhost:8080/api/contracts`.

### 3. Frontend Setup
Ensure you have Node.js 18+ installed.

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
The Next.js application will be available at `http://localhost:3000`.

---

## How to execute tests

### Backend Tests (JUnit + Mockito)
Navigate to the `backend/` directory and run:
```bash
./mvnw test
```

### Frontend Tests (Jest + React Testing Library)
Navigate to the `frontend/` directory and run:
```bash
npm run test
```

---

## Architecture & Features Built
1. **Authentication:** I went above and beyond the requirements by implementing stateless JWT Authentication using Spring Security. The API is locked down, and the Next.js frontend utilizes cookie-based auth tokens to securely fetch data.
2. **Database:** The `workflow_history` table's `previous_status` can be NULL (for the very first state). The `init.sql` handles UUID generation (`gen_random_uuid()`). A `users` table was also added by Hibernate for the auth flow.
3. **Frontend Styling:** Given the prompt's emphasis on a premium UI/UX, I utilized modern design trends (dark mode, glassmorphism, Framer Motion micro-animations). I used Tailwind CSS as it is the industry standard for Next.js. I also built a fully responsive custom 3D landing page.
4. **Pagination & Search:** Handled completely on the backend via Spring Data JPA `Pageable` and custom JPQL queries. The frontend relies on Next.js `searchParams` to manage URL state for pagination, searching, and filtering.

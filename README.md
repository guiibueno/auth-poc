# Better Auth – Authentication POC

A Proof of Concept (POC) exploring the integration of [Better Auth](https://www.better-auth.com/) in a TypeScript-based application, using Express, Prisma ORM, and PostgreSQL.

The project demonstrates a basic authentication flow, including user registration, login, session management, and authenticated user information retrieval.

## Architecture

The project is organized into three main components:

```text
.
├── backend/    # TypeScript API with Node.js, Express, Better Auth, and Prisma ORM
├── frontend/   # Simple frontend application for testing authentication flows
└── docker/     # Docker Compose configuration for PostgreSQL
```

### Backend

A REST API built with:
- **Node.js** – JavaScript runtime.
- **TypeScript** – Static typing.
- **Express** – HTTP server and routing.
- **Better Auth** – Authentication and session management.
- **Prisma ORM** – Database access and schema management.
- **PostgreSQL** – Relational database.

### Frontend

A lightweight web application designed to interact with the backend and demonstrate the authentication integration.

It includes:
- User registration.
- User login.
- Authenticated user information.
- Session validation.

### Infrastructure

Docker Compose is used to provision a PostgreSQL instance for local development and testing.

## Getting Started

### Prerequisites

Make sure you have the following tools installed:

- Node.js
- npm
- Docker
- Docker Compose

### 1. Start the database

From the project root:

```bash
docker compose -f docker/docker-compose.yml up -d
```

### 2. Configure the backend

Navigate to the backend directory:

```bash
cd backend
```

Create your environment file:

```bash
cp .env.example .env
```

Configure the required environment variables, including your PostgreSQL connection string and Better Auth secret.

Example:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/auth-db"
BETTER_AUTH_SECRET="your-secret-key"
BETTER_AUTH_URL="http://localhost:3000"
```

Install dependencies and prepare the database:

```bash
npm install
npx prisma migrate dev
```

Start the API:

```bash
npm run dev
```

### 3. Start the frontend

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the URL provided by the frontend development server (typically `http://localhost:5173`).

## Authentication Flow

The POC demonstrates the following authentication scenarios:

1. **Sign Up:** Create a new user account.
2. **Sign In:** Authenticate an existing user.
3. **Session Management:** Maintain and validate authenticated sessions.
4. **User Profile:** Retrieve and display information about the currently authenticated user.

## Purpose

The main goal of this POC is to evaluate Better Auth as an authentication solution in a TypeScript ecosystem, exploring its integration with Express, Prisma ORM, and PostgreSQL.

---

**Note:** This project is intended for learning and experimentation purposes and is not designed for production use.
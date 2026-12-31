# Financy

Financy is a personal finance manager. Record what you earn and spend, organize it into categories, and follow your balance month by month.

## Features

- Create an account and sign in
- Create, edit, delete and list transactions, with filters and pagination
- Create, edit, delete and list categories, each with its own icon and color
- Dashboard with the total balance and the income and expenses of the month
- Private data: each user sees and manages only their own records

## Tech stack

- **Backend:** Node.js, TypeScript, GraphQL Yoga, Prisma, SQLite
- **Frontend:** React, Vite, TypeScript, Apollo Client, Tailwind CSS
- **Infrastructure:** Docker

## Project structure

- `backend/`: GraphQL API and database migrations
- `frontend/`: React single-page application

## Getting started

The only requirement is [Docker](https://docs.docker.com/get-docker/) with Docker Compose.

Ports **5174** (web app) and **4000** (GraphQL API) must be free. If another program is using one of them, Docker fails with "port is already allocated" or "address already in use": stop that program and run the command again.

```bash
git clone https://github.com/Alemoretti/financy.git
cd financy
docker compose up --build
```

Open http://localhost:5174, create an account and start by adding your categories.

| Service | Address |
| --- | --- |
| Web app | http://localhost:5174 |
| GraphQL API | http://localhost:4000/graphql |

Open the API address in the browser to explore the schema and run queries. Database migrations run automatically when the backend starts, and the data is kept in a Docker volume. To stop the app, run `docker compose down`; add `-v` to also delete the data.

Docker Compose uses a default `JWT_SECRET` meant only for local use. To deploy, set your own long random value in the environment.

## Running without Docker

Requires Node.js 24 or later. If the app is running in Docker, stop it first, because both use the same ports.

**Backend**

```bash
cd backend
cp .env.example .env
npm install
npm run db:migrate
npm run dev
```

**Frontend**, in another terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

### Environment variables

| File | Variable | Description |
| --- | --- | --- |
| `backend/.env` | `PORT` | API port |
| `backend/.env` | `DATABASE_URL` | SQLite file |
| `backend/.env` | `JWT_SECRET` | Secret used to sign the access tokens |
| `frontend/.env` | `VITE_BACKEND_URL` | GraphQL API address |

### Tests

Run `npm test` inside `backend/` or `frontend/`. The backend tests use a separate database file, created automatically.

### GraphQL types

The frontend types are generated from `backend/schema.graphql`. After changing the schema or a query, run `npm run codegen` inside `frontend/`.

## Good to know

- Deleting a category keeps its transactions, which become uncategorized.
- Password recovery is not available yet.

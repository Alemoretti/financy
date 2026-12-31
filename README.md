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

```bash
git clone https://github.com/Alemoretti/financy.git
cd financy
docker compose up --build
```

The GraphQL API runs at http://localhost:4000/graphql. Open it in the browser to explore the schema and run queries. Database migrations run automatically when it starts.

### Running the backend without Docker

Requires Node.js 24 or later.

```bash
cd backend
cp .env.example .env
npm install
npm run db:migrate
npm run dev
```

### Tests

The tests use a separate database file, created automatically:

```bash
cd backend
npm test
```

## Status

Work in progress.

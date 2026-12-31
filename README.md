# TicketDesk

A support ticket app built with React. Users create and track tickets, agents update their status, and admins get an overview dashboard.

## Features

- Login with persisted session and protected routes
- Role-based access for users, agents and admins
- Create tickets, filter them by status, and comment on them
- Agents and admins can change ticket status
- Admin dashboard with ticket counts and a user list

## Tech stack

React, Vite, React Router, TanStack Query, Zustand, React Hook Form, Zod, Axios, json-server, Vitest, React Testing Library and MSW.

## Getting started

```bash
npm install
npm run api   # mock API on http://localhost:3001
npm run dev   # in a second terminal
```

To use a different API, set `VITE_API_URL` in a `.env` file.

## Demo accounts

All demo accounts use the password `123456`.

| Role  | Email          |
| ----- | -------------- |
| User  | user@test.com  |
| Agent | agent@test.com |
| Admin | admin@test.com |

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start the dev server     |
| `npm run api`   | Start the mock API       |
| `npm run build` | Create a production build |
| `npm test`      | Run the tests            |

## Note

This is a learning project. Login runs against a mock API with plain-text demo passwords and a fake token, so it is not suitable for production use.

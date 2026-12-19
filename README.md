# Assignment 1 - Events API

A small JSON API built with pure Node.js (no Express). Data is stored in `data/events.json`.

- Full name: Kuttybayev Alikhan
- Group: SE-2535
- Last digit of student ID: 5
- Variant: 5 - Events (`/api/events`), filter by `city`

Event fields: `title` (string, required), `city` (string, required), `date` (YYYY-MM-DD, required), `capacity` (integer > 0). The server sets `id`, `createdAt` and `updatedAt`.

## How to run

Requires Node.js 22 or newer.

```
npm install
npm start
```

For development (restarts on file changes):

```
npm run dev
```

The server runs on `http://localhost:3000` or on the port from `PORT`.

## Endpoints

| Method | Path | Description | Example |
|---|---|---|---|
| GET | `/` | API info | `curl http://localhost:3000/` |
| GET | `/api/events` | List all events, optional `?city=` filter | `curl "http://localhost:3000/api/events?city=almaty"` |
| GET | `/api/events/:id` | Get one event | `curl http://localhost:3000/api/events/8b2f6c1e-4a3d-4f7b-9c21-5e7d8a9b0c11` |
| POST | `/api/events` | Create an event | `curl -X POST http://localhost:3000/api/events -H "Content-Type: application/json" -d '{"title":"Tech Talk","city":"Astana","date":"2027-03-10","capacity":40}'` |
| PUT | `/api/events/:id` | Replace an event | `curl -X PUT http://localhost:3000/api/events/8b2f6c1e-4a3d-4f7b-9c21-5e7d8a9b0c11 -H "Content-Type: application/json" -d '{"title":"IT Career Fair","city":"Astana","date":"2027-02-13","capacity":600}'` |
| PATCH | `/api/events/:id` | Update some fields | `curl -X PATCH http://localhost:3000/api/events/8b2f6c1e-4a3d-4f7b-9c21-5e7d8a9b0c11 -H "Content-Type: application/json" -d '{"capacity":700}'` |
| DELETE | `/api/events/:id` | Delete an event | `curl -X DELETE http://localhost:3000/api/events/8b2f6c1e-4a3d-4f7b-9c21-5e7d8a9b0c11` |

A Postman collection is in `postman/assignment1.postman_collection.json`.

## AI usage

I used Claude (Anthropic) to help set up the project structure, draft the code and this README. I read, tested and can explain every part of the code.

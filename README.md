# Assignment 1 - Events API

- Name: Kuttybayev Alikhan
- Group: SE-2535
- Last digit of student ID: 5
- Variant: 5, Events (`/api/events`), filter by `city`

Fields: `title`, `city`, `date` (YYYY-MM-DD) are required, `capacity` (integer > 0) is optional.

## Install and run

```
npm install
npm start
npm run dev
```

The server uses `PORT` or 3000.

## Endpoints

| Method | Path | Example |
|---|---|---|
| GET | `/` | `curl http://localhost:3000/` |
| GET | `/api/events` | `curl "http://localhost:3000/api/events?city=almaty"` |
| GET | `/api/events/:id` | `curl http://localhost:3000/api/events/b96c7335-3c4d-4b16-856f-94f8a7c1440f` |
| POST | `/api/events` | `curl -X POST http://localhost:3000/api/events -H "Content-Type: application/json" -d '{"title":"Tech Talk","city":"Astana","date":"2027-03-10","capacity":40}'` |
| PUT | `/api/events/:id` | `curl -X PUT http://localhost:3000/api/events/b96c7335-3c4d-4b16-856f-94f8a7c1440f -H "Content-Type: application/json" -d '{"title":"IT Career Fair","city":"Astana","date":"2027-02-13"}'` |
| PATCH | `/api/events/:id` | `curl -X PATCH http://localhost:3000/api/events/b96c7335-3c4d-4b16-856f-94f8a7c1440f -H "Content-Type: application/json" -d '{"capacity":700}'` |
| DELETE | `/api/events/:id` | `curl -X DELETE http://localhost:3000/api/events/b96c7335-3c4d-4b16-856f-94f8a7c1440f` |

Postman collection: `postman/assignment1.postman_collection.json`

## AI usage

I used Claude to help with the project structure, code and README.

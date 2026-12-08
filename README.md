<<<<<<< HEAD
# SwiftParcel – Courier Booking & Tracking System
ITUE301 Open-Book Practical Exam, Set A. Stack: React (Vite) + Express + MongoDB (Mongoose), JWT, bcrypt, node-cache, Node `events`.

## Run
1. **MongoDB**: start a local server (`mongod`) or use Atlas, then copy `backend/.env.example` to `backend/.env` and set `MONGO_URI`, `JWT_SECRET`, `PORT`.
2. **Backend**: `cd backend && npm install && npm run seed && npm start` (or `node server.js`). Seed creates 4 hubs (one non-operational) and an agent: `agent@swiftparcel.com / agent123`.
3. **Frontend**: `cd frontend && cp .env.example .env && npm install && npm run dev` (opens on http://localhost:5173).

## API (Richardson Maturity Model)
Level 2. Resources have their own URLs (`/api/v1/parcels`, `/hubs`) and use HTTP verbs and status codes properly (201, 400, 401, 403, 404, 409). It is not Level 3 because responses carry no hypermedia links (HATEOAS).

## Task 2: Bundle size (fill from `npm run build`)
| Build | Main JS bundle |
|---|---|
| Before lazy loading (import AgentPanel normally) | ___ kB |
| After React.lazy + Suspense | ___ kB (+ separate `AgentPanel-xxxx.js` chunk) |

## Task 5: Cache timing, GET /api/v1/hubs (Postman)
| Run | MISS (ms) | HIT (ms) |
|---|---|---|
| 1 | ___ | ___ |
| 2 | ___ | ___ |
| 3 | ___ | ___ |
| **Average** | ___ | ___ |

Interpretation: ___ (e.g. cache hits skip the MongoDB query, so they respond several times faster).

## Task 4: Error mapping
ValidationError → 400 with message list; duplicate key (11000) → 409; CastError → 400. Example: registering the same email twice returns `409 { "success": false, "message": "email already exists" }`.

## Scaling analysis (3 instances behind a load balancer)
`node-cache` lives in each process's memory, so each instance has its own copy: a hub toggled on instance A is invalidated only there, and B and C keep serving stale data for up to 60 s, with inconsistent hit rates. Replace it with a shared cache such as Redis. The in-process `EventEmitter` only reaches listeners in the same instance and loses events if that instance crashes, so move notifications to a durable queue/broker (RabbitMQ, Kafka, BullMQ on Redis) consumed by workers. Both changes make the API stateless: any instance can serve any request, and state lives in shared services (MongoDB, Redis, queue), which allows horizontal scaling.
=======
# itue301-exam-24dcs061-C
>>>>>>> f4d479cdc80dfcb0079cf1d4abfaf6226a04292f

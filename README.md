SwiftParcel – Courier Booking & Tracking System

ITUE301 Advanced Web Development Frameworks · Open-Book Practical Examination · Set A Student roll no: 24DCS061 · Batch: C · Date: 08/12/2026

SwiftParcel lets customers book and track parcels, lets delivery agents move parcels through their delivery stages, and serves frequently read data (hubs) from an in-memory cache without blocking the API.

Stack: React (Vite) · Express.js · MongoDB with Mongoose · jsonwebtoken · bcrypt · node-cache · Node.js events

Project structure
SwiftParcel Courier System/
├── backend/
│   ├── config/db.js
│   ├── models/            Customer.js, Hub.js, Parcel.js
│   ├── middleware/        requestLogger.js, authGuard.js, authorize.js, validateParcel.js, errors.js
│   ├── routes/            auth.js, hubs.js, parcels.js
│   ├── events/parcelEvents.js
│   ├── listeners/notificationListener.js
│   ├── seed.js
│   ├── server.js
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/    NavBar, ProtectedRoute, ParcelCard
│   │   ├── pages/         LoginPage, BookParcelPage, MyParcelsPage, AgentPanel (lazy-loaded)
│   │   ├── context/       AuthContext
│   │   └── api.js
│   └── .env.example
└── README.md
How to run
1. MongoDB setup
Local: install MongoDB Community Server and start it (mongod). The default URI is mongodb://127.0.0.1:27017/swiftparcel.
Atlas (alternative): create a free M0 cluster, add a database user, allow your IP under Network Access, then copy the connection string and add the database name swiftparcel before the ?.
2. Backend
bash
cd backend
copy .env.example .env        # (macOS/Linux: cp .env.example .env)
# edit .env and set MONGO_URI, JWT_SECRET and PORT
npm install
npm run seed                  # creates 4 hubs (one non-operational) and a demo agent
npm start                     # or: node server.js

The API runs on http://localhost:5000/api/v1.

Demo agent (created by the seed script, role set directly in MongoDB because /register always creates a customer): agent@swiftparcel.com / agent123

3. Frontend
bash
cd frontend
copy .env.example .env        # sets VITE_API_URL=http://localhost:5000/api/v1
npm install
npm run dev                   # http://localhost:5173
Environment variables
File	Variable	Purpose
backend/.env	MONGO_URI	MongoDB connection string
backend/.env	JWT_SECRET	Secret used to sign JWTs
backend/.env	PORT	API port (default 5000)
frontend/.env	VITE_API_URL	Backend base URL

The real .env files are git-ignored; only .env.example is committed.

Business rules

Charge = (₹50 + ₹20 × weightKg), multiplied by 1.5 for express, rounded to the nearest rupee. Example: 2 kg express = (50 + 40) × 1.5 = ₹135. The server always computes the charge itself and ignores any charge sent by the client.

Status flow (forward only, no skipping): booked → in-transit → out-for-delivery → delivered. A customer can cancel only while the parcel is booked.

REST API (/api/v1)
Method	Endpoint	Access	Purpose
POST	/auth/register	Public	Register a customer (bcrypt hash, role always customer)
POST	/auth/login	Public	Verify password, issue JWT with id and role (expires in 1 h)
GET	/hubs	Public	List hubs (cached for 60 s)
PATCH	/hubs/:id	Agent	Toggle isOperational (invalidates the cache)
POST	/parcels	Customer	Book a parcel
GET	/parcels/my	Customer	List the logged-in customer's parcels, newest first
PATCH	/parcels/:id/cancel	Owner only	Cancel own parcel (403 if not the owner, 400 if not booked)
PATCH	/parcels/:id/status	Agent	Move a parcel to the next status
GET	/parcels	Agent	List all parcels for the Agent Panel

Middleware (each in its own file under /middleware): global requestLogger ([METHOD] [PATH] [STATUS] [ms], using res.on('finish')), authGuard (verifies the Bearer JWT, sets req.user = { id, role }, 401 otherwise), authorize(...roles) (403 otherwise), validateParcel (400 before any database call), then a 404 handler and a global error handler registered last. Error responses use { success: false, message } with no stack trace, and the password hash is never returned.

Richardson Maturity Model: Level 2

Resources have their own URLs (/parcels, /hubs, /auth), and the API uses HTTP verbs and meaningful status codes (200, 201, 400, 401, 403, 404, 409, 500) instead of one endpoint with action names. It is not Level 3 because responses do not contain hypermedia links (HATEOAS) that tell the client what it can do next.

Database (MongoDB + Mongoose)

All three schemas use { timestamps: true }.

Customer: name required; email required, unique, lowercase; password required, select: false; phone string; role enum customer | agent | admin, default customer.
Hub: name, city required; pincode required and must match 6 digits; isOperational Boolean, default true.
Parcel: trackingId required, unique; customerId ref Customer; originHubId ref Hub; destinationCity required; weightKg required, min 0.1, max 30; serviceType enum standard | express, default standard; charge min 0; status enum, default booked.
Index: compound index on Parcel { customerId: 1, createdAt: -1 }.

POST /parcels returns 400 if the origin hub does not exist or is not operational, computes charge on the server, generates a unique trackingId (SP + timestamp + random digits) and returns 201.

Database error mapping
Error	Response
Mongoose ValidationError	400 with a list of messages
Duplicate key (code 11000, e.g. email already registered)	409
Invalid ObjectId (CastError)	400

Example from testing (weightKg: 99):

HTTP/1.1 400 Bad Request
{"success":false,"message":"Validation failed","errors":["Weight cannot exceed 30 kg"]}
Frontend
Routes: / LoginPage, /book BookParcelPage (protected), /my-parcels MyParcelsPage (protected), /agent AgentPanel (lazy-loaded, role agent only; other roles are redirected to /my-parcels).
AuthContext holds { customer, token, role } with login() and logout(). ProtectedRoute redirects users without a token to /.
BookParcelPage uses controlled inputs. The "Estimated charge" is derived during render from the other state values, not stored in separate state.
ParcelCard is purely presentational. It shows the tracking id, destination, weight, service type, status and charge. It renders the status as a coloured pill from a colour-map object, shows an EXPRESS tag only for express parcels, and shows a Cancel button only when the status is booked.
MyParcelsPage fetches GET /parcels/my in useEffect with the Bearer token and keeps parcels, loading and error state. It shows a loading indicator, shows "Unable to load your parcels. Please try again." on failure, and on a 401 it calls logout() and redirects to /. A status filter dropdown filters the already fetched array with .filter() at render time, with no new request. Cancelling calls PATCH /parcels/:id/cancel and updates that parcel in state from the response.
AgentPanel is loaded with React.lazy + Suspense (fallback: "Loading agent tools…").
Task 2: Lazy loading and measured performance

Main JavaScript bundle size from npm run build:

Build	Main JS bundle (index-*.js)
Before lazy loading (AgentPanel imported normally)	___ kB
After React.lazy + Suspense	___ kB (plus a separate AgentPanel-*.js chunk of ___ kB)

Evidence: the build output showing the separate AgentPanel chunk and the DevTools Network tab (Slow 3G) showing that the chunk downloads only when /agent is opened are in the PDF report (Screenshot 4).

Task 5: Caching and event-driven processing
(a) In-memory cache

GET /hubs is cached with node-cache (60 s TTL, single key hubs:all). The response header X-Cache is MISS when the data came from MongoDB and HIT when it came from the cache. PATCH /hubs/:id calls cache.del('hubs:all'), so the next GET is a MISS and shows the updated hub.

(b) Response-time evidence (GET /api/v1/hubs)
Run	MISS (ms)	HIT (ms)
1	___	___
2	___	___
3	___	___
Average	___	___

Interpretation: ___ (for example: cache hits skip the MongoDB query, so they respond faster than misses).

The X-Cache: MISS then X-Cache: HIT headers are shown in Screenshot 5 of the PDF report.

(c) Event-driven background work

events/parcelEvents.js exports one shared instance of a class extending Node's EventEmitter. After a parcel is saved in POST /parcels, the route emits parcel-booked with the tracking id, destination city and customer email, and sends the 201 response without waiting for the notification. listeners/notificationListener.js is registered once at server start. It simulates an SMS with a 2-second delay, logs [NOTIFY] start and [NOTIFY] done with timestamps, and catches and logs any error so the server never crashes.

Console evidence from testing (Screenshot 6): the requestLogger line for POST /parcels is printed before [NOTIFY] done.

[NOTIFY] start 2026-12-08T09:53:44.702Z -> <customer email> (SP17967236246541689 to Hydrabad)
[POST] [/api/v1/parcels] [201] [124 ms]
[NOTIFY] done 2026-12-08T09:53:46.709Z -> SP17967236246541689

The response was logged after about 124 ms while the notification finished about 2 seconds later, which shows the API does not block on the notification.

(d) Scaling analysis (3 instances behind a load balancer)

node-cache lives in the memory of one Node process, so each of the 3 instances would hold its own copy. A hub toggled through instance A is invalidated only there, while B and C keep serving stale data for up to 60 seconds and report different hit rates. I would replace it with a shared cache such as Redis. The in-process EventEmitter only reaches listeners in the same process, so a booking handled by one instance cannot be picked up by another, and queued notifications are lost if that instance crashes. I would replace it with a durable message queue or broker (RabbitMQ, Kafka, or BullMQ on Redis) consumed by worker processes. Both changes support stateless service design: any instance can serve any request because shared state lives in external services (MongoDB, Redis, the queue), so instances can be added or removed freely.

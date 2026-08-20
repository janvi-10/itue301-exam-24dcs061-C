# MedCare Plus — Hospital Appointment System

## 1. Project Name
**MedCare Plus — Hospital Appointment System**
Tech stack: React (Vite) + Express.js + MongoDB (Mongoose)

## 2. Frontend Setup & Run Command

```bash
cd frontend
npm install
npm run dev
```

Runs at **http://localhost:5173**. Includes three routes:
- `/` — HomePage
- `/doctors` — DoctorsPage (fetches live doctor data from the backend API)
- `/booking` — BookingPage (appointment booking form)

## 3. Backend Setup & Run Command

```bash
cd backend
npm install
cp .env.example .env    # then fill in your MongoDB connection string
npm start                # or: node server.js
```

Runs at **http://localhost:5000**. Exposes:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/v1/appointments | Get all appointments |
| POST | /api/v1/appointments | Create a new appointment |
| GET | /api/v1/doctors | Get all doctors |

## 4. MongoDB Setup

1. Create a free MongoDB Atlas cluster (or use a local MongoDB install).
2. Copy your connection string into `backend/.env` as `MONGO_URI`.
3. Mongoose schemas are defined in `backend/models/` (`Patient.js`, `Doctor.js`, `Appointment.js`).
4. Run the demo script to verify the schemas and see validation handling in action:

```bash
cd backend
npm run seed:mongoose-demo
```

This creates a Patient, Doctor, and Appointment (with references), then deliberately triggers three validation failures (invalid blood group, missing required field, invalid status) and prints clean error messages instead of raw Mongoose errors.

## 5. Required Environment Variables

| Variable | Description |
|----------|--------------|
| `PORT` | Port for the Express server (default: 5000) |
| `MONGO_URI` | MongoDB connection string (Atlas or local) |

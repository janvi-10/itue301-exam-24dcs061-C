# MedCare Plus — Hospital Appointment System

ITUE301 Open-Book Practical Examination — Set A
Tech stack: React (Vite) + Express.js + MongoDB (Mongoose)

## Project Structure

```
itue301-exam-[roll-number]-[batch]/
├── frontend/       # React app (Task 1, 2, 4)
├── backend/        # Express API (Task 3) + Mongoose schemas (Task 5)
├── .env.example
├── .gitignore
└── README.md
```

## 1. Frontend Setup & Run

```bash
cd frontend
npm install
npm run dev
```

The app runs at **http://localhost:5173** and includes:
- `/` — HomePage
- `/doctors` — DoctorsPage (fetches live data from the backend)
- `/booking` — BookingPage (appointment form)

## 2. Backend Setup & Run

```bash
cd backend
npm install
cp .env.example .env    # then fill in your MongoDB connection string
npm start                # or: node server.js
```

The API runs at **http://localhost:5000**.

### Available endpoints (Task 3, in-memory data)

| Method | Endpoint                 | Purpose                  |
|--------|---------------------------|---------------------------|
| GET    | /api/v1/appointments      | Get all appointments      |
| POST   | /api/v1/appointments      | Create a new appointment  |
| GET    | /api/v1/doctors           | Get all doctors           |

Every request is logged by a custom middleware in the format:
`[METHOD] [PATH] [TIMESTAMP]`

## 3. MongoDB Setup (Task 5)

1. Create a free MongoDB Atlas cluster (or use a local MongoDB instance).
2. Copy the connection string into `backend/.env` as `MONGO_URI`.
3. The Mongoose schemas live in `backend/models/` (`Patient.js`, `Doctor.js`, `Appointment.js`).
4. Run the demo script to prove the schemas work and see validation errors handled cleanly:

```bash
cd backend
npm run seed:mongoose-demo
```

This script:
- Connects to MongoDB using Mongoose
- Creates a Patient, a Doctor, and an Appointment that references both
- Deliberately triggers three validation failures (invalid blood group, missing required field, invalid appointment status) and prints a clean JSON error instead of the raw Mongoose error object

## 4. Required Environment Variables

| Variable    | Description                                  |
|-------------|-----------------------------------------------|
| `PORT`      | Port for the Express server (default: 5000)    |
| `MONGO_URI` | MongoDB connection string (Atlas or local)     |

See `backend/.env.example` for the template. **Never commit your real `.env` file.**

## Notes

- Task 3's REST API uses in-memory arrays as required by the exam instructions.
- Task 5's Mongoose schemas/models are a separate implementation used to demonstrate schema design, references, and validation, as specified in the exam paper.
- Detailed UI styling was intentionally kept minimal — focus is on component structure, composition, props, routing, and API integration per the assignment brief.

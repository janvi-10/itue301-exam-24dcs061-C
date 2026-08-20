// Task 3 - Express backend entry point
// Run with: node server.js  (or)  npm start

require("dotenv").config();
const express = require("express");
const cors = require("cors");

const requestLogger = require("./middleware/requestLogger");
const errorHandler = require("./middleware/errorHandler");

const appointmentsRouter = require("./routes/appointments");
const doctorsRouter = require("./routes/doctors");

const app = express();
const PORT = process.env.PORT || 5000;

// Core middleware
app.use(cors());
app.use(express.json());

// Custom request logger - applied globally, logs [METHOD] [PATH] [TIMESTAMP]
app.use(requestLogger);

// Health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "MedCare Plus Hospital Appointment System API is running",
  });
});

// Routes
app.use("/api/v1/appointments", appointmentsRouter);
app.use("/api/v1/doctors", doctorsRouter);

// 404 handler for unknown routes
app.use((req, res, next) => {
  const err = new Error(`Route not found: ${req.originalUrl}`);
  err.statusCode = 404;
  next(err);
});

// Global error-handling middleware - must be LAST
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

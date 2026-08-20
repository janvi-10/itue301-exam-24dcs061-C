// Task 3 - GET/POST /api/v1/appointments (in-memory array)

const express = require("express");
const router = express.Router();

// In-memory store
let appointments = [
  {
    id: "a1",
    patientId: "p1",
    doctorId: "d1",
    date: "2026-08-25",
    timeSlot: "10:00 AM",
    status: "confirmed",
    reason: "Routine checkup",
  },
];

const VALID_STATUSES = ["pending", "confirmed", "cancelled"];

// GET /api/v1/appointments - return all appointments
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    count: appointments.length,
    data: appointments,
  });
});

// POST /api/v1/appointments - create a new appointment
router.post("/", (req, res, next) => {
  try {
    const { patientId, doctorId, date, timeSlot, status, reason } = req.body;

    if (!patientId || !doctorId || !date || !timeSlot) {
      const err = new Error(
        "patientId, doctorId, date and timeSlot are required"
      );
      err.statusCode = 400;
      throw err;
    }

    const appointmentStatus = status && VALID_STATUSES.includes(status)
      ? status
      : "pending";

    const newAppointment = {
      id: "a" + (appointments.length + 1) + "-" + Date.now(),
      patientId,
      doctorId,
      date,
      timeSlot,
      status: appointmentStatus,
      reason: reason || "",
    };

    appointments.push(newAppointment);

    res.status(201).json({
      success: true,
      data: newAppointment,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

// Task 5 - Standalone script that:
//   1. Connects to MongoDB via Mongoose
//   2. Performs a real MongoDB operation (create Patient, Doctor, Appointment
//      with references) to prove the schemas work
//   3. Deliberately triggers a validation failure and shows a clean,
//      meaningful error response instead of the raw Mongoose error object
//
// Run with:  npm run seed:mongoose-demo   (or)  node mongooseDemo.js
// Make sure MONGO_URI is set in your .env file before running this.

require("dotenv").config();
const mongoose = require("mongoose");
const Patient = require("./models/Patient");
const Doctor = require("./models/Doctor");
const Appointment = require("./models/Appointment");

function formatValidationError(err) {
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return { success: false, error: { message: "Validation failed", details: messages } };
  }
  if (err.code === 11000) {
    return { success: false, error: { message: "Duplicate value violates a unique constraint" } };
  }
  return { success: false, error: { message: "Something went wrong" } };
}

async function run() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB\n");

    // ---- 1. Successful operation: create Patient + Doctor + Appointment ----
    const patient = await Patient.create({
      name: "Priya Sharma",
      email: `priya.sharma+${Date.now()}@example.com`,
      phone: "9876543210",
      bloodGroup: "B+",
      age: 29,
    });
    console.log("Created patient:", patient._id.toString());

    const doctor = await Doctor.create({
      name: "Dr. Aisha Sheikh",
      email: "aisha.sheikh@medcareplus.com",
      specialisation: "Cardiology",
      available: true,
    });
    console.log("Created doctor:", doctor._id.toString());

    const appointment = await Appointment.create({
      patientId: patient._id,
      doctorId: doctor._id,
      date: new Date("2026-09-01"),
      timeSlot: "11:00 AM",
      status: "confirmed",
      reason: "Follow-up consultation",
    });
    console.log("Created appointment:", appointment._id.toString());

    const populated = await Appointment.findById(appointment._id)
      .populate("patientId", "name email")
      .populate("doctorId", "name specialisation");
    console.log("\nPopulated appointment (proves references work):");
    console.log(JSON.stringify(populated, null, 2));

    // ---- 2. Deliberate validation failure #1: invalid blood group ----
    console.log("\n--- Triggering validation failure: invalid blood group ---");
    try {
      await Patient.create({
        name: "Invalid Blood Group Patient",
        email: `bad.bloodgroup+${Date.now()}@example.com`,
        bloodGroup: "Z+", // not in enum
        age: 25,
      });
    } catch (err) {
      console.log("Meaningful error response:", formatValidationError(err));
    }

    // ---- 3. Deliberate validation failure #2: missing required field ----
    console.log("\n--- Triggering validation failure: missing required field ---");
    try {
      await Doctor.create({
        email: "no.name@example.com",
        // name is missing (required)
        specialisation: "Neurology",
      });
    } catch (err) {
      console.log("Meaningful error response:", formatValidationError(err));
    }

    // ---- 4. Deliberate validation failure #3: invalid appointment status ----
    console.log("\n--- Triggering validation failure: invalid appointment status ---");
    try {
      await Appointment.create({
        patientId: patient._id,
        doctorId: doctor._id,
        date: new Date("2026-09-02"),
        timeSlot: "3:00 PM",
        status: "completed", // not in enum
      });
    } catch (err) {
      console.log("Meaningful error response:", formatValidationError(err));
    }

    console.log("\nDemo finished successfully.");
  } catch (err) {
    console.error("Fatal error while running demo:", err.message);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  }
}

run();

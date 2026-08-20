// Task 5 - Mongoose Patient schema

const mongoose = require("mongoose");

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const patientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Patient name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    bloodGroup: {
      type: String,
      enum: {
        values: BLOOD_GROUPS,
        message: "{VALUE} is not a valid blood group",
      },
    },
    age: {
      type: Number,
      min: [0, "Age cannot be negative"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", patientSchema);

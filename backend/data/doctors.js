// Task 3 - Small hardcoded doctors list (in-memory, per exam instructions).
// This is intentionally separate from the Mongoose Doctor model used in Task 5.

let doctors = [
  {
    id: "d1",
    name: "Dr. Aisha Sheikh",
    email: "aisha.sheikh@medcareplus.com",
    specialisation: "Cardiology",
    available: true,
  },
  {
    id: "d2",
    name: "Dr. Rohan Mehta",
    email: "rohan.mehta@medcareplus.com",
    specialisation: "Orthopedics",
    available: true,
  },
  {
    id: "d3",
    name: "Dr. Neha Kapoor",
    email: "neha.kapoor@medcareplus.com",
    specialisation: "Dermatology",
    available: false,
  },
  {
    id: "d4",
    name: "Dr. Vikram Rao",
    email: "vikram.rao@medcareplus.com",
    specialisation: "Pediatrics",
    available: true,
  },
];

module.exports = doctors;

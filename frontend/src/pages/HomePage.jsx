import AppointmentCard from "../components/AppointmentCard.jsx";

// Task 1 - HomePage demonstrates AppointmentCard reuse with sample data
// passed down via props from this parent component.
const sampleAppointments = [
  {
    id: 1,
    patientName: "Priya Sharma",
    doctorName: "Dr. Aisha Sheikh",
    date: "2026-08-25",
    timeSlot: "10:00 AM",
    status: "confirmed",
  },
  {
    id: 2,
    patientName: "Karan Patel",
    doctorName: "Dr. Rohan Mehta",
    date: "2026-08-26",
    timeSlot: "2:30 PM",
    status: "pending",
  },
  {
    id: 3,
    patientName: "Sneha Joshi",
    doctorName: "Dr. Neha Kapoor",
    date: "2026-08-27",
    timeSlot: "9:00 AM",
    status: "cancelled",
  },
];

function HomePage() {
  return (
    <div className="page-container">
      <h1>Welcome to MedCare Plus</h1>
      <p className="page-intro">
        Manage doctors, patients and appointments in one place. Browse
        available doctors or book a new appointment using the navigation
        above.
      </p>

      <h2>Recent Appointments</h2>
      <div className="card-grid">
        {sampleAppointments.map((appt) => (
          <AppointmentCard
            key={appt.id}
            patientName={appt.patientName}
            doctorName={appt.doctorName}
            date={appt.date}
            timeSlot={appt.timeSlot}
            status={appt.status}
          />
        ))}
      </div>
    </div>
  );
}

export default HomePage;

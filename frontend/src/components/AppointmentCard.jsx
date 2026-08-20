// Task 1 - Reusable AppointmentCard component.
// Receives appointment data via props from its parent and displays all five values.
// The visual style of the status badge changes based on its value.

function AppointmentCard({ patientName, doctorName, date, timeSlot, status }) {
  const statusClass = `status-badge status-${status}`;

  return (
    <div className="appointment-card">
      <p>
        <strong>Patient:</strong> {patientName}
      </p>
      <p>
        <strong>Doctor:</strong> {doctorName}
      </p>
      <p>
        <strong>Date:</strong> {date}
      </p>
      <p>
        <strong>Time Slot:</strong> {timeSlot}
      </p>
      <p>
        <strong>Status:</strong> <span className={statusClass}>{status}</span>
      </p>
    </div>
  );
}

export default AppointmentCard;

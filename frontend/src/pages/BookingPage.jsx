import { useState } from "react";
import axios from "axios";
import AppointmentCard from "../components/AppointmentCard.jsx";

const API_BASE_URL = "http://localhost:5000/api/v1";

// Task 2 - Appointment booking form using useState for form data and
// a separately tracked "submitted" state, so at least two state values
// are used meaningfully. The entered patient name is displayed live as
// the state changes, and the last submitted appointment is shown via
// the reusable AppointmentCard from Task 1.
function BookingPage() {
  const [formData, setFormData] = useState({
    patientName: "",
    doctorName: "",
    date: "",
    timeSlot: "",
  });

  const [submittedAppointment, setSubmittedAppointment] = useState(null);
  const [submitMessage, setSubmitMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitMessage("");

    if (!formData.patientName || !formData.doctorName || !formData.date || !formData.timeSlot) {
      setSubmitMessage("Please fill in all fields.");
      return;
    }

    const newAppointment = {
      ...formData,
      status: "pending",
    };
    setSubmittedAppointment(newAppointment);

    try {
      await axios.post(`${API_BASE_URL}/appointments`, {
        patientId: "p-demo",
        doctorId: "d-demo",
        date: formData.date,
        timeSlot: formData.timeSlot,
        status: "pending",
        reason: `Booked for ${formData.patientName} with ${formData.doctorName}`,
      });
      setSubmitMessage("Appointment booked successfully!");
    } catch (err) {
      setSubmitMessage(
        "Saved locally, but could not reach the backend. Is the server running on port 5000?"
      );
    }
  }

  return (
    <div className="page-container">
      <h1>Book an Appointment</h1>

      <form onSubmit={handleSubmit} className="booking-panel">
        <div className="form-grid">
          <div className="form-field">
            <label>Patient Name</label>
            <input
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label>Doctor Name</label>
            <input
              type="text"
              name="doctorName"
              value={formData.doctorName}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label>Time Slot</label>
            <input
              type="text"
              name="timeSlot"
              placeholder="e.g. 10:00 AM"
              value={formData.timeSlot}
              onChange={handleChange}
            />
          </div>
        </div>
        <button type="submit">Book Appointment</button>
      </form>

      {formData.patientName && (
        <p className="message">
          Booking for: <strong>{formData.patientName}</strong>
        </p>
      )}

      {submitMessage && <p className="message">{submitMessage}</p>}

      {submittedAppointment && (
        <div className="booking-preview">
          <h2>Latest Booking Preview</h2>
          <AppointmentCard
            patientName={submittedAppointment.patientName}
            doctorName={submittedAppointment.doctorName}
            date={submittedAppointment.date}
            timeSlot={submittedAppointment.timeSlot}
            status={submittedAppointment.status}
          />
        </div>
      )}
    </div>
  );
}

export default BookingPage;

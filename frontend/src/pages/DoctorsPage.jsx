import { useEffect, useState } from "react";
import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api/v1";

// Task 4 - Consumes GET /api/v1/doctors from the Express backend (Task 3).
// Maintains three states: data, loading, error. Doctor info is rendered
// only from the API response, never hardcoded here.
function DoctorsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchDoctors() {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`${API_BASE_URL}/doctors`);
        if (isMounted) {
          setData(response.data.data || []);
        }
      } catch (err) {
        if (isMounted) {
          setError("Failed to load doctors. Please make sure the backend server is running.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchDoctors();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="page-container">
      <h1>Our Doctors</h1>

      {loading && <p>Loading doctors...</p>}

      {!loading && error && (
        <p className="error-message">{error}</p>
      )}

      {!loading && !error && (
        <div className="card-grid doctor-grid">
          {data.map((doctor) => (
            <div key={doctor.id || doctor._id} className="appointment-card doctor-card">
              <p>
                <strong>Name:</strong> {doctor.name}
              </p>
              <p>
                <strong>Specialisation:</strong> {doctor.specialisation}
              </p>
              <p>
                <strong>Availability:</strong>{" "}
                {doctor.available ? "Available" : "Not Available"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DoctorsPage;

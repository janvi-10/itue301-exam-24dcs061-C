import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
export default function BookParcelPage() {
  const { token } = useAuth();
  const [hubs, setHubs] = useState([]);
  const [originHubId, setOrigin] = useState('');
  const [destinationCity, setCity] = useState('');
  const [weightKg, setWeight] = useState('');
  const [serviceType, setService] = useState('standard');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [trackingId, setTid] = useState('');

  useEffect(() => {
    api('/hubs').then((d) => setHubs(d.hubs.filter((h) => h.isOperational))).catch((e) => setErr(e.message)).finally(() => setLoading(false));
  }, []);

  const w = parseFloat(weightKg);
  const estimate = w > 0 ? Math.round((50 + 20 * w) * (serviceType === 'express' ? 1.5 : 1)) : 0; // derived during render

  async function submit(e) {
    e.preventDefault(); setErr(''); setTid(''); setBusy(true);
    try {
      const d = await api('/parcels', { method: 'POST', token, body: { originHubId, destinationCity, weightKg: w, serviceType } });
      setTid(d.parcel.trackingId); setCity(''); setWeight('');
    } catch (e2) { setErr(e2.message); } finally { setBusy(false); }
  }
  if (loading) return <p className="state">Loading hubs…</p>;
  return (
    <main className="page narrow">
      <h1>Book a parcel</h1>
      <form className="panel" onSubmit={submit}>
        <label>Origin hub
          <select required value={originHubId} onChange={(e) => setOrigin(e.target.value)}>
            <option value="">Choose a hub</option>
            {hubs.map((h) => <option key={h._id} value={h._id}>{h.name}, {h.city}</option>)}
          </select></label>
        <label>Destination city<input required value={destinationCity} onChange={(e) => setCity(e.target.value)} /></label>
        <label>Weight (kg)<input required type="number" step="0.1" min="0.1" max="30" value={weightKg} onChange={(e) => setWeight(e.target.value)} /></label>
        <fieldset><legend>Service</legend>
          {['standard', 'express'].map((s) => (
            <label key={s} className={'chip' + (serviceType === s ? ' on' : '')}>
              <input type="radio" name="svc" checked={serviceType === s} onChange={() => setService(s)} />{s}</label>))}
        </fieldset>
        <div className="estimate">Estimated charge: <strong>₹{estimate}</strong></div>
        {err && <p className="error" role="alert">{err}</p>}
        {trackingId && <p className="success">Booked! Your tracking ID is <strong>{trackingId}</strong></p>}
        <button className="btn" disabled={busy}>{busy ? 'Booking…' : 'Book parcel'}</button>
      </form>
    </main>
  );
}

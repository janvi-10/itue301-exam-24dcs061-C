import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
import ParcelCard from '../components/ParcelCard.jsx';
const STATUSES = ['All', 'booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled'];
export default function MyParcelsPage() {
  const { token, logout } = useAuth();
  const nav = useNavigate();
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    api('/parcels/my', { token }).then((d) => setParcels(d.parcels))
      .catch((e) => { if (e.status === 401) { logout(); nav('/'); } else setError('Unable to load your parcels. Please try again.'); })
      .finally(() => setLoading(false));
  }, []);

  async function cancel(trackingId) {
    const p = parcels.find((x) => x.trackingId === trackingId);
    try {
      const d = await api(`/parcels/${p._id}/cancel`, { method: 'PATCH', token });
      setParcels((list) => list.map((x) => (x._id === p._id ? d.parcel : x)));
    } catch (e) { setError(e.message); }
  }
  const shown = filter === 'All' ? parcels : parcels.filter((p) => p.status === filter);
  return (
    <main className="page">
      <div className="bar"><h1>My parcels</h1>
        <select aria-label="Filter by status" value={filter} onChange={(e) => setFilter(e.target.value)}>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}</select></div>
      {loading && <p className="state">Loading your parcels…</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {!loading && !error && shown.length === 0 && <p className="state">No parcels here yet. Book one to see it appear.</p>}
      <div className="grid">{shown.map((p) => <ParcelCard key={p._id} {...p} onCancel={cancel} />)}</div>
    </main>
  );
}

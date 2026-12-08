const COLORS = { booked: '#2563eb', 'in-transit': '#ea580c', 'out-for-delivery': '#7c3aed', delivered: '#16a34a', cancelled: '#6b7280' };
export default function ParcelCard({ trackingId, destinationCity, weightKg, serviceType, status, charge, onCancel }) {
  return (
    <article className="label-card">
      <div className="label-top">
        <span className="tid">{trackingId}</span>
        <span className="pill" style={{ background: COLORS[status] }}>{status}</span>
      </div>
      <h3>{destinationCity} {serviceType === 'express' && <span className="express">EXPRESS</span>}</h3>
      <dl>
        <div><dt>Weight</dt><dd>{weightKg} kg</dd></div>
        <div><dt>Service</dt><dd>{serviceType}</dd></div>
        <div><dt>Charge</dt><dd>₹{charge}</dd></div>
      </dl>
      <div className="barcode" aria-hidden />
      {status === 'booked' && <button className="btn danger" onClick={() => onCancel(trackingId)}>Cancel parcel</button>}
    </article>
  );
}

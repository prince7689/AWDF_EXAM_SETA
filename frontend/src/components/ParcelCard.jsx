const STATUS_COLORS = {
  booked: '#2563eb',
  'in-transit': '#ea580c',
  'out-for-delivery': '#7c3aed',
  delivered: '#16a34a',
  cancelled: '#6b7280',
};

export default function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const badgeColor = STATUS_COLORS[status] || '#6b7280';

  return (
    <div className="parcel-card">
      <div className="parcel-header">
        <strong>{trackingId}</strong>
        <span className="status-pill" style={{ backgroundColor: badgeColor }}>
          {status}
        </span>
      </div>

      <p>
        <strong>Destination:</strong> {destinationCity}
      </p>
      <p>
        <strong>Weight:</strong> {weightKg} kg
      </p>
      <p>
        <strong>Service:</strong> {serviceType}
        {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
      </p>
      <p>
        <strong>Charge:</strong> ₹{charge}
      </p>

      {status === 'booked' && (
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => onCancel(trackingId)}
        >
          Cancel
        </button>
      )}
    </div>
  );
}

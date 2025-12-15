function StationTable({ stations }) {
  return (
    <div className="table-responsive">
      <table className="table table-hover mb-0">
        <thead>
          <tr>
            <th style={{ width: '80px' }}>ID</th>
            <th>Station Name</th>
            <th style={{ minWidth: '150px' }}>Place / Area</th>
            <th style={{ minWidth: '180px' }}>Nearby Bus Station</th>
            <th style={{ minWidth: '140px' }}>Latitude</th>
            <th style={{ minWidth: '140px' }}>Longitude</th>
            <th style={{ width: '130px' }}>Radius</th>
          </tr>
        </thead>

        <tbody>
          {stations.length > 0 ? (
            stations.map((s) => (
              <tr key={s.id}>
                <td>
                  <div className="id-badge">{s.id}</div>
                </td>
                <td>
                  <strong className="station-name">{s.name}</strong>
                </td>
                <td>
                  <span className="place-text">{s.place}</span>
                </td>
                <td>
                  <span className="nearby-text">{s.nearby}</span>
                </td>
                <td>
                  <code className="coordinate">{s.latitude}</code>
                </td>
                <td>
                  <code className="coordinate">{s.longitude}</code>
                </td>
                <td>
                  <span className="radius-badge">{s.radius} m</span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">
                <div className="empty-state">
                  <div className="empty-icon">📭</div>
                  <h4>No stations added yet</h4>
                  <p className="text-muted">Click "Add Station" button to create your first station</p>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StationTable;
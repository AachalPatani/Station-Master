import { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import MapSelector from "./MapSelector";
import "./MapModal.css";

function AddStationModal({ show, onHide, onSave }) {
  const [name, setName] = useState("");
  const [lat, setLat] = useState(18.52);
  const [lng, setLng] = useState(73.85);
  const [radius, setRadius] = useState(100);

  // ✅ NEW STATES
  const [place, setPlace] = useState("");
  const [nearby, setNearby] = useState("");

  // ✅ Reverse Geocoding (Lat/Lng → Area + Nearby Station)
  const fetchPlaceDetails = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
      );
      const data = await res.json();

      // ✅ City / Area
      setPlace(
        data.address?.city ||
        data.address?.town ||
        data.address?.village ||
        data.address?.suburb ||
        "Unknown Area"
      );

      // ✅ Bus Station / Stadium / Landmark
      setNearby(
        data.name ||
        data.display_name?.split(",")[0] ||
        "Not Available"
      );
    } catch (err) {
      console.error(err);
      setNearby("Not Available");
    }
  };

  // ✅ Auto call when map location changes
  useEffect(() => {
    fetchPlaceDetails(lat, lng);
  }, [lat, lng]);

  // ✅ Save data to table
  const submit = () => {
    console.log("Saving Station:", {
      name,
      place,
      nearby,
      latitude: lat,
      longitude: lng,
      radius,
    });

    onSave({
      name,
      place,
      nearby,
      latitude: lat,
      longitude: lng,
      radius,
    });
    onHide();
  };

  return (
    <Modal 
      show={show} 
      onHide={onHide} 
      size="xl"
      centered
      dialogClassName="modal-90w"
      className="add-station-modal"
    >
      <Modal.Header closeButton className="modal-header-custom">
        <Modal.Title>
          <span className="modal-title-icon">📍</span> Add New Station
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="modal-body-custom p-0">
        <div className="modal-layout">
          {/* Left Side - Form Controls */}
          <div className="form-section">
            <Form>
              <div className="form-group">
                <Form.Label className="form-label">
                  <span className="label-icon">🏢</span> Station Name
                </Form.Label>
                <Form.Control
                  placeholder="Enter station name (e.g., Shivajinagar Bus Depot)"
                  className="form-control-custom mb-4"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <Form.Label className="form-label">
                  <span className="label-icon">📏</span> Radius (meters)
                  <span className="radius-value">Current: {radius}m</span>
                </Form.Label>
                <Form.Range
                  min={20}
                  max={500}
                  value={radius}
                  onChange={(e) => setRadius(parseInt(e.target.value))}
                  className="radius-slider"
                />
                <div className="radius-scale">
                  <span>20m</span>
                  <span>100m</span>
                  <span>200m</span>
                  <span>300m</span>
                  <span>400m</span>
                  <span>500m</span>
                </div>
              </div>

              <div className="location-details">
                <h5 className="details-title">
                  <span className="details-icon">📌</span> Location Details
                </h5>
                <div className="details-grid">
                  <div className="detail-item">
                    <span className="detail-label">Latitude:</span>
                    <span className="detail-value">{lat.toFixed(6)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Longitude:</span>
                    <span className="detail-value">{lng.toFixed(6)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">City / Area:</span>
                    <span className="detail-value">{place}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Nearby Station:</span>
                    <span className="detail-value">{nearby}</span>
                  </div>
                </div>
              </div>

              <div className="radius-info-box">
                <h6 className="info-title">
                  <span className="info-icon">ℹ️</span> About Radius
                </h6>
                <p className="info-text">
                  The blue circle on the map shows the selected radius area. 
                  Drag the marker or click on the map to change location.
                </p>
              </div>
            </Form>
          </div>

          {/* Right Side - Map */}
          <div className="map-section">
            <div className="map-header">
              <h5 className="map-title">
                <span className="map-icon">🗺️</span> Select Location on Map
              </h5>
              <p className="map-instructions">
                Click on the map or drag the marker to set station location
              </p>
            </div>
            <div className="map-container-wrapper">
              <MapSelector 
                lat={lat} 
                lng={lng} 
                setLat={setLat} 
                setLng={setLng} 
                radius={radius} 
              />
            </div>
            <div className="map-footer">
              <div className="map-legend">
                <div className="legend-item">
                  <div className="legend-color marker"></div>
                  <span>Station Location (Marker)</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color circle"></div>
                  <span>Radius Area ({radius}m)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal.Body>

      <Modal.Footer className="modal-footer-custom">
        <Button variant="secondary" onClick={onHide} className="btn-cancel">
          Cancel
        </Button>
        <Button variant="primary" onClick={submit} className="btn-save">
          <span className="btn-icon">💾</span> Save Station
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default AddStationModal;
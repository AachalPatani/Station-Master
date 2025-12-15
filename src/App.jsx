import { useState } from "react";
import StationTable from "./components/StationTable";
import AddStationModal from "./components/AddStationModal";
import "./App.css";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [showModal, setShowModal] = useState(false);
  const [stations, setStations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [activeMainMenu, setActiveMainMenu] = useState("station-master");
  const [activeSubMenu, setActiveSubMenu] = useState("add-station");
  
  // ✅ NEW STATE: Current View
  const [currentView, setCurrentView] = useState("add-station");

  const handleAddStation = (station) => {
    const newId = stations.length > 0 ? Math.max(...stations.map(s => s.id)) + 1 : 1;
    setStations([...stations, { id: newId, ...station }]);
    setCurrentPage(1);
  };

  // ✅ NEW FUNCTION: Handle menu clicks
  const handleMenuClick = (mainMenuId, subMenuId = null, action = null) => {
    setActiveMainMenu(mainMenuId);
    if (subMenuId) {
      setActiveSubMenu(subMenuId);
      setCurrentView(subMenuId);
    }
    if (action) {
      action();
    }
  };

  // Menu items with different views
  const menuItems = [
    { 
      id: "station-master", 
      label: "Station Master", 
      icon: "🏢",
      subItems: [
        { 
          id: "add-station", 
          label: "Add Station", 
          action: () => {
            setCurrentView("add-station");
            setShowModal(true);
          }
        },
        { 
          id: "view-station", 
          label: "View Station", 
          action: () => {
            setCurrentView("view-station");
            setShowModal(false);
          }
        }
      ]
    },
    { 
      id: "attendance-master", 
      label: "Attendance Master", 
      icon: "📋",
      subItems: [
        { 
          id: "attendance", 
          label: "Attendance", 
          action: () => {
            setCurrentView("attendance");
            setShowModal(false);
          }
        },
        { 
          id: "view-attendance", 
          label: "View Attendance", 
          action: () => {
            setCurrentView("view-attendance");
            setShowModal(false);
          }
        },
        { 
          id: "user-attendance", 
          label: "User Attendance", 
          action: () => {
            setCurrentView("user-attendance");
            setShowModal(false);
          }
        },
        { 
          id: "user-attendance-view", 
          label: "User Attendance View", 
          action: () => {
            setCurrentView("user-attendance-view");
            setShowModal(false);
          }
        },
        { 
          id: "user-attendance-monthly", 
          label: "User Attendance Monthly View", 
          action: () => {
            setCurrentView("user-attendance-monthly");
            setShowModal(false);
          }
        },
        { 
          id: "geo-attendance", 
          label: "Geo Attendance View", 
          action: () => {
            setCurrentView("geo-attendance");
            setShowModal(false);
          }
        },
        { 
          id: "admin-attendance", 
          label: "Admin Attendance View", 
          action: () => {
            setCurrentView("admin-attendance");
            setShowModal(false);
          }
        }
      ]
    }
  ];

  // ✅ Function to render station view (common for add-station and view-station)
  const renderStationView = () => {
    const filteredStations = stations.filter(station =>
      station.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      station.place.toLowerCase().includes(searchTerm.toLowerCase()) ||
      station.nearby.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const indexOfLastEntry = currentPage * entriesPerPage;
    const indexOfFirstEntry = indexOfLastEntry - entriesPerPage;
    const currentStations = filteredStations.slice(indexOfFirstEntry, indexOfLastEntry);
    const totalPages = Math.ceil(filteredStations.length / entriesPerPage);

    return (
      <>
        <div className="controls-row">
          {currentView === "add-station" && (
            <button 
              className="btn btn-primary add-btn" 
              onClick={() => {
                setShowModal(true);
                setCurrentView("add-station");
                setActiveSubMenu("add-station");
              }}
            >
              <span className="btn-icon">+</span> Add Station
            </button>
          )}
          
          <div className="table-controls">
            <div className="entries-selector">
              <span>Show</span>
              <select 
                value={entriesPerPage} 
                onChange={(e) => {
                  setEntriesPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="form-select"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
              <span>entries</span>
            </div>
            
            <div className="search-box">
              <span>Search:</span>
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search stations..."
                className="form-control"
              />
            </div>
          </div>
        </div>

        <div className="table-container">
          <StationTable stations={currentStations} />
        </div>

        <div className="pagination-footer">
          <div className="showing-entries">
            Showing {filteredStations.length > 0 ? indexOfFirstEntry + 1 : 0} to {Math.min(indexOfLastEntry, filteredStations.length)} of {filteredStations.length} entries
          </div>
          
          <div className="pagination-controls">
            <button 
              className="pagination-btn"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            
            <span className="page-info">
              Page {currentPage} of {totalPages || 1}
            </span>
            
            <button 
              className="pagination-btn"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages || totalPages === 0}
            >
              Next
            </button>
          </div>
        </div>
      </>
    );
  };

  // ✅ Function to render attendance views
  const renderAttendanceView = () => {
    const viewTitles = {
      "attendance": "Attendance Records",
      "view-attendance": "View Attendance",
      "user-attendance": "User Attendance",
      "user-attendance-view": "User Attendance View",
      "user-attendance-monthly": "Monthly Attendance View",
      "geo-attendance": "Geo Attendance View",
      "admin-attendance": "Admin Attendance View"
    };

    return (
      <div className="attendance-view">
        <div className="view-header">
          <h3>{viewTitles[currentView] || "Attendance"}</h3>
          <p className="text-muted">This feature is under development</p>
        </div>
        
        <div className="attendance-placeholder">
          <div className="placeholder-icon">🚧</div>
          <h4>Coming Soon!</h4>
          <p>This section will be available in the next update.</p>
          <div className="feature-list">
            <div className="feature-item">📊 Attendance Tracking</div>
            <div className="feature-item">👥 User Management</div>
            <div className="feature-item">🗺️ Geo-location Based</div>
            <div className="feature-item">📈 Monthly Reports</div>
            <div className="feature-item">👨‍💼 Admin Dashboard</div>
          </div>
        </div>
      </div>
    );
  };

  // ✅ Main render function
  const renderCurrentView = () => {
    if (currentView === "add-station" || currentView === "view-station") {
      return renderStationView();
    } else {
      return renderAttendanceView();
    }
  };

  return (
    <div className="app-container">
      {/* Side Navigation */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h3>Navigation</h3>
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map((menu) => (
            <div key={menu.id} className="menu-section">
              <div 
                className={`menu-title ${activeMainMenu === menu.id ? 'active' : ''}`}
                onClick={() => handleMenuClick(menu.id)}
              >
                <span className="menu-icon">{menu.icon}</span>
                {menu.label}
              </div>
              <div className="submenu">
                {menu.subItems.map((subItem) => (
                  <div 
                    key={subItem.id} 
                    className={`submenu-item ${activeSubMenu === subItem.id ? 'active' : ''}`}
                    onClick={() => handleMenuClick(menu.id, subItem.id, subItem.action)}
                  >
                    <span className="submenu-icon">→</span>
                    {subItem.label}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </nav>
        
        <div className="sidebar-footer">
          <p className="footer-text">"Contact We Stand, Together We Achieve."</p>
          <p className="copyright">© Copyright Margisanthi. All rights reserved</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="content-header">
          <h1>
            <span className="header-icon">
              {activeMainMenu === "station-master" ? "🏢" : "📋"}
            </span>
            {activeMainMenu === "station-master" ? "Station Master" : "Attendance Master"}
            <span className="sub-header">
              {activeSubMenu === "add-station" && " - Add Station"}
              {activeSubMenu === "view-station" && " - View Station"}
              {activeSubMenu === "attendance" && " - Attendance"}
              {activeSubMenu === "view-attendance" && " - View Attendance"}
              {activeSubMenu === "user-attendance" && " - User Attendance"}
              {activeSubMenu === "user-attendance-view" && " - User Attendance View"}
              {activeSubMenu === "user-attendance-monthly" && " - Monthly View"}
              {activeSubMenu === "geo-attendance" && " - Geo Attendance View"}
              {activeSubMenu === "admin-attendance" && " - Admin Attendance View"}
            </span>
          </h1>
        </div>

        <div className="content-body">
          {renderCurrentView()}
        </div>
      </div>

      {/* Modal - Only shows for Add Station */}
      <AddStationModal
        show={showModal}
        onHide={() => setShowModal(false)}
        onSave={handleAddStation}
      />
    </div>
  );
}

export default App;
import { useState, useEffect } from "react";
import "../hospital/HospitalDashboard.css";
import API from "../../../api/axios";

function Inventory() {
  const [inventoryData, setInventoryData] = useState([
    { type: "A+", units: 0, status: "low" },
    { type: "A-", units: 0, status: "critical" },
    { type: "B+", units: 0, status: "low" },
    { type: "B-", units: 0, status: "critical" },
    { type: "O+", units: 0, status: "low" },
    { type: "O-", units: 0, status: "critical" },
    { type: "AB+", units: 0, status: "low" },
    { type: "AB-", units: 0, status: "critical" },
  ]);

  const loadInventory = () => {
    API.get("/bloodbank/inventory")
      .then((res) => {
        if (res.data.success && res.data.inventory) {
          const serverStock = res.data.inventory;
          setInventoryData((prev) =>
            prev.map((inv) => {
              const found = serverStock.find((s) => s.blood_grp === inv.type);
              const units = found ? Number(found.total_units) || 0 : 0;
              let status = "critical";
              if (units > 20) status = "stable";
              else if (units > 5) status = "low";
              return { ...inv, units, status };
            })
          );
        }
      })
      .catch(console.error);
  };

  useEffect(() => {
    loadInventory();
  }, []);

  const getStatusColor = (status) => {
    if (status === "critical") return "var(--brand-red)";
    if (status === "low") return "var(--status-orange)";
    return "var(--status-green)";
  };

  return (
    <div className="request-blood-container">
      <div className="card-section">
        <div className="section-header">
          <h3 className="section-title">Current Inventory Levels</h3>
          <button type="button" className="action-btn" onClick={loadInventory}>
            Refresh stock
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginTop: '24px' }}>
          {inventoryData.map((item) => (
            <div key={item.type} style={{
              border: `1px solid ${getStatusColor(item.status)}`,
              borderRadius: '8px',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              backgroundColor: '#fff',
              boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
            }}>
              <div style={{ fontSize: '32px', fontFamily: 'var(--font-heading)', fontWeight: 'bold', color: 'var(--text-dark)' }}>
                {item.type}
              </div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: getStatusColor(item.status), margin: '8px 0' }}>
                {item.units} <span style={{ fontSize: '14px', fontWeight: 'normal', color: 'var(--text-muted)' }}>units</span>
              </div>
              <div style={{ fontSize: '11px', textTransform: 'uppercase', fontWeight: 'bold', color: getStatusColor(item.status), padding: '4px 8px', borderRadius: '12px', backgroundColor: `${getStatusColor(item.status)}15` }}>
                {item.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Inventory;

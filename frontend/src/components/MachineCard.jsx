import React, { useEffect, useMemo, useState } from "react";
function MachineCard({ machine, active, onClick }) {
  const alert =
    machine.temperature >= 85 || machine.vibration >= 4.5 || machine.status === "Maintenance";

  return (
    <button className={`machine-card ${active ? "active" : ""}`} onClick={onClick}>
      <div className="machine-card-top">
        <div>
          <h3>{machine.name}</h3>
          <p>{machine.operation}</p>
        </div>
        <span className={`status-badge ${machine.status.toLowerCase()}`}>{machine.status}</span>
      </div>

      <div className="metric-row">
        <span>Temperature</span>
        <strong>{machine.temperature}°C</strong>
      </div>
      <div className="metric-row">
        <span>Vibration</span>
        <strong>{machine.vibration} mm/s</strong>
      </div>
      <div className="metric-row">
        <span>Production</span>
        <strong>{machine.production} units</strong>
      </div>

      {alert && <div className="mini-alert">Threshold exceeded</div>}
    </button>
  );
}

export default MachineCard;
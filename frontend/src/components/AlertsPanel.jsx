import React, { useEffect, useMemo, useState } from "react";
function AlertsPanel({ machines }) {
  const alerts = machines.flatMap((machine) => {
    const items = [];
    if (machine.temperature >= 85) items.push(`${machine.name}: temperature exceeded threshold`);
    if (machine.vibration >= 4.5) items.push(`${machine.name}: vibration exceeded threshold`);
    if (machine.status === "Maintenance") items.push(`${machine.name}: maintenance required`);
    return items;
  });

  return (
    <section className="panel">
      <h2>Alerts</h2>
      {alerts.length === 0 ? (
        <p className="muted">No active alerts</p>
      ) : (
        <div className="alerts-list">
          {alerts.map((alert, index) => (
            <div key={index} className="alert-item">
              ⚠ {alert}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default AlertsPanel;
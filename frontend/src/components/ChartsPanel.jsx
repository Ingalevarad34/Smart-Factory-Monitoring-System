import React, { useEffect, useMemo, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";
import { Line, Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function ChartsPanel({ machine }) {
  const history = machine?.history || [];

  const labels = useMemo(() => {
    return history.map((item) =>
      new Date(item.timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      })
    );
  }, [history]);

  const lineData = {
    labels,
    datasets: [
      {
        label: "Temperature (°C)",
        data: history.map((item) => item.temperature),
        borderWidth: 2,
        tension: 0.3
      }
    ]
  };

  const barData = {
    labels: ["Production"],
    datasets: [
      {
        label: machine?.name || "Selected Machine",
        data: [machine?.production || 0],
        borderWidth: 1
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false
  };

  if (!machine) {
    return (
      <section className="panel">
        <h2>Charts</h2>
        <p className="muted">Select a machine to view charts</p>
      </section>
    );
  }

  return (
    <section className="panel charts-panel">
      <h2>{machine.name} Analytics</h2>

      <div className="chart-box">
        <h3>Temperature Over Time</h3>
        <div className="chart-area">
          <Line data={lineData} options={options} />
        </div>
      </div>

      <div className="chart-box">
        <h3>Production Count</h3>
        <div className="chart-area">
          <Bar data={barData} options={options} />
        </div>
      </div>
    </section>
  );
}

export default ChartsPanel;
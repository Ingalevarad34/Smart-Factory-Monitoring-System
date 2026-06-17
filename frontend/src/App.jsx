import React, { useEffect, useMemo, useState } from "react";
import api from "./api";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import MachineCard from "./components/MachineCard";
import AlertsPanel from "./components/AlertsPanel";
import ChartsPanel from "./components/ChartsPanel";
import AddMachineForm from "./components/AddMachineForm";

function App() {
  const [machines, setMachines] = useState([]);
  const [summary, setSummary] = useState({});
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const fetchData = async () => {
    try {
      const [machinesRes, summaryRes] = await Promise.all([
        api.get("/machines"),
        api.get("/machines/summary"),
      ]);

      console.log("Machines API:", machinesRes.data);

      const machineData = Array.isArray(machinesRes.data)
        ? machinesRes.data
        : machinesRes.data?.machines || [];

      setMachines(machineData);
      setSummary(summaryRes.data || {});

      if (!selectedId && machineData.length > 0) {
        setSelectedId(machineData[0]._id);
      }
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    const interval = setInterval(fetchData, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const filteredMachines = useMemo(() => {
    if (!Array.isArray(machines)) return [];

    return machines.filter((machine) =>
      [machine.name, machine.operation, machine.status]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [machines, search]);

  const selectedMachine =
    filteredMachines.find((m) => m._id === selectedId) ||
    filteredMachines[0] ||
    null;

  return (
    <div className="app-shell">
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />

      <main className="container">
        <section className="summary-grid">
          <div className="summary-card">
            <span>Total Machines</span>
            <strong>{summary.total || 0}</strong>
          </div>

          <div className="summary-card">
            <span>Running</span>
            <strong>{summary.running || 0}</strong>
          </div>

          <div className="summary-card">
            <span>Idle</span>
            <strong>{summary.idle || 0}</strong>
          </div>

          <div className="summary-card">
            <span>Maintenance</span>
            <strong>{summary.maintenance || 0}</strong>
          </div>

          <div className="summary-card">
            <span>Avg Temp</span>
            <strong>{summary.avgTemperature || 0}°C</strong>
          </div>

          <div className="summary-card">
            <span>Total Production</span>
            <strong>{summary.totalProduction || 0}</strong>
          </div>
        </section>

        <section className="toolbar">
          <SearchBar search={search} setSearch={setSearch} />
        </section>

        {/* Add Machine Form */}
        {/* <section style={{ marginBottom: "20px" }}>
          <AddMachineForm onAdded={fetchData} />
        </section> */}

        <section className="content-grid">
          <div className="left-panel">
            {loading ? (
              <div className="loading-box">Loading machines...</div>
            ) : (
              <div className="machine-grid">
                {filteredMachines.map((machine) => (
                  <MachineCard
                    key={machine._id}
                    machine={machine}
                    active={selectedMachine?._id === machine._id}
                    onClick={() => setSelectedId(machine._id)}
                  />
                ))}
              </div>
            )}

            <AlertsPanel machines={filteredMachines} />
          </div>

          <div className="right-panel">
            <ChartsPanel machine={selectedMachine} />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
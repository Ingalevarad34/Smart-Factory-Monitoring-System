import React, { useState } from "react";
import api from "../api";

function AddMachineForm({ onAdded }) {
  const [form, setForm] = useState({
    name: "",
    operation: "",
    temperature: 60,
    vibration: 2,
    production: 100,
    status: "Running"
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/machines", {
        ...form,
        temperature: Number(form.temperature),
        vibration: Number(form.vibration),
        production: Number(form.production)
      });

      onAdded();

      setForm({
        name: "",
        operation: "",
        temperature: 60,
        vibration: 2,
        production: 100,
        status: "Running"
      });
    } catch (error) {
      console.error(error);
      alert("Failed to add machine");
    }
  };

  return (
    <div className="add-machine-card">
      <h3>Add New Machine</h3>

      <form className="add-machine-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Machine Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="operation"
          placeholder="Operation"
          value={form.operation}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="temperature"
          placeholder="Temperature"
          value={form.temperature}
          onChange={handleChange}
        />

        <input
          type="number"
          step="0.1"
          name="vibration"
          placeholder="Vibration"
          value={form.vibration}
          onChange={handleChange}
        />

        <input
          type="number"
          name="production"
          placeholder="Production"
          value={form.production}
          onChange={handleChange}
        />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="Running">Running</option>
          <option value="Idle">Idle</option>
          <option value="Maintenance">Maintenance</option>
        </select>

        <button type="submit">
          Add Machine
        </button>
      </form>
    </div>
  );
}

export default AddMachineForm;
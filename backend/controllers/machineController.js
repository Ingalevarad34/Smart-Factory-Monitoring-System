import Machine from "../models/Machine.js";

export const getMachines = async (req, res) => {
  try {
    const machines = await Machine.find().sort({ name: 1 });
    res.json(machines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMachineById = async (req, res) => {
  try {
    const machine = await Machine.findById(req.params.id);
    if (!machine) return res.status(404).json({ message: "Machine not found" });
    res.json(machine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createMachine = async (req, res) => {
  try {
    const { name, operation, temperature, vibration, production, status } = req.body;

    if (!name || !operation) {
      return res.status(400).json({ message: "name and operation are required" });
    }

    const machine = await Machine.create({
      name,
      operation,
      temperature: temperature ?? 0,
      vibration: vibration ?? 0,
      production: production ?? 0,
      status: status ?? "Idle",
      history: [
        {
          temperature: temperature ?? 0,
          vibration: vibration ?? 0,
          production: production ?? 0,
          status: status ?? "Idle",
          timestamp: new Date()
        }
      ],
      lastUpdated: new Date()
    });

    res.status(201).json(machine);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateMachine = async (req, res) => {
  try {
    const machine = await Machine.findById(req.params.id);
    if (!machine) return res.status(404).json({ message: "Machine not found" });

    const fields = ["name", "operation", "temperature", "vibration", "production", "status"];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        machine[field] = req.body[field];
      }
    });

    machine.lastUpdated = new Date();

    machine.history.push({
      temperature: machine.temperature,
      vibration: machine.vibration,
      production: machine.production,
      status: machine.status,
      timestamp: new Date()
    });

    if (machine.history.length > 20) {
      machine.history = machine.history.slice(-20);
    }

    await machine.save();
    res.json(machine);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteMachine = async (req, res) => {
  try {
    const machine = await Machine.findById(req.params.id);
    if (!machine) return res.status(404).json({ message: "Machine not found" });

    await machine.deleteOne();
    res.json({ message: "Machine deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSummary = async (req, res) => {
  try {
    const machines = await Machine.find();

    const total = machines.length;
    const running = machines.filter((m) => m.status === "Running").length;
    const idle = machines.filter((m) => m.status === "Idle").length;
    const maintenance = machines.filter((m) => m.status === "Maintenance").length;

    const avgTemperature = total
      ? (machines.reduce((sum, m) => sum + m.temperature, 0) / total).toFixed(1)
      : "0.0";

    const avgVibration = total
      ? (machines.reduce((sum, m) => sum + m.vibration, 0) / total).toFixed(1)
      : "0.0";

    const totalProduction = machines.reduce((sum, m) => sum + m.production, 0);

    const alerts = machines
      .filter((m) => m.temperature >= 85 || m.vibration >= 4.5 || m.status === "Maintenance")
      .map((m) => ({
        id: m._id,
        name: m.name,
        reason:
          m.status === "Maintenance"
            ? "Maintenance required"
            : m.temperature >= 85
            ? "Temperature exceeded threshold"
            : "Vibration exceeded threshold"
      }));

    res.json({
      total,
      running,
      idle,
      maintenance,
      avgTemperature,
      avgVibration,
      totalProduction,
      alerts
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAlerts = async (req, res) => {
  try {
    const machines = await Machine.find();

    const alerts = machines
      .filter((m) => m.temperature >= 85 || m.vibration >= 4.5 || m.status === "Maintenance")
      .map((m) => ({
        id: m._id,
        name: m.name,
        temperature: m.temperature,
        vibration: m.vibration,
        status: m.status,
        message:
          m.status === "Maintenance"
            ? "Maintenance required"
            : m.temperature >= 85
            ? "Temperature exceeded threshold"
            : "Vibration exceeded threshold"
      }));

    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const seedMachines = async (req, res) => {
  try {
    const count = await Machine.countDocuments();

    if (count > 0) {
      return res.json({ message: "Machines already exist" });
    }

    const machines = [
      {
        name: "Machine A",
        operation: "Cutting",
        temperature: 68,
        vibration: 2.1,
        production: 250,
        status: "Running",
        history: [
          {
            temperature: 62,
            vibration: 1.8,
            production: 220,
            status: "Running",
            timestamp: new Date(Date.now() - 600000)
          },
          {
            temperature: 65,
            vibration: 2.0,
            production: 235,
            status: "Running",
            timestamp: new Date(Date.now() - 300000)
          },
          {
            temperature: 68,
            vibration: 2.1,
            production: 250,
            status: "Running",
            timestamp: new Date()
          }
        ]
      },
      {
        name: "Machine B",
        operation: "Packaging",
        temperature: 92,
        vibration: 5.3,
        production: 110,
        status: "Maintenance",
        history: [
          {
            temperature: 84,
            vibration: 4.2,
            production: 100,
            status: "Running",
            timestamp: new Date(Date.now() - 600000)
          },
          {
            temperature: 88,
            vibration: 4.8,
            production: 105,
            status: "Running",
            timestamp: new Date(Date.now() - 300000)
          },
          {
            temperature: 92,
            vibration: 5.3,
            production: 110,
            status: "Maintenance",
            timestamp: new Date()
          }
        ]
      },
      {
        name: "Machine C",
        operation: "Assembly",
        temperature: 45,
        vibration: 1.0,
        production: 190,
        status: "Idle",
        history: [
          {
            temperature: 42,
            vibration: 0.9,
            production: 180,
            status: "Running",
            timestamp: new Date(Date.now() - 600000)
          },
          {
            temperature: 44,
            vibration: 1.0,
            production: 185,
            status: "Idle",
            timestamp: new Date(Date.now() - 300000)
          },
          {
            temperature: 45,
            vibration: 1.0,
            production: 190,
            status: "Idle",
            timestamp: new Date()
          }
        ]
      }
    ];

    await Machine.insertMany(machines);
    res.status(201).json({ message: "Seed data created" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
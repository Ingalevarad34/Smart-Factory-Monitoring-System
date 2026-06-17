import Machine from "../models/Machine.js";

export const startSimulation = () => {
  setInterval(async () => {
    try {
      const machines = await Machine.find();

      for (const machine of machines) {
        const tempChange = Math.floor(Math.random() * 7) - 3;
        machine.temperature = Math.max(
          30,
          machine.temperature + tempChange
        );

        machine.vibration = Number(
          Math.max(
            0.5,
            machine.vibration + (Math.random() * 0.8 - 0.4)
          ).toFixed(1)
        );

        machine.production += Math.floor(Math.random() * 15);

        if (
          machine.temperature > 90 ||
          machine.vibration > 5
        ) {
          machine.status = "Maintenance";
        } else if (machine.temperature < 50) {
          machine.status = "Idle";
        } else {
          machine.status = "Running";
        }

        machine.history.push({
          temperature: machine.temperature,
          vibration: machine.vibration,
          production: machine.production,
          status: machine.status,
          timestamp: new Date()
        });

        if (machine.history.length > 30) {
          machine.history.shift();
        }

        machine.lastUpdated = new Date();

        await machine.save();
      }

      console.log("Machine simulation updated");
    } catch (error) {
      console.error("Simulation Error:", error.message);
    }
  }, 5000);
};
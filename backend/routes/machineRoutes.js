import express from "express";
import {
  getMachines,
  getMachineById,
  createMachine,
  updateMachine,
  deleteMachine,
  getSummary,
  getAlerts,
  seedMachines
} from "../controllers/machineController.js";

const router = express.Router();

router.get("/", getMachines);
router.get("/summary", getSummary);
router.get("/alerts", getAlerts);
router.get("/:id", getMachineById);
router.post("/", createMachine);
router.patch("/:id", updateMachine);
router.delete("/:id", deleteMachine);
router.post("/seed", seedMachines);

export default router;
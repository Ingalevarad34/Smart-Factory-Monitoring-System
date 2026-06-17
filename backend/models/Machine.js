import mongoose from "mongoose";

const readingSchema = new mongoose.Schema(
  {
    temperature: { type: Number, required: true },
    vibration: { type: Number, required: true },
    production: { type: Number, required: true },
    status: {
      type: String,
      enum: ["Running", "Idle", "Maintenance"],
      required: true
    },
    timestamp: { type: Date, default: Date.now }
  },
  { _id: false }
);

const machineSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    operation: { type: String, required: true, trim: true },
    temperature: { type: Number, required: true, default: 0 },
    vibration: { type: Number, required: true, default: 0 },
    production: { type: Number, required: true, default: 0 },
    status: {
      type: String,
      enum: ["Running", "Idle", "Maintenance"],
      required: true,
      default: "Idle"
    },
    history: { type: [readingSchema], default: [] },
    lastUpdated: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

const Machine = mongoose.model("Machine", machineSchema);

export default Machine;
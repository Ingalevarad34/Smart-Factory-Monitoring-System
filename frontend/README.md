# 🏭 Smart Factory Monitoring Dashboard

A full-stack Industry 4.0 inspired monitoring system built using React, Node.js, Express, and MongoDB. The platform simulates factory machines and provides real-time monitoring, analytics, and maintenance alerts through a centralized dashboard.

## 🚀 Features

- Real-time machine monitoring
- Dynamic temperature and vibration simulation
- Automatic status updates (Running, Idle, Maintenance)
- Production tracking and analytics
- Temperature trend visualization
- Threshold-based alerts
- Machine search and filtering
- Historical machine data tracking
- Add, update, and delete machines
- Responsive dashboard UI

## 🛠 Tech Stack

### Frontend
- React.js
- Vite
- Axios
- Chart.js
- CSS

### Backend
- Node.js
- Express.js
- Mongoose

### Database
- MongoDB

## 🔄 Workflow

1. User creates a machine.
2. Machine data is stored in MongoDB.
3. Simulation engine updates machine metrics periodically.
4. System evaluates machine health.
5. Status changes automatically:
   - Running
   - Idle
   - Maintenance
6. History is stored.
7. Dashboard refreshes with latest data.

## 📊 Status Logic

| Condition | Status |
|------------|----------|
| Temp < 50°C | Idle |
| Temp 50°C - 90°C | Running |
| Temp > 90°C | Maintenance |
| Vibration > 5 mm/s | Maintenance |

## 🔌 API Overview

```http
GET    /api/machines
GET    /api/machines/:id
POST   /api/machines
PATCH  /api/machines/:id
DELETE /api/machines/:id

GET    /api/machines/summary
GET    /api/machines/alerts
```

## ⚙️ Installation

### Backend

```bash
cd backend
npm install
npm start
```

Create `.env`

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

## 🎯 Project Objective

To demonstrate how Industry 4.0 software can monitor machine health, reduce downtime, automate maintenance detection, and improve operational visibility through real-time analytics.

## 📝 Resume Description

Developed a Smart Factory Monitoring Dashboard using React, Node.js, Express, and MongoDB. Implemented real-time machine monitoring, telemetry simulation, automated maintenance alerts, production analytics, and historical performance tracking inspired by Industry 4.0 manufacturing systems.
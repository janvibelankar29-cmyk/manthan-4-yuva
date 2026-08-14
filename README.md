# NirmaanX | Intelligent Emergency Response & Highway Safety Platform

> **Real-time Accident Knowledge, Safety & Highway Assistance**  
> *"Detect. Respond. Save Lives."*  
> **NirmaanX ITS** • *Vikasit Bharat@2047: Safe Infrastructure & Intelligent Transportation Systems*

---

## 🚀 Overview

**NirmaanX** is an enterprise-grade Intelligent Transportation Systems (ITS) and Emergency Command Center platform built to eradicate post-crash response delays on Indian highways. By connecting vehicle IoT sensors, AI crash severity estimation, 15-second SOS verification, automated multi-agency dispatching, V2I green corridor traffic light priority, and hospital trauma pre-alerts into a unified zero-delay pipeline, NirmaanX ensures emergency assistance reaches victims within minutes.

---

## 🏗️ System Architecture

```
                                 +-------------------------------------+
                                 |  Vehicle OBD-II / IoT Telemetry     |
                                 |  (Accelerometer, Gyro, GPS, LTE)    |
                                 +------------------+------------------+
                                                    |
                                                    v
                                 +------------------+------------------+
                                 |  15s False Alarm Cancellation       |
                                 |  (Driver SOS Safety Verification)   |
                                 +------------------+------------------+
                                                    |
                                                    v
+-----------------------+        +------------------+------------------+        +-----------------------+
| Express REST &        |        |  AI Crash Severity Engine (CSI)     |        | Real-time Socket.IO   |
| API Backend           |<------>|  - Impact (g), Speed, Rollover      |<------>| Event Broadcaster     |
+-----------------------+        +------------------+------------------+        +-----------------------+
                                                    |
            +---------------------------------------+---------------------------------------+
            |                                       |                                       |
            v                                       v                                       v
+-----------+-----------+               +-----------+-----------+               +-----------+-----------+
| EMS & Ambulance       |               | Intelligent Green     |               | Hospital Emergency|
| Dispatch & Tracking   |               | Traffic Corridor V2I  |               | Trauma Pre-Alert  |
+-----------------------+               +-----------------------+               +-----------------------+
```

---

## Key Features

1. **Automatic IoT Accident Detection**: MEMS 3-axis accelerometer and OBD-II telemetry triggers collision detection instantly.
2. **15-second Driver SOS False-Alarm Cancellation**: Interactive safety check overlay prevents false alarm dispatch clutter.
3. **AI Crash Severity Engine (CSI 0-100)**: Evaluates kinetic force ($g$), pre-impact speed ($\text{km/h}$), tilt angle ($\text{degrees}$), and occupants to classify risk (`MINOR`, `SEVERE`, `CRITICAL`).
4. **Live Nagpur Command Map**: Leaflet interactive dark map displaying live accident locations, active ambulances, trauma hospitals, and traffic corridors across Nagpur.
5. **V2I Intelligent Green Corridor**: Signal preemption algorithm prioritizes 7 consecutive traffic signals along Wardha Road / NH-44, cutting ambulance travel delay by 42%.
6. **Hospital Pre-Arrival Trauma Alert**: Transmits pre-arrival patient count and trauma severity directly to AIIMS Nagpur, GMC Nagpur, and Wockhardt Hospital.
7. **Offline / Satellite SMS Fallback**: Fail-safe mode queues emergency packets for SMS transmission during cellular network outages.
8. **⚡ 1-Click Hackathon Judge Demo Script**: 60-second end-to-end automated demonstration of the entire incident lifecycle.

---

## ⚡ Quick Start & Installation

```bash
# 1. Install dependencies
npm install

# 2. Start combined REST + Socket.IO Server & Vite Frontend concurrently
npm run dev

# 3. Open browser at http://localhost:5173
```

---

## 📡 REST API Documentation

- `GET /api/incidents` - List active incidents
- `GET /api/incidents/:id` - Fetch single incident details
- `POST /api/incidents/simulate` - Trigger simulated accident telemetry
- `PATCH /api/incidents/:id/status` - Update status or cancel false alarm
- `GET /api/ambulances` - List EMS fleet status
- `POST /api/ambulances/:id/dispatch` - Dispatch ambulance to incident
- `GET /api/hospitals` - List hospital trauma capacities
- `POST /api/hospitals/:id/alert` - Send trauma alert to emergency bay
- `GET /api/traffic/signals` - Fetch traffic signal corridor states
- `POST /api/traffic/green-corridor` - Activate/Deactivate V2I signal priority
- `GET /api/analytics` - Fetch performance metrics summary

---

## 🏆 Hackathon Demo Credentials & Instructions for Judges

1. Open the platform at `http://localhost:5173`.
2. Click the floating **`⚡ 1-Click Demo`** button in the top navbar or bottom right corner.
3. Watch as NirmaanX automatically simulates a crash on NH-44 Nagpur, computes CSI, verifies safety, dispatches the nearest ALS ambulance, activates the 7-signal green corridor, and prepares the AIIMS Nagpur Trauma Team!

---

## 🌐 Production Deployment Guide

### Option 1: Free Cloud Deployment (Render.com / Railway.app - Recommended)

1. Push your repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial NirmaanX release"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/nirmaanx-its.git
   git push -u origin main
   ```
2. Log in to [Render.com](https://render.com) and click **New +** -> **Web Service**.
3. Connect your GitHub repository `nirmaanx-its`.
4. Configure settings:
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `node server/index.js`
5. Click **Deploy**. Your app will be live with full REST + WebSocket support at `https://nirmaanx-its.onrender.com`!

### Option 2: Docker Container Deployment

```bash
# Build Docker image
docker build -t nirmaanx-its:latest .

# Run container on port 5000
docker run -d -p 5000:5000 --name nirmaanx-app nirmaanx-its:latest
```

---

*Built with ❤️ by Team NirmaanX for Vikasit Bharat@2047.*

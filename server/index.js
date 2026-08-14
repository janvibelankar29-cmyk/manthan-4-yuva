import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { mockDatabase } from './data/mockDatabase.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PATCH', 'DELETE']
  }
});

app.use(cors());
app.use(express.json());

// Serve static frontend dist assets
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// In-memory working database
let database = { ...mockDatabase };

// Helper to broadcast system log
function addLog(type, message, level = 'info', incidentId = undefined) {
  const time = new Date().toLocaleTimeString('en-GB');
  const log = {
    id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: time,
    incidentId,
    type,
    message,
    level
  };
  database.logs.unshift(log);
  if (database.logs.length > 50) database.logs.pop();
  io.emit('system_log', log);
  return log;
}

// REST Endpoints
app.get('/api/incidents', (req, res) => {
  res.json(database.incidents);
});

app.get('/api/incidents/:id', (req, res) => {
  const incident = database.incidents.find(i => i.id === req.params.id);
  if (!incident) return res.status(404).json({ error: 'Incident not found' });
  res.json(incident);
});

app.post('/api/incidents/simulate', (req, res) => {
  const { impactForce = 7.5, speed = 85, vehicleTilt = 40, occupants = 2, locationIndex = 0 } = req.body;

  const locations = [
    { name: "NH-44 / Wardha Road Junction", lat: 21.1180, lng: 79.0635 },
    { name: "Nagpur Outer Ring Road South Bypass", lat: 21.0650, lng: 79.0480 },
    { name: "Amravati Road Interchange near Wadi", lat: 21.1510, lng: 79.0120 },
    { name: "Kamptee Road Highway Bridge", lat: 21.2100, lng: 79.1200 }
  ];

  const loc = locations[locationIndex % locations.length];
  
  // Calculate CSI
  const impactPts = (Math.min(10, impactForce) / 10) * 55;
  const speedPts = (Math.min(140, speed) / 140) * 25;
  const tiltPts = (Math.min(90, vehicleTilt) / 90) * 20;
  const csi = Math.min(100, Math.round(impactPts + speedPts + tiltPts + (occupants * 1.5)));

  let severity = 'MINOR';
  if (csi >= 75 || impactForce >= 7.0) severity = 'CRITICAL';
  else if (csi >= 45) severity = 'SEVERE';

  const newIncident = {
    id: `RK-2026-00${database.incidents.length + 1}`,
    timestamp: new Date().toISOString(),
    locationName: loc.name,
    lat: loc.lat,
    lng: loc.lng,
    impactForce: Number(impactForce),
    speed: Number(speed),
    vehicleTilt: Number(vehicleTilt),
    occupants: Number(occupants),
    vehicleId: `MH-31-SIM-${Math.floor(1000 + Math.random() * 9000)}`,
    vehicleType: "Mahindra XUV400 EV",
    csiScore: csi,
    severity,
    status: 'VERIFYING',
    greenCorridorActive: false,
    emergencyContactNotified: false,
    cancellationCountdown: 15,
    factors: {
      impact: impactForce >= 7.5 ? 'High' : impactForce >= 4 ? 'Medium' : 'Low',
      speed: speed >= 75 ? 'High' : speed >= 40 ? 'Medium' : 'Low',
      rolloverRisk: vehicleTilt >= 50 ? 'High' : vehicleTilt >= 20 ? 'Medium' : 'None',
      occupants: Number(occupants)
    }
  };

  database.incidents.unshift(newIncident);

  addLog('DETECTION', `IoT Accelerometer impact ${impactForce}g detected on ${loc.name}`, 'critical', newIncident.id);
  addLog('AI_ANALYSIS', `Prototype AI Engine computed CSI: ${csi}/100 -> ${severity} classification`, 'warning', newIncident.id);

  io.emit('accident_detected', newIncident);
  res.status(201).json(newIncident);
});

app.patch('/api/incidents/:id/status', (req, res) => {
  const { status, cancelled } = req.body;
  const incident = database.incidents.find(i => i.id === req.params.id);
  if (!incident) return res.status(404).json({ error: 'Incident not found' });

  if (cancelled) {
    incident.status = 'CANCELLED';
    incident.cancellationCountdown = 0;
    addLog('CANCEL', `Incident ${incident.id} false alarm cancelled by driver within 15s window`, 'info', incident.id);
  } else if (status) {
    incident.status = status;
    addLog('DISPATCH', `Incident ${incident.id} status updated to ${status}`, 'success', incident.id);
  }

  io.emit('incident_updated', incident);
  res.json(incident);
});

app.get('/api/ambulances', (req, res) => {
  res.json(database.ambulances);
});

app.post('/api/ambulances/:id/dispatch', (req, res) => {
  const ambulance = database.ambulances.find(a => a.id === req.params.id);
  if (!ambulance) return res.status(404).json({ error: 'Ambulance not found' });

  const { incidentId } = req.body;
  ambulance.status = 'EN_ROUTE';
  ambulance.assignedIncidentId = incidentId;
  ambulance.eta = '3 min 45 sec';

  const incident = database.incidents.find(i => i.id === incidentId);
  if (incident) {
    incident.assignedAmbulanceId = ambulance.id;
    incident.status = 'DISPATCHED';
  }

  addLog('DISPATCH', `Ambulance ${ambulance.plateNumber} dispatched to incident ${incidentId || ''}`, 'success', incidentId);
  io.emit('ambulance_dispatched', { ambulance, incident });
  res.json({ ambulance, incident });
});

app.get('/api/hospitals', (req, res) => {
  res.json(database.hospitals);
});

app.post('/api/hospitals/:id/alert', (req, res) => {
  const hospital = database.hospitals.find(h => h.id === req.params.id);
  if (!hospital) return res.status(404).json({ error: 'Hospital not found' });

  const { incidentId } = req.body;
  hospital.status = 'ALERTED';
  hospital.doctorTeamReady = true;

  const incident = database.incidents.find(i => i.id === incidentId);
  if (incident) {
    incident.assignedHospitalId = hospital.id;
  }

  addLog('HOSPITAL', `Trauma Alert transmitted to ${hospital.name} for incoming patient prep`, 'info', incidentId);
  io.emit('hospital_alerted', { hospital, incident });
  res.json({ hospital, incident });
});

app.get('/api/traffic/signals', (req, res) => {
  res.json(database.signals);
});

app.post('/api/traffic/green-corridor', (req, res) => {
  const { incidentId, active } = req.body;
  
  database.signals = database.signals.map(sig => ({
    ...sig,
    status: active ? 'GREEN_PRIORITY' : 'NORMAL'
  }));

  const incident = database.incidents.find(i => i.id === incidentId);
  if (incident) {
    incident.greenCorridorActive = active;
    if (active) incident.status = 'GREEN_CORRIDOR_ACTIVE';
  }

  addLog('GREEN_CORRIDOR', active ? `V2I Green Corridor ACTIVATED across 7 signals for Wardha Rd route` : `V2I Green Corridor DEACTIVATED`, 'success', incidentId);
  io.emit('green_corridor_changed', { active, signals: database.signals, incident });
  res.json({ active, signals: database.signals });
});

app.get('/api/analytics', (req, res) => {
  const critical = database.incidents.filter(i => i.severity === 'CRITICAL').length;
  const severe = database.incidents.filter(i => i.severity === 'SEVERE').length;
  const minor = database.incidents.filter(i => i.severity === 'MINOR').length;

  res.json({
    activeIncidents: database.incidents.filter(i => i.status !== 'RESOLVED' && i.status !== 'CANCELLED').length,
    criticalIncidents: critical,
    activeAmbulances: database.ambulances.filter(a => a.status !== 'AVAILABLE').length,
    hospitalsAlerted: database.hospitals.filter(h => h.status !== 'READY').length,
    avgResponseTimeMin: 4.2,
    detectionDelaySec: 1.8,
    greenCorridorTimeSavedMin: 3.3,
    severityBreakdown: [
      { name: 'Critical', value: critical || 1, color: '#EF4444' },
      { name: 'Severe', value: severe || 1, color: '#F97316' },
      { name: 'Minor', value: minor || 1, color: '#10B981' }
    ]
  });
});

app.get('/api/logs', (req, res) => {
  res.json(database.logs);
});

// WebSocket Handling
io.on('connection', (socket) => {
  console.log(`[NirmaanX Socket] Client connected: ${socket.id}`);
  socket.emit('initial_state', database);

  socket.on('disconnect', () => {
    console.log(`[NirmaanX Socket] Client disconnected: ${socket.id}`);
  });
});

// Wildcard route to serve index.html for client-side React routing
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`⚡ [NirmaanX Server] Running on http://localhost:${PORT}`);
});

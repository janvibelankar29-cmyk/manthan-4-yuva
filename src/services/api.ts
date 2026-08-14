import { Incident, Ambulance, Hospital, TrafficSignal, VehicleSensor, SystemLog } from '../types';
import { mockDatabase } from '../../server/data/mockDatabase.js';

const API_BASE = '/api';

// Fallback in-memory state for purely client-side execution
let localDatabase = JSON.parse(JSON.stringify(mockDatabase));

export const api = {
  async getIncidents(): Promise<Incident[]> {
    try {
      const res = await fetch(`${API_BASE}/incidents`);
      if (!res.ok) throw new Error('API offline');
      return await res.json();
    } catch {
      return localDatabase.incidents;
    }
  },

  async simulateAccident(data: {
    impactForce: number;
    speed: number;
    vehicleTilt: number;
    occupants: number;
    locationIndex: number;
  }): Promise<Incident> {
    try {
      const res = await fetch(`${API_BASE}/incidents/simulate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('API offline');
      return await res.json();
    } catch {
      // Local fallback simulation
      const locations = [
        { name: "NH-44 / Wardha Road Junction", lat: 21.1180, lng: 79.0635 },
        { name: "Nagpur Outer Ring Road South Bypass", lat: 21.0650, lng: 79.0480 },
        { name: "Amravati Road Interchange near Wadi", lat: 21.1510, lng: 79.0120 },
        { name: "Kamptee Road Highway Bridge", lat: 21.2100, lng: 79.1200 }
      ];
      const loc = locations[data.locationIndex % locations.length];
      
      const impactPts = (Math.min(10, data.impactForce) / 10) * 55;
      const speedPts = (Math.min(140, data.speed) / 140) * 25;
      const tiltPts = (Math.min(90, data.vehicleTilt) / 90) * 20;
      const csi = Math.min(100, Math.round(impactPts + speedPts + tiltPts + (data.occupants * 1.5)));

      let severity: 'MINOR' | 'SEVERE' | 'CRITICAL' = 'MINOR';
      if (csi >= 75 || data.impactForce >= 7.0) severity = 'CRITICAL';
      else if (csi >= 45) severity = 'SEVERE';

      const newIncident: Incident = {
        id: `RK-2026-00${localDatabase.incidents.length + 1}`,
        timestamp: new Date().toISOString(),
        locationName: loc.name,
        lat: loc.lat,
        lng: loc.lng,
        impactForce: Number(data.impactForce),
        speed: Number(data.speed),
        vehicleTilt: Number(data.vehicleTilt),
        occupants: Number(data.occupants),
        vehicleId: `MH-31-SIM-${Math.floor(1000 + Math.random() * 9000)}`,
        vehicleType: "Mahindra XUV400 EV",
        csiScore: csi,
        severity,
        status: 'VERIFYING',
        greenCorridorActive: false,
        emergencyContactNotified: false,
        cancellationCountdown: 15,
        factors: {
          impact: data.impactForce >= 7.5 ? 'High' : data.impactForce >= 4 ? 'Medium' : 'Low',
          speed: data.speed >= 75 ? 'High' : data.speed >= 40 ? 'Medium' : 'Low',
          rolloverRisk: data.vehicleTilt >= 50 ? 'High' : data.vehicleTilt >= 20 ? 'Medium' : 'None',
          occupants: Number(data.occupants)
        }
      };

      localDatabase.incidents.unshift(newIncident);
      return newIncident;
    }
  },

  async updateIncidentStatus(id: string, status?: string, cancelled?: boolean): Promise<Incident> {
    try {
      const res = await fetch(`${API_BASE}/incidents/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, cancelled }),
      });
      if (!res.ok) throw new Error('API offline');
      return await res.json();
    } catch {
      const inc = localDatabase.incidents.find((i: Incident) => i.id === id);
      if (inc) {
        if (cancelled) {
          inc.status = 'CANCELLED';
          inc.cancellationCountdown = 0;
        } else if (status) {
          inc.status = status as any;
        }
      }
      return inc;
    }
  },

  async getAmbulances(): Promise<Ambulance[]> {
    try {
      const res = await fetch(`${API_BASE}/ambulances`);
      if (!res.ok) throw new Error('API offline');
      return await res.json();
    } catch {
      return localDatabase.ambulances;
    }
  },

  async dispatchAmbulance(ambulanceId: string, incidentId: string): Promise<{ ambulance: Ambulance; incident: Incident }> {
    try {
      const res = await fetch(`${API_BASE}/ambulances/${ambulanceId}/dispatch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ incidentId }),
      });
      if (!res.ok) throw new Error('API offline');
      return await res.json();
    } catch {
      const amb = localDatabase.ambulances.find((a: Ambulance) => a.id === ambulanceId);
      const inc = localDatabase.incidents.find((i: Incident) => i.id === incidentId);
      if (amb) {
        amb.status = 'EN_ROUTE';
        amb.assignedIncidentId = incidentId;
        amb.eta = '3 min 45 sec';
      }
      if (inc) {
        inc.assignedAmbulanceId = ambulanceId;
        inc.status = 'DISPATCHED';
      }
      return { ambulance: amb, incident: inc };
    }
  },

  async getHospitals(): Promise<Hospital[]> {
    try {
      const res = await fetch(`${API_BASE}/hospitals`);
      if (!res.ok) throw new Error('API offline');
      return await res.json();
    } catch {
      return localDatabase.hospitals;
    }
  },

  async alertHospital(hospitalId: string, incidentId: string): Promise<{ hospital: Hospital; incident: Incident }> {
    try {
      const res = await fetch(`${API_BASE}/hospitals/${hospitalId}/alert`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ incidentId }),
      });
      if (!res.ok) throw new Error('API offline');
      return await res.json();
    } catch {
      const hosp = localDatabase.hospitals.find((h: Hospital) => h.id === hospitalId);
      const inc = localDatabase.incidents.find((i: Incident) => i.id === incidentId);
      if (hosp) {
        hosp.status = 'ALERTED';
        hosp.doctorTeamReady = true;
      }
      if (inc) {
        inc.assignedHospitalId = hospitalId;
      }
      return { hospital: hosp, incident: inc };
    }
  },

  async getTrafficSignals(): Promise<TrafficSignal[]> {
    try {
      const res = await fetch(`${API_BASE}/traffic/signals`);
      if (!res.ok) throw new Error('API offline');
      return await res.json();
    } catch {
      return localDatabase.signals;
    }
  },

  async setGreenCorridor(incidentId: string, active: boolean): Promise<{ active: boolean; signals: TrafficSignal[] }> {
    try {
      const res = await fetch(`${API_BASE}/traffic/green-corridor`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ incidentId, active }),
      });
      if (!res.ok) throw new Error('API offline');
      return await res.json();
    } catch {
      localDatabase.signals = localDatabase.signals.map((s: TrafficSignal) => ({
        ...s,
        status: active ? 'GREEN_PRIORITY' : 'NORMAL'
      }));
      const inc = localDatabase.incidents.find((i: Incident) => i.id === incidentId);
      if (inc) {
        inc.greenCorridorActive = active;
        if (active) inc.status = 'GREEN_CORRIDOR_ACTIVE';
      }
      return { active, signals: localDatabase.signals };
    }
  },

  async getLogs(): Promise<SystemLog[]> {
    try {
      const res = await fetch(`${API_BASE}/logs`);
      if (!res.ok) throw new Error('API offline');
      return await res.json();
    } catch {
      return localDatabase.logs;
    }
  }
};

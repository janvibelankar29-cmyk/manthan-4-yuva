export type SeverityLevel = 'MINOR' | 'SEVERE' | 'CRITICAL';

export type IncidentStatus = 
  | 'DETECTED' 
  | 'VERIFYING' 
  | 'CANCELLED' 
  | 'DISPATCHED' 
  | 'GREEN_CORRIDOR_ACTIVE' 
  | 'AT_HOSPITAL' 
  | 'RESOLVED';

export interface Incident {
  id: string;
  timestamp: string;
  locationName: string;
  lat: number;
  lng: number;
  impactForce: number; // in g (e.g. 7.4)
  speed: number;       // in km/h (e.g. 82)
  vehicleTilt: number; // in degrees (e.g. 45)
  occupants: number;
  vehicleId: string;
  vehicleType: string;
  csiScore: number;    // Crash Severity Index 0-100
  severity: SeverityLevel;
  status: IncidentStatus;
  assignedAmbulanceId?: string;
  assignedHospitalId?: string;
  greenCorridorActive: boolean;
  emergencyContactNotified: boolean;
  cancellationCountdown?: number;
  factors: {
    impact: 'Low' | 'Medium' | 'High' | 'Extreme';
    speed: 'Low' | 'Medium' | 'High';
    rolloverRisk: 'None' | 'Low' | 'Medium' | 'High';
    occupants: number;
  };
}

export interface Ambulance {
  id: string;
  callSign: string;
  plateNumber: string;
  status: 'AVAILABLE' | 'EN_ROUTE' | 'AT_SCENE' | 'TRANSPORTING' | 'MAINTENANCE';
  lat: number;
  lng: number;
  eta: string;
  distanceKm: number;
  assignedIncidentId?: string;
  driverName: string;
  driverPhone: string;
}

export interface Hospital {
  id: string;
  name: string;
  type: 'Government' | 'Private';
  lat: number;
  lng: number;
  distanceKm: number;
  traumaBedsAvailable: number;
  icuCapacity: string;
  doctorTeamReady: boolean;
  status: 'READY' | 'ALERTED' | 'RECEIVING' | 'FULL';
  phone: string;
}

export interface TrafficSignal {
  id: string;
  name: string;
  location: string;
  lat: number;
  lng: number;
  status: 'NORMAL' | 'GREEN_PRIORITY';
  corridorSequence: number;
}

export interface VehicleSensor {
  vehicleId: string;
  ownerName: string;
  model: string;
  gpsStatus: 'CONNECTED' | 'DISCONNECTED';
  lteStatus: 'CONNECTED' | 'OFFLINE' | 'SMS_FALLBACK';
  accelerometer: 'NORMAL' | 'IMPACT_WARNING' | 'CRITICAL';
  gyroscope: 'NORMAL' | 'TILT_DETECTED';
  impactSensor: 'OK' | 'TRIGGERED';
  batteryPercent: number;
  lastPing: string;
  currentLat: number;
  currentLng: number;
}

export type Role = 'Admin' | 'Traffic Authority' | 'EMS' | 'Police' | 'Vehicle Owner' | 'Hospital';

export interface SystemLog {
  id: string;
  timestamp: string;
  incidentId?: string;
  type: 'DETECTION' | 'AI_ANALYSIS' | 'SEVERITY' | 'DISPATCH' | 'GREEN_CORRIDOR' | 'HOSPITAL' | 'FAILSAFE' | 'CANCEL';
  message: string;
  level: 'info' | 'warning' | 'critical' | 'success';
}

export interface SystemHealth {
  cloud: 'ONLINE' | 'OFFLINE' | 'DEGRADED';
  gps: 'ONLINE' | 'OFFLINE';
  cellular: 'ONLINE' | 'OFFLINE';
  battery: number;
  offlineSmsFallback: boolean;
  activeIncidentsCount: number;
}

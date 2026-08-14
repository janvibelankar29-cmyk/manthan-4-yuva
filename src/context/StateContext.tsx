import React, { createContext, useContext, useState, useEffect } from 'react';
import { Incident, Ambulance, Hospital, TrafficSignal, SystemLog, Role, SystemHealth, VehicleSensor } from '../types';
import { api } from '../services/api';
import { mockDatabase } from '../../server/data/mockDatabase';

interface StateContextType {
  incidents: Incident[];
  ambulances: Ambulance[];
  hospitals: Hospital[];
  signals: TrafficSignal[];
  logs: SystemLog[];
  vehicles: VehicleSensor[];
  activeRole: Role;
  activeTab: string;
  selectedIncidentId: string | null;
  activeIncident: Incident | null;
  verifyingIncident: Incident | null;
  verifyingCountdown: number;
  systemHealth: SystemHealth;
  presentationMode: boolean;
  isDemoRunning: boolean;
  demoStep: number;
  toastMessage: { title: string; desc: string; type: 'info' | 'warning' | 'critical' | 'success' } | null;
  
  // Actions
  setActiveRole: (role: Role) => void;
  setActiveTab: (tab: string) => void;
  setSelectedIncidentId: (id: string | null) => void;
  triggerAccidentSimulation: (data: { impactForce: number; speed: number; vehicleTilt: number; occupants: number; locationIndex: number }) => Promise<Incident>;
  cancelFalseAlarm: (incidentId: string) => Promise<void>;
  escalateToEmergency: (incidentId: string) => Promise<void>;
  dispatchAmbulance: (ambulanceId: string, incidentId: string) => Promise<void>;
  alertHospital: (hospitalId: string, incidentId: string) => Promise<void>;
  toggleGreenCorridor: (incidentId: string, active: boolean) => Promise<void>;
  toggleNetworkFailure: (simulate: boolean) => void;
  setPresentationMode: (enabled: boolean) => void;
  runFullDemoScript: () => void;
  dismissToast: () => void;
  resetDemoData: () => void;
}

const StateContext = createContext<StateContextType | undefined>(undefined);

export const StateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [incidents, setIncidents] = useState<Incident[]>(mockDatabase.incidents as Incident[]);
  const [ambulances, setAmbulances] = useState<Ambulance[]>(mockDatabase.ambulances as Ambulance[]);
  const [hospitals, setHospitals] = useState<Hospital[]>(mockDatabase.hospitals as Hospital[]);
  const [signals, setSignals] = useState<TrafficSignal[]>(mockDatabase.signals as TrafficSignal[]);
  const [logs, setLogs] = useState<SystemLog[]>(mockDatabase.logs as SystemLog[]);
  const [vehicles, setVehicles] = useState<VehicleSensor[]>(mockDatabase.vehicles as VehicleSensor[]);
  
  const [activeRole, setActiveRole] = useState<Role>('Traffic Authority');
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [selectedIncidentId, setSelectedIncidentId] = useState<string | null>('RK-2026-001');
  
  const [verifyingIncident, setVerifyingIncident] = useState<Incident | null>(null);
  const [verifyingCountdown, setVerifyingCountdown] = useState<number>(15);

  const [systemHealth, setSystemHealth] = useState<SystemHealth>({
    cloud: 'ONLINE',
    gps: 'ONLINE',
    cellular: 'ONLINE',
    battery: 92,
    offlineSmsFallback: false,
    activeIncidentsCount: 2
  });

  const [presentationMode, setPresentationMode] = useState<boolean>(false);
  const [isDemoRunning, setIsDemoRunning] = useState<boolean>(false);
  const [demoStep, setDemoStep] = useState<number>(0);
  
  const [toastMessage, setToastMessage] = useState<{ title: string; desc: string; type: 'info' | 'warning' | 'critical' | 'success' } | null>(null);

  const showToast = (title: string, desc: string, type: 'info' | 'warning' | 'critical' | 'success' = 'info') => {
    setToastMessage({ title, desc, type });
    setTimeout(() => setToastMessage(null), 4500);
  };

  const activeIncident = incidents.find(i => i.id === selectedIncidentId) || incidents[0] || null;

  // Add system log entry
  const addSystemLog = (type: SystemLog['type'], message: string, level: SystemLog['level'] = 'info', incidentId?: string) => {
    const time = new Date().toLocaleTimeString('en-GB');
    const newLog: SystemLog = {
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: time,
      incidentId,
      type,
      message,
      level
    };
    setLogs(prev => [newLog, ...prev.slice(0, 40)]);
  };

  // 15-second Verification Countdown interval logic
  useEffect(() => {
    let timer: any = null;
    if (verifyingIncident && verifyingCountdown > 0) {
      timer = setInterval(() => {
        setVerifyingCountdown(prev => prev - 1);
      }, 1000);
    } else if (verifyingIncident && verifyingCountdown === 0) {
      // Countdown reached zero -> Auto escalate!
      const targetId = verifyingIncident.id;
      setVerifyingIncident(null);
      escalateToEmergency(targetId);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [verifyingIncident, verifyingCountdown]);

  // Sync health count
  useEffect(() => {
    const activeCount = incidents.filter(i => i.status !== 'RESOLVED' && i.status !== 'CANCELLED').length;
    setSystemHealth(prev => ({ ...prev, activeIncidentsCount: activeCount }));
  }, [incidents]);

  // Actions
  const triggerAccidentSimulation = async (data: { impactForce: number; speed: number; vehicleTilt: number; occupants: number; locationIndex: number }) => {
    const newIncident = await api.simulateAccident(data);
    setIncidents(prev => [newIncident, ...prev]);
    setSelectedIncidentId(newIncident.id);
    setVerifyingIncident(newIncident);
    setVerifyingCountdown(15);
    
    addSystemLog('DETECTION', `IoT Sensors detected ${data.impactForce}g impact at ${newIncident.locationName}`, 'critical', newIncident.id);
    addSystemLog('AI_ANALYSIS', `AI Crash Engine: CSI ${newIncident.csiScore}/100 (${newIncident.severity})`, 'warning', newIncident.id);
    showToast('ACCIDENT DETECTED', `IoT Telemetry trigger: ${newIncident.severity} crash detected. Starting 15s Verification window.`, 'critical');

    return newIncident;
  };

  const cancelFalseAlarm = async (incidentId: string) => {
    await api.updateIncidentStatus(incidentId, undefined, true);
    setIncidents(prev => prev.map(i => i.id === incidentId ? { ...i, status: 'CANCELLED', cancellationCountdown: 0 } : i));
    setVerifyingIncident(null);
    addSystemLog('CANCEL', `False alarm cancelled by vehicle occupant for ${incidentId}`, 'info', incidentId);
    showToast('FALSE ALARM CANCELLED', 'Emergency dispatch cancelled successfully by driver.', 'info');
  };

  const escalateToEmergency = async (incidentId: string) => {
    const inc = incidents.find(i => i.id === incidentId);
    if (!inc) return;

    // Update status to DISPATCHED
    setIncidents(prev => prev.map(i => i.id === incidentId ? { ...i, status: 'DISPATCHED' } : i));
    setVerifyingIncident(null);

    addSystemLog('DISPATCH', `15s Verification Window expired. Escalated to Emergency Command Center`, 'critical', incidentId);
    showToast('CRITICAL EMERGENCY ESCALATED', `Dispatching nearest EMS & notifying hospitals for ${incidentId}`, 'critical');

    // Auto assign nearest available ambulance
    const availableAmb = ambulances.find(a => a.status === 'AVAILABLE') || ambulances[0];
    if (availableAmb) {
      await dispatchAmbulance(availableAmb.id, incidentId);
    }

    // Auto alert primary hospital
    const targetHosp = hospitals[0];
    if (targetHosp) {
      await alertHospital(targetHosp.id, incidentId);
    }

    // Auto activate Green Corridor
    await toggleGreenCorridor(incidentId, true);
  };

  const dispatchAmbulance = async (ambulanceId: string, incidentId: string) => {
    await api.dispatchAmbulance(ambulanceId, incidentId);
    setAmbulances(prev => prev.map(a => a.id === ambulanceId ? { ...a, status: 'EN_ROUTE', assignedIncidentId: incidentId, eta: '3 min 45 sec' } : a));
    setIncidents(prev => prev.map(i => i.id === incidentId ? { ...i, assignedAmbulanceId: ambulanceId, status: 'DISPATCHED' } : i));
    
    const amb = ambulances.find(a => a.id === ambulanceId);
    addSystemLog('DISPATCH', `Ambulance ${amb?.plateNumber || ambulanceId} dispatched (ETA: 3m 45s)`, 'success', incidentId);
    showToast('AMBULANCE DISPATCHED', `Unit ${amb?.callSign} en-route to accident scene.`, 'success');
  };

  const alertHospital = async (hospitalId: string, incidentId: string) => {
    await api.alertHospital(hospitalId, incidentId);
    setHospitals(prev => prev.map(h => h.id === hospitalId ? { ...h, status: 'ALERTED', doctorTeamReady: true } : h));
    setIncidents(prev => prev.map(i => i.id === incidentId ? { ...i, assignedHospitalId: hospitalId } : i));
    
    const hosp = hospitals.find(h => h.id === hospitalId);
    addSystemLog('HOSPITAL', `Emergency Trauma Alert transmitted to ${hosp?.name}`, 'warning', incidentId);
    showToast('HOSPITAL PRE-ALERTED', `${hosp?.name} Trauma Team notified and preparing emergency bay.`, 'warning');
  };

  const toggleGreenCorridor = async (incidentId: string, active: boolean) => {
    await api.setGreenCorridor(incidentId, active);
    setSignals(prev => prev.map(s => ({ ...s, status: active ? 'GREEN_PRIORITY' : 'NORMAL' })));
    setIncidents(prev => prev.map(i => i.id === incidentId ? { ...i, greenCorridorActive: active, status: active ? 'GREEN_CORRIDOR_ACTIVE' : i.status } : i));
    
    addSystemLog('GREEN_CORRIDOR', active ? 'V2I Intelligent Green Corridor activated across 7 traffic signals' : 'Green Corridor deactivated', 'success', incidentId);
    showToast(active ? 'GREEN CORRIDOR ACTIVATED' : 'GREEN CORRIDOR DEACTIVATED', active ? '7 Traffic Signals prioritized. 3m 18s estimated time saved.' : 'Signals returned to normal cycle.', 'success');
  };

  const toggleNetworkFailure = (simulate: boolean) => {
    if (simulate) {
      setSystemHealth(prev => ({
        ...prev,
        cloud: 'OFFLINE',
        cellular: 'OFFLINE',
        offlineSmsFallback: true
      }));
      addSystemLog('FAILSAFE', 'Network Connectivity Interrupted: Switched to Satellite/Cellular SMS Packet Fallback', 'critical');
      showToast('FAILOVER MODE ACTIVE', 'Primary Cloud Offline. Emergency packets queued for SMS transmission.', 'warning');
    } else {
      setSystemHealth(prev => ({
        ...prev,
        cloud: 'ONLINE',
        cellular: 'ONLINE',
        offlineSmsFallback: false
      }));
      addSystemLog('FAILSAFE', 'Cloud Network Connection Restored', 'success');
      showToast('NETWORK RESTORED', 'System online and synchronized with Command Server.', 'success');
    }
  };

  // 1-Click Automated Hackathon Demo Runner (60 seconds)
  const runFullDemoScript = () => {
    if (isDemoRunning) return;
    setIsDemoRunning(true);
    setDemoStep(1);
    setActiveTab('command');
    showToast('DEMO STARTED', 'Running 1-Click Emergency Response Workflow Demo...', 'info');

    // Step 1: Trigger Accident Simulation
    setTimeout(async () => {
      setDemoStep(2);
      const inc = await triggerAccidentSimulation({
        impactForce: 8.6,
        speed: 94,
        vehicleTilt: 55,
        occupants: 3,
        locationIndex: 0
      });

      // Step 2: Verification Countdown
      setTimeout(() => {
        setDemoStep(3);
        // Step 3: Escalate
        escalateToEmergency(inc.id);

        // Step 4: Dispatch Ambulance & view route
        setTimeout(() => {
          setDemoStep(4);
          setActiveTab('ambulances');

          // Step 5: Green Corridor Activation
          setTimeout(() => {
            setDemoStep(5);
            setActiveTab('green-corridor');

            // Step 6: Hospital Response & Wrap up
            setTimeout(() => {
              setDemoStep(6);
              setActiveTab('hospitals');

              setTimeout(() => {
                setIsDemoRunning(false);
                setDemoStep(0);
                setActiveTab('command');
                showToast('DEMO COMPLETE', 'NirmaanX full emergency pipeline demonstrated successfully!', 'success');
              }, 4000);

            }, 4000);

          }, 4000);

        }, 4000);

      }, 5000); // 5s short countdown for demo

    }, 1000);
  };

  const resetDemoData = () => {
    setIncidents(mockDatabase.incidents as Incident[]);
    setAmbulances(mockDatabase.ambulances as Ambulance[]);
    setHospitals(mockDatabase.hospitals as Hospital[]);
    setSignals(mockDatabase.signals as TrafficSignal[]);
    setLogs(mockDatabase.logs as SystemLog[]);
    setSelectedIncidentId('RK-2026-001');
    showToast('DEMO RESET', 'All system states reset to default seed telemetry.', 'info');
  };

  return (
    <StateContext.Provider
      value={{
        incidents,
        ambulances,
        hospitals,
        signals,
        logs,
        vehicles,
        activeRole,
        activeTab,
        selectedIncidentId,
        activeIncident,
        verifyingIncident,
        verifyingCountdown,
        systemHealth,
        presentationMode,
        isDemoRunning,
        demoStep,
        toastMessage,
        setActiveRole,
        setActiveTab,
        setSelectedIncidentId,
        triggerAccidentSimulation,
        cancelFalseAlarm,
        escalateToEmergency,
        dispatchAmbulance,
        alertHospital,
        toggleGreenCorridor,
        toggleNetworkFailure,
        setPresentationMode,
        runFullDemoScript,
        dismissToast: () => setToastMessage(null),
        resetDemoData
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(StateContext);
  if (!context) throw new Error('useAppState must be used within StateProvider');
  return context;
};

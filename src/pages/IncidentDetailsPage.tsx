import React from 'react';
import { useAppState } from '../context/StateContext';
import { calculateCrashSeverity } from '../utils/crashSeverity';
import { 
  ShieldAlert, 
  MapPin, 
  Gauge, 
  Compass, 
  Users, 
  Car, 
  Truck, 
  Building2, 
  Navigation, 
  PhoneCall, 
  CheckCircle2, 
  AlertTriangle,
  Zap,
  Radio,
  FileText
} from 'lucide-react';

export const IncidentDetailsPage: React.FC = () => {
  const { 
    activeIncident, 
    ambulances, 
    hospitals, 
    dispatchAmbulance, 
    alertHospital, 
    toggleGreenCorridor,
    setActiveTab
  } = useAppState();

  if (!activeIncident) {
    return (
      <div className="p-12 text-center text-slate-400 font-mono">
        No active incident selected. Select an incident from the Command Center.
      </div>
    );
  }

  const isCritical = activeIncident.severity === 'CRITICAL';
  const isSevere = activeIncident.severity === 'SEVERE';

  const aiAssessment = calculateCrashSeverity(
    activeIncident.impactForce,
    activeIncident.speed,
    activeIncident.vehicleTilt,
    activeIncident.occupants
  );

  const assignedAmb = ambulances.find(a => a.id === activeIncident.assignedAmbulanceId);
  const assignedHosp = hospitals.find(h => h.id === activeIncident.assignedHospitalId);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-8">
      {/* Top Header Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className={`absolute top-0 left-0 right-0 h-1.5 ${
          isCritical ? 'bg-red-500' : isSevere ? 'bg-orange-500' : 'bg-emerald-500'
        }`} />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                TELEMETRY REPORT
              </span>
              <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-black border ${
                isCritical 
                  ? 'bg-red-500/20 text-red-400 border-red-500/40 animate-pulse' 
                  : isSevere 
                  ? 'bg-orange-500/20 text-orange-400 border-orange-500/40' 
                  : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
              }`}>
                {activeIncident.severity}
              </span>
              <span className="text-xs font-mono text-slate-400">
                STATUS: <span className="text-white font-bold">{activeIncident.status}</span>
              </span>
            </div>

            <h1 className="text-2xl font-black text-white flex items-center gap-2">
              INCIDENT #{activeIncident.id}
            </h1>
            <p className="text-sm text-slate-300 font-medium flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-red-400" />
              {activeIncident.locationName} ({activeIncident.lat.toFixed(4)}, {activeIncident.lng.toFixed(4)})
            </p>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center space-x-3 bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono">
            <div className="text-center px-3 border-r border-slate-800">
              <div className="text-[10px] text-slate-400">CSI SCORE</div>
              <div className={`text-xl font-black ${isCritical ? 'text-red-500' : 'text-amber-400'}`}>
                {activeIncident.csiScore}/100
              </div>
            </div>
            <div className="text-center px-3">
              <div className="text-[10px] text-slate-400">IMPACT</div>
              <div className="text-xl font-black text-red-400">{activeIncident.impactForce}g</div>
            </div>
          </div>
        </div>
      </div>

      {/* 2-Column Grid: Telemetry Details + AI Assessment */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Vehicle Telemetry Breakdown */}
        <div className="lg:col-span-2 space-y-6">
          {/* Telemetry Sensor Grid */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
            <h2 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Radio className="w-4 h-4 text-blue-400" /> KINETIC TELEMETRY BREAKDOWN
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5 text-red-400" /> IMPACT FORCE
                </div>
                <div className="text-2xl font-black text-red-400 font-mono">{activeIncident.impactForce}g</div>
                <div className="text-[10px] font-mono text-slate-400">MEMS Accelerometer</div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                  <Gauge className="w-3.5 h-3.5 text-blue-400" /> PRE-IMPACT SPEED
                </div>
                <div className="text-2xl font-black text-blue-400 font-mono">{activeIncident.speed} <span className="text-xs">km/h</span></div>
                <div className="text-[10px] font-mono text-slate-400">OBD-II Telematics</div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5 text-amber-400" /> VEHICLE TILT
                </div>
                <div className="text-2xl font-black text-amber-400 font-mono">{activeIncident.vehicleTilt}°</div>
                <div className="text-[10px] font-mono text-slate-400">Gyroscope Sensor</div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-emerald-400" /> OCCUPANTS
                </div>
                <div className="text-2xl font-black text-emerald-400 font-mono">{activeIncident.occupants} <span className="text-xs">Persons</span></div>
                <div className="text-[10px] font-mono text-slate-400">Seat Occupancy Sensing</div>
              </div>
            </div>

            {/* Vehicle Metadata Box */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between font-mono text-xs text-slate-300">
              <div className="flex items-center space-x-3">
                <Car className="w-5 h-5 text-slate-400" />
                <div>
                  <span className="text-slate-400">VEHICLE ID: </span>
                  <span className="font-bold text-white">{activeIncident.vehicleId}</span> ({activeIncident.vehicleType})
                </div>
              </div>
              <div className="text-slate-400">
                TIME: <span className="text-slate-200">{new Date(activeIncident.timestamp).toLocaleTimeString('en-GB')}</span>
              </div>
            </div>
          </div>

          {/* AI Assessment & Recommended Actions */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" /> AI CRASH SEVERITY ENGINE ANALYSIS
              </h2>
              <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                PROTOTYPE AI MODEL
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="text-xs font-bold text-slate-200">CONTRIBUTING RISK FACTORS</div>
                <div className="space-y-1.5 font-mono text-xs text-slate-400">
                  <div className="flex justify-between">
                    <span>Impact Intensity:</span>
                    <span className="text-red-400 font-bold">{aiAssessment.factors.impact}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Speed Factor:</span>
                    <span className="text-blue-400 font-bold">{aiAssessment.factors.speed}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Rollover Risk:</span>
                    <span className="text-amber-400 font-bold">{aiAssessment.factors.rolloverRisk}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Occupant Count:</span>
                    <span className="text-emerald-400 font-bold">{aiAssessment.factors.occupants} Occupants</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="text-xs font-bold text-slate-200">RECOMMENDED PROTOCOLS</div>
                <ul className="space-y-1 text-xs text-slate-300 font-mono">
                  {aiAssessment.recommendedActions.map((action, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Multi-Agency Dispatch Action Desk */}
        <div className="space-y-6">
          {/* Dispatch Action Desk */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
            <h2 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Zap className="w-4 h-4 text-red-500" /> MULTI-AGENCY DISPATCH DESK
            </h2>

            <div className="space-y-3">
              {/* Dispatch Ambulance Button */}
              <button
                onClick={() => dispatchAmbulance(ambulances[0].id, activeIncident.id)}
                className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                  assignedAmb 
                    ? 'bg-blue-600/10 border-blue-500/40 text-blue-300' 
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold">DISPATCH EMS AMBULANCE</div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      {assignedAmb ? `Assigned: ${assignedAmb.callSign}` : 'Select nearest ALS unit'}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold px-2 py-1 rounded bg-blue-600 text-white">
                  {assignedAmb ? 'DISPATCHED' : 'DISPATCH'}
                </span>
              </button>

              {/* Alert Hospital Button */}
              <button
                onClick={() => alertHospital(hospitals[0].id, activeIncident.id)}
                className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                  assignedHosp 
                    ? 'bg-emerald-600/10 border-emerald-500/40 text-emerald-300' 
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold">ALERT TRAUMA HOSPITAL</div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      {assignedHosp ? `Alerted: ${assignedHosp.name}` : 'AIIMS Nagpur Trauma Bay'}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold px-2 py-1 rounded bg-emerald-600 text-white">
                  {assignedHosp ? 'ALERTED' : 'ALERT'}
                </span>
              </button>

              {/* Activate Green Corridor Button */}
              <button
                onClick={() => toggleGreenCorridor(activeIncident.id, !activeIncident.greenCorridorActive)}
                className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                  activeIncident.greenCorridorActive 
                    ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300 shadow-lg shadow-emerald-950/40' 
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                    <Navigation className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold">GREEN CORRIDOR PRIORITY</div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      {activeIncident.greenCorridorActive ? '7 Traffic Signals Green' : 'Prioritize signals along route'}
                    </div>
                  </div>
                </div>
                <span className={`text-xs font-mono font-bold px-2 py-1 rounded ${
                  activeIncident.greenCorridorActive ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                }`}>
                  {activeIncident.greenCorridorActive ? 'ACTIVE' : 'ACTIVATE'}
                </span>
              </button>
            </div>
          </div>

          {/* Family Emergency Contact System */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3 shadow-lg">
            <h2 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-cyan-400" /> EMERGENCY CONTACT SYSTEM
            </h2>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Family Emergency Contact:</span>
                <span className="text-emerald-400 font-bold font-mono">NOTIFIED ✓</span>
              </div>
              <div className="text-xs font-bold text-slate-200">Sunil Patil (Brother)</div>
              <div className="text-xs font-mono text-slate-400">+91 98224 88102</div>

              <div className="pt-2 border-t border-slate-800 grid grid-cols-3 gap-1 text-[10px] font-mono text-center">
                <div className="p-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">SMS ✓</div>
                <div className="p-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Voice Call ✓</div>
                <div className="p-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Portal Link ✓</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

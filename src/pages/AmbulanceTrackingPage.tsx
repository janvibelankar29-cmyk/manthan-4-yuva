import React, { useState } from 'react';
import { useAppState } from '../context/StateContext';
import { LeafletMap } from '../components/common/LeafletMap';
import { Truck, Phone, Navigation, Clock, ShieldCheck, User, Radio, ArrowRight } from 'lucide-react';

export const AmbulanceTrackingPage: React.FC = () => {
  const { ambulances, incidents, dispatchAmbulance, selectedIncidentId } = useAppState();
  const [selectedAmbulanceId, setSelectedAmbulanceId] = useState<string>(ambulances[0]?.id || '');
  const [driverModalAmbulance, setDriverModalAmbulance] = useState<any | null>(null);

  const activeAmbulance = ambulances.find(a => a.id === selectedAmbulanceId) || ambulances[0];
  const assignedIncident = incidents.find(i => i.id === activeAmbulance?.assignedIncidentId);

  const availableCount = ambulances.filter(a => a.status === 'AVAILABLE').length;
  const enRouteCount = ambulances.filter(a => a.status === 'EN_ROUTE' || a.status === 'TRANSPORTING').length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <Truck className="w-6 h-6 text-blue-400" />
            EMS & AMBULANCE FLEET TRACKING
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Real-time GPS dispatch and live paramedic telematics for Nagpur EMS Node
          </p>
        </div>

        <div className="flex items-center space-x-3 font-mono text-xs">
          <div className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-emerald-400 font-bold">
            AVAILABLE: {availableCount}
          </div>
          <div className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-blue-400 font-bold">
            EN-ROUTE: {enRouteCount}
          </div>
        </div>
      </div>

      {/* Grid: Map + Fleet List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Interactive Map */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col space-y-4 shadow-xl">
          <div className="flex items-center justify-between font-mono text-xs border-b border-slate-800 pb-2">
            <span className="text-slate-300 font-bold flex items-center gap-2">
              <Radio className="w-4 h-4 text-blue-400 animate-pulse" /> LIVE ROUTE TRAJECTORY MAP
            </span>
            {activeAmbulance && (
              <span className="text-blue-400 font-bold bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                ETA: {activeAmbulance.eta}
              </span>
            )}
          </div>

          <div className="h-[420px]">
            <LeafletMap />
          </div>
        </div>

        {/* Right: Selected Ambulance Detail & Dispatch Control */}
        <div className="space-y-4">
          {/* Active Ambulance Card */}
          {activeAmbulance && (
            <div className="bg-slate-900 border border-blue-500/40 rounded-2xl p-5 space-y-4 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 animate-pulse" />

              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] font-mono text-blue-400 uppercase font-bold">ACTIVE EMS UNIT</span>
                  <h2 className="text-lg font-black text-white">{activeAmbulance.callSign}</h2>
                  <p className="text-xs font-mono text-slate-400">{activeAmbulance.plateNumber}</p>
                </div>
                <span className={`px-2.5 py-1 rounded text-xs font-mono font-bold ${
                  activeAmbulance.status === 'EN_ROUTE' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40 animate-pulse' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                }`}>
                  {activeAmbulance.status}
                </span>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <div className="text-[10px] text-slate-400">DISTANCE TO SCENE</div>
                  <div className="text-base font-bold text-white mt-0.5">{activeAmbulance.distanceKm} km</div>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <div className="text-[10px] text-slate-400">ESTIMATED ETA</div>
                  <div className="text-base font-bold text-blue-400 mt-0.5">{activeAmbulance.eta}</div>
                </div>
              </div>

              {/* Assigned Incident Route */}
              {assignedIncident ? (
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">ASSIGNED INCIDENT ROUTE</div>
                  <div className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <span>{assignedIncident.locationName}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>AIIMS Trauma</span>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs font-mono text-slate-400 text-center">
                  Unit standby at Nagpur Sector Station
                </div>
              )}

              {/* Driver Contact & Dispatch Actions */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={() => dispatchAmbulance(activeAmbulance.id, selectedIncidentId || 'RK-2026-001')}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-xl font-bold text-xs shadow-lg shadow-blue-950/30 transition-all border border-blue-400/40"
                >
                  DISPATCH TO SELECTED INCIDENT
                </button>

                <button
                  onClick={() => setDriverModalAmbulance(activeAmbulance)}
                  className="w-full bg-slate-950 hover:bg-slate-800 text-slate-200 py-2.5 rounded-xl font-semibold text-xs border border-slate-800 transition-all flex items-center justify-center space-x-2"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>CONTACT PARAMEDIC DRIVER</span>
                </button>
              </div>
            </div>
          )}

          {/* Fleet Selector List */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3 shadow-xl">
            <h3 className="text-xs font-mono font-bold text-slate-300 uppercase">SELECT FLEET VEHICLE</h3>
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {ambulances.map((amb) => (
                <div
                  key={amb.id}
                  onClick={() => setSelectedAmbulanceId(amb.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between text-xs font-mono ${
                    selectedAmbulanceId === amb.id 
                      ? 'bg-slate-950 border-blue-500 text-white' 
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="font-bold text-slate-200">{amb.callSign}</div>
                    <div className="text-[10px] text-slate-400">{amb.driverName}</div>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                    amb.status === 'EN_ROUTE' ? 'bg-blue-500/20 text-blue-400' : 'bg-emerald-500/20 text-emerald-400'
                  }`}>
                    {amb.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Paramedic Driver Contact Modal */}
      {driverModalAmbulance && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{driverModalAmbulance.driverName}</h3>
                <p className="text-xs font-mono text-slate-400">Paramedic Lead • {driverModalAmbulance.callSign}</p>
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">Direct Phone:</span>
                <span className="text-emerald-400 font-bold">{driverModalAmbulance.driverPhone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Plate Number:</span>
                <span className="text-white">{driverModalAmbulance.plateNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Telemetry Channel:</span>
                <span className="text-blue-400">CH-04 EMS Nagpur</span>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-2">
              <button
                onClick={() => setDriverModalAmbulance(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

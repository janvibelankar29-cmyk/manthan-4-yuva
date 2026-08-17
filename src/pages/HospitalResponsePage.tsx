import React, { useState } from 'react';
import { useAppState } from '../context/StateContext';
import { Building2, AlertTriangle, CheckCircle2, Clock, Users, Phone, ShieldAlert, ArrowRight } from 'lucide-react';

export const HospitalResponsePage: React.FC = () => {
  const { hospitals, incidents, activeIncident, alertHospital, setActiveTab, setSelectedIncidentId } = useAppState();
  const [acceptedHospitals, setAcceptedHospitals] = useState<Record<string, boolean>>({});

  const criticalIncident = activeIncident?.severity === 'CRITICAL' ? activeIncident : incidents.find(i => i.severity === 'CRITICAL') || incidents[0];

  const handleAccept = (hospitalId: string) => {
    setAcceptedHospitals(prev => ({ ...prev, [hospitalId]: true }));
    if (criticalIncident) {
      alertHospital(hospitalId, criticalIncident.id);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Building2 className="w-6 h-6 text-emerald-400" />
            HOSPITAL EMERGENCY TRAUMA PORTAL
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Pre-arrival patient vitals and trauma bed coordination across Nagpur hospitals
          </p>
        </div>

        <div className="flex items-center space-x-2 font-mono text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
          <CheckCircle2 className="w-4 h-4" />
          <span>TRAUMA NETWORK: READY</span>
        </div>
      </div>

      {/* Emergency Incoming Alert Card */}
      {criticalIncident && (
        <div className="bg-slate-900 border-2 border-red-500/80 rounded-2xl p-6 shadow-2xl shadow-red-950/40 relative overflow-hidden space-y-4">
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-red-600 via-orange-500 to-red-600 animate-pulse" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-500 animate-bounce">
                <ShieldAlert className="w-7 h-7" />
              </div>
              <div>
                <span className="px-2.5 py-0.5 rounded bg-red-500/20 text-red-400 text-xs font-mono font-bold border border-red-500/40 uppercase">
                  INCOMING TRAUMA ALERT
                </span>
                <h2 className="text-xl font-black text-white mt-1">
                  PATIENT EN-ROUTE • INCIDENT #{criticalIncident.id}
                </h2>
                <p className="text-xs text-slate-300 font-mono">
                  Location: {criticalIncident.locationName}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4 font-mono text-center">
              <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">ESTIMATED ETA</div>
                <div className="text-xl font-black text-blue-400">4 min 18 sec</div>
              </div>
              <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">PATIENTS</div>
                <div className="text-xl font-black text-red-400">{criticalIncident.occupants} Persons</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-400 text-[10px]">CRASH SEVERITY INDEX:</span>
              <div className="text-base font-bold text-red-400">CSI {criticalIncident.csiScore}/100 (CRITICAL)</div>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-400 text-[10px]">TRAUMA PREPARATION TIER:</span>
              <div className="text-base font-bold text-amber-400">HIGH (Surgical Readiness)</div>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-400 text-[10px]">PRE-ALERT STATUS:</span>
              <div className="text-base font-bold text-emerald-400">AUTOMATICALLY TRANSMITTED</div>
            </div>
          </div>
        </div>
      )}

      {/* Hospital Cards Grid */}
      <div className="space-y-4">
        <h2 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
          NAGPUR EMERGENCY TRAUMA CENTERS (GOVERNMENT + PRIVATE)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hospitals.map((hosp) => {
            const isAccepted = acceptedHospitals[hosp.id] || hosp.status === 'ALERTED';

            return (
              <div
                key={hosp.id}
                className={`bg-slate-900 border rounded-2xl p-6 space-y-4 shadow-xl transition-all ${
                  isAccepted ? 'border-emerald-500/60 bg-slate-900/90' : 'border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-white">{hosp.name}</h3>
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                        hosp.type === 'Government'
                          ? 'bg-blue-600/30 text-blue-300 border border-blue-500/40'
                          : 'bg-purple-600/30 text-purple-300 border border-purple-500/40'
                      }`}>
                        {hosp.type === 'Government' ? '🏛️ GOVT' : '🏥 PVT'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 font-mono">
                      Distance: {hosp.distanceKm} km | Phone: {hosp.phone}
                    </p>
                  </div>
                  <span className={`px-2.5 py-1 rounded text-xs font-mono font-bold ${
                    isAccepted ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {isAccepted ? 'ALERTED / ACCEPTED' : hosp.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <div className="text-[10px] text-slate-400">TRAUMA BEDS AVAILABLE</div>
                    <div className="text-lg font-black text-emerald-400 mt-0.5">{hosp.traumaBedsAvailable} Beds</div>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <div className="text-[10px] text-slate-400">ICU CAPACITY</div>
                    <div className="text-lg font-black text-blue-400 mt-0.5">{hosp.icuCapacity}</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-3 gap-2 pt-2">
                  <button
                    onClick={() => handleAccept(hosp.id)}
                    className={`py-2.5 px-3 rounded-xl font-bold text-xs font-mono transition-all ${
                      isAccepted
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-800'
                    }`}
                  >
                    {isAccepted ? 'CASE ACCEPTED ✓' : 'ACCEPT CASE'}
                  </button>

                  <button
                    onClick={() => handleAccept(hosp.id)}
                    className="py-2.5 px-3 rounded-xl font-bold text-xs font-mono bg-blue-600 hover:bg-blue-500 text-white shadow-md"
                  >
                    PREPARE TEAM
                  </button>

                  <button
                    onClick={() => {
                      if (criticalIncident) setSelectedIncidentId(criticalIncident.id);
                      setActiveTab('incident-detail');
                    }}
                    className="py-2.5 px-3 rounded-xl font-bold text-xs font-mono bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 flex items-center justify-center space-x-1"
                  >
                    <span>VIEW DETAILS</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

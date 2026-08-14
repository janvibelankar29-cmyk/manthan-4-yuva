import React from 'react';
import { useAppState } from '../context/StateContext';
import { LeafletMap } from '../components/common/LeafletMap';
import { 
  ShieldAlert, 
  Activity, 
  Truck, 
  Building2, 
  Clock, 
  Zap, 
  ArrowUpRight, 
  Radio, 
  CheckCircle2, 
  AlertTriangle,
  Play,
  Navigation
} from 'lucide-react';

interface CommandCenterProps {
  onOpenSimulator: () => void;
}

export const CommandCenter: React.FC<CommandCenterProps> = ({ onOpenSimulator }) => {
  const { 
    incidents, 
    ambulances, 
    hospitals, 
    logs, 
    activeIncident, 
    setSelectedIncidentId, 
    setActiveTab,
    systemHealth,
    runFullDemoScript,
    isDemoRunning
  } = useAppState();

  const activeIncidents = incidents.filter(i => i.status !== 'RESOLVED' && i.status !== 'CANCELLED');
  const criticalCount = activeIncidents.filter(i => i.severity === 'CRITICAL').length;
  const activeAmbulancesCount = ambulances.filter(a => a.status !== 'AVAILABLE').length;
  const alertedHospitalsCount = hospitals.filter(h => h.status !== 'READY').length;

  return (
    <div className="space-y-4 h-full flex flex-col">
      {/* Top Operations Subheader & KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {/* Active Incidents */}
        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl flex items-center space-x-3 shadow-md">
          <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400">
            <ShieldAlert className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">ACTIVE INCIDENTS</div>
            <div className="text-xl font-black text-white font-mono">{activeIncidents.length}</div>
          </div>
        </div>

        {/* Critical Severity */}
        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl flex items-center space-x-3 shadow-md">
          <div className="p-2.5 rounded-lg bg-orange-500/10 border border-orange-500/30 text-orange-400">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">CRITICAL SEVERITY</div>
            <div className="text-xl font-black text-red-500 font-mono">{criticalCount}</div>
          </div>
        </div>

        {/* Ambulances Active */}
        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl flex items-center space-x-3 shadow-md">
          <div className="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">EMS EN-ROUTE</div>
            <div className="text-xl font-black text-blue-400 font-mono">{activeAmbulancesCount} / {ambulances.length}</div>
          </div>
        </div>

        {/* Hospitals Alerted */}
        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl flex items-center space-x-3 shadow-md">
          <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">HOSPITALS ALERTED</div>
            <div className="text-xl font-black text-emerald-400 font-mono">{alertedHospitalsCount} / {hospitals.length}</div>
          </div>
        </div>

        {/* Response Time */}
        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl flex items-center space-x-3 shadow-md col-span-2 sm:col-span-1">
          <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-400">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">AVG RESPONSE TIME</div>
            <div className="text-xl font-black text-purple-300 font-mono">4.2 min</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Left Map + Right Incident Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1 min-h-[460px]">
        {/* Main Map Box */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-2 flex flex-col relative shadow-xl">
          <div className="flex items-center justify-between px-3 py-2 border-b border-slate-800/80 mb-2">
            <div className="flex items-center space-x-2">
              <Radio className="w-4 h-4 text-red-500 animate-pulse" />
              <span className="text-xs font-bold text-white font-mono uppercase tracking-wider">
                NAGPUR HIGHWAY INTELLIGENT DISPATCH MAP
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <button 
                onClick={onOpenSimulator}
                className="px-2.5 py-1 rounded bg-red-600/20 text-red-400 border border-red-500/30 text-[10px] font-mono font-bold hover:bg-red-600/30 transition-colors"
              >
                + SIMULATE CRASH
              </button>
            </div>
          </div>

          <div className="flex-1 min-h-[380px]">
            <LeafletMap onSelectIncidentId={(id) => setSelectedIncidentId(id)} />
          </div>
        </div>

        {/* Right Sidebar: Live Incidents */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4 text-red-400" /> LIVE INCIDENTS ({incidents.length})
            </h2>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              REAL-TIME STREAM
            </span>
          </div>

          {/* Incident Cards Container */}
          <div className="space-y-3 overflow-y-auto max-h-[420px] pr-1">
            {incidents.map((inc) => {
              const isSelected = activeIncident?.id === inc.id;
              const isCritical = inc.severity === 'CRITICAL';
              const isSevere = inc.severity === 'SEVERE';

              return (
                <div
                  key={inc.id}
                  onClick={() => setSelectedIncidentId(inc.id)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
                    isSelected
                      ? 'bg-slate-950 border-red-500 shadow-md shadow-red-950/30'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {/* Left severity indicator bar */}
                  <div className={`absolute top-0 left-0 bottom-0 w-1.5 ${
                    isCritical ? 'bg-red-500' : isSevere ? 'bg-orange-500' : 'bg-emerald-500'
                  }`} />

                  <div className="pl-2 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
                        {inc.id}
                        {inc.greenCorridorActive && (
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
                            GREEN CORRIDOR
                          </span>
                        )}
                      </span>

                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                        isCritical 
                          ? 'bg-red-500/20 text-red-400 border-red-500/40 animate-pulse' 
                          : isSevere 
                          ? 'bg-orange-500/20 text-orange-400 border-orange-500/40' 
                          : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                      }`}>
                        {inc.severity}
                      </span>
                    </div>

                    <div className="text-xs font-semibold text-slate-200 truncate">
                      {inc.locationName}
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-400 bg-slate-900 p-2 rounded-lg border border-slate-800/80">
                      <div>Impact: <span className="text-red-400 font-bold">{inc.impactForce}g</span></div>
                      <div>Speed: <span className="text-blue-400 font-bold">{inc.speed} km/h</span></div>
                      <div>Occupants: <span className="text-slate-200 font-bold">{inc.occupants}</span></div>
                      <div>CSI Index: <span className="text-amber-400 font-bold">{inc.csiScore}/100</span></div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] font-mono text-slate-400">
                        Status: <span className="text-slate-200 font-bold">{inc.status}</span>
                      </span>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedIncidentId(inc.id);
                          setActiveTab('incident-detail');
                        }}
                        className="text-[10px] font-bold text-red-400 hover:text-red-300 flex items-center space-x-1"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Stream: Live System Event Log Ticker */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 space-y-2 shadow-lg">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
          <div className="flex items-center space-x-2 text-xs font-mono font-bold text-slate-300">
            <Radio className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
            <span>LIVE SYSTEM EVENT LOG STREAM</span>
          </div>
          <span className="text-[10px] font-mono text-slate-400">AUTO-SCROLL ENABLED</span>
        </div>

        <div className="flex space-x-3 overflow-x-auto py-1 font-mono text-xs scrollbar-none">
          {logs.slice(0, 7).map((log) => (
            <div 
              key={log.id} 
              className="shrink-0 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 flex items-center space-x-2 text-slate-300"
            >
              <span className="text-slate-400 font-bold text-[10px]">{log.timestamp}</span>
              <span className={`w-1.5 h-1.5 rounded-full ${
                log.level === 'critical' ? 'bg-red-500' : log.level === 'warning' ? 'bg-amber-500' : log.level === 'success' ? 'bg-emerald-500' : 'bg-blue-500'
              }`} />
              <span className="text-slate-200 truncate max-w-xs">{log.message}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

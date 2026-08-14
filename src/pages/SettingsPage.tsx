import React from 'react';
import { useAppState } from '../context/StateContext';
import { Settings, Wifi, WifiOff, RefreshCw, Layers, ShieldAlert, CheckCircle2, Sliders } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { 
    systemHealth, 
    toggleNetworkFailure, 
    presentationMode, 
    setPresentationMode, 
    resetDemoData 
  } = useAppState();

  const isOffline = systemHealth.cloud === 'OFFLINE';

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Settings className="w-6 h-6 text-slate-400" />
            SYSTEM CONFIGURATION & FAIL-SAFE CONTROLS
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Configure network redundancy, audio alerts, and presentation parameters
          </p>
        </div>
      </div>

      {/* Network Failover Simulation Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-xs font-mono font-bold text-slate-200 uppercase flex items-center gap-2">
            {isOffline ? <WifiOff className="w-4 h-4 text-red-500 animate-bounce" /> : <Wifi className="w-4 h-4 text-emerald-400" />}
            NETWORK FAIL-SAFE & CELLULAR SMS FALLBACK ENGINE
          </h2>
          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
            isOffline ? 'bg-red-500/20 text-red-400 border-red-500/40 animate-pulse' : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
          }`}>
            {isOffline ? 'FAILOVER SMS FALLBACK ACTIVE' : 'CLOUD ONLINE'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <div className="text-[10px] text-slate-400">CLOUD SERVER</div>
            <div className={`text-base font-bold ${isOffline ? 'text-red-400' : 'text-emerald-400'}`}>
              {systemHealth.cloud}
            </div>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <div className="text-[10px] text-slate-400">GPS SATELLITE</div>
            <div className="text-base font-bold text-emerald-400">{systemHealth.gps}</div>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <div className="text-[10px] text-slate-400">CELLULAR LTE</div>
            <div className={`text-base font-bold ${isOffline ? 'text-amber-400' : 'text-emerald-400'}`}>
              {isOffline ? 'OFFLINE (SMS QUEUE)' : 'ONLINE'}
            </div>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <div className="text-[10px] text-slate-400">BACKUP BATTERY</div>
            <div className="text-base font-bold text-blue-400">92% (READY)</div>
          </div>
        </div>

        {/* Trigger Button */}
        <div className="pt-2">
          <button
            onClick={() => toggleNetworkFailure(!isOffline)}
            className={`w-full py-3 rounded-xl font-bold text-xs font-mono transition-all border shadow-lg ${
              isOffline
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400/40 shadow-emerald-950/40'
                : 'bg-red-600 hover:bg-red-500 text-white border-red-500/40 shadow-red-950/40'
            }`}
          >
            {isOffline ? 'RESTORE NETWORK CONNECTIVITY' : 'SIMULATE NETWORK FAILURE'}
          </button>
        </div>
      </div>

      {/* Presentation Mode & Demo Control */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Presentation Mode Toggle */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
          <h2 className="text-xs font-mono font-bold text-slate-200 uppercase flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-400" /> HACKATHON PRESENTATION MODE
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Hides secondary administrative tabs to let hackathon judges view the 6-step core workflow directly.
          </p>

          <button
            onClick={() => setPresentationMode(!presentationMode)}
            className={`w-full py-3 rounded-xl font-bold text-xs font-mono transition-all border ${
              presentationMode 
                ? 'bg-blue-600 text-white border-blue-400' 
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            {presentationMode ? 'PRESENTATION MODE ACTIVE ✓' : 'ENABLE PRESENTATION MODE'}
          </button>
        </div>

        {/* Reset Demo Data */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
          <h2 className="text-xs font-mono font-bold text-slate-200 uppercase flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-amber-400" /> RESET DEMO DATASET
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Restores all incident telemetry, ambulances, and hospital statuses back to default seed state.
          </p>

          <button
            onClick={resetDemoData}
            className="w-full py-3 rounded-xl font-bold text-xs font-mono bg-slate-950 hover:bg-slate-800 text-amber-400 border border-amber-500/30 transition-all"
          >
            RESET ALL DEMO DATA
          </button>
        </div>
      </div>
    </div>
  );
};

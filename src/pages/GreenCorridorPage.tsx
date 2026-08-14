import React from 'react';
import { useAppState } from '../context/StateContext';
import { LeafletMap } from '../components/common/LeafletMap';
import { Navigation, Radio, CheckCircle2, Clock, Zap, ArrowRight, ShieldCheck } from 'lucide-react';

export const GreenCorridorPage: React.FC = () => {
  const { signals, incidents, activeIncident, toggleGreenCorridor } = useAppState();

  const isCorridorActive = activeIncident?.greenCorridorActive || signals.some(s => s.status === 'GREEN_PRIORITY');

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-xs font-mono font-bold border border-emerald-500/30">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>V2I INTELLIGENT TRAFFIC CONTROL • NAGPUR CORRIDOR</span>
          </div>
          <h1 className="text-2xl font-black text-white">INTELLIGENT GREEN CORRIDOR</h1>
          <p className="text-xs text-slate-400 font-mono">
            Automated traffic signal preemption for emergency ambulances along Wardha Road / NH-44
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => toggleGreenCorridor(activeIncident?.id || 'RK-2026-001', !isCorridorActive)}
            className={`px-6 py-3 rounded-xl font-black text-xs font-mono transition-all shadow-lg ${
              isCorridorActive
                ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20'
                : 'bg-red-600 hover:bg-red-500 text-white shadow-red-950/30'
            }`}
          >
            {isCorridorActive ? 'DEACTIVATE GREEN CORRIDOR' : 'ACTIVATE GREEN CORRIDOR'}
          </button>
        </div>
      </div>

      {/* Metrics Header Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1 shadow-md">
          <div className="text-[10px] font-mono text-slate-400">CORRIDOR STATUS</div>
          <div className={`text-base font-black font-mono ${isCorridorActive ? 'text-emerald-400' : 'text-slate-400'}`}>
            {isCorridorActive ? 'GREEN CORRIDOR ACTIVE' : 'NORMAL CYCLE'}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1 shadow-md">
          <div className="text-[10px] font-mono text-slate-400">SIGNALS OPTIMIZED</div>
          <div className="text-xl font-black font-mono text-emerald-400">
            {isCorridorActive ? '7 / 7 Signals' : '0 / 7 Signals'}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1 shadow-md">
          <div className="text-[10px] font-mono text-slate-400">DELAY REDUCTION</div>
          <div className="text-xl font-black font-mono text-blue-400">
            {isCorridorActive ? '42%' : '0%'}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1 shadow-md">
          <div className="text-[10px] font-mono text-slate-400">ESTIMATED TIME SAVED</div>
          <div className="text-xl font-black font-mono text-amber-400">
            {isCorridorActive ? '3 min 18 sec' : '0 min'}
          </div>
        </div>
      </div>

      {/* Corridor Map + Signal Sequence Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Map */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col space-y-3 shadow-xl">
          <div className="flex items-center justify-between text-xs font-mono border-b border-slate-800 pb-2">
            <span className="text-slate-300 font-bold flex items-center gap-2">
              <Navigation className="w-4 h-4 text-emerald-400" /> ROUTE PREEMPTION MAP OVERLAY
            </span>
            <span className="text-[10px] text-slate-400">NH-44 TO AIIMS NAGPUR</span>
          </div>

          <div className="h-[420px]">
            <LeafletMap />
          </div>
        </div>

        {/* Right Signals Grid */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-xs font-mono font-bold text-slate-200 uppercase">
              TRAFFIC SIGNALS ALONG ROUTE
            </h2>
            <span className="text-[10px] font-mono text-emerald-400">V2I NODE 07</span>
          </div>

          <div className="space-y-2.5 max-h-[400px] overflow-y-auto pr-1">
            {signals.map((sig) => {
              const isGreen = sig.status === 'GREEN_PRIORITY' || isCorridorActive;

              return (
                <div
                  key={sig.id}
                  className={`p-3 rounded-xl border transition-all flex items-center justify-between text-xs font-mono ${
                    isGreen
                      ? 'bg-emerald-950/20 border-emerald-500/50 shadow-md shadow-emerald-950/30'
                      : 'bg-slate-950 border-slate-800'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    {/* Signal visual bulb */}
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      isGreen 
                        ? 'bg-emerald-500 border-white glow-green animate-pulse' 
                        : 'bg-red-500/70 border-slate-700'
                    }`} />

                    <div>
                      <div className="font-bold text-slate-200">{sig.name}</div>
                      <div className="text-[10px] text-slate-400">{sig.location}</div>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                    isGreen 
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' 
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}>
                    {isGreen ? 'GREEN PRIORITY' : 'NORMAL'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Visual Corridor Flow Diagram */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
        <h3 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
          CORRIDOR SIGNAL PREEMPTION FLOW
        </h3>

        <div className="flex items-center justify-between overflow-x-auto py-4 px-2 space-x-2 text-xs font-mono text-center">
          <div className="p-3 rounded-xl bg-blue-600/20 border border-blue-500/40 text-blue-300 font-bold shrink-0">
            AMBULANCE EN-ROUTE
          </div>
          <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
          
          {[1, 2, 3, 4, 5, 6, 7].map((num) => (
            <React.Fragment key={num}>
              <div className={`p-2.5 rounded-xl border text-[11px] font-bold shrink-0 ${
                isCorridorActive ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}>
                Sig 0{num} → GREEN
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
            </React.Fragment>
          ))}

          <div className="p-3 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 font-bold shrink-0">
            HOSPITAL TRAUMA BAY
          </div>
        </div>

        <p className="text-[11px] text-slate-400 font-mono text-center pt-2">
          Note: Prototype demonstration simulating V2I DSRC / C-V2X signal controller preemption API.
        </p>
      </div>
    </div>
  );
};

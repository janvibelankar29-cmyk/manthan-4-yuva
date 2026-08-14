import React from 'react';
import { useAppState } from '../../context/StateContext';
import { Sparkles, Play, CheckCircle2, Activity, ArrowRight, X } from 'lucide-react';

export const DemoScriptRunner: React.FC = () => {
  const { isDemoRunning, demoStep, runFullDemoScript } = useAppState();

  if (!isDemoRunning) {
    return (
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={runFullDemoScript}
          className="flex items-center space-x-2.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-5 py-3 rounded-2xl shadow-2xl shadow-blue-600/40 border border-blue-400/40 font-bold text-xs font-mono transition-all transform hover:scale-105 group"
        >
          <Sparkles className="w-4 h-4 text-yellow-300 animate-spin" />
          <span>⚡ RUN 60s HACKATHON DEMO</span>
        </button>
      </div>
    );
  }

  const steps = [
    { num: 1, label: "Trigger Crash Telemetry" },
    { num: 2, label: "Calculate AI CSI Score" },
    { num: 3, label: "15s Verification & Escalate" },
    { num: 4, label: "Dispatch EMS Ambulance" },
    { num: 5, label: "Activate Green Corridor" },
    { num: 6, label: "Hospital Trauma Pre-Alert" },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40 w-full max-w-sm bg-slate-900 border-2 border-blue-500 rounded-2xl p-5 shadow-2xl shadow-blue-950/60 animate-in slide-in-from-bottom duration-300">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
        <div className="flex items-center space-x-2 text-xs font-mono font-bold text-blue-400">
          <Sparkles className="w-4 h-4 text-yellow-300 animate-bounce" />
          <span>HACKATHON 1-CLICK AUTOMATED DEMO</span>
        </div>
        <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
          RUNNING
        </span>
      </div>

      <div className="space-y-2">
        {steps.map((s) => {
          const isDone = demoStep > s.num;
          const isCurrent = demoStep === s.num;

          return (
            <div
              key={s.num}
              className={`p-2.5 rounded-xl border text-xs font-mono flex items-center justify-between transition-all ${
                isCurrent 
                  ? 'bg-blue-600/20 border-blue-500 text-white font-bold animate-pulse' 
                  : isDone 
                  ? 'bg-slate-950 border-emerald-500/40 text-emerald-400' 
                  : 'bg-slate-950/60 border-slate-800 text-slate-500'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <span className="w-5 h-5 rounded-full bg-slate-900 flex items-center justify-center text-[10px] font-bold">
                  {s.num}
                </span>
                <span>{s.label}</span>
              </div>

              {isDone ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : isCurrent ? (
                <Activity className="w-4 h-4 text-blue-400 animate-spin shrink-0" />
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

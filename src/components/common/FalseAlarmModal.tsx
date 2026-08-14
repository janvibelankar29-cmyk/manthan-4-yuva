import React from 'react';
import { useAppState } from '../../context/StateContext';
import { ShieldAlert, AlertTriangle, CheckCircle2, ShieldOff } from 'lucide-react';

export const FalseAlarmModal: React.FC = () => {
  const { verifyingIncident, verifyingCountdown, cancelFalseAlarm, escalateToEmergency } = useAppState();

  if (!verifyingIncident) return null;

  const percent = Math.max(0, Math.min(100, (verifyingCountdown / 15) * 100));

  return (
    <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-slate-900 border-2 border-red-500/80 rounded-2xl p-6 shadow-2xl shadow-red-950/60 relative overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Top Glow bar */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-red-600 via-orange-500 to-red-600 animate-pulse" />

        <div className="text-center space-y-4">
          <div className="inline-flex p-3 rounded-full bg-red-500/10 border border-red-500/30 text-red-500 animate-bounce">
            <ShieldAlert className="w-12 h-12" />
          </div>

          <div>
            <span className="px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-mono font-bold uppercase tracking-widest border border-red-500/40">
              VEHICLE SOS ALERT TRIGGERED
            </span>
            <h2 className="text-2xl font-black text-white mt-2">ACCIDENT DETECTED</h2>
            <p className="text-slate-300 text-sm font-medium mt-1">
              Impact of <span className="text-red-400 font-bold font-mono">{verifyingIncident.impactForce}g</span> detected at{' '}
              <span className="text-white font-semibold">{verifyingIncident.locationName}</span>
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-lg font-bold text-yellow-400 mb-1">ARE YOU SAFE?</h3>
            <p className="text-xs text-slate-400">
              If this is a false alarm or minor bump, cancel the emergency dispatch before the window expires.
            </p>

            {/* Countdown Display */}
            <div className="my-4 flex flex-col items-center justify-center">
              <div className="text-5xl font-black font-mono text-red-500 tracking-wider animate-pulse">
                00:{verifyingCountdown < 10 ? `0${verifyingCountdown}` : verifyingCountdown}
              </div>
              <span className="text-[10px] text-slate-400 uppercase font-mono mt-1">
                Auto-escalation in {verifyingCountdown} seconds
              </span>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden border border-slate-800">
              <div 
                className="bg-gradient-to-r from-red-500 to-orange-500 h-full transition-all duration-1000 ease-linear"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => cancelFalseAlarm(verifyingIncident.id)}
              className="flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 px-4 rounded-xl font-bold text-sm shadow-lg shadow-emerald-900/30 transition-all border border-emerald-400/40"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>I'M SAFE / CANCEL ALERT</span>
            </button>

            <button
              onClick={() => escalateToEmergency(verifyingIncident.id)}
              className="flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-500 text-white py-3.5 px-4 rounded-xl font-bold text-sm shadow-lg shadow-red-900/40 transition-all border border-red-400/40 animate-pulse"
            >
              <AlertTriangle className="w-5 h-5" />
              <span>CONFIRM EMERGENCY NOW</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { useAppState } from '../../context/StateContext';
import { 
  ShieldAlert, 
  Activity, 
  Wifi, 
  WifiOff, 
  Play, 
  UserCheck, 
  Clock, 
  Radio, 
  SlidersHorizontal, 
  Layers,
  Sparkles
} from 'lucide-react';
import { Role } from '../../types';

interface NavbarProps {
  onOpenSimulator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSimulator }) => {
  const { 
    activeRole, 
    setActiveRole, 
    systemHealth, 
    incidents, 
    runFullDemoScript, 
    isDemoRunning,
    presentationMode,
    setPresentationMode,
    verifyingIncident
  } = useAppState();

  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-GB', { hour12: false }) + ' IST');
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const roles: Role[] = ['Traffic Authority', 'EMS', 'Police', 'Hospital', 'Vehicle Owner', 'Admin'];

  const criticalCount = incidents.filter(i => i.severity === 'CRITICAL' && i.status !== 'RESOLVED' && i.status !== 'CANCELLED').length;

  return (
    <header className="h-16 bg-slate-900/90 border-b border-slate-800 px-4 flex items-center justify-between sticky top-0 z-40 backdrop-blur-md">
      {/* Left Branding */}
      <div className="flex items-center space-x-3">
        <div className="relative">
          <div className="w-10 h-10 rounded-lg bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-500 shadow-lg shadow-red-500/10">
            <ShieldAlert className="w-6 h-6 animate-pulse" />
          </div>
          {criticalCount > 0 && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
          )}
        </div>

        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-lg font-black tracking-wider text-white flex items-center gap-1.5">
              NirmaanX <span className="text-xs font-mono font-normal px-2 py-0.5 rounded bg-red-950/80 border border-red-800/60 text-red-400">COMMAND CENTER</span>
            </h1>
            <span className="hidden md:inline-flex text-[10px] uppercase tracking-widest font-semibold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
              Vikasit Bharat@2047
            </span>
          </div>
          <p className="text-[11px] text-slate-400 font-mono hidden sm:block">
            Real-time Accident Knowledge, Safety & Highway Assistance | <span className="text-slate-300 font-semibold">NirmaanX ITS</span>
          </p>
        </div>
      </div>

      {/* Center Telemetry Status */}
      <div className="hidden lg:flex items-center space-x-6 text-xs font-mono">
        <div className="flex items-center space-x-2 bg-slate-950 px-3 py-1.5 rounded-md border border-slate-800">
          <Clock className="w-3.5 h-3.5 text-blue-400" />
          <span className="text-slate-200 font-semibold">{currentTime || '20:18:00 IST'}</span>
        </div>

        <div className="flex items-center space-x-2 bg-slate-950 px-3 py-1.5 rounded-md border border-slate-800">
          <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="text-slate-400">SYSTEM:</span>
          <span className="text-emerald-400 font-semibold">LIVE • NAGPUR REGION</span>
        </div>

        <div className="flex items-center space-x-2 bg-slate-950 px-3 py-1.5 rounded-md border border-slate-800">
          {systemHealth.cloud === 'ONLINE' ? (
            <Wifi className="w-3.5 h-3.5 text-emerald-400" />
          ) : (
            <WifiOff className="w-3.5 h-3.5 text-red-400 animate-bounce" />
          )}
          <span className="text-slate-400">CLOUD:</span>
          <span className={systemHealth.cloud === 'ONLINE' ? 'text-emerald-400 font-semibold' : 'text-red-400 font-semibold'}>
            {systemHealth.cloud} {systemHealth.offlineSmsFallback && '(SMS FALLBACK)'}
          </span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        {/* Role Selector Dropdown */}
        <div className="flex items-center bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1">
          <UserCheck className="w-3.5 h-3.5 text-slate-400 mr-2" />
          <select 
            value={activeRole} 
            onChange={(e) => setActiveRole(e.target.value as Role)}
            className="bg-transparent text-xs text-slate-200 focus:outline-none cursor-pointer font-medium"
            aria-label="Select User Role"
          >
            {roles.map(r => (
              <option key={r} value={r} className="bg-slate-900 text-slate-200">{r}</option>
            ))}
          </select>
        </div>

        {/* 1-Click Demo Button */}
        <button
          onClick={runFullDemoScript}
          disabled={isDemoRunning}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 shadow-md ${
            isDemoRunning 
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 animate-pulse' 
              : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-600/20'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
          <span className="hidden sm:inline">⚡ 1-Click Demo</span>
        </button>

        {/* Simulate Accident Button */}
        <button
          onClick={onOpenSimulator}
          className="flex items-center space-x-1.5 bg-red-600/90 hover:bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow-lg shadow-red-600/20 transition-all border border-red-500/40"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Simulate Accident</span>
        </button>
      </div>
    </header>
  );
};

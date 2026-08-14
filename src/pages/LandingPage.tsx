import React from 'react';
import { useAppState } from '../context/StateContext';
import { 
  ShieldAlert, 
  Play, 
  Cpu, 
  Activity, 
  Truck, 
  Navigation, 
  Building2, 
  CheckCircle2, 
  ArrowRight, 
  Zap, 
  Award, 
  Radio, 
  Layers,
  Sparkles
} from 'lucide-react';

interface LandingPageProps {
  onOpenSimulator: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onOpenSimulator }) => {
  const { setActiveTab, runFullDemoScript } = useAppState();

  const features = [
    { title: "Automatic Accident Detection", desc: "Vehicle OBD-II and MEMS accelerometer trigger instant impact collision alerts.", icon: Cpu },
    { title: "Precise GPS Telemetry", desc: "Real-time satellite coordinates pinpoint exact highway crash location.", icon: Radio },
    { title: "AI-based Crash Severity Index", desc: "Kinetic algorithms classify incidents (MINOR, SEVERE, CRITICAL) in milliseconds.", icon: Activity },
    { title: "15-second SOS Verification", desc: "Driver safety countdown prevents false alarm dispatch clutter.", icon: ShieldAlert },
    { title: "Multi-Broadcast Emergency Dispatch", desc: "Parallel automated alerts sent to Police, EMS, Traffic Control & Hospitals.", icon: Zap },
    { title: "Smart Ambulance Routing", desc: "Nearest ALS/BLS unit auto-assignment with real-time GPS telemetry.", icon: Truck },
    { title: "Dynamic V2I Green Corridor", desc: "Traffic signals prioritize ambulance routes automatically via V2I integration.", icon: Navigation },
    { title: "Hospital Trauma Pre-Alert", desc: "Emergency bays receive pre-arrival occupant count and trauma severity levels.", icon: Building2 },
  ];

  return (
    <div className="space-y-16 py-6 max-w-7xl mx-auto px-4">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 p-8 sm:p-12 shadow-2xl">
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            <span>PROJECT THEME: VIKASIT BHARAT @ 2047 • SAFE INFRASTRUCTURE</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-none">
            NirmaanX <br />
            <span className="bg-gradient-to-r from-red-500 via-orange-400 to-amber-400 bg-clip-text text-transparent">
              "Detect. Respond. Save Lives."
            </span>
          </h1>

          <p className="text-lg text-slate-300 font-normal leading-relaxed">
            AI + IoT powered emergency response for safer roads. From impact detection to ambulance dispatch and intelligent traffic priority — NirmaanX connects the entire emergency response chain in seconds.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => setActiveTab('command')}
              className="flex items-center space-x-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-6 py-3.5 rounded-xl font-bold text-sm shadow-xl shadow-red-950/40 border border-red-500/40 transition-all transform hover:-translate-y-0.5"
            >
              <span>LAUNCH COMMAND CENTER</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenSimulator}
              className="flex items-center space-x-2 bg-slate-950 hover:bg-slate-800 text-slate-200 px-6 py-3.5 rounded-xl font-bold text-sm border border-slate-700 transition-all"
            >
              <Play className="w-4 h-4 fill-current text-red-500" />
              <span>SIMULATE ACCIDENT</span>
            </button>

            <button
              onClick={runFullDemoScript}
              className="flex items-center space-x-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 px-5 py-3.5 rounded-xl font-bold text-sm border border-blue-500/30 transition-all"
            >
              <Zap className="w-4 h-4 text-yellow-300" />
              <span>⚡ 1-Click Demo Script</span>
            </button>
          </div>
        </div>
      </section>

      {/* Visual Workflow Pipeline Banner */}
      <section className="space-y-4">
        <h2 className="text-center text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold">
          THE END-TO-END EMERGENCY RESPONSE PIPELINE
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-7 gap-3 text-center">
          {[
            { step: "01", label: "Vehicle Impact", desc: "IoT Sensors", color: "border-red-500/40 bg-red-950/20 text-red-400" },
            { step: "02", label: "Accident Detection", desc: "MEMS & OBD-II", color: "border-orange-500/40 bg-orange-950/20 text-orange-400" },
            { step: "03", label: "AI Severity Model", desc: "CSI Score 0-100", color: "border-amber-500/40 bg-amber-950/20 text-amber-400" },
            { step: "04", label: "15s Verification", desc: "SOS False-Alarm", color: "border-yellow-500/40 bg-yellow-950/20 text-yellow-400" },
            { step: "05", label: "Multi Dispatch", desc: "EMS & Police", color: "border-blue-500/40 bg-blue-950/20 text-blue-400" },
            { step: "06", label: "Green Corridor", desc: "V2I Traffic Priority", color: "border-emerald-500/40 bg-emerald-950/20 text-emerald-400" },
            { step: "07", label: "Hospital Prep", desc: "Trauma Team Ready", color: "border-cyan-500/40 bg-cyan-950/20 text-cyan-400" }
          ].map((item, idx) => (
            <div key={idx} className={`p-4 rounded-xl border ${item.color} relative group hover:scale-105 transition-transform`}>
              <div className="text-[10px] font-mono font-bold opacity-60">STEP {item.step}</div>
              <div className="text-xs font-black mt-1 leading-tight">{item.label}</div>
              <div className="text-[10px] font-mono text-slate-400 mt-1">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why NirmaanX Grid */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Why NirmaanX?</h2>
          <p className="text-sm text-slate-400">
            Road accidents can become fatal because emergency services are notified late, crash locations are difficult to identify, responders don't know crash severity beforehand, and ambulances lose time in traffic.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 hover:border-slate-700 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-red-400">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-100">{f.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Vikasit Bharat Alignment Card */}
      <section className="p-8 rounded-3xl bg-slate-950 border border-amber-500/30 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono font-bold">
              <Award className="w-4 h-4 text-amber-400" />
              <span>NATIONAL VISION ALIGNMENT • VIKASIT BHARAT @ 2047</span>
            </div>
            <h3 className="text-xl font-black text-white">
              Transforming Indian Highway Emergency Infrastructure
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Every second matters after a crash. NirmaanX transforms an accident from an isolated event into a coordinated emergency response — bridging vehicle IoT sensors, smart traffic signals, EMS dispatchers, and hospital emergency trauma teams into a unified zero-delay ecosystem.
            </p>
          </div>

          <div className="shrink-0">
            <button
              onClick={() => setActiveTab('command')}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-6 py-3 rounded-xl font-extrabold text-xs shadow-lg shadow-amber-500/20 transition-all"
            >
              EXPLORE NAGPUR LIVE NODE
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

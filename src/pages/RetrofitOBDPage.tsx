import React from 'react';
import { Layers, Cpu, Radio, ShieldCheck, CheckCircle2, Zap, ArrowRight, Car } from 'lucide-react';

export const RetrofitOBDPage: React.FC = () => {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-xl space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono font-semibold">
          <Layers className="w-3.5 h-3.5" />
          <span>HARDWARE ACCESSIBILITY & MASS ADOPTION PROTOCOL</span>
        </div>
        <h1 className="text-3xl font-black text-white">
          NirmaanX OBD-II & IoT RETROFIT ARCHITECTURE
        </h1>
        <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
          Designed for instant deployment across 100% of Indian road vehicles — from 15-year-old legacy petrol/diesel cars to modern electric vehicles (EVs). No expensive factory modification required.
        </p>
      </div>

      {/* Visual Flow Diagram */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-xl">
        <h2 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-widest text-center">
          HARDWARE TELEMETRY SIGNAL PIPELINE
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-center items-center font-mono">
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <Car className="w-8 h-8 text-slate-400 mx-auto" />
            <div className="text-xs font-bold text-white">01. VEHICLE</div>
            <div className="text-[10px] text-slate-400">Legacy / EV Passenger Vehicle</div>
          </div>

          <div className="hidden md:flex justify-center">
            <ArrowRight className="w-6 h-6 text-slate-600" />
          </div>

          <div className="p-5 rounded-2xl bg-slate-950 border border-blue-500/40 space-y-2 shadow-lg shadow-blue-950/20">
            <Cpu className="w-8 h-8 text-blue-400 mx-auto" />
            <div className="text-xs font-bold text-blue-300">02. OBD-II DONGLE</div>
            <div className="text-[10px] text-slate-400">MEMS Gyro + LTE eSIM</div>
          </div>

          <div className="hidden md:flex justify-center">
            <ArrowRight className="w-6 h-6 text-slate-600" />
          </div>

          <div className="p-5 rounded-2xl bg-slate-950 border border-red-500/40 space-y-2 shadow-lg shadow-red-950/20">
            <Radio className="w-8 h-8 text-red-500 mx-auto" />
            <div className="text-xs font-bold text-red-400">03. COMMAND CENTER</div>
            <div className="text-[10px] text-slate-400">NirmaanX Emergency Pipeline</div>
          </div>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Plug & Play Installation", desc: "Plugs directly into the standard 16-pin OBD-II port below any dashboard in under 10 seconds." },
          { title: "Ultra-Low Cost Deployment", desc: "Built with affordable MEMS accelerometers & ESP32 / SIM7600 module, target cost under ₹1,499." },
          { title: "Legacy & EV Compatible", desc: "Supports CAN-Bus J1939, ISO 15765-4, K-Line, as well as EV battery BMS CAN protocols." },
          { title: "Dual Satellite GPS & Cellular LTE", desc: "Continuous sub-meter GPS positioning coupled with high-speed 4G telemetry pings." },
          { title: "Satellite / Cellular SMS Failback", desc: "Guarantees packet transmission even in dead-zone mountain passes via SMS relay fallback." },
          { title: "Zero Vehicle Battery Drain", desc: "Ultra-low power sleep states draw < 2mA when vehicle ignition is off." }
        ].map((item, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2 shadow-lg">
            <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs font-mono">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{item.title}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

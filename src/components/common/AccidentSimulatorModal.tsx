import React, { useState } from 'react';
import { useAppState } from '../../context/StateContext';
import { calculateCrashSeverity } from '../../utils/crashSeverity';
import { Play, X, Zap, Gauge, Compass, Users, MapPin, AlertCircle, ShieldAlert } from 'lucide-react';

interface SimulatorProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccidentSimulatorModal: React.FC<SimulatorProps> = ({ isOpen, onClose }) => {
  const { triggerAccidentSimulation } = useAppState();

  const [impactForce, setImpactForce] = useState<number>(7.4);
  const [speed, setSpeed] = useState<number>(82);
  const [vehicleTilt, setVehicleTilt] = useState<number>(45);
  const [occupants, setOccupants] = useState<number>(2);
  const [locationIndex, setLocationIndex] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  if (!isOpen) return null;

  const locations = [
    { label: "NH-44 / Nagpur Bypass Interchange", desc: "High-speed highway corridor" },
    { label: "Wardha Road near Airport Square", desc: "Arterial urban highway" },
    { label: "Amravati Road Interchange near Wadi", desc: "Industrial freight route" },
    { label: "Kamptee Road NH-53 Junction", desc: "Heavy commercial hub" }
  ];

  // Real-time AI preview calculation
  const aiPreview = calculateCrashSeverity(impactForce, speed, vehicleTilt, occupants);

  const handleTrigger = async () => {
    setIsSubmitting(true);
    await triggerAccidentSimulation({
      impactForce,
      speed,
      vehicleTilt,
      occupants,
      locationIndex
    });
    setIsSubmitting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                ACCIDENT TELEMETRY SIMULATOR
                <span className="text-[10px] font-mono bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded border border-blue-500/30">
                  DEMO MODE
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Configure simulated IoT sensor inputs to evaluate AI Crash Severity & Emergency Pipeline.
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Location Selector */}
          <div>
            <label className="text-xs font-mono text-slate-300 font-semibold mb-2 block flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-red-400" /> SELECT ACCIDENT LOCATION (NAGPUR REGION)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {locations.map((loc, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setLocationIndex(idx)}
                  className={`p-3 text-left rounded-xl border text-xs transition-all ${
                    locationIndex === idx
                      ? 'bg-red-500/15 border-red-500 text-white font-semibold shadow-md shadow-red-950/20'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="font-bold text-slate-200">{loc.label}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5 font-mono">{loc.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Telemetry Sliders Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-950 p-4 rounded-xl border border-slate-800">
            {/* Impact Force Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-orange-400" /> IMPACT FORCE (g)
                </span>
                <span className="text-red-400 font-bold font-mono text-sm">{impactForce.toFixed(1)}g</span>
              </div>
              <input
                type="range"
                min="1.5"
                max="10.0"
                step="0.1"
                value={impactForce}
                onChange={(e) => setImpactForce(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-red-500"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>2.0g (Minor)</span>
                <span>6.0g (Severe)</span>
                <span>10.0g (Extreme)</span>
              </div>
            </div>

            {/* Vehicle Speed Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                  <Gauge className="w-3.5 h-3.5 text-blue-400" /> VEHICLE SPEED
                </span>
                <span className="text-blue-400 font-bold font-mono text-sm">{speed} km/h</span>
              </div>
              <input
                type="range"
                min="20"
                max="120"
                step="2"
                value={speed}
                onChange={(e) => setSpeed(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>20 km/h</span>
                <span>70 km/h</span>
                <span>120 km/h</span>
              </div>
            </div>

            {/* Vehicle Tilt Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-amber-400" /> TILT / ROLLOVER ANGLE
                </span>
                <span className="text-amber-400 font-bold font-mono text-sm">{vehicleTilt}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="90"
                step="5"
                value={vehicleTilt}
                onChange={(e) => setVehicleTilt(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>0° (Upright)</span>
                <span>45° (Incline)</span>
                <span>90° (Rollover)</span>
              </div>
            </div>

            {/* Occupants Selector */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-emerald-400" /> OCCUPANTS
                </span>
                <span className="text-emerald-400 font-bold font-mono text-sm">{occupants} Persons</span>
              </div>
              <div className="grid grid-cols-6 gap-1">
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setOccupants(num)}
                    className={`py-1.5 rounded text-xs font-mono font-bold transition-all ${
                      occupants === num
                        ? 'bg-emerald-500 text-white shadow-md'
                        : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* AI Live Estimate Box */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                PROTOTYPE AI CRASH SEVERITY MODEL
              </span>
              <div className="flex items-center space-x-3">
                <span className={`text-xl font-black font-mono ${
                  aiPreview.severity === 'CRITICAL' ? 'text-red-500' : aiPreview.severity === 'SEVERE' ? 'text-orange-500' : 'text-emerald-500'
                }`}>
                  CSI: {aiPreview.csiScore}/100 ({aiPreview.severity})
                </span>
              </div>
            </div>

            <div className="text-right text-[11px] font-mono text-slate-400 space-y-0.5">
              <div>Impact: <span className="text-slate-200">{aiPreview.factors.impact}</span></div>
              <div>Rollover: <span className="text-slate-200">{aiPreview.factors.rolloverRisk}</span></div>
            </div>
          </div>

          {/* Workflow Steps Preview */}
          <div className="grid grid-cols-4 gap-2 text-[10px] font-mono text-center">
            <div className="p-2 rounded bg-slate-950 border border-slate-800 text-slate-300">
              STEP 1<br/><span className="text-slate-400">IoT Telemetry</span>
            </div>
            <div className="p-2 rounded bg-slate-950 border border-slate-800 text-slate-300">
              STEP 2<br/><span className="text-slate-400">AI Severity</span>
            </div>
            <div className="p-2 rounded bg-slate-950 border border-slate-800 text-slate-300">
              STEP 3<br/><span className="text-slate-400">15s SOS Check</span>
            </div>
            <div className="p-2 rounded bg-slate-950 border border-slate-800 text-slate-300">
              STEP 4<br/><span className="text-slate-400">Multi Dispatch</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-slate-950 px-6 py-4 border-t border-slate-800 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white rounded-lg transition-colors"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleTrigger}
            disabled={isSubmitting}
            className="flex items-center space-x-2 bg-red-600 hover:bg-red-500 text-white px-6 py-2.5 rounded-xl font-bold text-xs shadow-lg shadow-red-950/40 transition-all border border-red-500/40"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>TRIGGER ACCIDENT WORKFLOW</span>
          </button>
        </div>
      </div>
    </div>
  );
};

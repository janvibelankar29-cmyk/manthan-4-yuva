import React, { useState, useEffect } from 'react';
import { useAppState } from '../context/StateContext';
import { Cpu, Wifi, BatteryCharging, Radio, RefreshCw, Zap, Activity } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const IoTMonitoringPage: React.FC = () => {
  const { vehicles } = useAppState();

  const [sensorData, setSensorData] = useState<any[]>([]);
  const [activeVehicle, setActiveVehicle] = useState(vehicles[0] || {
    vehicleId: "MH-31-EV-8842",
    ownerName: "Devendra Patil",
    model: "Tata Nexon EV Max",
    gpsStatus: "CONNECTED",
    lteStatus: "CONNECTED",
    accelerometer: "NORMAL",
    gyroscope: "NORMAL",
    impactSensor: "OK",
    batteryPercent: 92,
    lastPing: "Just now"
  });

  // Generate continuous telemetry chart data
  useEffect(() => {
    const initialPoints = Array.from({ length: 15 }, (_, i) => ({
      time: `${12 + i}:00`,
      gForce: (1.0 + Math.random() * 0.4).toFixed(1),
      speed: Math.floor(45 + Math.random() * 20)
    }));
    setSensorData(initialPoints);
  }, []);

  const handleTestSensor = () => {
    const now = new Date().toLocaleTimeString('en-GB', { minute: '2-digit', second: '2-digit' });
    const spikeG = (4.5 + Math.random() * 4.5).toFixed(1);
    const spikeSpeed = Math.floor(70 + Math.random() * 35);

    const newPoint = {
      time: now,
      gForce: spikeG,
      speed: spikeSpeed
    };

    setSensorData(prev => [...prev.slice(1), newPoint]);

    // Update active vehicle status temporarily
    setActiveVehicle(prev => ({
      ...prev,
      accelerometer: Number(spikeG) > 6 ? 'CRITICAL' : 'IMPACT_WARNING',
      impactSensor: 'TRIGGERED',
      lastPing: 'Just now'
    }));
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Cpu className="w-6 h-6 text-purple-400" />
            VEHICLE IoT TELEMETRY & DIAGNOSTICS
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Real-time OBD-II bus stream & MEMS accelerometer monitoring hub
          </p>
        </div>

        <button
          onClick={handleTestSensor}
          className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-lg shadow-purple-950/40 transition-all border border-purple-500/40"
        >
          <Zap className="w-4 h-4 text-yellow-300" />
          <span>TEST SENSOR TELEMETRY SPIKE</span>
        </button>
      </div>

      {/* Vehicle Status Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1 shadow-md">
          <div className="text-[10px] font-mono text-slate-400">GPS SATELLITE FIX</div>
          <div className="text-base font-black font-mono text-emerald-400 flex items-center gap-1.5">
            <Wifi className="w-4 h-4" /> {activeVehicle.gpsStatus}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1 shadow-md">
          <div className="text-[10px] font-mono text-slate-400">LTE CELLULAR CONNECTION</div>
          <div className="text-base font-black font-mono text-emerald-400 flex items-center gap-1.5">
            <Radio className="w-4 h-4" /> {activeVehicle.lteStatus}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1 shadow-md">
          <div className="text-[10px] font-mono text-slate-400">ACCELEROMETER SENSOR</div>
          <div className={`text-base font-black font-mono ${
            activeVehicle.accelerometer === 'CRITICAL' ? 'text-red-500 animate-pulse' : 'text-emerald-400'
          }`}>
            {activeVehicle.accelerometer}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1 shadow-md">
          <div className="text-[10px] font-mono text-slate-400">BATTERY HEALTH</div>
          <div className="text-base font-black font-mono text-blue-400 flex items-center gap-1.5">
            <BatteryCharging className="w-4 h-4" /> {activeVehicle.batteryPercent}%
          </div>
        </div>
      </div>

      {/* Recharts Telemetry Live Chart */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-xs font-mono font-bold text-slate-200 uppercase flex items-center gap-2">
            <Activity className="w-4 h-4 text-purple-400" /> LIVE SENSOR STREAM (g-FORCE vs SPEED)
          </h2>
          <span className="text-[10px] font-mono text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
            500ms TELEMETRY STREAM
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sensorData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="time" stroke="#64748b" fontSize={11} fontFamily="JetBrains Mono" />
              <YAxis stroke="#64748b" fontSize={11} fontFamily="JetBrains Mono" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.5rem', color: '#fff' }}
              />
              <Line type="monotone" dataKey="gForce" stroke="#ef4444" strokeWidth={2.5} name="Impact (g)" dot={{ r: 3 }} />
              <Line type="monotone" dataKey="speed" stroke="#3b82f6" strokeWidth={2} name="Speed (km/h)" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

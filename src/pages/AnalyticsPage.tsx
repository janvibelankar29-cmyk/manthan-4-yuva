import React from 'react';
import { useAppState } from '../context/StateContext';
import { BarChart3, TrendingUp, Clock, ShieldCheck, Zap, Activity } from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  AreaChart, 
  Area 
} from 'recharts';

export const AnalyticsPage: React.FC = () => {
  const { incidents } = useAppState();

  const severityData = [
    { name: 'Critical', value: 42, color: '#EF4444' },
    { name: 'Severe', value: 38, color: '#F97316' },
    { name: 'Minor', value: 20, color: '#10B981' },
  ];

  const hourlyData = [
    { hour: '00:00', incidents: 2 },
    { hour: '04:00', incidents: 1 },
    { hour: '08:00', incidents: 8 },
    { hour: '12:00', incidents: 14 },
    { hour: '16:00', incidents: 19 },
    { hour: '20:00', incidents: 11 },
  ];

  const timeSavedData = [
    { month: 'Jan', savedMin: 42 },
    { month: 'Feb', savedMin: 58 },
    { month: 'Mar', savedMin: 74 },
    { month: 'Apr', savedMin: 89 },
    { month: 'May', savedMin: 112 },
    { month: 'Jun', savedMin: 145 },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono font-bold text-amber-400 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>DEMO SIMULATION METRICS ONLY</span>
          </div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-blue-400" />
            ANALYTICS & HIGHWAY SAFETY REPORTS
          </h1>
          <p className="text-xs text-slate-400 font-mono">
            Performance analytics, response times, and green corridor optimization metrics
          </p>
        </div>
      </div>

      {/* Top KPI Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1 shadow-md">
          <div className="text-[10px] font-mono text-slate-400">AVG DETECTION TIME</div>
          <div className="text-xl font-black font-mono text-emerald-400">1.8 sec</div>
          <div className="text-[10px] font-mono text-slate-400">IoT Sensor Trigger</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1 shadow-md">
          <div className="text-[10px] font-mono text-slate-400">AVG DISPATCH TIME</div>
          <div className="text-xl font-black font-mono text-blue-400">12 sec</div>
          <div className="text-[10px] font-mono text-slate-400">Command Escalation</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1 shadow-md">
          <div className="text-[10px] font-mono text-slate-400">AVG RESPONSE TIME</div>
          <div className="text-xl font-black font-mono text-purple-400">4.2 min</div>
          <div className="text-[10px] font-mono text-slate-400">En-route Arrival</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1 shadow-md">
          <div className="text-[10px] font-mono text-slate-400">CRITICAL INCIDENTS</div>
          <div className="text-xl font-black font-mono text-red-500">42</div>
          <div className="text-[10px] font-mono text-slate-400">CSI Score &gt; 75</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1 shadow-md">
          <div className="text-[10px] font-mono text-slate-400">LIVES POTENTIALLY ASSISTED</div>
          <div className="text-xl font-black font-mono text-amber-400">128</div>
          <div className="text-[10px] font-mono text-slate-400">Nagpur Highway Corridor</div>
        </div>
      </div>

      {/* Recharts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Severity Breakdown Pie Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
          <h2 className="text-xs font-mono font-bold text-slate-300 uppercase">
            INCIDENT SEVERITY DISTRIBUTION (%)
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={severityData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {severityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.5rem' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Green Corridor Time Saved Area Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
          <h2 className="text-xs font-mono font-bold text-slate-300 uppercase">
            GREEN CORRIDOR TIME SAVED (MINUTES / MONTH)
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeSavedData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.5rem' }} />
                <Area type="monotone" dataKey="savedMin" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

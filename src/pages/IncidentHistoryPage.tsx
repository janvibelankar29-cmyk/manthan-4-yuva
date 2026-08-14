import React, { useState } from 'react';
import { useAppState } from '../context/StateContext';
import { FileText, Download, Search, Filter, Eye } from 'lucide-react';

export const IncidentHistoryPage: React.FC = () => {
  const { incidents, setSelectedIncidentId, setActiveTab } = useAppState();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [severityFilter, setSeverityFilter] = useState<string>('ALL');

  const filteredIncidents = incidents.filter(inc => {
    const matchesSearch = inc.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          inc.locationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          inc.vehicleId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = severityFilter === 'ALL' || inc.severity === severityFilter;
    return matchesSearch && matchesSeverity;
  });

  const handleExport = () => {
    const jsonStr = JSON.stringify(incidents, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NirmaanX_Incident_Report_${Date.now()}.json`;
    a.click();
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-emerald-400" />
            INCIDENT AUDIT HISTORY LOG
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Searchable log of all highway emergency dispatches and telemetry packets
          </p>
        </div>

        <button
          onClick={handleExport}
          className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-lg shadow-emerald-950/40 transition-all border border-emerald-400/40"
        >
          <Download className="w-4 h-4" />
          <span>EXPORT AUDIT REPORT</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md font-mono text-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search ID, Location, Vehicle..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-red-500"
          />
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <span className="text-slate-400 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5" /> SEVERITY:
          </span>
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 focus:outline-none cursor-pointer"
          >
            <option value="ALL">ALL SEVERITIES</option>
            <option value="CRITICAL">CRITICAL</option>
            <option value="SEVERE">SEVERE</option>
            <option value="MINOR">MINOR</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-mono text-xs">
            <thead>
              <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                <th className="p-4">INCIDENT ID</th>
                <th className="p-4">DATE / TIME</th>
                <th className="p-4">LOCATION</th>
                <th className="p-4">SEVERITY</th>
                <th className="p-4">VEHICLE</th>
                <th className="p-4">IMPACT (g)</th>
                <th className="p-4">STATUS</th>
                <th className="p-4 text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-slate-300">
              {filteredIncidents.map((inc) => (
                <tr key={inc.id} className="hover:bg-slate-950/60 transition-colors">
                  <td className="p-4 font-bold text-white">{inc.id}</td>
                  <td className="p-4 text-slate-400">{new Date(inc.timestamp).toLocaleTimeString('en-GB')}</td>
                  <td className="p-4 font-semibold text-slate-200">{inc.locationName}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                      inc.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-400 border-red-500/40' : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                    }`}>
                      {inc.severity}
                    </span>
                  </td>
                  <td className="p-4 text-slate-400">{inc.vehicleId}</td>
                  <td className="p-4 text-red-400 font-bold">{inc.impactForce}g</td>
                  <td className="p-4 text-slate-200 font-bold">{inc.status}</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => {
                        setSelectedIncidentId(inc.id);
                        setActiveTab('incident-detail');
                      }}
                      className="px-3 py-1 bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-800 rounded-lg text-[11px] font-bold inline-flex items-center space-x-1"
                    >
                      <Eye className="w-3 h-3 text-red-400" />
                      <span>VIEW</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

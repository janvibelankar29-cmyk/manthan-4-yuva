import React from 'react';
import { useAppState } from '../../context/StateContext';
import { 
  Home, 
  Map, 
  AlertTriangle, 
  Truck, 
  Navigation, 
  Building2, 
  Cpu, 
  BarChart3, 
  FileText, 
  Layers, 
  Settings,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, incidents, presentationMode } = useAppState();

  const activeIncidentsCount = incidents.filter(i => i.status !== 'RESOLVED' && i.status !== 'CANCELLED').length;

  const navItems = [
    { id: 'landing', label: 'Overview & Landing', icon: Home },
    { id: 'command', label: 'Command Center', icon: Map, badge: activeIncidentsCount > 0 ? activeIncidentsCount : undefined },
    { id: 'incident-detail', label: 'Incident Details', icon: AlertTriangle },
    { id: 'ambulances', label: 'EMS & Ambulances', icon: Truck },
    { id: 'green-corridor', label: 'Green Corridor', icon: Navigation },
    { id: 'hospitals', label: 'Hospital Response', icon: Building2 },
    { id: 'iot-vehicles', label: 'IoT Vehicles', icon: Cpu },
    { id: 'analytics', label: 'Analytics & Reports', icon: BarChart3 },
    { id: 'history', label: 'Incident History', icon: FileText },
    { id: 'retrofit-obd', label: 'Retrofit OBD-II', icon: Layers },
    { id: 'settings', label: 'System Settings', icon: Settings },
  ];

  // In presentation mode, show streamlined items
  const filteredItems = presentationMode 
    ? navItems.filter(item => ['landing', 'command', 'incident-detail', 'ambulances', 'green-corridor', 'hospitals'].includes(item.id))
    : navItems;

  return (
    <aside className="w-64 bg-slate-900/95 border-r border-slate-800 flex flex-col justify-between hidden md:flex shrink-0">
      <div className="py-4 px-3 space-y-6">
        {/* Header Tagline */}
        <div className="px-3 py-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80">
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-300">
            <ShieldCheck className="w-4 h-4 text-red-400 shrink-0" />
            <span className="truncate">NirmaanX ITS Suite</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-1 font-mono leading-relaxed">
            "Detect. Respond. Save Lives."
          </p>
        </div>

        {/* Navigation Section */}
        <div>
          <h2 className="px-3 text-[10px] font-mono uppercase tracking-widest text-slate-400 font-semibold mb-2">
            Operations Menu
          </h2>
          <nav className="space-y-1">
            {filteredItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all group ${
                    isActive 
                      ? 'bg-red-600/15 text-red-400 border border-red-500/30 shadow-md shadow-red-950/20' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-red-400' : 'text-slate-400 group-hover:text-slate-300'}`} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge !== undefined && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-red-500 text-white animate-pulse">
                      {item.badge}
                    </span>
                  )}
                  {isActive && item.badge === undefined && (
                    <ChevronRight className="w-3.5 h-3.5 text-red-400" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-950/40">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>REGION: NAGPUR</span>
          <span className="text-emerald-400 font-bold">NODE: ONLINE</span>
        </div>
        <div className="mt-2 text-[10px] text-slate-400 text-center font-mono">
          NirmaanX ITS v2.4
        </div>
      </div>
    </aside>
  );
};

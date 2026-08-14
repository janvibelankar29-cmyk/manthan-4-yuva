import React, { useState } from 'react';
import { StateProvider, useAppState } from './context/StateContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';

import { LandingPage } from './pages/LandingPage';
import { CommandCenter } from './pages/CommandCenter';
import { IncidentDetailsPage } from './pages/IncidentDetailsPage';
import { AmbulanceTrackingPage } from './pages/AmbulanceTrackingPage';
import { GreenCorridorPage } from './pages/GreenCorridorPage';
import { HospitalResponsePage } from './pages/HospitalResponsePage';
import { IoTMonitoringPage } from './pages/IoTMonitoringPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { IncidentHistoryPage } from './pages/IncidentHistoryPage';
import { RetrofitOBDPage } from './pages/RetrofitOBDPage';
import { SettingsPage } from './pages/SettingsPage';

import { FalseAlarmModal } from './components/common/FalseAlarmModal';
import { AccidentSimulatorModal } from './components/common/AccidentSimulatorModal';
import { DemoScriptRunner } from './components/common/DemoScriptRunner';
import { ToastNotification } from './components/common/ToastNotification';

const MainContent: React.FC = () => {
  const { activeTab } = useAppState();
  const [isSimulatorOpen, setIsSimulatorOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar onOpenSimulator={() => setIsSimulatorOpen(true)} />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 overflow-y-auto bg-slate-950">
          {activeTab === 'landing' && <LandingPage onOpenSimulator={() => setIsSimulatorOpen(true)} />}
          {activeTab === 'command' && <CommandCenter onOpenSimulator={() => setIsSimulatorOpen(true)} />}
          {activeTab === 'incident-detail' && <IncidentDetailsPage />}
          {activeTab === 'ambulances' && <AmbulanceTrackingPage />}
          {activeTab === 'green-corridor' && <GreenCorridorPage />}
          {activeTab === 'hospitals' && <HospitalResponsePage />}
          {activeTab === 'iot-vehicles' && <IoTMonitoringPage />}
          {activeTab === 'analytics' && <AnalyticsPage />}
          {activeTab === 'history' && <IncidentHistoryPage />}
          {activeTab === 'retrofit-obd' && <RetrofitOBDPage />}
          {activeTab === 'settings' && <SettingsPage />}
        </main>
      </div>

      {/* Global Overlays */}
      <FalseAlarmModal />
      <AccidentSimulatorModal isOpen={isSimulatorOpen} onClose={() => setIsSimulatorOpen(false)} />
      <DemoScriptRunner />
      <ToastNotification />
    </div>
  );
};

export function App() {
  return (
    <StateProvider>
      <MainContent />
    </StateProvider>
  );
}

export default App;

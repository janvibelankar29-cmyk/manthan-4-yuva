import React, { useEffect, useRef } from 'react';
import { useAppState } from '../../context/StateContext';
import { Incident } from '../../types';
import L from 'leaflet';

interface MapProps {
  height?: string;
  onSelectIncidentId?: (id: string) => void;
}

export const LeafletMap: React.FC<MapProps> = ({ height = "100%", onSelectIncidentId }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletInstance = useRef<L.Map | null>(null);
  const markersGroup = useRef<L.LayerGroup | null>(null);

  const { incidents, ambulances, hospitals, signals, activeIncident, setSelectedIncidentId } = useAppState();

  useEffect(() => {
    if (!mapRef.current) return;

    if (!leafletInstance.current) {
      // Default center: Nagpur, Maharashtra
      const map = L.map(mapRef.current, {
        center: [21.1250, 79.0600],
        zoom: 12,
        zoomControl: false
      });

      // Add dark tile layer
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 19
      }).addTo(map);

      L.control.zoom({ position: 'topright' }).addTo(map);

      markersGroup.current = L.layerGroup().addTo(map);
      leafletInstance.current = map;
    }

    return () => {
      // Keep map instance alive for smooth tab switches
    };
  }, []);

  // Update map markers and route polylines whenever telemetry changes
  useEffect(() => {
    if (!leafletInstance.current || !markersGroup.current) return;

    const group = markersGroup.current;
    group.clearLayers();

    // Custom Icon Creators
    const createHtmlIcon = (htmlContent: string, className = '') => {
      return L.divIcon({
        html: htmlContent,
        className: `custom-leaflet-marker ${className}`,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        popupAnchor: [0, -18]
      });
    };

    // 1. Render Incidents
    incidents.forEach((inc) => {
      if (inc.status === 'RESOLVED' || inc.status === 'CANCELLED') return;

      const isSelected = activeIncident?.id === inc.id;
      const isCritical = inc.severity === 'CRITICAL';

      const iconHtml = `
        <div class="relative flex items-center justify-center">
          <div class="w-9 h-9 rounded-full ${isCritical ? 'bg-red-600' : 'bg-amber-500'} flex items-center justify-center text-white font-bold text-xs shadow-lg border-2 ${isSelected ? 'border-white scale-125' : 'border-slate-900'} animate-pulse">
            💥
          </div>
          <div class="absolute -inset-1 rounded-full ${isCritical ? 'bg-red-500/40' : 'bg-amber-500/40'} animate-ping -z-10"></div>
        </div>
      `;

      const marker = L.marker([inc.lat, inc.lng], {
        icon: createHtmlIcon(iconHtml)
      });

      marker.bindPopup(`
        <div class="p-2 space-y-1 font-sans">
          <div class="flex items-center justify-between text-xs font-bold ${isCritical ? 'text-red-400' : 'text-amber-400'}">
            <span>INCIDENT ${inc.id}</span>
            <span class="px-1.5 py-0.5 rounded bg-slate-800 text-[10px]">${inc.severity}</span>
          </div>
          <div class="text-xs text-slate-200 font-semibold">${inc.locationName}</div>
          <div class="text-[11px] text-slate-400 font-mono">
            Impact: ${inc.impactForce}g | Speed: ${inc.speed} km/h
          </div>
          <div class="text-[10px] text-slate-400 font-mono">CSI: ${inc.csiScore}/100</div>
        </div>
      `);

      marker.on('click', () => {
        setSelectedIncidentId(inc.id);
        if (onSelectIncidentId) onSelectIncidentId(inc.id);
      });

      marker.addTo(group);
    });

    // 2. Render Ambulances
    ambulances.forEach((amb) => {
      const isEnRoute = amb.status === 'EN_ROUTE' || amb.status === 'TRANSPORTING';

      const iconHtml = `
        <div class="relative flex items-center justify-center">
          <div class="w-8 h-8 rounded-full ${isEnRoute ? 'bg-blue-600 border-2 border-cyan-300' : 'bg-slate-700 border border-slate-500'} flex items-center justify-center text-white text-xs shadow-md">
            🚑
          </div>
          ${isEnRoute ? '<div class="absolute -inset-1.5 rounded-full bg-blue-500/30 animate-ping -z-10"></div>' : ''}
        </div>
      `;

      const marker = L.marker([amb.lat, amb.lng], {
        icon: createHtmlIcon(iconHtml)
      });

      marker.bindPopup(`
        <div class="p-2 font-sans">
          <div class="text-xs font-bold text-blue-400">${amb.callSign} (${amb.plateNumber})</div>
          <div class="text-[11px] text-slate-300">Status: <span class="font-bold text-white">${amb.status}</span></div>
          <div class="text-[11px] text-slate-400 font-mono">ETA: ${amb.eta} | Driver: ${amb.driverName}</div>
        </div>
      `);

      marker.addTo(group);
    });

    // 3. Render Hospitals (Government + Private)
    // Helper: Haversine distance calculation
    const getDistanceKm = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
      const R = 6371;
      const dLat = (lat2 - lat1) * Math.PI / 180;
      const dLng = (lng2 - lng1) * Math.PI / 180;
      const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
      return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    };

    hospitals.forEach((hosp) => {
      const isAlerted = hosp.status === 'ALERTED' || hosp.status === 'RECEIVING';
      const isGovt = hosp.type === 'Government';

      // Calculate live distance from active incident
      const distFromIncident = activeIncident
        ? getDistanceKm(activeIncident.lat, activeIncident.lng, hosp.lat, hosp.lng).toFixed(1)
        : hosp.distanceKm.toFixed(1);

      const iconHtml = `
        <div class="relative flex items-center justify-center">
          <div class="w-9 h-9 rounded-lg ${
            isAlerted
              ? 'bg-emerald-600 border-2 border-emerald-300 shadow-lg shadow-emerald-500/40'
              : isGovt
                ? 'bg-blue-700 border-2 border-blue-400 shadow-md shadow-blue-500/30'
                : 'bg-purple-700 border-2 border-purple-400 shadow-md shadow-purple-500/30'
          } flex items-center justify-center text-white text-sm shadow-md">
            ${isGovt ? '🏛️' : '🏥'}
          </div>
          ${isAlerted ? '<div class="absolute -inset-1 rounded-lg bg-emerald-500/30 animate-ping -z-10"></div>' : ''}
          <div class="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full ${isGovt ? 'bg-blue-500' : 'bg-purple-500'} flex items-center justify-center text-white text-[7px] font-bold border border-white shadow-sm">
            ${isGovt ? 'G' : 'P'}
          </div>
        </div>
      `;

      const marker = L.marker([hosp.lat, hosp.lng], {
        icon: createHtmlIcon(iconHtml)
      });

      marker.bindPopup(`
        <div class="p-2.5 font-sans space-y-1.5">
          <div class="text-xs font-bold ${isAlerted ? 'text-emerald-400' : isGovt ? 'text-blue-400' : 'text-purple-400'}">${hosp.name}</div>
          <div class="flex items-center gap-1.5">
            <span class="px-1.5 py-0.5 rounded text-[9px] font-bold ${isGovt ? 'bg-blue-900/60 text-blue-300 border border-blue-500/40' : 'bg-purple-900/60 text-purple-300 border border-purple-500/40'}">${hosp.type}</span>
            <span class="px-1.5 py-0.5 rounded text-[9px] font-bold ${isAlerted ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-400 border border-slate-700'}">${hosp.status}</span>
          </div>
          <div class="text-[11px] text-slate-300">Trauma Beds: <span class="font-bold text-emerald-400">${hosp.traumaBedsAvailable}</span> | ICU: ${hosp.icuCapacity}</div>
          <div class="text-[11px] text-amber-400 font-mono font-bold">📍 ${distFromIncident} km from accident</div>
          <div class="text-[10px] text-slate-400 font-mono">📞 ${hosp.phone}</div>
        </div>
      `);

      marker.addTo(group);
    });

    // 4. Render Traffic Signals along Green Corridor
    signals.forEach((sig) => {
      const isGreen = sig.status === 'GREEN_PRIORITY';

      const iconHtml = `
        <div class="w-5 h-5 rounded-full ${isGreen ? 'bg-emerald-500 shadow-lg shadow-emerald-500/60 border border-white' : 'bg-red-500/60 border border-slate-700'} flex items-center justify-center text-[9px] font-mono text-white font-bold">
          ${sig.corridorSequence}
        </div>
      `;

      const marker = L.marker([sig.lat, sig.lng], {
        icon: createHtmlIcon(iconHtml)
      });

      marker.bindPopup(`
        <div class="p-2 font-sans text-xs">
          <div class="font-bold text-slate-200">${sig.name}</div>
          <div class="font-mono text-[11px] text-slate-400">Signal Priority: <span class="${isGreen ? 'text-emerald-400 font-bold' : 'text-slate-400'}">${sig.status}</span></div>
        </div>
      `);

      marker.addTo(group);
    });

    // 5. Draw Green Corridor Route Line if active
    if (activeIncident && (activeIncident as Incident).greenCorridorActive) {
      const routePoints: [number, number][] = [
        [activeIncident.lat, activeIncident.lng],
        ...signals.map(s => [s.lat, s.lng] as [number, number]),
        [hospitals[0].lat, hospitals[0].lng]
      ];

      const polyline = L.polyline(routePoints, {
        color: '#10B981',
        weight: 5,
        opacity: 0.85,
        dashArray: '10, 10'
      });

      polyline.addTo(group);
    }

  }, [incidents, ambulances, hospitals, signals, activeIncident]);

  // Center map when active incident changes
  useEffect(() => {
    if (leafletInstance.current && activeIncident) {
      leafletInstance.current.flyTo([activeIncident.lat, activeIncident.lng], 13, {
        animate: true,
        duration: 1.2
      });
    }
  }, [activeIncident?.id]);

  return (
    <div className="relative w-full h-full min-h-[350px] rounded-xl overflow-hidden border border-slate-800 shadow-inner">
      <div ref={mapRef} style={{ height }} className="w-full" />
      
      {/* Map Legend Overlay */}
      <div className="absolute bottom-3 left-3 bg-slate-950/90 backdrop-blur-md p-2.5 rounded-lg border border-slate-800 text-[10px] font-mono text-slate-300 space-y-1.5 z-[1000] shadow-xl">
        <div className="font-bold text-slate-200 border-b border-slate-800 pb-1 uppercase tracking-wider">
          LIVE MAP LEGEND
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
          <span>Critical Accident</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
          <span>EMS Ambulance</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded bg-blue-700 border border-blue-400"></span>
          <span>Government Hospital</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded bg-purple-700 border border-purple-400"></span>
          <span>Private Hospital</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          <span>Green Corridor</span>
        </div>
      </div>
    </div>
  );
};

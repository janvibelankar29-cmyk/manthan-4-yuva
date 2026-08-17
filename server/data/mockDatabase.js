export const mockDatabase = {
  incidents: [
    {
      id: "RK-2026-001",
      timestamp: new Date(Date.now() - 12 * 1000).toISOString(),
      locationName: "NH-44 / Nagpur Bypass Interchange",
      lat: 21.1850,
      lng: 79.0520,
      impactForce: 7.4,
      speed: 82,
      vehicleTilt: 45,
      occupants: 2,
      vehicleId: "MH-31-EV-8842",
      vehicleType: "Tata Nexon EV",
      csiScore: 87,
      severity: "CRITICAL",
      status: "DISPATCHED",
      assignedAmbulanceId: "MH-31-EMS-07",
      assignedHospitalId: "hosp-aiims",
      greenCorridorActive: true,
      emergencyContactNotified: true,
      cancellationCountdown: 0,
      factors: {
        impact: "High",
        speed: "High",
        rolloverRisk: "Medium",
        occupants: 2
      }
    },
    {
      id: "RK-2026-002",
      timestamp: new Date(Date.now() - 14 * 60 * 1000).toISOString(),
      locationName: "Wardha Road near Airport Square",
      lat: 21.0920,
      lng: 79.0610,
      impactForce: 4.8,
      speed: 55,
      vehicleTilt: 12,
      occupants: 4,
      vehicleId: "MH-31-FA-1092",
      vehicleType: "Mahindra XUV700",
      csiScore: 58,
      severity: "SEVERE",
      status: "GREEN_CORRIDOR_ACTIVE",
      assignedAmbulanceId: "MH-31-EMS-01",
      assignedHospitalId: "hosp-wockhardt",
      greenCorridorActive: true,
      emergencyContactNotified: true,
      cancellationCountdown: 0,
      factors: {
        impact: "Medium",
        speed: "Medium",
        rolloverRisk: "Low",
        occupants: 4
      }
    },
    {
      id: "RK-2026-003",
      timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
      locationName: "Kamptee Road NH-53 Junction",
      lat: 21.2100,
      lng: 79.1200,
      impactForce: 2.1,
      speed: 32,
      vehicleTilt: 5,
      occupants: 1,
      vehicleId: "MH-31-CB-4011",
      vehicleType: "Hyundai Creta",
      csiScore: 24,
      severity: "MINOR",
      status: "RESOLVED",
      assignedAmbulanceId: "MH-31-EMS-04",
      assignedHospitalId: "hosp-gmc",
      greenCorridorActive: false,
      emergencyContactNotified: true,
      cancellationCountdown: 0,
      factors: {
        impact: "Low",
        speed: "Low",
        rolloverRisk: "None",
        occupants: 1
      }
    }
  ],

  ambulances: [
    {
      id: "MH-31-EMS-07",
      callSign: "Nagpur Emergency ALS-07",
      plateNumber: "MH-31-EMS-07",
      status: "EN_ROUTE",
      lat: 21.1620,
      lng: 79.0580,
      eta: "4 min 18 sec",
      distanceKm: 3.2,
      assignedIncidentId: "RK-2026-001",
      driverName: "Rajesh Sharma (Paramedic Lead)",
      driverPhone: "+91 98230 11204"
    },
    {
      id: "MH-31-EMS-01",
      callSign: "Wardha Express ALS-01",
      plateNumber: "MH-31-EMS-01",
      status: "TRANSPORTING",
      lat: 21.1080,
      lng: 79.0650,
      eta: "2 min 45 sec",
      distanceKm: 1.8,
      assignedIncidentId: "RK-2026-002",
      driverName: "Amitabh Verma",
      driverPhone: "+91 98221 44091"
    },
    {
      id: "MH-31-EMS-04",
      callSign: "GMC Rapid Unit 04",
      plateNumber: "MH-31-EMS-04",
      status: "AVAILABLE",
      lat: 21.1350,
      lng: 79.0930,
      eta: "Immediate",
      distanceKm: 0.0,
      assignedIncidentId: undefined,
      driverName: "Sanjay Deshmukh",
      driverPhone: "+91 94228 90122"
    },
    {
      id: "MH-31-EMS-12",
      callSign: "North Nagpur ICU Van 12",
      plateNumber: "MH-31-EMS-12",
      status: "AVAILABLE",
      lat: 21.1820,
      lng: 79.0780,
      eta: "Immediate",
      distanceKm: 0.0,
      assignedIncidentId: undefined,
      driverName: "Pravin Kulkarni",
      driverPhone: "+91 98902 33411"
    }
  ],

  hospitals: [
    {
      id: "hosp-aiims",
      name: "AIIMS Nagpur (MIHAN Trauma Center)",
      type: "Government",
      lat: 21.0620,
      lng: 79.0380,
      distanceKm: 4.5,
      traumaBedsAvailable: 8,
      icuCapacity: "12 / 16 Available",
      doctorTeamReady: true,
      status: "ALERTED",
      phone: "0712-2821000"
    },
    {
      id: "hosp-gmc",
      name: "Government Medical College (GMC) Nagpur",
      type: "Government",
      lat: 21.1350,
      lng: 79.0930,
      distanceKm: 6.1,
      traumaBedsAvailable: 14,
      icuCapacity: "18 / 24 Available",
      doctorTeamReady: true,
      status: "READY",
      phone: "0712-2740597"
    },
    {
      id: "hosp-wockhardt",
      name: "Wockhardt Super Speciality Hospital",
      type: "Private",
      lat: 21.1380,
      lng: 79.0720,
      distanceKm: 5.2,
      traumaBedsAvailable: 5,
      icuCapacity: "6 / 10 Available",
      doctorTeamReady: true,
      status: "RECEIVING",
      phone: "0712-6624444"
    },
    {
      id: "hosp-alexis",
      name: "Alexis Human Care Hospital",
      type: "Private",
      lat: 21.1820,
      lng: 79.0780,
      distanceKm: 7.4,
      traumaBedsAvailable: 9,
      icuCapacity: "10 / 15 Available",
      doctorTeamReady: true,
      status: "READY",
      phone: "0712-7120000"
    },
    {
      id: "hosp-orange-city",
      name: "Orange City Hospital & Research Institute",
      type: "Private",
      lat: 21.1490,
      lng: 79.0860,
      distanceKm: 5.8,
      traumaBedsAvailable: 6,
      icuCapacity: "8 / 12 Available",
      doctorTeamReady: true,
      status: "READY",
      phone: "0712-6616666"
    },
    {
      id: "hosp-care",
      name: "CARE Hospitals Nagpur",
      type: "Private",
      lat: 21.1270,
      lng: 79.0580,
      distanceKm: 6.5,
      traumaBedsAvailable: 7,
      icuCapacity: "9 / 14 Available",
      doctorTeamReady: true,
      status: "READY",
      phone: "0712-6660000"
    },
    {
      id: "hosp-lata",
      name: "Lata Mangeshkar Hospital (DMIMS)",
      type: "Private",
      lat: 21.1680,
      lng: 79.0420,
      distanceKm: 4.9,
      traumaBedsAvailable: 10,
      icuCapacity: "14 / 20 Available",
      doctorTeamReady: true,
      status: "READY",
      phone: "0712-2249830"
    },
    {
      id: "hosp-kingsway",
      name: "Kingsway Hospitals",
      type: "Private",
      lat: 21.1560,
      lng: 79.0690,
      distanceKm: 5.5,
      traumaBedsAvailable: 4,
      icuCapacity: "5 / 8 Available",
      doctorTeamReady: true,
      status: "READY",
      phone: "0712-6636363"
    }
  ],

  signals: [
    { id: "sig-01", name: "Signal 01 - Chatrapati Square", location: "Wardha Rd / NH-44", lat: 21.1150, lng: 79.0630, status: "GREEN_PRIORITY", corridorSequence: 1 },
    { id: "sig-02", name: "Signal 02 - Pride Hotel Junction", location: "Wardha Rd / Airport Rd", lat: 21.1020, lng: 79.0620, status: "GREEN_PRIORITY", corridorSequence: 2 },
    { id: "sig-03", name: "Signal 03 - Airport Flyover North", location: "Wardha Rd", lat: 21.0920, lng: 79.0610, status: "GREEN_PRIORITY", corridorSequence: 3 },
    { id: "sig-04", name: "Signal 04 - MIHAN Cargo Interchange", location: "NH-44 Bypass", lat: 21.0780, lng: 79.0550, status: "GREEN_PRIORITY", corridorSequence: 4 },
    { id: "sig-05", name: "Signal 05 - Outer Ring Flyover South", location: "NH-44", lat: 21.0650, lng: 79.0480, status: "GREEN_PRIORITY", corridorSequence: 5 },
    { id: "sig-06", name: "Signal 06 - AIIMS North Gate", location: "MIHAN Sector 2", lat: 21.0620, lng: 79.0410, status: "GREEN_PRIORITY", corridorSequence: 6 },
    { id: "sig-07", name: "Signal 07 - AIIMS Emergency Bay", location: "MIHAN Trauma Center", lat: 21.0615, lng: 79.0385, status: "GREEN_PRIORITY", corridorSequence: 7 }
  ],

  vehicles: [
    {
      vehicleId: "MH-31-EV-8842",
      ownerName: "Devendra Patil",
      model: "Tata Nexon EV Max (2025)",
      gpsStatus: "CONNECTED",
      lteStatus: "CONNECTED",
      accelerometer: "CRITICAL",
      gyroscope: "TILT_DETECTED",
      impactSensor: "TRIGGERED",
      batteryPercent: 88,
      lastPing: "Just now",
      currentLat: 21.1850,
      currentLng: 79.0520
    },
    {
      vehicleId: "MH-31-FA-1092",
      ownerName: "Priya Sharma",
      model: "Mahindra XUV700 AX7",
      gpsStatus: "CONNECTED",
      lteStatus: "CONNECTED",
      accelerometer: "IMPACT_WARNING",
      gyroscope: "NORMAL",
      impactSensor: "TRIGGERED",
      batteryPercent: 94,
      lastPing: "2 sec ago",
      currentLat: 21.0920,
      currentLng: 79.0610
    },
    {
      vehicleId: "MH-31-RK-9901",
      ownerName: "Vikram Joshi",
      model: "Hyundai Creta SX (OBD-II Retrofit)",
      gpsStatus: "CONNECTED",
      lteStatus: "CONNECTED",
      accelerometer: "NORMAL",
      gyroscope: "NORMAL",
      impactSensor: "OK",
      batteryPercent: 96,
      lastPing: "1 sec ago",
      currentLat: 21.1458,
      currentLng: 79.0882
    }
  ],

  logs: [
    {
      id: "log-1",
      timestamp: "20:14:02",
      incidentId: "RK-2026-001",
      type: "DETECTION",
      message: "IoT Accelerometer impact 7.4g detected on vehicle MH-31-EV-8842",
      level: "critical"
    },
    {
      id: "log-2",
      timestamp: "20:14:03",
      incidentId: "RK-2026-001",
      type: "DETECTION",
      message: "GPS fix acquired: NH-44 / Nagpur Bypass (21.1850, 79.0520)",
      level: "info"
    },
    {
      id: "log-3",
      timestamp: "20:14:04",
      incidentId: "RK-2026-001",
      type: "AI_ANALYSIS",
      message: "Prototype AI Crash Engine evaluated CSI: 87/100 -> CRITICAL SEVERITY",
      level: "critical"
    },
    {
      id: "log-4",
      timestamp: "20:14:05",
      incidentId: "RK-2026-001",
      type: "DISPATCH",
      message: "Emergency broadcast to Nagpur Traffic Center & Police Dispatch",
      level: "warning"
    },
    {
      id: "log-5",
      timestamp: "20:14:07",
      incidentId: "RK-2026-001",
      type: "DISPATCH",
      message: "Nearest ALS Ambulance MH-31-EMS-07 dispatched (ETA: 4m 18s)",
      level: "success"
    },
    {
      id: "log-6",
      timestamp: "20:14:09",
      incidentId: "RK-2026-001",
      type: "GREEN_CORRIDOR",
      message: "Intelligent V2I Green Corridor activated on Wardha Rd / NH-44 (7 signals priority)",
      level: "success"
    },
    {
      id: "log-7",
      timestamp: "20:14:11",
      incidentId: "RK-2026-001",
      type: "HOSPITAL",
      message: "AIIMS Nagpur Trauma Center Pre-Alert sent (2 Patients, CSI: 87)",
      level: "info"
    }
  ]
};

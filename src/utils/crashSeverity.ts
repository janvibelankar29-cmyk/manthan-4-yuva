import { SeverityLevel } from '../types';

export interface CrashSeverityResult {
  csiScore: number; // 0-100
  severity: SeverityLevel;
  factors: {
    impact: 'Low' | 'Medium' | 'High' | 'Extreme';
    speed: 'Low' | 'Medium' | 'High';
    rolloverRisk: 'None' | 'Low' | 'Medium' | 'High';
    occupants: number;
  };
  recommendedActions: string[];
}

/**
 * Prototype AI Crash Severity Model
 * Evaluates vehicle kinetic telemetry to estimate crash impact severity index (0-100)
 * Note: Prototype AI Severity Model - Not medically validated.
 */
export function calculateCrashSeverity(
  impactForce: number, // g
  speed: number,       // km/h
  vehicleTilt: number, // degrees
  occupants: number    // 1-6
): CrashSeverityResult {
  // Factor 1: Impact Force (55% weight)
  const normalizedImpact = Math.min(10, Math.max(1, impactForce));
  const impactPoints = (normalizedImpact / 10) * 55;

  let impactLabel: 'Low' | 'Medium' | 'High' | 'Extreme' = 'Low';
  if (normalizedImpact >= 8.5) impactLabel = 'Extreme';
  else if (normalizedImpact >= 6.0) impactLabel = 'High';
  else if (normalizedImpact >= 3.5) impactLabel = 'Medium';

  // Factor 2: Vehicle Speed (25% weight)
  const normalizedSpeed = Math.min(140, Math.max(0, speed));
  const speedPoints = (normalizedSpeed / 140) * 25;

  let speedLabel: 'Low' | 'Medium' | 'High' = 'Low';
  if (normalizedSpeed >= 75) speedLabel = 'High';
  else if (normalizedSpeed >= 40) speedLabel = 'Medium';

  // Factor 3: Vehicle Tilt / Rollover (20% weight)
  const normalizedTilt = Math.min(90, Math.max(0, vehicleTilt));
  const tiltPoints = (normalizedTilt / 90) * 20;

  let rolloverLabel: 'None' | 'Low' | 'Medium' | 'High' = 'None';
  if (normalizedTilt >= 65) rolloverLabel = 'High';
  else if (normalizedTilt >= 35) rolloverLabel = 'Medium';
  else if (normalizedTilt >= 15) rolloverLabel = 'Low';

  // Factor 4: Occupants multiplier (adds urgency per occupant)
  const occupantBonus = Math.max(1, occupants) * 1.5;

  // Base raw score
  let rawCsi = impactPoints + speedPoints + tiltPoints + occupantBonus;
  
  // High impact/rollover force escalation
  if (normalizedImpact >= 7.0 || normalizedTilt >= 60) {
    rawCsi = Math.max(rawCsi, 78);
  }

  const csiScore = Math.min(100, Math.max(12, Math.round(rawCsi)));

  let severity: SeverityLevel = 'MINOR';
  if (csiScore >= 75) {
    severity = 'CRITICAL';
  } else if (csiScore >= 45) {
    severity = 'SEVERE';
  }

  const recommendedActions: string[] = [];
  if (severity === 'CRITICAL') {
    recommendedActions.push('Immediate ALS (Advanced Life Support) Ambulance Dispatch');
    recommendedActions.push('Highway Traffic Police Emergency En-route Clearance');
    recommendedActions.push('Level 1 Trauma Hospital Pre-Alert & Surgical Team Readiness');
    recommendedActions.push('V2I Green Corridor Signal Sequence Activation');
  } else if (severity === 'SEVERE') {
    recommendedActions.push('Standard BLS Ambulance Dispatch');
    recommendedActions.push('Traffic Police Incident Logging');
    recommendedActions.push('Nearest Emergency Room Pre-Alert');
    recommendedActions.push('Smart Traffic Light Priority on Route');
  } else {
    recommendedActions.push('First Responder Patrol Check');
    recommendedActions.push('Driver Tele-Verification Safety Check');
  }

  return {
    csiScore,
    severity,
    factors: {
      impact: impactLabel,
      speed: speedLabel,
      rolloverRisk: rolloverLabel,
      occupants: Math.max(1, occupants),
    },
    recommendedActions,
  };
}

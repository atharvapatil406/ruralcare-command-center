import { Graph } from './graph';
import { processEmergencyDispatch } from './dispatchEngine';
import {
  MOCK_EMERGENCY_REQUESTS,
  MOCK_VILLAGES,
  MOCK_HOSPITALS,
  MOCK_AMBULANCES,
  MOCK_NODES,
  MOCK_EDGES,
} from '../data/mockData';

export function runDispatchEngineDemo() {
  console.log('=== RURALCARE CLINICAL DISPATCH ENGINE DEMO ===\n');

  const graph = Graph.fromData(MOCK_NODES, MOCK_EDGES);

  // Focus on ER-1042 (Critical Cardiology at Village A)
  const requestER1042 = MOCK_EMERGENCY_REQUESTS.find((r) => r.ticketNumber === 'ER-1042')!;

  console.log(`Evaluating Emergency: ${requestER1042.ticketNumber}`);
  console.log(`Severity: ${requestER1042.severity}`);
  console.log(`Origin: ${requestER1042.villageName}`);
  console.log(`Required Specialty: ${requestER1042.requiredSpecialty}`);
  console.log(`Required Medicine: ${requestER1042.requiredMedicine}\n`);

  const decision = processEmergencyDispatch(
    requestER1042,
    MOCK_VILLAGES,
    MOCK_HOSPITALS,
    MOCK_AMBULANCES,
    graph
  );

  if (!decision) {
    console.error('Dispatch Engine failed to produce a decision.');
    return;
  }

  console.log('--- HOSPITAL EVALUATIONS ---');
  decision.hospitalEvaluations.forEach((h) => {
    if (h.eligible) {
      console.log(`✓ ${h.hospitalName}: ELIGIBLE (Score: ${h.score})`);
    } else {
      console.log(`✗ ${h.hospitalName}: REJECTED -> ${h.rejectionReasons.join('; ')}`);
    }
  });

  console.log('\n--- AMBULANCE EVALUATIONS ---');
  decision.ambulanceEvaluations.forEach((a) => {
    if (a.eligible) {
      console.log(`✓ Unit ${a.code}: ELIGIBLE (Response Time: ${a.responseTimeMinutes} mins)`);
    } else {
      console.log(`✗ Unit ${a.code}: REJECTED -> ${a.rejectionReason}`);
    }
  });

  console.log('\n--- FINAL DISPATCH DECISION ---');
  console.log(`Selected Hospital: ${decision.selectedHospitalName}`);
  console.log(`Selected Ambulance: Unit ${decision.selectedAmbulanceCode}`);
  console.log(`Response Time: ${decision.estimatedResponseTimeMinutes} mins`);
  console.log(`Transport Time: ${decision.estimatedTransportTimeMinutes} mins`);
  console.log(`Total Est. Time: ${decision.totalEstimatedTimeMinutes} mins`);
  console.log(`Total Route Distance: ${decision.totalDistanceKm} km`);
  console.log(`Patient -> Hospital Route: ${decision.routePatientToHospital.path.join(' -> ')}`);

  console.log('\n--- DECISION LOG ENTRIES ---');
  decision.decisionLogs.forEach((log) => {
    console.log(`[${log.timestamp}] [${log.severity}] ${log.title}: ${log.description}`);
  });

  return decision;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runDispatchEngineDemo();
}

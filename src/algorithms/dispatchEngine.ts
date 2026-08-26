import { Graph } from './graph';
import { selectBestHospital } from './hospitalSelector';
import { allocateBestAmbulance } from './ambulanceAllocator';
import { findShortestPath } from './astar';
import {
  EmergencyRequest,
  Village,
  Hospital,
  Ambulance,
  DispatchDecision,
  DecisionLogEntry,
} from '../types/domain';

/**
 * Integrated RuralCare Emergency Dispatch Engine.
 *
 * Orchestrates clinical hospital selection, available ambulance allocation,
 * and spatial A* pathfinding to calculate end-to-end dispatch decisions.
 */
export function processEmergencyDispatch(
  request: EmergencyRequest,
  villages: Village[],
  hospitals: Hospital[],
  ambulances: Ambulance[],
  graph: Graph,
  timestamp: string = '14:28:45'
): DispatchDecision | undefined {
  const patientVillage = villages.find((v) => v.id === request.villageId);
  if (!patientVillage) {
    throw new Error(`Village with ID ${request.villageId} not found.`);
  }

  const decisionLogs: DecisionLogEntry[] = [
    {
      id: `log_init_${request.id}`,
      timestamp,
      ticketNumber: request.ticketNumber,
      type: 'DISPATCH_INITIATED',
      title: `Dispatch Initiated for ${request.ticketNumber}`,
      severity: request.severity === 'CRITICAL' ? 'CRITICAL' : 'URGENT',
      description: `Initiating multi-tier dispatch for ${request.severity} ${request.requiredSpecialty} request at ${request.villageName}.`,
    },
  ];

  // 1. Evaluate and Select Optimal Hospital
  const hospitalResult = selectBestHospital(
    request,
    hospitals,
    patientVillage.nodeId,
    graph,
    timestamp
  );
  decisionLogs.push(...hospitalResult.logs);

  if (!hospitalResult.selectedHospital || !hospitalResult.selectedEvaluation) {
    return undefined; // Feasibility failure
  }

  // 2. Evaluate and Allocate Optimal Ambulance
  const ambulanceResult = allocateBestAmbulance(
    request,
    ambulances,
    patientVillage.nodeId,
    graph,
    timestamp
  );
  decisionLogs.push(...ambulanceResult.logs);

  if (!ambulanceResult.selectedAmbulance || !ambulanceResult.selectedEvaluation) {
    return undefined; // Allocation failure
  }

  const selectedHospital = hospitalResult.selectedHospital;
  const selectedAmbulance = ambulanceResult.selectedAmbulance;

  // 3. Compute A* Routes
  // Route A: Ambulance location -> Patient Village
  const routeAmbulanceToPatient =
    ambulanceResult.selectedEvaluation.routeToPatient ??
    findShortestPath(graph, selectedAmbulance.currentNodeId, patientVillage.nodeId, 'time');

  // Route B: Patient Village -> Hospital
  const routePatientToHospital =
    hospitalResult.selectedEvaluation.routeToHospital ??
    findShortestPath(graph, patientVillage.nodeId, selectedHospital.nodeId, 'time');

  const estimatedResponseTimeMinutes = routeAmbulanceToPatient.totalTravelTimeMinutes;
  const estimatedTransportTimeMinutes = routePatientToHospital.totalTravelTimeMinutes;
  const totalEstimatedTimeMinutes = Math.round((estimatedResponseTimeMinutes + estimatedTransportTimeMinutes) * 100) / 100;
  const totalDistanceKm = Math.round((routeAmbulanceToPatient.totalDistanceKm + routePatientToHospital.totalDistanceKm) * 100) / 100;

  decisionLogs.push({
    id: `log_complete_${request.id}`,
    timestamp,
    ticketNumber: request.ticketNumber,
    type: 'DISPATCH_COMPLETED',
    title: `Dispatch Route Finalized (${request.ticketNumber})`,
    severity: 'INFO',
    description: `Optimal dispatch finalized: Unit ${selectedAmbulance.code} $\\rightarrow$ ${patientVillage.name} $\\rightarrow$ ${selectedHospital.name}. Total time: ${totalEstimatedTimeMinutes} mins (${totalDistanceKm} km).`,
  });

  return {
    emergencyId: request.id,
    ticketNumber: request.ticketNumber,
    villageId: patientVillage.id,
    villageName: patientVillage.name,
    selectedHospitalId: selectedHospital.id,
    selectedHospitalName: selectedHospital.name,
    selectedAmbulanceId: selectedAmbulance.id,
    selectedAmbulanceCode: selectedAmbulance.code,
    hospitalEvaluations: hospitalResult.evaluations,
    ambulanceEvaluations: ambulanceResult.evaluations,
    routeAmbulanceToPatient,
    routePatientToHospital,
    estimatedResponseTimeMinutes,
    estimatedTransportTimeMinutes,
    totalEstimatedTimeMinutes,
    totalDistanceKm,
    decisionLogs,
  };
}

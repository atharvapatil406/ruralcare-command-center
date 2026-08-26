import { Graph } from './graph';
import { findShortestPath } from './astar';
import {
  EmergencyRequest,
  Ambulance,
  AmbulanceEvaluation,
  DecisionLogEntry,
} from '../types/domain';

export interface AmbulanceAllocationResult {
  selectedAmbulance?: Ambulance;
  selectedEvaluation?: AmbulanceEvaluation;
  evaluations: AmbulanceEvaluation[];
  logs: DecisionLogEntry[];
}

/**
 * Evaluates all fleet ambulances and allocates the optimal available unit.
 *
 * EVALUATION CRITERIA:
 * 1. Status: Must be 'AVAILABLE'.
 * 2. Maintenance: Excludes units in 'MAINTENANCE' status.
 * 3. Occupancy: Excludes units already assigned to another active request ('EN_ROUTE', 'AT_HOSPITAL').
 * 4. Road Accessibility & Response Time: Runs A* pathfinding from ambulance currentNodeId to patient village.
 *
 * SELECTION SCORING:
 * Ambulances are prioritized strictly by shortest response time (minutes).
 */
export function allocateBestAmbulance(
  request: EmergencyRequest,
  ambulances: Ambulance[],
  patientNodeId: string,
  graph: Graph,
  timestamp: string = '14:28:45'
): AmbulanceAllocationResult {
  const evaluations: AmbulanceEvaluation[] = [];
  const logs: DecisionLogEntry[] = [];

  for (const amb of ambulances) {
    let eligible = false;
    let rejectionReason: string | undefined = undefined;

    // 1. Maintenance Check
    if (amb.status === 'MAINTENANCE') {
      rejectionReason = `Unit ${amb.code} in MAINTENANCE mode`;
    }
    // 2. Active Assignment / Occupancy Check
    else if (amb.status === 'EN_ROUTE' || amb.status === 'AT_HOSPITAL' || amb.assignedRequestId) {
      rejectionReason = `Unit ${amb.code} currently occupied / assigned (${amb.status})`;
    }
    // 3. Status check
    else if (amb.status !== 'AVAILABLE') {
      rejectionReason = `Unit ${amb.code} status unavailable (${amb.status})`;
    }
    // 4. Calculate response route via A*
    else {
      const route = findShortestPath(graph, amb.currentNodeId, patientNodeId, 'time');
      if (route.found) {
        eligible = true;
        evaluations.push({
          ambulanceId: amb.id,
          code: amb.code,
          eligible: true,
          routeToPatient: route,
          responseTimeMinutes: route.totalTravelTimeMinutes,
        });

        logs.push({
          id: `log_amb_${amb.id}`,
          timestamp,
          ticketNumber: request.ticketNumber,
          type: 'AMBULANCE_ELIGIBLE',
          title: `Ambulance ${amb.code} Eligible`,
          severity: 'INFO',
          description: `Unit ${amb.code} at ${amb.locationName} is ELIGIBLE with response time of ${route.totalTravelTimeMinutes} mins (${route.totalDistanceKm} km).`,
          metadata: { ambulanceId: amb.id, code: amb.code, route },
        });
        continue;
      } else {
        rejectionReason = `Unit ${amb.code} at ${amb.locationName} unreachable to patient via road network`;
      }
    }

    evaluations.push({
      ambulanceId: amb.id,
      code: amb.code,
      eligible: false,
      rejectionReason,
    });

    logs.push({
      id: `log_amb_${amb.id}`,
      timestamp,
      ticketNumber: request.ticketNumber,
      type: 'AMBULANCE_REJECTED',
      title: `Ambulance ${amb.code} Unavailable`,
      severity: 'INFO',
      description: `Unit ${amb.code} REJECTED: ${rejectionReason}.`,
      metadata: { ambulanceId: amb.id, code: amb.code, rejectionReason },
    });
  }

  // Filter eligible ambulances and sort by shortest response time
  const eligibleEvaluations = evaluations
    .filter((e) => e.eligible && e.responseTimeMinutes !== undefined)
    .sort((a, b) => a.responseTimeMinutes! - b.responseTimeMinutes!);

  if (eligibleEvaluations.length === 0) {
    logs.push({
      id: `log_amb_none`,
      timestamp,
      ticketNumber: request.ticketNumber,
      type: 'NO_FEASIBLE_AMBULANCE',
      title: 'No Available Ambulance Unit',
      severity: 'CRITICAL',
      description: `No available ambulance found for request ${request.ticketNumber}.`,
    });
    return { evaluations, logs };
  }

  const selectedEval = eligibleEvaluations[0];
  const selectedAmbulance = ambulances.find((a) => a.id === selectedEval.ambulanceId)!;

  logs.push({
    id: `log_amb_selected_${selectedAmbulance.id}`,
    timestamp,
    ticketNumber: request.ticketNumber,
    type: 'AMBULANCE_SELECTED',
    title: `Ambulance ${selectedAmbulance.code} Selected`,
    severity: 'INFO',
    description: `Allocated Unit ${selectedAmbulance.code} from ${selectedAmbulance.locationName}. Estimated response time: ${selectedEval.responseTimeMinutes} mins.`,
    metadata: {
      selectedAmbulanceId: selectedAmbulance.id,
      code: selectedAmbulance.code,
      responseTimeMinutes: selectedEval.responseTimeMinutes,
    },
  });

  return {
    selectedAmbulance,
    selectedEvaluation: selectedEval,
    evaluations,
    logs,
  };
}

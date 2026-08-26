import { Graph } from './graph';
import { findShortestPath } from './astar';
import {
  EmergencyRequest,
  Hospital,
  HospitalEvaluation,
  DecisionLogEntry,
} from '../types/domain';

export interface HospitalSelectionResult {
  selectedHospital?: Hospital;
  selectedEvaluation?: HospitalEvaluation;
  evaluations: HospitalEvaluation[];
  logs: DecisionLogEntry[];
}

/**
 * Evaluates all candidate hospitals for clinical feasibility and operational suitability.
 *
 * EVALUATION CRITERIA:
 * 1. Required Specialist: On-duty specialist available matching request requirement.
 * 2. Emergency Beds: availableBeds > 0.
 * 3. Required Medicine: Medicine in stock with status !== 'Depleted' & quantity > 0.
 * 4. Road Reachability: A* pathfinding returns a valid unblocked route from patient village.
 *
 * SELECTION SCORING (for eligible facilities):
 * Score = (Travel Time Mins * 2.0) + (Distance Km * 1.0) - (Available Beds * 0.1)
 * Lowest score is selected.
 */
export function selectBestHospital(
  request: EmergencyRequest,
  hospitals: Hospital[],
  villageNodeId: string,
  graph: Graph,
  timestamp: string = '14:28:45'
): HospitalSelectionResult {
  const evaluations: HospitalEvaluation[] = [];
  const logs: DecisionLogEntry[] = [];

  for (const hospital of hospitals) {
    const rejectionReasons: string[] = [];

    // 1. Specialist Availability Check
    const matchingSpecialist = hospital.specialists.find(
      (s) => s.type === request.requiredSpecialty && s.availabilityStatus === 'Available'
    );
    const hasSpecialist = Boolean(matchingSpecialist);
    if (!hasSpecialist) {
      const unavailableDoc = hospital.specialists.find((s) => s.type === request.requiredSpecialty);
      const docDetail = unavailableDoc
        ? ` (${unavailableDoc.doctorName} is ${unavailableDoc.availabilityStatus})`
        : '';
      rejectionReasons.push(
        `Specialist ${request.requiredSpecialty} unavailable on duty${docDetail}`
      );
    }

    // 2. Emergency Bed Check
    const hasBed = hospital.availableBeds > 0;
    if (!hasBed) {
      rejectionReasons.push(`No emergency beds available (0/${hospital.totalBeds})`);
    }

    // 3. Medicine Availability Check
    let hasMedicine = true;
    if (request.requiredMedicine) {
      const med = hospital.medicines.find(
        (m) =>
          m.name.toLowerCase().includes(request.requiredMedicine.toLowerCase()) ||
          request.requiredMedicine.toLowerCase().includes(m.name.toLowerCase())
      );
      if (!med || med.availableQuantity <= 0 || med.status === 'Depleted') {
        hasMedicine = false;
        rejectionReasons.push(
          `Required medicine "${request.requiredMedicine}" unavailable/depleted`
        );
      }
    }

    // 4. Road Reachability Check via A*
    const route = findShortestPath(graph, villageNodeId, hospital.nodeId, 'time');
    const isReachable = route.found;
    if (!isReachable) {
      rejectionReasons.push('Facility unreachable by road network (road blockages)');
    }

    const eligible = rejectionReasons.length === 0;
    let score: number | undefined = undefined;

    if (eligible && route.found) {
      // Score calculation: prioritize travel time, distance, and bed capacity buffer
      score =
        Math.round(
          (route.totalTravelTimeMinutes * 2.0 +
            route.totalDistanceKm * 1.0 -
            hospital.availableBeds * 0.1) *
            100
        ) / 100;
    }

    const evaluation: HospitalEvaluation = {
      hospitalId: hospital.id,
      hospitalName: hospital.name,
      eligible,
      rejectionReasons,
      hasSpecialist,
      hasBed,
      hasMedicine,
      isReachable,
      routeToHospital: route.found ? route : undefined,
      score,
    };

    evaluations.push(evaluation);

    // Record decision log entry
    if (eligible) {
      logs.push({
        id: `log_hosp_${hospital.id}`,
        timestamp,
        ticketNumber: request.ticketNumber,
        type: 'HOSPITAL_ELIGIBLE',
        title: `${hospital.name} Eligible`,
        severity: 'INFO',
        description: `${hospital.name} evaluated as ELIGIBLE: Specialist ${request.requiredSpecialty} available, beds available (${hospital.availableBeds}/${hospital.totalBeds}), distance ${route.totalDistanceKm}km (${route.totalTravelTimeMinutes}m).`,
        metadata: { hospitalId: hospital.id, score, route },
      });
    } else {
      logs.push({
        id: `log_hosp_${hospital.id}`,
        timestamp,
        ticketNumber: request.ticketNumber,
        type: 'HOSPITAL_REJECTED',
        title: `${hospital.name} Rejected`,
        severity: 'WARNING',
        description: `${hospital.name} REJECTED: ${rejectionReasons.join('; ')}.`,
        metadata: { hospitalId: hospital.id, rejectionReasons },
      });
    }
  }

  // Filter eligible hospitals and sort by score ascending
  const eligibleEvaluations = evaluations
    .filter((e) => e.eligible && e.score !== undefined)
    .sort((a, b) => (a.score! - b.score!));

  if (eligibleEvaluations.length === 0) {
    logs.push({
      id: `log_hosp_none`,
      timestamp,
      ticketNumber: request.ticketNumber,
      type: 'NO_FEASIBLE_HOSPITAL',
      title: 'No Eligible Hospital Found',
      severity: 'CRITICAL',
      description: `No hospital meets all clinical requirements for request ${request.ticketNumber}.`,
    });
    return { evaluations, logs };
  }

  const selectedEval = eligibleEvaluations[0];
  const selectedHospital = hospitals.find((h) => h.id === selectedEval.hospitalId)!;

  logs.push({
    id: `log_hosp_selected_${selectedHospital.id}`,
    timestamp,
    ticketNumber: request.ticketNumber,
    type: 'HOSPITAL_SELECTED',
    title: `Hospital ${selectedHospital.name} Selected`,
    severity: 'INFO',
    description: `Selected ${selectedHospital.name} as optimal facility. Travel time: ${selectedEval.routeToHospital?.totalTravelTimeMinutes} mins, Distance: ${selectedEval.routeToHospital?.totalDistanceKm} km.`,
    metadata: {
      selectedHospitalId: selectedHospital.id,
      selectedHospitalName: selectedHospital.name,
      score: selectedEval.score,
    },
  });

  return {
    selectedHospital,
    selectedEvaluation: selectedEval,
    evaluations,
    logs,
  };
}

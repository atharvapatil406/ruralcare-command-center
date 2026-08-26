import { describe, it, expect, beforeEach } from 'vitest';
import { Graph } from '../algorithms/graph';
import { selectBestHospital } from '../algorithms/hospitalSelector';
import { allocateBestAmbulance } from '../algorithms/ambulanceAllocator';
import { processEmergencyDispatch } from '../algorithms/dispatchEngine';
import {
  EmergencyRequest,
  Hospital,
} from '../types/domain';
import {
  MOCK_NODES,
  MOCK_EDGES,
  MOCK_HOSPITALS,
  MOCK_AMBULANCES,
  MOCK_VILLAGES,
  MOCK_EMERGENCY_REQUESTS,
} from '../data/mockData';

describe('Dispatch Engine & Hospital Selection Tests', () => {
  let graph: Graph;

  beforeEach(() => {
    graph = Graph.fromData(MOCK_NODES, MOCK_EDGES);
  });

  it('should REJECT nearest hospital (Hospital B) for Cardiology due to missing cardiologist and SELECT Hospital C', () => {
    const cardReq: EmergencyRequest = {
      id: 'req_card',
      ticketNumber: 'ER-1042',
      villageId: 'V_A',
      villageName: 'Village A',
      severity: 'CRITICAL',
      requiredSpecialty: 'Cardiology',
      requiredMedicine: 'Cardiac Kit',
      createdTime: '14:28:23',
      slaMinutes: 15,
      elapsedSeconds: 222,
      status: 'PENDING',
    };

    // Candidates: Hospital B (10km) vs Hospital C (25km)
    const hospitalB = MOCK_HOSPITALS.find((h) => h.id === 'H_B')!;
    const hospitalC = MOCK_HOSPITALS.find((h) => h.id === 'H_C')!;

    const result = selectBestHospital(cardReq, [hospitalB, hospitalC], 'node_V_A', graph);

    // Hospital B (Mercy Rural, 10km away) MUST be rejected
    const hospBEval = result.evaluations.find((e) => e.hospitalId === 'H_B')!;
    expect(hospBEval.eligible).toBe(false);
    expect(hospBEval.hasSpecialist).toBe(false);
    expect(hospBEval.rejectionReasons[0]).toContain('Specialist Cardiology unavailable');

    // Hospital C (Central General, 25km away) MUST be selected
    expect(result.selectedHospital?.id).toBe('H_C');
    const hospCEval = result.evaluations.find((e) => e.hospitalId === 'H_C')!;
    expect(hospCEval.eligible).toBe(true);
    expect(hospCEval.hasSpecialist).toBe(true);
    expect(hospCEval.hasBed).toBe(true);
    expect(hospCEval.hasMedicine).toBe(true);
  });

  it('should REJECT a hospital with 0 available beds', () => {
    const fullHospital: Hospital = {
      id: 'H_FULL',
      name: 'Full Hospital',
      nodeId: 'node_H_B',
      coordinates: { x: 220, y: 180 },
      availableBeds: 0, // No beds
      totalBeds: 100,
      level: 'General',
      specialists: [
        {
          id: 's_full',
          doctorName: 'Dr. Available',
          type: 'Cardiology',
          availabilityStatus: 'Available',
          hospitalId: 'H_FULL',
        },
      ],
      medicines: [],
    };

    const cardReq: EmergencyRequest = {
      id: 'req_test',
      ticketNumber: 'ER-TEST',
      villageId: 'V_A',
      villageName: 'Village A',
      severity: 'CRITICAL',
      requiredSpecialty: 'Cardiology',
      requiredMedicine: '',
      createdTime: '14:00:00',
      slaMinutes: 15,
      elapsedSeconds: 100,
      status: 'PENDING',
    };

    const result = selectBestHospital(cardReq, [fullHospital], 'node_V_A', graph);
    expect(result.evaluations[0].eligible).toBe(false);
    expect(result.evaluations[0].hasBed).toBe(false);
    expect(result.evaluations[0].rejectionReasons).toContain('No emergency beds available (0/100)');
  });

  it('should REJECT a hospital with depleted required medicine', () => {
    const depletedMedHospital: Hospital = {
      id: 'H_NOMED',
      name: 'Depleted Medicine Hospital',
      nodeId: 'node_H_B',
      coordinates: { x: 220, y: 180 },
      availableBeds: 50,
      totalBeds: 100,
      level: 'General',
      specialists: [
        {
          id: 's_med',
          doctorName: 'Dr. Available',
          type: 'Cardiology',
          availabilityStatus: 'Available',
          hospitalId: 'H_NOMED',
        },
      ],
      medicines: [
        {
          id: 'med_depleted',
          name: 'Cardiac Kit',
          availableQuantity: 0,
          requiredQuantity: 10,
          category: 'Emergency',
          status: 'Depleted',
        },
      ],
    };

    const medReq: EmergencyRequest = {
      id: 'req_med',
      ticketNumber: 'ER-MED',
      villageId: 'V_A',
      villageName: 'Village A',
      severity: 'CRITICAL',
      requiredSpecialty: 'Cardiology',
      requiredMedicine: 'Cardiac Kit',
      createdTime: '14:00:00',
      slaMinutes: 15,
      elapsedSeconds: 100,
      status: 'PENDING',
    };

    const result = selectBestHospital(medReq, [depletedMedHospital], 'node_V_A', graph);
    expect(result.evaluations[0].eligible).toBe(false);
    expect(result.evaluations[0].hasMedicine).toBe(false);
    expect(result.evaluations[0].rejectionReasons[0]).toContain('unavailable/depleted');
  });

  it('should REJECT unreachable hospital due to road blockages', () => {
    // Isolate Hospital E in graph by blocking all connected edges (e22, e32, e30)
    graph.setEdgeBlocked('e22', true);
    graph.setEdgeBlocked('e32', true);
    graph.setEdgeBlocked('e30', true);

    const req: EmergencyRequest = {
      id: 'req_unreachable',
      ticketNumber: 'ER-UNR',
      villageId: 'V_H',
      villageName: 'Village H',
      severity: 'ROUTINE',
      requiredSpecialty: 'General Surgery',
      requiredMedicine: '',
      createdTime: '14:00:00',
      slaMinutes: 60,
      elapsedSeconds: 100,
      status: 'PENDING',
    };

    const hospE = MOCK_HOSPITALS.find((h) => h.id === 'H_E')!;
    const result = selectBestHospital(req, [hospE], 'node_V_H', graph);

    expect(result.evaluations[0].eligible).toBe(false);
    expect(result.evaluations[0].isReachable).toBe(false);
    expect(result.evaluations[0].rejectionReasons).toContain(
      'Facility unreachable by road network (road blockages)'
    );
  });

  it('should IGNORE ambulances in MAINTENANCE status and occupied status', () => {
    const req: EmergencyRequest = {
      id: 'req_amb',
      ticketNumber: 'ER-AMB',
      villageId: 'V_A',
      villageName: 'Village A',
      severity: 'URGENT',
      requiredSpecialty: 'Trauma Surgery',
      requiredMedicine: '',
      createdTime: '14:00:00',
      slaMinutes: 30,
      elapsedSeconds: 100,
      status: 'PENDING',
    };

    const result = allocateBestAmbulance(req, MOCK_AMBULANCES, 'node_V_A', graph);

    // AMB-04 (MAINTENANCE) MUST be rejected
    const amb04Eval = result.evaluations.find((e) => e.code === 'AMB-04')!;
    expect(amb04Eval.eligible).toBe(false);
    expect(amb04Eval.rejectionReason).toContain('MAINTENANCE');

    // AMB-07 (EN_ROUTE / occupied) MUST be rejected
    const amb07Eval = result.evaluations.find((e) => e.code === 'AMB-07')!;
    expect(amb07Eval.eligible).toBe(false);
    expect(amb07Eval.rejectionReason).toContain('occupied / assigned');

    // AMB-02 (AVAILABLE at H_B, 10km / 12 mins response time) MUST be selected as closest available unit
    expect(result.selectedAmbulance?.code).toBe('AMB-02');
    expect(result.selectedEvaluation?.eligible).toBe(true);
    expect(result.selectedEvaluation?.responseTimeMinutes).toBe(12);
  });

  it('should SELECT the closest available feasible ambulance', () => {
    const req: EmergencyRequest = {
      id: 'req_closest',
      ticketNumber: 'ER-CLOSEST',
      villageId: 'V_B',
      villageName: 'Village B',
      severity: 'URGENT',
      requiredSpecialty: 'General Surgery',
      requiredMedicine: '',
      createdTime: '14:00:00',
      slaMinutes: 30,
      elapsedSeconds: 100,
      status: 'PENDING',
    };

    const result = allocateBestAmbulance(req, MOCK_AMBULANCES, 'node_V_B', graph);

    // AMB-02 is stationed at node_H_B (5km from Village B) vs AMB-01 at node_H_A (20km from Village B)
    expect(result.selectedAmbulance?.code).toBe('AMB-02');
  });

  it('should process full ER-1042 dispatch decision correctly and deterministically for Hospital B vs Hospital C', () => {
    const requestER1042 = MOCK_EMERGENCY_REQUESTS.find((r) => r.ticketNumber === 'ER-1042')!;
    const hospitalB = MOCK_HOSPITALS.find((h) => h.id === 'H_B')!;
    const hospitalC = MOCK_HOSPITALS.find((h) => h.id === 'H_C')!;

    const decision = processEmergencyDispatch(
      requestER1042,
      MOCK_VILLAGES,
      [hospitalB, hospitalC],
      MOCK_AMBULANCES,
      graph
    );

    expect(decision).toBeDefined();
    expect(decision?.ticketNumber).toBe('ER-1042');
    expect(decision?.selectedHospitalId).toBe('H_C');
    expect(decision?.selectedHospitalName).toContain('Central General Hospital');
    expect(decision?.selectedAmbulanceCode).toBe('AMB-02');
    expect(decision?.estimatedResponseTimeMinutes).toBe(12); // AMB-02 at H_B -> J_1 -> V_A = 12m
    expect(decision?.estimatedTransportTimeMinutes).toBe(30); // V_A -> J_1 -> J_2 -> H_C = 30m
    expect(decision?.totalEstimatedTimeMinutes).toBe(42);
    expect(decision?.decisionLogs.length).toBeGreaterThan(3);
  });
});

import { describe, it, expect, beforeEach } from 'vitest';
import { Graph } from '../algorithms/graph';
import { processEmergencyDispatch } from '../algorithms/dispatchEngine';
import {
  MOCK_NODES,
  MOCK_EDGES,
  MOCK_HOSPITALS,
  MOCK_AMBULANCES,
  MOCK_VILLAGES,
  MOCK_EMERGENCY_REQUESTS,
} from '../data/mockData';

describe('React Simulation State & Dispatch Integration Tests', () => {
  let graph: Graph;

  beforeEach(() => {
    graph = Graph.fromData(MOCK_NODES, MOCK_EDGES);
  });

  it('should execute real dispatch engine for ER-1042 and select Hospital C', () => {
    const reqER1042 = MOCK_EMERGENCY_REQUESTS.find((r) => r.ticketNumber === 'ER-1042')!;
    const hospB = MOCK_HOSPITALS.find((h) => h.id === 'H_B')!;
    const hospC = MOCK_HOSPITALS.find((h) => h.id === 'H_C')!;

    const decision = processEmergencyDispatch(
      reqER1042,
      MOCK_VILLAGES,
      [hospB, hospC],
      MOCK_AMBULANCES,
      graph
    );

    expect(decision).toBeDefined();
    expect(decision?.ticketNumber).toBe('ER-1042');
    expect(decision?.selectedHospitalId).toBe('H_C');
    expect(decision?.selectedHospitalName).toContain('Central General Hospital');
    expect(decision?.selectedAmbulanceCode).toBe('AMB-02');
  });

  it('should populate detailed decision logs during dispatch execution', () => {
    const reqER1042 = MOCK_EMERGENCY_REQUESTS.find((r) => r.ticketNumber === 'ER-1042')!;
    const hospB = MOCK_HOSPITALS.find((h) => h.id === 'H_B')!;
    const hospC = MOCK_HOSPITALS.find((h) => h.id === 'H_C')!;

    const decision = processEmergencyDispatch(
      reqER1042,
      MOCK_VILLAGES,
      [hospB, hospC],
      MOCK_AMBULANCES,
      graph
    );

    expect(decision?.decisionLogs.length).toBeGreaterThan(3);

    // Verify rejection log entry for Hospital B
    const hospBLog = decision?.decisionLogs.find((l) => l.title.includes('Mercy Rural'));
    expect(hospBLog).toBeDefined();
    expect(hospBLog?.description).toContain('REJECTED');

    // Verify eligibility log entry for Hospital C
    const hospCLog = decision?.decisionLogs.find((l) => l.title.includes('Central General'));
    expect(hospCLog).toBeDefined();
    expect(hospCLog?.description).toContain('ELIGIBLE');
  });

  it('should trigger dynamic rerouting when road closure occurs', () => {
    const reqER1042 = MOCK_EMERGENCY_REQUESTS.find((r) => r.ticketNumber === 'ER-1042')!;
    const hospB = MOCK_HOSPITALS.find((h) => h.id === 'H_B')!;
    const hospC = MOCK_HOSPITALS.find((h) => h.id === 'H_C')!;

    const initialDecision = processEmergencyDispatch(
      reqER1042,
      MOCK_VILLAGES,
      [hospB, hospC],
      MOCK_AMBULANCES,
      graph
    );

    // Block edge e5 (J_1 -> J_2 ridge connector)
    graph.setEdgeBlocked('e5', true);

    const reroutedDecision = processEmergencyDispatch(
      reqER1042,
      MOCK_VILLAGES,
      [hospB, hospC],
      MOCK_AMBULANCES,
      graph
    );

    expect(reroutedDecision).toBeDefined();
    expect(reroutedDecision?.routePatientToHospital.path).not.toEqual(
      initialDecision?.routePatientToHospital.path
    );
    expect(reroutedDecision?.totalEstimatedTimeMinutes).toBeGreaterThan(
      initialDecision!.totalEstimatedTimeMinutes
    );
  });
});

import { describe, it, expect } from 'vitest';
import { PriorityQueue } from '../algorithms/priorityQueue';
import { calculatePriorityScore, compareEmergencyRequests } from '../algorithms/emergencyPriority';
import { EmergencyRequest } from '../types/domain';
import { MOCK_EMERGENCY_REQUESTS } from '../data/mockData';

describe('PriorityQueue Unit Tests', () => {
  it('should handle an empty queue correctly', () => {
    const pq = new PriorityQueue<number>((a, b) => a - b);
    expect(pq.isEmpty()).toBe(true);
    expect(pq.size()).toBe(0);
    expect(pq.peek()).toBeUndefined();
    expect(pq.pop()).toBeUndefined();
  });

  it('should handle a single item correctly', () => {
    const pq = new PriorityQueue<number>((a, b) => a - b);
    pq.push(42);
    expect(pq.isEmpty()).toBe(false);
    expect(pq.size()).toBe(1);
    expect(pq.peek()).toBe(42);
    expect(pq.pop()).toBe(42);
    expect(pq.isEmpty()).toBe(true);
  });

  it('should pop elements in correct priority order (min-heap)', () => {
    const pq = new PriorityQueue<number>((a, b) => a - b);
    const numbers = [45, 12, 89, 3, 27, 64];
    numbers.forEach((n) => pq.push(n));

    expect(pq.size()).toBe(6);
    expect(pq.peek()).toBe(3);

    const popped: number[] = [];
    while (!pq.isEmpty()) {
      popped.push(pq.pop()!);
    }

    expect(popped).toEqual([3, 12, 27, 45, 64, 89]);
  });

  it('should correctly order requests with multiple severities (CRITICAL > URGENT > ROUTINE)', () => {
    const pq = new PriorityQueue<EmergencyRequest>(compareEmergencyRequests);

    const routineReq: EmergencyRequest = {
      id: 'r1',
      ticketNumber: 'ER-001',
      villageId: 'V1',
      villageName: 'Village 1',
      severity: 'ROUTINE',
      requiredSpecialty: 'General Surgery',
      requiredMedicine: 'Aspirin',
      createdTime: '10:00:00',
      slaMinutes: 60,
      elapsedSeconds: 100,
      status: 'PENDING',
    };

    const urgentReq: EmergencyRequest = {
      id: 'r2',
      ticketNumber: 'ER-002',
      villageId: 'V2',
      villageName: 'Village 2',
      severity: 'URGENT',
      requiredSpecialty: 'Trauma Surgery',
      requiredMedicine: 'Antibiotics',
      createdTime: '10:05:00',
      slaMinutes: 30,
      elapsedSeconds: 100,
      status: 'PENDING',
    };

    const criticalReq: EmergencyRequest = {
      id: 'r3',
      ticketNumber: 'ER-003',
      villageId: 'V3',
      villageName: 'Village 3',
      severity: 'CRITICAL',
      requiredSpecialty: 'Cardiology',
      requiredMedicine: 'Cardiac Kit',
      createdTime: '10:10:00',
      slaMinutes: 15,
      elapsedSeconds: 100,
      status: 'PENDING',
    };

    pq.push(routineReq);
    pq.push(urgentReq);
    pq.push(criticalReq);

    expect(pq.pop()?.ticketNumber).toBe('ER-003'); // CRITICAL
    expect(pq.pop()?.ticketNumber).toBe('ER-002'); // URGENT
    expect(pq.pop()?.ticketNumber).toBe('ER-001'); // ROUTINE
  });

  it('should elevate priority under SLA time pressure', () => {
    const pq = new PriorityQueue<EmergencyRequest>(compareEmergencyRequests);

    const freshUrgent: EmergencyRequest = {
      id: 'u1',
      ticketNumber: 'ER-101',
      villageId: 'V1',
      villageName: 'Village 1',
      severity: 'URGENT',
      requiredSpecialty: 'Trauma Surgery',
      requiredMedicine: 'Antibiotics',
      createdTime: '10:00:00',
      slaMinutes: 30,
      elapsedSeconds: 60, // Only 1 min elapsed
      status: 'PENDING',
    };

    const overdueUrgent: EmergencyRequest = {
      id: 'u2',
      ticketNumber: 'ER-102',
      villageId: 'V2',
      villageName: 'Village 2',
      severity: 'URGENT',
      requiredSpecialty: 'Trauma Surgery',
      requiredMedicine: 'Antibiotics',
      createdTime: '09:30:00',
      slaMinutes: 30,
      elapsedSeconds: 1750, // 29+ mins elapsed (high SLA pressure)
      status: 'PENDING',
    };

    pq.push(freshUrgent);
    pq.push(overdueUrgent);

    expect(pq.pop()?.ticketNumber).toBe('ER-102'); // Overdue URGENT higher than fresh URGENT
    expect(pq.pop()?.ticketNumber).toBe('ER-101');
  });

  it('should maintain FIFO order for equivalent priority requests', () => {
    const pq = new PriorityQueue<EmergencyRequest>(compareEmergencyRequests);

    const reqA: EmergencyRequest = {
      id: 'a1',
      ticketNumber: 'ER-201',
      villageId: 'V1',
      villageName: 'Village 1',
      severity: 'URGENT',
      requiredSpecialty: 'Pediatrics',
      requiredMedicine: 'Antibiotics',
      createdTime: '10:00:00',
      slaMinutes: 30,
      elapsedSeconds: 300,
      status: 'PENDING',
    };

    const reqB: EmergencyRequest = {
      id: 'a2',
      ticketNumber: 'ER-202',
      villageId: 'V2',
      villageName: 'Village 2',
      severity: 'URGENT',
      requiredSpecialty: 'Pediatrics',
      requiredMedicine: 'Antibiotics',
      createdTime: '10:00:00',
      slaMinutes: 30,
      elapsedSeconds: 300,
      status: 'PENDING',
    };

    pq.push(reqB);
    pq.push(reqA);

    expect(pq.pop()?.ticketNumber).toBe('ER-201'); // Earlier ticket first
    expect(pq.pop()?.ticketNumber).toBe('ER-202');
  });

  it('should correctly prioritize the 5 mock emergencies', () => {
    const pq = new PriorityQueue<EmergencyRequest>(compareEmergencyRequests);
    MOCK_EMERGENCY_REQUESTS.forEach((req) => pq.push(req));

    const orderedTickets = pq.toArray().map((r) => r.ticketNumber);

    // Expected order:
    // ER-1048 (CRITICAL, 1020s elapsed / 1200s SLA => highest SLA pressure)
    // ER-1042 (CRITICAL, 222s elapsed / 900s SLA)
    // ER-1045 (URGENT, 525s elapsed)
    // ER-1052 (URGENT, 55s elapsed)
    // ER-1050 (ROUTINE, 120s elapsed)
    expect(orderedTickets).toEqual(['ER-1048', 'ER-1042', 'ER-1045', 'ER-1052', 'ER-1050']);
  });
});

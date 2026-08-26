import { PriorityQueue } from './priorityQueue';
import { calculatePriorityScore, compareEmergencyRequests } from './emergencyPriority';
import { MOCK_EMERGENCY_REQUESTS } from '../data/mockData';

export function runPriorityQueueDemo() {
  console.log('=== RURALCARE EMERGENCY PRIORITY QUEUE EVALUATION ===\n');

  const pq = new PriorityQueue(compareEmergencyRequests);

  // Push all mock emergencies into queue
  MOCK_EMERGENCY_REQUESTS.forEach((req) => {
    const score = calculatePriorityScore(req);
    console.log(
      `Pushing Request ${req.ticketNumber} [${req.severity}] - Specialty: ${req.requiredSpecialty}, Elapsed: ${req.elapsedSeconds}s, SLA: ${req.slaMinutes}m -> Score: ${score}`
    );
    pq.push(req);
  });

  console.log('\n--- EXTRACTION SEQUENCE (Highest Priority First) ---');
  let rank = 1;
  const orderedList = [];
  while (!pq.isEmpty()) {
    const req = pq.pop()!;
    const score = calculatePriorityScore(req);
    console.log(
      `#${rank}: ${req.ticketNumber} | Severity: ${req.severity} | Village: ${req.villageName} | Specialty: ${req.requiredSpecialty} | Score: ${score}`
    );
    orderedList.push({ rank, ticketNumber: req.ticketNumber, severity: req.severity, score });
    rank++;
  }

  return orderedList;
}

// Execute if run directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runPriorityQueueDemo();
}

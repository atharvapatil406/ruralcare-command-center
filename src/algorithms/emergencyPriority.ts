import { EmergencyRequest } from '../types/domain';

/**
 * Calculates a deterministic priority score for an EmergencyRequest.
 * Higher scores represent higher urgency.
 *
 * Scoring factors:
 * 1. Base Severity Weight:
 *    - CRITICAL: 10,000 pts
 *    - URGENT: 5,000 pts
 *    - ROUTINE: 1,000 pts
 * 2. SLA Pressure Score:
 *    - Ratio = elapsedSeconds / (slaMinutes * 60)
 *    - Pressure = (ratio ^ 1.5) * 2000
 * 3. Waiting Time Weight:
 *    - bonus = elapsedSeconds * 0.5
 */
export function calculatePriorityScore(request: EmergencyRequest): number {
  let baseScore = 0;
  switch (request.severity) {
    case 'CRITICAL':
      baseScore = 10000;
      break;
    case 'URGENT':
      baseScore = 5000;
      break;
    case 'ROUTINE':
      baseScore = 1000;
      break;
  }

  const slaSeconds = Math.max(1, request.slaMinutes * 60);
  const slaRatio = request.elapsedSeconds / slaSeconds;
  const slaPressureScore = Math.pow(slaRatio, 1.5) * 2000;
  const waitingTimeScore = request.elapsedSeconds * 0.5;

  return Math.round((baseScore + slaPressureScore + waitingTimeScore) * 100) / 100;
}

/**
 * Comparator for EmergencyRequests.
 * Returns negative if request `a` has HIGHER priority than request `b`.
 * Deterministic FIFO tie-breaking is enforced when priority scores match.
 */
export function compareEmergencyRequests(a: EmergencyRequest, b: EmergencyRequest): number {
  const scoreA = calculatePriorityScore(a);
  const scoreB = calculatePriorityScore(b);

  if (scoreA !== scoreB) {
    return scoreB - scoreA; // Higher score comes first in Min-Heap comparator
  }

  // FIFO Tie-Breaker: Earlier ticketNumber comes first
  return a.ticketNumber.localeCompare(b.ticketNumber);
}

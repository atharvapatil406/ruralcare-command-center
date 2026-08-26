import { Graph } from './graph';
import { GraphNode, GraphEdge } from '../types/domain';
import { PriorityQueue } from './priorityQueue';

export type CostMetric = 'time' | 'distance';

export interface AStarResult {
  found: boolean;
  path: string[];
  pathNodes: GraphNode[];
  totalDistanceKm: number;
  totalTravelTimeMinutes: number;
  nodesExplored: number;
  costMetric: CostMetric;
  totalCost: number;
}

interface OpenSetNode {
  nodeId: string;
  fScore: number;
}

/**
 * ============================================================================
 * A* (A-Star) SHORTEST PATH ROUTING ENGINE
 * ============================================================================
 *
 * WHY A* IS USED FOR RURALCARE:
 * A* is an informed search algorithm that finds the mathematically optimal (shortest)
 * path across a road graph significantly faster than unguided Dijkstra. By combining
 * the actual travel cost incurred so far (g(n)) with an optimistic heuristic estimate
 * of the remaining distance to the destination (h(n)), A* directs path expansion towards
 * the target destination, minimizing cognitive and computational latency during critical dispatch.
 *
 * FORMULA: f(n) = g(n) + h(n)
 * - g(n): Exact accumulated path cost from start node to node n (travel time in minutes or distance in km).
 * - h(n): Admissible Euclidean distance heuristic estimating remaining cost from node n to destination.
 * - f(n): Total estimated cost of the cheapest solution through node n.
 *
 * ADMISSIBILITY & OPTIMALITY:
 * The heuristic h(n) is admissible because Euclidean straight-line distance is guaranteed to be
 * less than or equal to actual road distance/time (h(n) <= h*(n)). This guarantees A* finds the
 * optimal shortest path.
 *
 * HANDLING BLOCKED ROADS:
 * Closed or blocked road segments (e.g. landslides, flooded roads) have edge.blocked === true.
 * During neighbor expansion, blocked edges are filtered out in O(1) time, automatically steering
 * the algorithm to recalculate viable alternative routes.
 *
 * TIME COMPLEXITY: O(E log V) where V is the number of nodes and E is the number of road edges.
 * SPACE COMPLEXITY: O(V) to store search state (open set heap, gScore, fScore, cameFrom maps).
 */

export function findShortestPath(
  graph: Graph,
  startNodeId: string,
  goalNodeId: string,
  metric: CostMetric = 'time'
): AStarResult {
  const startNode = graph.getNode(startNodeId);
  const goalNode = graph.getNode(goalNodeId);

  // Return non-path result if start or goal node doesn't exist
  if (!startNode || !goalNode) {
    return {
      found: false,
      path: [],
      pathNodes: [],
      totalDistanceKm: 0,
      totalTravelTimeMinutes: 0,
      nodesExplored: 0,
      costMetric: metric,
      totalCost: Infinity,
    };
  }

  // Trivial case: Start is destination
  if (startNodeId === goalNodeId) {
    return {
      found: true,
      path: [startNodeId],
      pathNodes: [startNode],
      totalDistanceKm: 0,
      totalTravelTimeMinutes: 0,
      nodesExplored: 1,
      costMetric: metric,
      totalCost: 0,
    };
  }

  // Admissible Euclidean heuristic function
  const heuristic = (nodeA: GraphNode, nodeB: GraphNode): number => {
    const dx = nodeA.coordinates.x - nodeB.coordinates.x;
    const dy = nodeA.coordinates.y - nodeB.coordinates.y;
    const euclideanPx = Math.sqrt(dx * dx + dy * dy);
    // Scaling factor (0.04) ensures h(n) <= actual road travel time/distance
    return euclideanPx * 0.04;
  };

  // Open set priority queue ordered by fScore ascending
  const openSet = new PriorityQueue<OpenSetNode>((a, b) => a.fScore - b.fScore);

  // gScore: Map of node ID -> exact cost from start
  const gScore = new Map<string, number>();

  // cameFrom: Map of node ID -> { parentId, edge } for path reconstruction
  const cameFrom = new Map<string, { parentId: string; edge: GraphEdge }>();

  // Closed set to avoid re-expanding evaluated nodes
  const closedSet = new Set<string>();

  // Initialize start node
  gScore.set(startNodeId, 0);
  const initialF = heuristic(startNode, goalNode);
  openSet.push({ nodeId: startNodeId, fScore: initialF });

  let nodesExplored = 0;

  while (!openSet.isEmpty()) {
    const current = openSet.pop()!;
    const currentId = current.nodeId;

    if (closedSet.has(currentId)) {
      continue;
    }

    closedSet.add(currentId);
    nodesExplored++;

    // Goal reached! Reconstruct optimal route
    if (currentId === goalNodeId) {
      return reconstructPath(
        graph,
        cameFrom,
        startNodeId,
        goalNodeId,
        nodesExplored,
        metric
      );
    }

    const currentNode = graph.getNode(currentId)!;
    const neighbors = graph.getNeighbors(currentId, false); // Filters out blocked roads

    for (const neighbor of neighbors) {
      const neighborId = neighbor.targetNodeId;

      if (closedSet.has(neighborId)) {
        continue;
      }

      const edgeCost =
        metric === 'time'
          ? neighbor.edge.travelTimeMinutes
          : neighbor.edge.distanceKm;

      const tentativeG = (gScore.get(currentId) ?? Infinity) + edgeCost;

      if (tentativeG < (gScore.get(neighborId) ?? Infinity)) {
        cameFrom.set(neighborId, { parentId: currentId, edge: neighbor.edge });
        gScore.set(neighborId, tentativeG);

        const neighborNode = graph.getNode(neighborId)!;
        const f = tentativeG + heuristic(neighborNode, goalNode);
        openSet.push({ nodeId: neighborId, fScore: f });
      }
    }
  }

  // No path exists
  return {
    found: false,
    path: [],
    pathNodes: [],
    totalDistanceKm: 0,
    totalTravelTimeMinutes: 0,
    nodesExplored,
    costMetric: metric,
    totalCost: Infinity,
  };
}

/**
 * Reconstructs the ordered path node list and computes total path distance/time metrics.
 */
function reconstructPath(
  graph: Graph,
  cameFrom: Map<string, { parentId: string; edge: GraphEdge }>,
  startNodeId: string,
  goalNodeId: string,
  nodesExplored: number,
  metric: CostMetric
): AStarResult {
  const path: string[] = [goalNodeId];
  let totalDistanceKm = 0;
  let totalTravelTimeMinutes = 0;
  let currentId = goalNodeId;

  while (currentId !== startNodeId) {
    const prev = cameFrom.get(currentId);
    if (!prev) break;
    totalDistanceKm += prev.edge.distanceKm;
    totalTravelTimeMinutes += prev.edge.travelTimeMinutes;
    currentId = prev.parentId;
    path.unshift(currentId);
  }

  const pathNodes = path.map((id) => graph.getNode(id)!);
  const totalCost = metric === 'time' ? totalTravelTimeMinutes : totalDistanceKm;

  return {
    found: true,
    path,
    pathNodes,
    totalDistanceKm: Math.round(totalDistanceKm * 100) / 100,
    totalTravelTimeMinutes: Math.round(totalTravelTimeMinutes * 100) / 100,
    nodesExplored,
    costMetric: metric,
    totalCost: Math.round(totalCost * 100) / 100,
  };
}

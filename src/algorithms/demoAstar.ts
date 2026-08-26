import { Graph } from './graph';
import { findShortestPath } from './astar';
import { MOCK_NODES, MOCK_EDGES } from '../data/mockData';

export function runAStarDemo() {
  console.log('=== RURALCARE A* ROUTING ENGINE BENCHMARK & DEMO ===\n');

  const graph = Graph.fromData(MOCK_NODES, MOCK_EDGES);

  console.log(`Graph initialized: ${graph.getNodes().length} Nodes, ${graph.getEdges().length} Edges\n`);

  // Scenario 1: Village A -> Hospital B (Geographically closer)
  console.log('--- SCENARIO 1: Village A -> Hospital B ---');
  const routeHB = findShortestPath(graph, 'node_V_A', 'node_H_B', 'time');
  console.log(`Path: ${routeHB.path.join(' -> ')}`);
  console.log(`Total Distance: ${routeHB.totalDistanceKm} km`);
  console.log(`Total Travel Time: ${routeHB.totalTravelTimeMinutes} mins`);
  console.log(`Nodes Explored: ${routeHB.nodesExplored}\n`);

  // Scenario 2: Village A -> Hospital C (Specialty Cardiology destination)
  console.log('--- SCENARIO 2: Village A -> Hospital C (Primary Demo Route) ---');
  const routeHC = findShortestPath(graph, 'node_V_A', 'node_H_C', 'time');
  console.log(`Path Node Names: ${routeHC.pathNodes.map((n) => n.name).join(' -> ')}`);
  console.log(`Path IDs: ${routeHC.path.join(' -> ')}`);
  console.log(`Total Distance: ${routeHC.totalDistanceKm} km`);
  console.log(`Total Travel Time: ${routeHC.totalTravelTimeMinutes} mins`);
  console.log(`Nodes Explored: ${routeHC.nodesExplored}\n`);

  // Scenario 3: Dynamic Rerouting (Block J1 -> J2 ridge road)
  console.log('--- SCENARIO 3: Dynamic Rerouting (Junction 1 -> Junction 2 blocked) ---');
  graph.setEdgeBlocked('e5', true);
  const routeRerouted = findShortestPath(graph, 'node_V_A', 'node_H_C', 'time');
  console.log(`Rerouted Path Node Names: ${routeRerouted.pathNodes.map((n) => n.name).join(' -> ')}`);
  console.log(`Total Distance: ${routeRerouted.totalDistanceKm} km`);
  console.log(`Total Travel Time: ${routeRerouted.totalTravelTimeMinutes} mins`);
  console.log(`Nodes Explored: ${routeRerouted.nodesExplored}\n`);

  return { routeHB, routeHC, routeRerouted };
}

// Execute if run directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runAStarDemo();
}

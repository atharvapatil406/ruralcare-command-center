import { describe, it, expect, beforeEach } from 'vitest';
import { Graph } from '../algorithms/graph';
import { findShortestPath } from '../algorithms/astar';
import { MOCK_NODES, MOCK_EDGES } from '../data/mockData';

describe('A* Shortest Path Routing Engine Tests', () => {
  let graph: Graph;

  beforeEach(() => {
    // Reconstruct fresh graph from deterministic mock data before each test
    graph = Graph.fromData(MOCK_NODES, MOCK_EDGES);
  });

  it('should find the optimal shortest path between Village A and Hospital B (10 km, 12 mins)', () => {
    // Village A (node_V_A) -> J1 (node_J_1) -> Hospital B (node_H_B)
    const result = findShortestPath(graph, 'node_V_A', 'node_H_B', 'time');

    expect(result.found).toBe(true);
    expect(result.path).toEqual(['node_V_A', 'node_J_1', 'node_H_B']);
    expect(result.totalDistanceKm).toBe(10); // 4km + 6km
    expect(result.totalTravelTimeMinutes).toBe(12); // 5m + 7m
    expect(result.nodesExplored).toBeGreaterThan(0);
  });

  it('should find the optimal shortest path between Village A and Hospital C (25 km, 30 mins)', () => {
    // Village A (node_V_A) -> J1 (node_J_1) -> J2 (node_J_2) -> Hospital C (node_H_C)
    const result = findShortestPath(graph, 'node_V_A', 'node_H_C', 'time');

    expect(result.found).toBe(true);
    expect(result.path).toEqual(['node_V_A', 'node_J_1', 'node_J_2', 'node_H_C']);
    expect(result.totalDistanceKm).toBe(25); // 4km + 12km + 9km
    expect(result.totalTravelTimeMinutes).toBe(30); // 5m + 14m + 11m
  });

  it('should handle start node equal to destination node', () => {
    const result = findShortestPath(graph, 'node_V_A', 'node_V_A', 'time');

    expect(result.found).toBe(true);
    expect(result.path).toEqual(['node_V_A']);
    expect(result.totalDistanceKm).toBe(0);
    expect(result.totalTravelTimeMinutes).toBe(0);
    expect(result.nodesExplored).toBe(1);
  });

  it('should ignore blocked roads during path finding', () => {
    // Edge e24 (J_3 -> J_4) is marked blocked: true in mock data
    // Route from Village C (node_V_C) -> Hospital D (node_H_D)
    const result = findShortestPath(graph, 'node_V_C', 'node_H_D', 'time');

    expect(result.found).toBe(true);
    // Path bypasses blocked edge e24 (node_J_3 -> node_J_4) via edge e29 (node_V_C -> node_J_4)
    expect(result.path).toEqual(['node_V_C', 'node_J_4', 'node_V_D', 'node_J_6', 'node_H_D']);
  });

  it('should dynamically reroute when an active edge is blocked', () => {
    // Initial optimal path from V_A to H_B is V_A -> J_1 -> H_B (12 mins)
    const initialResult = findShortestPath(graph, 'node_V_A', 'node_H_B', 'time');
    expect(initialResult.path).toEqual(['node_V_A', 'node_J_1', 'node_H_B']);

    // Block road segment J_1 -> H_B (edge e3)
    graph.setEdgeBlocked('e3', true);

    // Recalculate route
    const reroutedResult = findShortestPath(graph, 'node_V_A', 'node_H_B', 'time');

    expect(reroutedResult.found).toBe(true);
    expect(reroutedResult.path).not.toEqual(initialResult.path);
    // Alternative path: V_A -> J_1 -> H_A -> H_B
    expect(reroutedResult.path).toEqual(['node_V_A', 'node_J_1', 'node_H_A', 'node_H_B']);
    expect(reroutedResult.totalTravelTimeMinutes).toBeGreaterThan(initialResult.totalTravelTimeMinutes);
  });

  it('should return found: false when destination is completely unreachable', () => {
    // Add isolated node to graph
    graph.addNode({
      id: 'node_ISOLATED',
      name: 'Isolated Island Village',
      type: 'village',
      coordinates: { x: 999, y: 999 },
    });

    const result = findShortestPath(graph, 'node_V_A', 'node_ISOLATED', 'time');

    expect(result.found).toBe(false);
    expect(result.path).toEqual([]);
    expect(result.totalDistanceKm).toBe(0);
    expect(result.totalTravelTimeMinutes).toBe(0);
  });

  it('should yield deterministic identical results across multiple runs', () => {
    const run1 = findShortestPath(graph, 'node_V_A', 'node_H_C', 'time');
    const run2 = findShortestPath(graph, 'node_V_A', 'node_H_C', 'time');
    const run3 = findShortestPath(graph, 'node_V_A', 'node_H_C', 'time');

    expect(run1).toEqual(run2);
    expect(run2).toEqual(run3);
  });
});

import { GraphNode, GraphEdge } from '../types/domain';

export interface NeighborInfo {
  targetNodeId: string;
  edge: GraphEdge;
}

/**
 * Weighted Graph representation of the road network topology.
 * Supports dynamic node additions, weighted edges, road blockages, and neighbor traversal.
 */
export class Graph {
  private nodes: Map<string, GraphNode> = new Map();
  private edges: Map<string, GraphEdge> = new Map();
  private adjacencyList: Map<string, NeighborInfo[]> = new Map();

  /**
   * Adds a node (Village, Hospital, or Junction) to the graph.
   */
  addNode(node: GraphNode): void {
    this.nodes.set(node.id, node);
    if (!this.adjacencyList.has(node.id)) {
      this.adjacencyList.set(node.id, []);
    }
  }

  /**
   * Retrieves a node by ID.
   */
  getNode(id: string): GraphNode | undefined {
    return this.nodes.get(id);
  }

  /**
   * Returns all nodes in the graph.
   */
  getNodes(): GraphNode[] {
    return Array.from(this.nodes.values());
  }

  /**
   * Adds a weighted road edge to the graph (treated as bidirectional for road network traversal).
   */
  addEdge(edge: GraphEdge): void {
    this.edges.set(edge.id, edge);

    // Ensure nodes exist in adjacency map
    if (!this.adjacencyList.has(edge.from)) {
      this.adjacencyList.set(edge.from, []);
    }
    if (!this.adjacencyList.has(edge.to)) {
      this.adjacencyList.set(edge.to, []);
    }

    // Add bidirectional connections
    this.adjacencyList.get(edge.from)!.push({ targetNodeId: edge.to, edge });
    this.adjacencyList.get(edge.to)!.push({ targetNodeId: edge.from, edge });
  }

  /**
   * Retrieves an edge by ID.
   */
  getEdge(id: string): GraphEdge | undefined {
    return this.edges.get(id);
  }

  /**
   * Returns all edges in the graph.
   */
  getEdges(): GraphEdge[] {
    return Array.from(this.edges.values());
  }

  /**
   * Dynamically blocks or unblocks a road segment by edge ID.
   */
  setEdgeBlocked(edgeId: string, blocked: boolean): void {
    const edge = this.edges.get(edgeId);
    if (edge) {
      edge.blocked = blocked;
    }
  }

  /**
   * Retrieves adjacent nodes and connecting edges for a given node ID.
   * @param nodeId ID of the node to inspect.
   * @param includeBlocked If true, includes blocked roads; default false.
   */
  getNeighbors(nodeId: string, includeBlocked: boolean = false): NeighborInfo[] {
    const neighbors = this.adjacencyList.get(nodeId) || [];
    if (includeBlocked) {
      return neighbors;
    }
    return neighbors.filter((n) => !n.edge.blocked);
  }

  /**
   * Factory method to construct a Graph from arrays of GraphNodes and GraphEdges.
   */
  static fromData(nodes: GraphNode[], edges: GraphEdge[]): Graph {
    const graph = new Graph();
    nodes.forEach((n) => graph.addNode(n));
    edges.forEach((e) => graph.addEdge(e));
    return graph;
  }
}

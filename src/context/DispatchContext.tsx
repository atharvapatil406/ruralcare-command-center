import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { Graph } from '../algorithms/graph';
import { PriorityQueue } from '../algorithms/priorityQueue';
import { compareEmergencyRequests } from '../algorithms/emergencyPriority';
import { processEmergencyDispatch } from '../algorithms/dispatchEngine';
import {
  EmergencyRequest,
  Hospital,
  Ambulance,
  Medicine,
  DispatchDecision,
  DecisionLogEntry,
} from '../types/domain';
import {
  MOCK_NODES,
  MOCK_EDGES,
  MOCK_VILLAGES,
  MOCK_HOSPITALS,
  MOCK_AMBULANCES,
  MOCK_MEDICINES,
  MOCK_EMERGENCY_REQUESTS,
  MOCK_DECISION_LOGS,
} from '../data/mockData';

interface DispatchContextType {
  requests: EmergencyRequest[];
  selectedRequestId: string | null;
  selectedRequest: EmergencyRequest | undefined;
  prioritizedRequests: EmergencyRequest[];
  hospitals: Hospital[];
  ambulances: Ambulance[];
  medicines: Medicine[];
  graph: Graph;
  activeDispatch: DispatchDecision | null;
  decisionLogs: DecisionLogEntry[];
  isPlaying: boolean;
  simulationSpeed: '1x' | '2x' | '5x';
  formattedSimTime: string;
  blockedEdgeIds: string[];
  selectRequest: (id: string | null) => void;
  runDispatch: (id?: string) => DispatchDecision | undefined;
  toggleRoadClosure: (edgeId: string) => void;
  togglePlayPause: () => void;
  setSpeed: (speed: '1x' | '2x' | '5x') => void;
  resetSimulation: () => void;
}

const DispatchContext = createContext<DispatchContextType | undefined>(undefined);

export const DispatchProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [requests, setRequests] = useState<EmergencyRequest[]>(MOCK_EMERGENCY_REQUESTS);
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>('req_1042');
  const [hospitals, setHospitals] = useState<Hospital[]>(MOCK_HOSPITALS);
  const [ambulances, setAmbulances] = useState<Ambulance[]>(MOCK_AMBULANCES);
  const [medicines] = useState<Medicine[]>(MOCK_MEDICINES);
  const [activeDispatch, setActiveDispatch] = useState<DispatchDecision | null>(null);
  const [decisionLogs, setDecisionLogs] = useState<DecisionLogEntry[]>(MOCK_DECISION_LOGS);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simulationSpeed, setSimulationSpeed] = useState<'1x' | '2x' | '5x'>('1x');
  const [simTimeSeconds, setSimTimeSeconds] = useState<number>(14 * 3600 + 32 * 60 + 5); // 14:32:05

  // Instantiate Graph from deterministic mock data
  const graph = useMemo(() => Graph.fromData(MOCK_NODES, MOCK_EDGES), []);

  const [blockedEdgeIds, setBlockedEdgeIds] = useState<string[]>(['e24']);

  // Synchronize blocked edge states in graph
  useEffect(() => {
    MOCK_EDGES.forEach((e) => {
      const isBlocked = blockedEdgeIds.includes(e.id);
      graph.setEdgeBlocked(e.id, isBlocked);
    });
  }, [graph, blockedEdgeIds]);

  // Selected Emergency Request object
  const selectedRequest = useMemo(() => {
    return requests.find((r) => r.id === selectedRequestId || r.ticketNumber === selectedRequestId);
  }, [requests, selectedRequestId]);

  // Priority Queue computed list
  const prioritizedRequests = useMemo(() => {
    const pq = new PriorityQueue<EmergencyRequest>(compareEmergencyRequests);
    requests.forEach((r) => pq.push(r));
    return pq.toArray();
  }, [requests]);

  // Formatted simulation clock string HH:MM:SS
  const formattedSimTime = useMemo(() => {
    const hours = Math.floor(simTimeSeconds / 3600) % 24;
    const mins = Math.floor((simTimeSeconds % 3600) / 60);
    const secs = simTimeSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, [simTimeSeconds]);

  // Simulation timer progression
  useEffect(() => {
    if (!isPlaying) return;
    const speedMultiplier = simulationSpeed === '5x' ? 5 : simulationSpeed === '2x' ? 2 : 1;
    const interval = setInterval(() => {
      setSimTimeSeconds((prev) => prev + 1);
    }, 1000 / speedMultiplier);
    return () => clearInterval(interval);
  }, [isPlaying, simulationSpeed]);

  // Select an emergency request
  const selectRequest = (id: string | null) => {
    setSelectedRequestId(id);
  };

  // Run Real Dispatch Engine
  const runDispatch = (targetId?: string): DispatchDecision | undefined => {
    const idToDispatch = targetId || selectedRequestId || 'req_1042';
    const req = requests.find((r) => r.id === idToDispatch || r.ticketNumber === idToDispatch);
    if (!req) return undefined;

    const decision = processEmergencyDispatch(
      req,
      MOCK_VILLAGES,
      hospitals,
      ambulances,
      graph,
      formattedSimTime
    );

    if (decision) {
      setActiveDispatch(decision);
      setSelectedRequestId(req.id);

      // Append new decision log entries to system logs
      setDecisionLogs((prevLogs) => {
        const existingIds = new Set(prevLogs.map((l) => l.id));
        const newLogs = decision.decisionLogs.filter((l) => !existingIds.has(l.id));
        return [...newLogs, ...prevLogs];
      });

      // Update emergency request status to DISPATCHED
      setRequests((prevReqs) =>
        prevReqs.map((r) =>
          r.id === req.id
            ? {
                ...r,
                status: 'DISPATCHED',
                assignedAmbulanceId: decision.selectedAmbulanceId,
                assignedHospitalId: decision.selectedHospitalId,
              }
            : r
        )
      );

      // Update allocated ambulance status to EN_ROUTE
      setAmbulances((prevAmbs) =>
        prevAmbs.map((a) =>
          a.id === decision.selectedAmbulanceId
            ? {
                ...a,
                status: 'EN_ROUTE',
                assignedRequestId: req.id,
                etaMinutes: decision.estimatedResponseTimeMinutes,
                patientInfo: `${req.ticketNumber} Patient - ${req.requiredSpecialty}`,
              }
            : a
        )
      );
    }

    return decision;
  };

  // Dynamic Road Closure Simulation
  const toggleRoadClosure = (edgeId: string) => {
    setBlockedEdgeIds((prev) => {
      const isCurrentlyBlocked = prev.includes(edgeId);
      const nextBlocked = isCurrentlyBlocked
        ? prev.filter((id) => id !== edgeId)
        : [...prev, edgeId];

      graph.setEdgeBlocked(edgeId, !isCurrentlyBlocked);

      // Log road blockage event
      const logEntry: DecisionLogEntry = {
        id: `log_block_${Date.now()}`,
        timestamp: formattedSimTime,
        ticketNumber: selectedRequest?.ticketNumber || 'SYSTEM',
        type: 'ROAD_BLOCKAGE_TOGGLED',
        title: isCurrentlyBlocked ? 'Road Segment Reopened' : 'ROAD BLOCKAGE DETECTED',
        severity: isCurrentlyBlocked ? 'INFO' : 'WARNING',
        description: isCurrentlyBlocked
          ? `Road segment ${edgeId} reopened. Traffic flow restored.`
          : `Road segment ${edgeId} blocked! Invalidated previous routes. Re-routing emergency traffic via A*.`,
        metadata: { edgeId, blocked: !isCurrentlyBlocked },
      };

      setDecisionLogs((logs) => [logEntry, ...logs]);

      // If a dispatch decision is active, dynamically recalculate dispatch route!
      if (selectedRequest) {
        setTimeout(() => {
          runDispatch(selectedRequest.id);
        }, 10);
      }

      return nextBlocked;
    });
  };

  // Play / Pause toggle
  const togglePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  // Set speed
  const setSpeed = (speed: '1x' | '2x' | '5x') => {
    setSimulationSpeed(speed);
  };

  // Reset simulation state
  const resetSimulation = () => {
    setRequests(MOCK_EMERGENCY_REQUESTS);
    setSelectedRequestId('req_1042');
    setHospitals(MOCK_HOSPITALS);
    setAmbulances(MOCK_AMBULANCES);
    setActiveDispatch(null);
    setDecisionLogs(MOCK_DECISION_LOGS);
    setIsPlaying(false);
    setSimulationSpeed('1x');
    setSimTimeSeconds(14 * 3600 + 32 * 60 + 5);
    setBlockedEdgeIds(['e24']);
    MOCK_EDGES.forEach((e) => graph.setEdgeBlocked(e.id, e.blocked));
  };

  return (
    <DispatchContext.Provider
      value={{
        requests,
        selectedRequestId,
        selectedRequest,
        prioritizedRequests,
        hospitals,
        ambulances,
        medicines,
        graph,
        activeDispatch,
        decisionLogs,
        isPlaying,
        simulationSpeed,
        formattedSimTime,
        blockedEdgeIds,
        selectRequest,
        runDispatch,
        toggleRoadClosure,
        togglePlayPause,
        setSpeed,
        resetSimulation,
      }}
    >
      {children}
    </DispatchContext.Provider>
  );
};

export const useDispatch = () => {
  const context = useContext(DispatchContext);
  if (!context) {
    throw new Error('useDispatch must be used within a DispatchProvider');
  }
  return context;
};

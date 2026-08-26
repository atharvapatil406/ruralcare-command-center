import type { AStarResult } from '../algorithms/astar';

export type SpecialistType =
  | 'Cardiology'
  | 'Trauma Surgery'
  | 'Neurology'
  | 'Pediatrics'
  | 'Orthopedics'
  | 'General Surgery';

export type SpecialistAvailability =
  | 'Available'
  | 'On Shift (Busy)'
  | 'Off Shift / Unreachable';

export interface Specialist {
  id: string;
  doctorName: string;
  type: SpecialistType;
  availabilityStatus: SpecialistAvailability;
  hospitalId: string;
  currentLoadPercentage?: number;
}

export type MedicineStatus = 'Healthy' | 'Low Stock' | 'Depleted';

export interface Medicine {
  id: string;
  name: string;
  availableQuantity: number;
  requiredQuantity: number;
  category: string;
  status: MedicineStatus;
}

export interface Coordinates {
  x: number;
  y: number;
  lat?: number;
  lng?: number;
}

export interface Village {
  id: string;
  name: string;
  nodeId: string;
  coordinates: Coordinates;
  population: number;
}

export interface Hospital {
  id: string;
  name: string;
  nodeId: string;
  coordinates: Coordinates;
  availableBeds: number;
  totalBeds: number;
  level: string;
  specialists: Specialist[];
  medicines: Medicine[];
  distanceKmFromVillageA?: number;
}

export type AmbulanceStatus = 'AVAILABLE' | 'EN_ROUTE' | 'AT_HOSPITAL' | 'MAINTENANCE';

export interface Ambulance {
  id: string;
  code: string;
  status: AmbulanceStatus;
  currentNodeId: string;
  locationName: string;
  capacity: number;
  etaMinutes?: number;
  assignedRequestId?: string;
  batteryOrFuelPercentage: number;
  patientInfo?: string;
}

export type RequestSeverity = 'CRITICAL' | 'URGENT' | 'ROUTINE';

export type RequestStatus =
  | 'PENDING'
  | 'DISPATCHED'
  | 'IN_TRANSIT'
  | 'COMPLETED'
  | 'CANCELLED';

export interface EmergencyRequest {
  id: string;
  ticketNumber: string;
  villageId: string;
  villageName: string;
  severity: RequestSeverity;
  requiredSpecialty: SpecialistType;
  requiredMedicine: string;
  createdTime: string;
  slaMinutes: number;
  elapsedSeconds: number;
  status: RequestStatus;
  assignedAmbulanceId?: string;
  assignedHospitalId?: string;
}

export type NodeType = 'village' | 'hospital' | 'junction';

export interface GraphNode {
  id: string;
  name: string;
  type: NodeType;
  coordinates: Coordinates;
}

export interface GraphEdge {
  id: string;
  from: string;
  to: string;
  distanceKm: number;
  travelTimeMinutes: number;
  blocked: boolean;
}

export type DecisionSeverity = 'CRITICAL' | 'URGENT' | 'INFO' | 'WARNING';

export interface DecisionLogEntry {
  id: string;
  timestamp: string;
  ticketNumber: string;
  type: string;
  title: string;
  description: string;
  severity: DecisionSeverity;
  metadata?: Record<string, unknown>;
}

export interface HospitalEvaluation {
  hospitalId: string;
  hospitalName: string;
  eligible: boolean;
  rejectionReasons: string[];
  hasSpecialist: boolean;
  hasBed: boolean;
  hasMedicine: boolean;
  isReachable: boolean;
  routeToHospital?: AStarResult;
  score?: number;
}

export interface AmbulanceEvaluation {
  ambulanceId: string;
  code: string;
  eligible: boolean;
  rejectionReason?: string;
  routeToPatient?: AStarResult;
  responseTimeMinutes?: number;
}

export interface DispatchDecision {
  emergencyId: string;
  ticketNumber: string;
  villageId: string;
  villageName: string;
  selectedHospitalId: string;
  selectedHospitalName: string;
  selectedAmbulanceId: string;
  selectedAmbulanceCode: string;
  hospitalEvaluations: HospitalEvaluation[];
  ambulanceEvaluations: AmbulanceEvaluation[];
  routeAmbulanceToPatient: AStarResult;
  routePatientToHospital: AStarResult;
  estimatedResponseTimeMinutes: number;
  estimatedTransportTimeMinutes: number;
  totalEstimatedTimeMinutes: number;
  totalDistanceKm: number;
  decisionLogs: DecisionLogEntry[];
}

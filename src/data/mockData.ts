import {
  GraphNode,
  GraphEdge,
  Village,
  Hospital,
  Specialist,
  Medicine,
  Ambulance,
  EmergencyRequest,
  DecisionLogEntry,
} from '../types/domain';

// ==========================================
// 1. GRAPH NODES (20 Nodes Total)
// ==========================================
export const MOCK_NODES: GraphNode[] = [
  // Villages
  { id: 'node_V_A', name: 'Village A', type: 'village', coordinates: { x: 180, y: 290, lat: 17.385, lng: 78.486 } },
  { id: 'node_V_B', name: 'Village B', type: 'village', coordinates: { x: 120, y: 140, lat: 17.401, lng: 78.450 } },
  { id: 'node_V_C', name: 'Village C', type: 'village', coordinates: { x: 420, y: 110, lat: 17.420, lng: 78.510 } },
  { id: 'node_V_D', name: 'Village D', type: 'village', coordinates: { x: 620, y: 200, lat: 17.395, lng: 78.560 } },
  { id: 'node_V_E', name: 'Village E', type: 'village', coordinates: { x: 700, y: 340, lat: 17.360, lng: 78.580 } },
  { id: 'node_V_F', name: 'Village F', type: 'village', coordinates: { x: 260, y: 450, lat: 17.330, lng: 78.490 } },
  { id: 'node_V_G', name: 'Village G', type: 'village', coordinates: { x: 480, y: 480, lat: 17.310, lng: 78.530 } },
  { id: 'node_V_H', name: 'Village H', type: 'village', coordinates: { x: 100, y: 380, lat: 17.350, lng: 78.430 } },

  // Hospitals
  { id: 'node_H_A', name: 'LifeLink Main Hub (Hospital A)', type: 'hospital', coordinates: { x: 380, y: 250, lat: 17.390, lng: 78.500 } },
  { id: 'node_H_B', name: 'Mercy Rural Hospital (Hospital B)', type: 'hospital', coordinates: { x: 220, y: 180, lat: 17.410, lng: 78.470 } },
  { id: 'node_H_C', name: 'Central General Hospital (Hospital C)', type: 'hospital', coordinates: { x: 540, y: 390, lat: 17.345, lng: 78.545 } },
  { id: 'node_H_D', name: 'Apex Regional Facility (Hospital D)', type: 'hospital', coordinates: { x: 750, y: 150, lat: 17.430, lng: 78.600 } },
  { id: 'node_H_E', name: 'Valley Community Clinic (Hospital E)', type: 'hospital', coordinates: { x: 140, y: 520, lat: 17.300, lng: 78.420 } },

  // Road Junctions
  { id: 'node_J_1', name: 'Junction 1 (West Fork)', type: 'junction', coordinates: { x: 240, y: 260, lat: 17.392, lng: 78.475 } },
  { id: 'node_J_2', name: 'Junction 2 (Central Ridge)', type: 'junction', coordinates: { x: 400, y: 330, lat: 17.365, lng: 78.515 } },
  { id: 'node_J_3', name: 'Junction 3 (North Crossing)', type: 'junction', coordinates: { x: 300, y: 120, lat: 17.425, lng: 78.480 } },
  { id: 'node_J_4', name: 'Junction 4 (East Bypass)', type: 'junction', coordinates: { x: 580, y: 280, lat: 17.375, lng: 78.550 } },
  { id: 'node_J_5', name: 'Junction 5 (South Depot)', type: 'junction', coordinates: { x: 360, y: 440, lat: 17.335, lng: 78.510 } },
  { id: 'node_J_6', name: 'Junction 6 (Highland Pass)', type: 'junction', coordinates: { x: 680, y: 240, lat: 17.385, lng: 78.575 } },
  { id: 'node_J_7', name: 'Junction 7 (River Bend)', type: 'junction', coordinates: { x: 200, y: 390, lat: 17.345, lng: 78.460 } },
];

// ==========================================
// 2. GRAPH EDGES (32 Weighted Edges)
// ==========================================
export const MOCK_EDGES: GraphEdge[] = [
  // Village A connections
  { id: 'e1', from: 'node_V_A', to: 'node_J_1', distanceKm: 4, travelTimeMinutes: 5, blocked: false },
  { id: 'e2', from: 'node_V_A', to: 'node_J_7', distanceKm: 6, travelTimeMinutes: 8, blocked: false },

  // Hospital B connections (Hospital B is 10km total from Village A via J_1)
  { id: 'e3', from: 'node_J_1', to: 'node_H_B', distanceKm: 6, travelTimeMinutes: 7, blocked: false },
  { id: 'e4', from: 'node_V_B', to: 'node_H_B', distanceKm: 5, travelTimeMinutes: 6, blocked: false },

  // J_1 to J_2 ridge connector
  { id: 'e5', from: 'node_J_1', to: 'node_J_2', distanceKm: 12, travelTimeMinutes: 14, blocked: false },
  { id: 'e6', from: 'node_J_1', to: 'node_H_A', distanceKm: 9, travelTimeMinutes: 10, blocked: false },

  // Hospital C connections (Hospital C is 25km total from Village A via J_1 -> J_2 -> H_C)
  { id: 'e7', from: 'node_J_2', to: 'node_H_C', distanceKm: 9, travelTimeMinutes: 11, blocked: false },
  { id: 'e8', from: 'node_J_5', to: 'node_H_C', distanceKm: 7, travelTimeMinutes: 8, blocked: false },

  // North network connections
  { id: 'e9', from: 'node_H_B', to: 'node_J_3', distanceKm: 7, travelTimeMinutes: 8, blocked: false },
  { id: 'e10', from: 'node_J_3', to: 'node_V_C', distanceKm: 8, travelTimeMinutes: 10, blocked: false },
  { id: 'e11', from: 'node_V_C', to: 'node_H_A', distanceKm: 11, travelTimeMinutes: 13, blocked: false },

  // East & Highway network connections
  { id: 'e12', from: 'node_H_A', to: 'node_J_4', distanceKm: 10, travelTimeMinutes: 12, blocked: false },
  { id: 'e13', from: 'node_J_4', to: 'node_V_D', distanceKm: 6, travelTimeMinutes: 7, blocked: false },
  { id: 'e14', from: 'node_V_D', to: 'node_J_6', distanceKm: 5, travelTimeMinutes: 6, blocked: false },
  { id: 'e15', from: 'node_J_6', to: 'node_H_D', distanceKm: 8, travelTimeMinutes: 9, blocked: false },
  { id: 'e16', from: 'node_J_6', to: 'node_V_E', distanceKm: 7, travelTimeMinutes: 8, blocked: false },

  // South network connections
  { id: 'e17', from: 'node_J_2', to: 'node_J_5', distanceKm: 6, travelTimeMinutes: 7, blocked: false },
  { id: 'e18', from: 'node_J_5', to: 'node_V_F', distanceKm: 5, travelTimeMinutes: 6, blocked: false },
  { id: 'e19', from: 'node_V_F', to: 'node_V_G', distanceKm: 12, travelTimeMinutes: 15, blocked: false },
  { id: 'e20', from: 'node_H_C', to: 'node_V_G', distanceKm: 8, travelTimeMinutes: 9, blocked: false },

  // West & South-West network connections
  { id: 'e21', from: 'node_J_7', to: 'node_V_H', distanceKm: 6, travelTimeMinutes: 7, blocked: false },
  { id: 'e22', from: 'node_V_H', to: 'node_H_E', distanceKm: 9, travelTimeMinutes: 11, blocked: false },
  { id: 'e23', from: 'node_J_7', to: 'node_V_F', distanceKm: 8, travelTimeMinutes: 10, blocked: false },

  // Blocked landslide segment (J_3 to J_4 bypass)
  { id: 'e24', from: 'node_J_3', to: 'node_J_4', distanceKm: 15, travelTimeMinutes: 20, blocked: true },

  // Additional cross-mesh edges for routing options
  { id: 'e25', from: 'node_V_B', to: 'node_J_3', distanceKm: 9, travelTimeMinutes: 11, blocked: false },
  { id: 'e26', from: 'node_H_A', to: 'node_J_2', distanceKm: 5, travelTimeMinutes: 6, blocked: false },
  { id: 'e27', from: 'node_J_4', to: 'node_H_C', distanceKm: 11, travelTimeMinutes: 13, blocked: false },
  { id: 'e28', from: 'node_V_E', to: 'node_H_C', distanceKm: 14, travelTimeMinutes: 16, blocked: false },
  { id: 'e29', from: 'node_V_C', to: 'node_J_4', distanceKm: 10, travelTimeMinutes: 12, blocked: false },
  { id: 'e30', from: 'node_V_D', to: 'node_H_E', distanceKm: 28, travelTimeMinutes: 35, blocked: false },
  { id: 'e31', from: 'node_H_B', to: 'node_H_A', distanceKm: 14, travelTimeMinutes: 16, blocked: false },
  { id: 'e32', from: 'node_H_E', to: 'node_V_F', distanceKm: 10, travelTimeMinutes: 12, blocked: false },
];

// ==========================================
// 3. VILLAGES DATA (8 Villages)
// ==========================================
export const MOCK_VILLAGES: Village[] = [
  { id: 'V_A', name: 'Village A', nodeId: 'node_V_A', coordinates: { x: 180, y: 290 }, population: 3400 },
  { id: 'V_B', name: 'Village B', nodeId: 'node_V_B', coordinates: { x: 120, y: 140 }, population: 1850 },
  { id: 'V_C', name: 'Village C', nodeId: 'node_V_C', coordinates: { x: 420, y: 110 }, population: 4200 },
  { id: 'V_D', name: 'Village D', nodeId: 'node_V_D', coordinates: { x: 620, y: 200 }, population: 2100 },
  { id: 'V_E', name: 'Village E', nodeId: 'node_V_E', coordinates: { x: 700, y: 340 }, population: 950 },
  { id: 'V_F', name: 'Village F', nodeId: 'node_V_F', coordinates: { x: 260, y: 450 }, population: 1200 },
  { id: 'V_G', name: 'Village G', nodeId: 'node_V_G', coordinates: { x: 480, y: 480 }, population: 5100 },
  { id: 'V_H', name: 'Village H', nodeId: 'node_V_H', coordinates: { x: 100, y: 380 }, population: 2800 },
];

// ==========================================
// 4. MEDICINES DATA
// ==========================================
export const MOCK_MEDICINES: Medicine[] = [
  { id: 'med_1', name: 'Cardiac Kit (Code Blue)', category: 'Emergency', availableQuantity: 45, requiredQuantity: 10, status: 'Healthy' },
  { id: 'med_2', name: 'Epinephrine Auto-Injectors', category: 'Emergency', availableQuantity: 85, requiredQuantity: 20, status: 'Healthy' },
  { id: 'med_3', name: 'Aspirin (325mg)', category: 'General', availableQuantity: 320, requiredQuantity: 50, status: 'Healthy' },
  { id: 'med_4', name: 'Broad-Spectrum Antibiotics', category: 'General', availableQuantity: 18, requiredQuantity: 40, status: 'Low Stock' },
  { id: 'med_5', name: 'Insulin (Cold Chain)', category: 'Chronic Care', availableQuantity: 0, requiredQuantity: 25, status: 'Depleted' },
  { id: 'med_6', name: 'O Negative Blood Units', category: 'Blood Bank', availableQuantity: 4, requiredQuantity: 15, status: 'Low Stock' },
];

// ==========================================
// 5. HOSPITALS & SPECIALISTS DATA (5 Hospitals)
// ==========================================
export const MOCK_SPECIALISTS: Specialist[] = [
  // Hospital C Specialists
  { id: 'spec_1', doctorName: 'Dr. Elena Cruz', type: 'Cardiology', availabilityStatus: 'Available', hospitalId: 'H_C', currentLoadPercentage: 40 },
  { id: 'spec_2', doctorName: 'Dr. Arthur Pendelton', type: 'Trauma Surgery', availabilityStatus: 'Available', hospitalId: 'H_C', currentLoadPercentage: 55 },
  { id: 'spec_3', doctorName: 'Dr. Maya Lin', type: 'Neurology', availabilityStatus: 'Available', hospitalId: 'H_C', currentLoadPercentage: 30 },

  // Hospital B Specialists (NOTE: NO Cardiology Specialist available!)
  { id: 'spec_4', doctorName: 'Dr. Marcus Vance', type: 'Cardiology', availabilityStatus: 'Off Shift / Unreachable', hospitalId: 'H_B', currentLoadPercentage: 100 },
  { id: 'spec_5', doctorName: 'Dr. Sarah Jenkins', type: 'General Surgery', availabilityStatus: 'Available', hospitalId: 'H_B', currentLoadPercentage: 50 },
  { id: 'spec_6', doctorName: 'Dr. Tim Ross', type: 'Pediatrics', availabilityStatus: 'Available', hospitalId: 'H_B', currentLoadPercentage: 20 },

  // Hospital A Specialists
  { id: 'spec_7', doctorName: 'Dr. Robert Chen', type: 'Cardiology', availabilityStatus: 'Available', hospitalId: 'H_A', currentLoadPercentage: 65 },
  { id: 'spec_8', doctorName: 'Dr. Chloe Bennett', type: 'Trauma Surgery', availabilityStatus: 'Available', hospitalId: 'H_A', currentLoadPercentage: 45 },

  // Hospital D Specialists
  { id: 'spec_9', doctorName: 'Dr. Vikram Patel', type: 'Orthopedics', availabilityStatus: 'Available', hospitalId: 'H_D', currentLoadPercentage: 35 },
];

export const MOCK_HOSPITALS: Hospital[] = [
  {
    id: 'H_C',
    name: 'Central General Hospital (Hospital C)',
    nodeId: 'node_H_C',
    coordinates: { x: 540, y: 390 },
    availableBeds: 42,
    totalBeds: 350,
    level: 'Level 1 Trauma Center',
    distanceKmFromVillageA: 25,
    specialists: [MOCK_SPECIALISTS[0], MOCK_SPECIALISTS[1], MOCK_SPECIALISTS[2]],
    medicines: [MOCK_MEDICINES[0], MOCK_MEDICINES[1], MOCK_MEDICINES[2], MOCK_MEDICINES[3]],
  },
  {
    id: 'H_B',
    name: 'Mercy Rural Hospital (Hospital B)',
    nodeId: 'node_H_B',
    coordinates: { x: 220, y: 180 },
    availableBeds: 12,
    totalBeds: 85,
    level: 'General Facility',
    distanceKmFromVillageA: 10,
    specialists: [MOCK_SPECIALISTS[3], MOCK_SPECIALISTS[4], MOCK_SPECIALISTS[5]],
    medicines: [MOCK_MEDICINES[2], MOCK_MEDICINES[3]],
  },
  {
    id: 'H_A',
    name: 'LifeLink Main Hub (Hospital A)',
    nodeId: 'node_H_A',
    coordinates: { x: 380, y: 250 },
    availableBeds: 65,
    totalBeds: 400,
    level: 'Tertiary Medical Center',
    distanceKmFromVillageA: 13,
    specialists: [MOCK_SPECIALISTS[6], MOCK_SPECIALISTS[7]],
    medicines: MOCK_MEDICINES,
  },
  {
    id: 'H_D',
    name: 'Apex Regional Facility (Hospital D)',
    nodeId: 'node_H_D',
    coordinates: { x: 750, y: 150 },
    availableBeds: 18,
    totalBeds: 120,
    level: 'Community Hospital',
    distanceKmFromVillageA: 33,
    specialists: [MOCK_SPECIALISTS[8]],
    medicines: [MOCK_MEDICINES[2]],
  },
  {
    id: 'H_E',
    name: 'Valley Community Clinic (Hospital E)',
    nodeId: 'node_H_E',
    coordinates: { x: 140, y: 520 },
    availableBeds: 5,
    totalBeds: 30,
    level: 'Rural Outpost Clinic',
    distanceKmFromVillageA: 20,
    specialists: [],
    medicines: [MOCK_MEDICINES[2]],
  },
];

// ==========================================
// 6. AMBULANCE FLEET DATA (7 Units)
// ==========================================
export const MOCK_AMBULANCES: Ambulance[] = [
  {
    id: 'amb_7',
    code: 'AMB-07',
    status: 'EN_ROUTE',
    currentNodeId: 'node_J_1',
    locationName: 'Junction 1 (4km from Village A)',
    capacity: 2,
    etaMinutes: 4,
    assignedRequestId: 'req_1042',
    batteryOrFuelPercentage: 82,
    patientInfo: 'Jane Doe - Cardiac Distress',
  },
  {
    id: 'amb_1',
    code: 'AMB-01',
    status: 'AVAILABLE',
    currentNodeId: 'node_H_A',
    locationName: 'Central Depot (Hospital A)',
    capacity: 2,
    batteryOrFuelPercentage: 95,
  },
  {
    id: 'amb_2',
    code: 'AMB-02',
    status: 'AVAILABLE',
    currentNodeId: 'node_H_B',
    locationName: 'Mercy Rural (Hospital B)',
    capacity: 2,
    batteryOrFuelPercentage: 88,
  },
  {
    id: 'amb_3',
    code: 'AMB-03',
    status: 'AVAILABLE',
    currentNodeId: 'node_H_C',
    locationName: 'Central General (Hospital C)',
    capacity: 2,
    batteryOrFuelPercentage: 100,
  },
  {
    id: 'amb_5',
    code: 'AMB-05',
    status: 'EN_ROUTE',
    currentNodeId: 'node_J_3',
    locationName: 'North Crossing (Junction 3)',
    capacity: 2,
    etaMinutes: 12,
    assignedRequestId: 'req_1048',
    batteryOrFuelPercentage: 76,
    patientInfo: 'Sam Wilson - Neurological Injury',
  },
  {
    id: 'amb_12',
    code: 'AMB-12',
    status: 'AT_HOSPITAL',
    currentNodeId: 'node_H_C',
    locationName: 'Central General (Hospital C)',
    capacity: 2,
    etaMinutes: 15,
    batteryOrFuelPercentage: 45,
    patientInfo: 'John Smith - Trauma Handover',
  },
  {
    id: 'amb_4',
    code: 'AMB-04',
    status: 'MAINTENANCE',
    currentNodeId: 'node_J_5',
    locationName: 'Fleet Garage B',
    capacity: 2,
    batteryOrFuelPercentage: 0,
  },
];

// ==========================================
// 7. EMERGENCY REQUESTS (5 Requests)
// ==========================================
export const MOCK_EMERGENCY_REQUESTS: EmergencyRequest[] = [
  {
    id: 'req_1042',
    ticketNumber: 'ER-1042',
    villageId: 'V_A',
    villageName: 'Village A',
    severity: 'CRITICAL',
    requiredSpecialty: 'Cardiology',
    requiredMedicine: 'Cardiac Kit (Code Blue)',
    createdTime: '14:28:23',
    slaMinutes: 15,
    elapsedSeconds: 222, // 3m 42s
    status: 'DISPATCHED',
    assignedAmbulanceId: 'amb_7',
    assignedHospitalId: 'H_C',
  },
  {
    id: 'req_1045',
    ticketNumber: 'ER-1045',
    villageId: 'V_B',
    villageName: 'Village B',
    severity: 'URGENT',
    requiredSpecialty: 'Trauma Surgery',
    requiredMedicine: 'Broad-Spectrum Antibiotics',
    createdTime: '14:23:20',
    slaMinutes: 25,
    elapsedSeconds: 525, // 8m 45s
    status: 'PENDING',
  },
  {
    id: 'req_1048',
    ticketNumber: 'ER-1048',
    villageId: 'V_C',
    villageName: 'Village C',
    severity: 'CRITICAL',
    requiredSpecialty: 'Neurology',
    requiredMedicine: 'Emergency Kit',
    createdTime: '14:15:00',
    slaMinutes: 20,
    elapsedSeconds: 1020,
    status: 'IN_TRANSIT',
    assignedAmbulanceId: 'amb_5',
    assignedHospitalId: 'H_C',
  },
  {
    id: 'req_1050',
    ticketNumber: 'ER-1050',
    villageId: 'V_D',
    villageName: 'Village D',
    severity: 'ROUTINE',
    requiredSpecialty: 'Orthopedics',
    requiredMedicine: 'Aspirin (325mg)',
    createdTime: '14:30:00',
    slaMinutes: 60,
    elapsedSeconds: 120,
    status: 'PENDING',
  },
  {
    id: 'req_1052',
    ticketNumber: 'ER-1052',
    villageId: 'V_E',
    villageName: 'Village E',
    severity: 'URGENT',
    requiredSpecialty: 'Pediatrics',
    requiredMedicine: 'Broad-Spectrum Antibiotics',
    createdTime: '14:31:10',
    slaMinutes: 30,
    elapsedSeconds: 55,
    status: 'PENDING',
  },
];

// ==========================================
// 8. DECISION LOG ENTRIES
// ==========================================
export const MOCK_DECISION_LOGS: DecisionLogEntry[] = [
  {
    id: 'dec_1042',
    timestamp: '14:28:45',
    ticketNumber: 'ER-1042',
    type: 'ROUTING_OVERRIDE',
    title: 'Hospital C Selected via Specialty Override',
    severity: 'CRITICAL',
    description:
      'Hospital B is closer (10km away) but has NO cardiologist available on duty. Hospital C is 25km away but has an active cardiologist (Dr. Elena Cruz) and emergency bed available.',
    metadata: {
      originVillage: 'Village A',
      skippedFacility: {
        id: 'H_B',
        name: 'Mercy Rural Hospital (Hospital B)',
        distanceKm: 10,
        reason: 'No Cardiologist on duty (Dr. Marcus Vance Off Shift)',
      },
      selectedFacility: {
        id: 'H_C',
        name: 'Central General Hospital (Hospital C)',
        distanceKm: 25,
        doctorOnDuty: 'Dr. Elena Cruz (Cardiology)',
        bedAvailable: true,
      },
      assignedUnit: 'AMB-07',
      estimatedEtaMinutes: 4,
    },
  },
];

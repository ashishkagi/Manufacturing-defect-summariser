import { BatchInfo, Defect, DefectLog, Machine, Worker } from '../types';

export const MOCK_DEFECTS: Defect[] = [
  { id: '1', name: 'Under Cut', frequency: 15 },
  { id: '2', name: 'Flash', frequency: 12 },
  { id: '3', name: 'Blister', frequency: 20 },
  { id: '4', name: 'H.V.S.V', frequency: 8 },
  { id: '5', name: 'Rusty', frequency: 10 },
  { id: '6', name: 'Ex Fetting', frequency: 5 },
  { id: '7', name: 'Dent', frequency: 18 },
  { id: '8', name: 'Bend', frequency: 7 },
  { id: '9', name: 'P.D', frequency: 11 },
  { id: '10', name: 'H.T.M', frequency: 6 },
  { id: '11', name: 'Pin Hole', frequency: 14 },
  { id: '12', name: 'Non Feling', frequency: 4 },
  { id: '13', name: 'Overflow', frequency: 9 },
  { id: '14', name: 'Oil Mark', frequency: 13 },
  { id: '15', name: 'Lint', frequency: 5 },
  { id: '16', name: 'Less Paint', frequency: 17 },
  { id: '17', name: 'F.M', frequency: 3 },
  { id: '18', name: 'M3 No Go Part', frequency: 2 },
  { id: '19', name: 'Pain in Tread', frequency: 8 },
  { id: '20', name: 'Rough Texture', frequency: 6 },
  { id: '21', name: 'Gate Random', frequency: 4 },
];

export const MOCK_MACHINES: Machine[] = [
  { id: 'M001', name: 'Press Machine A', code: 'PRS-A', status: 'active' },
  { id: 'M002', name: 'Press Machine B', code: 'PRS-B', status: 'active' },
  { id: 'M003', name: 'Injection Mold 1', code: 'INJ-1', status: 'active' },
  { id: 'M004', name: 'Injection Mold 2', code: 'INJ-2', status: 'maintenance' },
  { id: 'M005', name: 'CNC Machine X', code: 'CNC-X', status: 'active' },
];

export const MOCK_WORKERS: Worker[] = [
  {
    id: 'W001',
    name: 'John Smith',
    employeeId: 'EMP12345',
    shift: 'Morning (6AM - 2PM)',
  },
  {
    id: 'W002',
    name: 'Maria Garcia',
    employeeId: 'EMP67890',
    shift: 'Evening (2PM - 10PM)',
  },
];

export const MOCK_BATCH: BatchInfo = {
  id: 'BATCH-4521',
  productName: 'Automotive Component A',
};

const hoursAgo = (h: number) => new Date(Date.now() - h * 3600000).toISOString();

export const MOCK_RECENT_LOGS: DefectLog[] = [
  {
    id: 'LOG001',
    workerId: 'W001',
    machineId: 'M001',
    defectId: '3',
    defectName: 'Blister',
    quantity: 2,
    severity: 'Medium',
    note: 'Found on batch #4521',
    timestamp: hoursAgo(1),
    status: 'synced',
  },
  {
    id: 'LOG002',
    workerId: 'W001',
    machineId: 'M002',
    defectId: '7',
    defectName: 'Dent',
    quantity: 1,
    severity: 'High',
    note: '',
    timestamp: hoursAgo(2),
    status: 'synced',
  },
  {
    id: 'LOG003',
    workerId: 'W001',
    machineId: 'M001',
    defectId: '16',
    defectName: 'Less Paint',
    quantity: 3,
    severity: 'Low',
    note: '',
    timestamp: hoursAgo(3),
    status: 'synced',
  },
  {
    id: 'LOG004',
    workerId: 'W001',
    machineId: 'M003',
    defectId: '11',
    defectName: 'Pin Hole',
    quantity: 1,
    severity: 'Medium',
    note: '',
    timestamp: hoursAgo(4),
    status: 'pending',
  },
];

let logsStorage: DefectLog[] = [...MOCK_RECENT_LOGS];

export function getMockLogsStorage(): DefectLog[] {
  return logsStorage;
}

export function prependMockLog(log: DefectLog): void {
  logsStorage = [log, ...logsStorage];
}

export function replaceMockLogs(logs: DefectLog[]): void {
  logsStorage = logs;
}

export const DEMO_CREDENTIALS = {
  employeeId: 'EMP12345',
  password: '1234',
};

// Data models for the defect logging system

export interface Defect {
  id: string;
  name: string;
  frequency: number;
}

export type Severity = 'Low' | 'Medium' | 'High';

export interface DefectLog {
  id: string;
  workerId: string;
  machineId: string;
  defectId: string;
  quantity: number;
  severity: Severity;
  note: string;
  timestamp: string;
  // UI / sync helpers — populated by frontend, backend may omit
  defectName?: string;
  status?: 'synced' | 'pending';
}

export interface Machine {
  id: string;
  name: string;
  code: string;
  status: 'active' | 'inactive' | 'maintenance';
}

export interface Worker {
  id: string;
  name: string;
  employeeId: string;
  shift: string;
}

export interface BatchInfo {
  id: string;
  productName: string;
}

export interface LoginCredentials {
  employeeId: string;
  password: string;
  rememberDevice: boolean;
}

export interface LoginResponse {
  success: boolean;
  user?: Worker;
  token?: string;
  error?: string;
}

export interface DefectSubmission {
  workerId: string;
  machineId: string;
  defectId: string;
  quantity: number;
  severity: Severity;
  note?: string;
}

export interface SyncStatus {
  isOnline: boolean;
  pendingCount: number;
  lastSyncTime: string | null;
}

export interface InspectionContext {
  machineId: string;
  machineName: string;
  shift: string;
  batch: BatchInfo;
}

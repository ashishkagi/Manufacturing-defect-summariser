import {
  Defect,
  DefectLog,
  DefectSubmission,
  LoginCredentials,
  LoginResponse,
  Machine,
  SyncStatus,
} from '../types';
import {
  DEMO_CREDENTIALS,
  MOCK_DEFECTS,
  MOCK_MACHINES,
  MOCK_WORKERS,
  getMockLogsStorage,
  prependMockLog,
  replaceMockLogs,
} from './mockData';

const MOCK_DELAY_MS = 400;

function delay<T>(value: T, ms = MOCK_DELAY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function getPendingLogs(): DefectLog[] {
  return JSON.parse(localStorage.getItem('pendingLogs') || '[]') as DefectLog[];
}

function setPendingLogs(logs: DefectLog[]): void {
  localStorage.setItem('pendingLogs', JSON.stringify(logs));
}

/**
 * Mock login — accepts demo credentials or any employee ID with password "1234".
 * BACKEND: Replace with POST /api/auth/login
 */
export async function login(credentials: LoginCredentials): Promise<LoginResponse> {
  await delay(null);

  const worker = MOCK_WORKERS.find((w) => w.employeeId === credentials.employeeId);
  const isValid =
    credentials.password === DEMO_CREDENTIALS.password &&
    (worker !== undefined || credentials.employeeId.length >= 3);

  if (!isValid) {
    return { success: false, error: 'Invalid employee ID or PIN' };
  }

  const user = worker ?? {
    id: generateId('W'),
    name: `Worker ${credentials.employeeId}`,
    employeeId: credentials.employeeId,
    shift: 'Morning (6AM - 2PM)',
  };

  return {
    success: true,
    user,
    token: `mock-token-${user.id}`,
  };
}

/**
 * BACKEND: Replace with GET /api/machines
 */
export async function fetchMachines(): Promise<Machine[]> {
  return delay(MOCK_MACHINES.filter((m) => m.status === 'active'));
}

/**
 * BACKEND: Replace with GET /api/defects
 */
export async function fetchDefects(): Promise<Defect[]> {
  return delay([...MOCK_DEFECTS]);
}

/**
 * BACKEND: Replace with POST /api/defect-logs
 */
export async function submitDefect(submission: DefectSubmission): Promise<DefectLog> {
  await delay(null);

  const defect = MOCK_DEFECTS.find((d) => d.id === submission.defectId);
  const isOnline = navigator.onLine;

  const log: DefectLog = {
    id: generateId('LOG'),
    workerId: submission.workerId,
    machineId: submission.machineId,
    defectId: submission.defectId,
    defectName: defect?.name ?? 'Unknown',
    quantity: submission.quantity,
    severity: submission.severity,
    note: submission.note ?? '',
    timestamp: new Date().toISOString(),
    status: isOnline ? 'synced' : 'pending',
  };

  prependMockLog(log);

  if (!isOnline) {
    setPendingLogs([log, ...getPendingLogs()]);
  }

  // Bump defect frequency for smart sorting
  if (defect) {
    defect.frequency += submission.quantity;
  }

  return log;
}

/**
 * BACKEND: Replace with GET /api/defect-logs/recent
 */
export async function fetchRecentLogs(): Promise<DefectLog[]> {
  const pending = getPendingLogs();
  const merged = [...getMockLogsStorage()];

  pending.forEach((p) => {
    if (!merged.some((m) => m.id === p.id)) {
      merged.unshift(p);
    }
  });

  return delay(
    merged.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
  );
}

/**
 * BACKEND: Replace with POST /api/defect-logs/sync
 */
export async function syncOfflineLogs(): Promise<{ synced: number; logs: DefectLog[] }> {
  await delay(null, 800);

  if (!navigator.onLine) {
    throw new Error('Cannot sync while offline');
  }

  const pending = getPendingLogs();
  const syncedLogs = pending.map((log) => ({ ...log, status: 'synced' as const }));

  const existing = getMockLogsStorage().filter((l) => !pending.some((p) => p.id === l.id));
  replaceMockLogs([...syncedLogs, ...existing]);

  setPendingLogs([]);
  localStorage.setItem('lastSyncTime', new Date().toISOString());

  return { synced: syncedLogs.length, logs: syncedLogs };
}

/**
 * Mock sync status — uses navigator.onLine + local pending queue.
 * BACKEND: Replace with GET /api/sync/status
 */
export async function getSyncStatus(): Promise<SyncStatus> {
  return delay({
    isOnline: navigator.onLine,
    pendingCount: getPendingLogs().length,
    lastSyncTime: localStorage.getItem('lastSyncTime'),
  });
}

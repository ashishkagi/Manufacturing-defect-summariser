/**
 * API service facade — currently delegates to mock implementations.
 *
 * BACKEND INTEGRATION:
 * When the backend is ready, replace mock imports with real fetch calls
 * to your API endpoints. Each function below maps to a REST endpoint.
 */

export {
  login,
  fetchMachines,
  fetchDefects,
  submitDefect,
  fetchRecentLogs,
  syncOfflineLogs,
  getSyncStatus,
} from './mockApiService';

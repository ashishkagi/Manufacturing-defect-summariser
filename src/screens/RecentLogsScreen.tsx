import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchRecentLogs } from '../services/apiService';
import { DefectLog } from '../types';
import Card from '../components/Card';
import Button from '../components/Button';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorState from '../components/ErrorState';
import OfflineBadge from '../components/OfflineBadge';

export default function RecentLogsScreen() {
  const navigate = useNavigate();
  const [logs, setLogs] = useState<DefectLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchRecentLogs();
      setLogs(data);
    } catch {
      setError('Failed to load recent logs');
    } finally {
      setLoading(false);
    }
  };

  const severityClass = (s: string) => {
    if (s === 'High') return 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300';
    if (s === 'Medium') return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300';
    return 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300';
  };

  const statusBadge = (status?: string) =>
    status === 'pending' ? (
      <span className="px-2 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300">
        Pending
      </span>
    ) : (
      <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300">
        Synced
      </span>
    );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 safe-area-top safe-area-bottom">
        <div className="max-w-2xl mx-auto space-y-4">
          <LoadingSkeleton className="h-12" count={1} />
          <LoadingSkeleton className="h-28" count={5} />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 safe-area-top safe-area-bottom">
        <ErrorState message={error} onRetry={loadLogs} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 safe-area-top safe-area-bottom">
      <OfflineBadge />

      <div className="max-w-2xl mx-auto space-y-5">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Button>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex-1">Recent Logs</h1>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <Card padding="md" className="text-center">
            <p className="text-2xl font-bold text-blue-600">{logs.length}</p>
            <p className="text-sm text-gray-500">Total</p>
          </Card>
          <Card padding="md" className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {logs.filter((l) => l.status !== 'pending').length}
            </p>
            <p className="text-sm text-gray-500">Synced</p>
          </Card>
          <Card padding="md" className="text-center">
            <p className="text-2xl font-bold text-yellow-600">
              {logs.filter((l) => l.status === 'pending').length}
            </p>
            <p className="text-sm text-gray-500">Pending</p>
          </Card>
        </div>

        {logs.length === 0 ? (
          <Card padding="lg" className="text-center">
            <p className="text-lg text-gray-600 dark:text-gray-400">No logs yet</p>
          </Card>
        ) : (
          <div className="space-y-3">
            {logs.map((log) => (
              <Card key={log.id} padding="md">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {log.defectName ?? log.defectId}
                  </h3>
                  {statusBadge(log.status)}
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-gray-500">Time</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {new Date(log.timestamp).toLocaleString([], {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Machine</p>
                    <p className="font-medium text-gray-900 dark:text-white">{log.machineId}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Count</p>
                    <p className="font-medium text-gray-900 dark:text-white">{log.quantity}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Severity</p>
                    <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${severityClass(log.severity)}`}>
                      {log.severity}
                    </span>
                  </div>
                </div>
                {log.note && (
                  <p className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-400 italic">
                    {log.note}
                  </p>
                )}
              </Card>
            ))}
          </div>
        )}

        <Button variant="secondary" size="lg" fullWidth onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
}

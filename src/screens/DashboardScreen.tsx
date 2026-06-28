import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useApp, MOCK_BATCH } from '../contexts/AppContext';
import { useToast } from '../contexts/ToastContext';
import { useTheme } from '../contexts/ThemeContext';
import Button from '../components/Button';
import Card from '../components/Card';
import Select from '../components/Select';
import OfflineBadge from '../components/OfflineBadge';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorState from '../components/ErrorState';
import { fetchMachines, getSyncStatus, syncOfflineLogs } from '../services/apiService';
import { Machine } from '../types';

const SHIFTS = [
  { value: 'Morning', label: 'Morning (6AM – 2PM)' },
  { value: 'Evening', label: 'Evening (2PM – 10PM)' },
  { value: 'Night', label: 'Night (10PM – 6AM)' },
];

export default function DashboardScreen() {
  const { worker, logout } = useAuth();
  const { inspection, startInspection } = useApp();
  const { showToast } = useToast();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [machines, setMachines] = useState<Machine[]>([]);
  const [selectedMachine, setSelectedMachine] = useState('');
  const [selectedShift, setSelectedShift] = useState('Morning');
  const [syncStatus, setSyncStatus] = useState({ isOnline: true, pendingCount: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [machineData, status] = await Promise.all([fetchMachines(), getSyncStatus()]);
      setMachines(machineData);
      if (machineData.length > 0) {
        setSelectedMachine(machineData[0].id);
      }
      setSyncStatus(status);
    } catch {
      setError('Could not load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleStartInspection = () => {
    if (!selectedMachine) {
      showToast('Select a machine first', 'warning');
      return;
    }

    const machine = machines.find((m) => m.id === selectedMachine);
    if (!machine) return;

    startInspection({
      machineId: machine.id,
      machineName: machine.name,
      shift: selectedShift,
      batch: MOCK_BATCH,
    });

    showToast('Inspection started', 'success');
    navigate('/defect-entry');
  };

  const handleSync = async () => {
    setSyncing(true);
    try {
      const result = await syncOfflineLogs();
      showToast(`Synced ${result.synced} log(s)`, 'success');
      const status = await getSyncStatus();
      setSyncStatus(status);
    } catch {
      showToast('Sync failed — check connection', 'error');
    } finally {
      setSyncing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 safe-area-top safe-area-bottom">
        <div className="max-w-2xl mx-auto space-y-4">
          <LoadingSkeleton className="h-16" count={1} />
          <LoadingSkeleton className="h-32" count={3} />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 safe-area-top safe-area-bottom">
        <ErrorState message={error} onRetry={loadData} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 safe-area-top safe-area-bottom">
      <OfflineBadge />

      <div className="max-w-2xl mx-auto space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {worker?.name}
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">{worker?.shift}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'dark' ? '☀️' : '🌙'}
            </Button>
            <Button variant="ghost" size="sm" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>

        <Card padding="lg">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Machine</h2>
          <Select
            options={machines.map((m) => ({
              value: m.id,
              label: `${m.name} (${m.code})`,
            }))}
            value={selectedMachine}
            onChange={(e) => setSelectedMachine(e.target.value)}
            fullWidth
          />
        </Card>

        <Card padding="lg">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Shift</h2>
          <Select
            options={SHIFTS}
            value={selectedShift}
            onChange={(e) => setSelectedShift(e.target.value)}
            fullWidth
          />
        </Card>

        <Card padding="lg">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Current Batch</h2>
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{MOCK_BATCH.id}</p>
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-1">{MOCK_BATCH.productName}</p>
        </Card>

        {inspection && (
          <Card padding="md" className="border-2 border-green-500 bg-green-50 dark:bg-green-900/20">
            <p className="font-semibold text-green-800 dark:text-green-300">
              Active: {inspection.machineName} · {inspection.shift}
            </p>
          </Card>
        )}

        <div className="grid grid-cols-1 gap-4">
          <Button size="lg" fullWidth onClick={handleStartInspection}>
            {inspection ? 'Continue Inspection' : 'Start Inspection'}
          </Button>

          <Button variant="secondary" size="lg" fullWidth onClick={() => navigate('/recent-logs')}>
            View Recent Logs
          </Button>

          <Button variant="ghost" size="lg" fullWidth onClick={handleSync} loading={syncing}>
            <span className="flex items-center justify-center gap-2">
              {syncStatus.isOnline ? (
                <span className="w-3 h-3 rounded-full bg-green-500" />
              ) : (
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
              )}
              Sync Status
              {syncStatus.pendingCount > 0 && (
                <span className="bg-yellow-500 text-white px-2 py-0.5 rounded-full text-sm">
                  {syncStatus.pendingCount} pending
                </span>
              )}
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}

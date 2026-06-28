import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';

interface ConfirmationState {
  defectName?: string;
  quantity?: number;
  severity?: string;
  machineId?: string;
  machineName?: string;
  timestamp?: string;
}

export default function ConfirmationScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as ConfirmationState) || {};
  const {
    defectName,
    quantity = 1,
    severity = 'Medium',
    machineId,
    machineName,
    timestamp = new Date().toISOString(),
  } = state;

  useEffect(() => {
    const timer = setTimeout(() => navigate('/defect-entry'), 4000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 safe-area-top safe-area-bottom flex items-center justify-center">
      <div className="max-w-md w-full space-y-6 text-center">
        <div className="mx-auto w-28 h-28 bg-green-100 dark:bg-green-900/40 rounded-full flex items-center justify-center animate-bounce">
          <svg className="w-14 h-14 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Defect Logged!</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-1">Successfully recorded</p>
        </div>

        <Card padding="lg" className="text-left">
          <div className="space-y-4">
            <div>
              <p className="text-sm uppercase tracking-wide text-gray-500">Defect</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{defectName}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm uppercase tracking-wide text-gray-500">Quantity</p>
                <p className="text-2xl font-bold text-blue-600">{quantity}</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-wide text-gray-500">Severity</p>
                <p
                  className={`text-2xl font-bold ${
                    severity === 'High'
                      ? 'text-red-600'
                      : severity === 'Medium'
                      ? 'text-yellow-600'
                      : 'text-green-600'
                  }`}
                >
                  {severity}
                </p>
              </div>
            </div>
            <div>
              <p className="text-sm uppercase tracking-wide text-gray-500">Machine</p>
              <p className="text-xl font-semibold text-gray-900 dark:text-white">
                {machineName ?? machineId}
              </p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-wide text-gray-500">Timestamp</p>
              <p className="text-lg text-gray-700 dark:text-gray-300">
                {new Date(timestamp).toLocaleString()}
              </p>
            </div>
          </div>
        </Card>

        <div className="space-y-3">
          <Button size="lg" fullWidth onClick={() => navigate('/defect-entry')}>
            Log Another Defect
          </Button>
          <Button variant="secondary" size="lg" fullWidth onClick={() => navigate('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>

        <p className="text-sm text-gray-500">Auto-continuing in 4 seconds…</p>
      </div>
    </div>
  );
}

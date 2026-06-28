import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import Button from '../components/Button';
import Input from '../components/Input';
import { DEMO_CREDENTIALS } from '../services/mockData';

export default function LoginScreen() {
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [rememberDevice, setRememberDevice] = useState(false);
  const { login, loading, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!employeeId || !password) {
      showToast('Enter employee ID and PIN', 'warning');
      return;
    }

    const success = await login(employeeId, password, rememberDevice);

    if (success) {
      triggerSuccess();
      navigate('/dashboard');
    } else {
      showToast('Invalid credentials', 'error');
    }
  };

  const fillDemo = () => {
    setEmployeeId(DEMO_CREDENTIALS.employeeId);
    setPassword(DEMO_CREDENTIALS.password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-900 flex items-center justify-center p-4 safe-area-top safe-area-bottom">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-blue-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Defect Logger</h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg mt-2">Sign in to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Employee ID"
              type="text"
              inputMode="text"
              placeholder="e.g. EMP12345"
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value.toUpperCase())}
              fullWidth
              autoComplete="username"
              autoFocus
            />

            <Input
              label="Password / PIN"
              type="password"
              inputMode="numeric"
              placeholder="Enter PIN"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
              autoComplete="current-password"
            />

            <label className="flex items-center gap-3 touch-target cursor-pointer">
              <input
                type="checkbox"
                checked={rememberDevice}
                onChange={(e) => setRememberDevice(e.target.checked)}
                className="w-6 h-6 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-base text-gray-700 dark:text-gray-300">Remember this device</span>
            </label>

            <Button type="submit" fullWidth size="lg" loading={loading}>
              Login
            </Button>
          </form>

          <button
            type="button"
            onClick={fillDemo}
            className="mt-6 w-full p-4 bg-blue-50 dark:bg-blue-900/30 rounded-xl text-blue-800 dark:text-blue-200 text-base font-medium touch-target"
          >
            Demo: {DEMO_CREDENTIALS.employeeId} / PIN {DEMO_CREDENTIALS.password}
          </button>
        </div>

        <p className="text-center mt-6 text-white/80 text-sm">Manufacturing Defect Logging v1.0</p>
      </div>
    </div>
  );
}

function triggerSuccess() {
  // Placeholder for haptic on login success
  if ('vibrate' in navigator) navigator.vibrate(15);
}

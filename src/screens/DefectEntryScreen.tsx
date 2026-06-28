import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { useToast } from '../contexts/ToastContext';
import {
  getFrequentDefects,
  getAllDefectsSorted,
} from '../services/defectSearchService';
import { fetchDefects, submitDefect } from '../services/apiService';
import { Defect, Severity } from '../types';
import DefectSearchBar from '../components/DefectSearchBar';
import DefectButton from '../components/DefectButton';
import DefectDetailModal from '../components/DefectDetailModal';
import Button from '../components/Button';
import OfflineBadge from '../components/OfflineBadge';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { triggerHaptic } from '../utils/haptics';

export default function DefectEntryScreen() {
  const navigate = useNavigate();
  const { worker } = useAuth();
  const { inspection } = useApp();
  const { showToast } = useToast();

  const [frequentDefects, setFrequentDefects] = useState<Defect[]>([]);
  const [allDefects, setAllDefects] = useState<Defect[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDefect, setSelectedDefect] = useState<Defect | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [severity, setSeverity] = useState<Severity>('Medium');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!inspection) {
      navigate('/dashboard', { replace: true });
      return;
    }
    loadDefects();
  }, [inspection, navigate]);

  const loadDefects = async () => {
    setLoading(true);
    try {
      // BACKEND: fetchDefects() will replace local mock list when API is ready
      await fetchDefects();
      setFrequentDefects(getFrequentDefects(6));
      setAllDefects(getAllDefectsSorted());
    } finally {
      setLoading(false);
    }
  };

  const openModal = (defect: Defect) => {
    setSelectedDefect(defect);
    setQuantity(1);
    setSeverity('Medium');
    setNote('');
    setShowModal(true);
  };

  const submitLog = useCallback(
    async (defect: Defect, qty: number, sev: Severity, noteText: string) => {
      if (!worker || !inspection) return;

      setSaving(true);
      try {
        const log = await submitDefect({
          workerId: worker.id,
          machineId: inspection.machineId,
          defectId: defect.id,
          quantity: qty,
          severity: sev,
          note: noteText,
        });

        triggerHaptic('success');
        setShowModal(false);

        navigate('/confirmation', {
          state: {
            defectName: log.defectName ?? defect.name,
            quantity: log.quantity,
            severity: log.severity,
            machineId: inspection.machineId,
            machineName: inspection.machineName,
            timestamp: log.timestamp,
          },
        });
      } catch {
        showToast('Failed to save defect', 'error');
      } finally {
        setSaving(false);
      }
    },
    [worker, inspection, navigate, showToast]
  );

  const handleSave = () => {
    if (!selectedDefect) return;
    submitLog(selectedDefect, quantity, severity, note);
  };

  const handleQuickLog = (defect: Defect) => {
    showToast(`Quick log: ${defect.name} ×1`, 'info');
    submitLog(defect, 1, 'Medium', '');
  };

  const handleVoiceSearch = () => {
    showToast('Voice search coming soon', 'info');
  };

  if (!inspection) return null;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 safe-area-top safe-area-bottom">
        <div className="max-w-2xl mx-auto space-y-4">
          <LoadingSkeleton className="h-14" count={1} />
          <LoadingSkeleton className="h-24" count={4} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 safe-area-top safe-area-bottom pb-24">
      <OfflineBadge />

      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Log Defect</h1>
            <p className="text-gray-600 dark:text-gray-400">
              {inspection.machineName} · {inspection.batch.id}
            </p>
          </div>
        </div>

        <DefectSearchBar onSelect={openModal} onVoiceClick={handleVoiceSearch} />

        <section>
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-3">
            Frequently Used
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {frequentDefects.map((defect) => (
              <DefectButton
                key={defect.id}
                defect={defect}
                onSelect={openModal}
                onQuickLog={handleQuickLog}
                showFrequency
              />
            ))}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 text-center">
            Tap to open details · Hold for quick log (qty 1)
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-3">All Defects</h2>
          <div className="grid grid-cols-2 gap-3">
            {allDefects.map((defect) => (
              <DefectButton
                key={defect.id}
                defect={defect}
                onSelect={openModal}
                onQuickLog={handleQuickLog}
                compact
              />
            ))}
          </div>
        </section>
      </div>

      <DefectDetailModal
        defect={selectedDefect}
        isOpen={showModal}
        quantity={quantity}
        severity={severity}
        note={note}
        saving={saving}
        onClose={() => setShowModal(false)}
        onQuantityChange={setQuantity}
        onSeverityChange={setSeverity}
        onNoteChange={setNote}
        onSave={handleSave}
        onAddPhoto={() => showToast('Photo capture coming soon', 'info')}
      />
    </div>
  );
}

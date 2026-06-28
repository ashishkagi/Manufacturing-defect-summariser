import { Defect, Severity } from '../types';
import Modal from './Modal';
import Button from './Button';

interface DefectDetailModalProps {
  defect: Defect | null;
  isOpen: boolean;
  quantity: number;
  severity: Severity;
  note: string;
  saving?: boolean;
  onClose: () => void;
  onQuantityChange: (qty: number) => void;
  onSeverityChange: (severity: Severity) => void;
  onNoteChange: (note: string) => void;
  onSave: () => void;
  onAddPhoto: () => void;
}

export default function DefectDetailModal({
  defect,
  isOpen,
  quantity,
  severity,
  note,
  saving,
  onClose,
  onQuantityChange,
  onSeverityChange,
  onNoteChange,
  onSave,
  onAddPhoto,
}: DefectDetailModalProps) {
  if (!defect) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={defect.name}>
      <div className="space-y-6">
        <div>
          <label className="block text-base font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Quantity
          </label>
          <div className="flex items-center justify-center gap-6">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
              aria-label="Decrease quantity"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M20 12H4" />
              </svg>
            </Button>
            <span className="text-5xl font-bold text-gray-900 dark:text-white w-20 text-center">
              {quantity}
            </span>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => onQuantityChange(quantity + 1)}
              aria-label="Increase quantity"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
              </svg>
            </Button>
          </div>
        </div>

        <div>
          <label className="block text-base font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Severity
          </label>
          <div className="grid grid-cols-3 gap-3">
            {(['Low', 'Medium', 'High'] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => onSeverityChange(level)}
                className={`touch-target py-5 rounded-xl font-bold text-lg transition-all ${
                  severity === level
                    ? level === 'Low'
                      ? 'bg-green-600 text-white ring-4 ring-green-300'
                      : level === 'Medium'
                      ? 'bg-yellow-500 text-white ring-4 ring-yellow-300'
                      : 'bg-red-600 text-white ring-4 ring-red-300'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-base font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Note (Optional)
          </label>
          <textarea
            value={note}
            onChange={(e) => onNoteChange(e.target.value)}
            placeholder="Add details..."
            rows={3}
            className="w-full px-4 py-3 text-lg rounded-xl border-2 border-gray-300 focus:border-blue-500 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-white resize-none"
          />
        </div>

        <Button variant="secondary" fullWidth size="lg" onClick={onAddPhoto}>
          <span className="flex items-center justify-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Add Photo
          </span>
        </Button>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <Button variant="secondary" size="lg" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button size="lg" onClick={onSave} loading={saving}>
            Save
          </Button>
        </div>
      </div>
    </Modal>
  );
}

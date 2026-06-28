import { Defect } from '../types';
import { useLongPress } from '../hooks/useLongPress';
import { triggerHaptic } from '../utils/haptics';

interface DefectButtonProps {
  defect: Defect;
  onSelect: (defect: Defect) => void;
  onQuickLog: (defect: Defect) => void;
  showFrequency?: boolean;
  compact?: boolean;
}

export default function DefectButton({
  defect,
  onSelect,
  onQuickLog,
  showFrequency = false,
  compact = false,
}: DefectButtonProps) {
  const handlers = useLongPress({
    onLongPress: () => {
      triggerHaptic('medium');
      onQuickLog(defect);
    },
    onClick: () => {
      triggerHaptic('light');
      onSelect(defect);
    },
  });

  return (
    <button
      type="button"
      {...handlers}
      className={`w-full bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm text-center active:scale-95 transition-transform touch-target ${
        compact ? 'py-4 px-3' : 'py-5 px-4'
      }`}
    >
      <p className={`font-bold text-gray-900 dark:text-white ${compact ? 'text-base' : 'text-lg'}`}>
        {defect.name}
      </p>
      {showFrequency && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Used {defect.frequency}×
        </p>
      )}
    </button>
  );
}

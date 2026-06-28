import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  options: { value: string; label: string }[];
  className?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export default function Select({ label, error, fullWidth = false, options, className = '', ...props }: SelectProps) {
  return (
    <div className={`${fullWidth ? 'w-full' : ''} ${className}`}>
      {label && (
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          {label}
        </label>
      )}
      <select
        className={`w-full touch-target px-4 py-3 text-lg rounded-lg border-2 transition-colors appearance-none bg-white dark:bg-gray-700
          ${error ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-blue-500 dark:border-gray-600 dark:focus:border-blue-400'}
          focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:text-white
          disabled:opacity-50 disabled:cursor-not-allowed`}
        {...props}
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  );
}

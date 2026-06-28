import { useEffect, useRef, useState } from 'react';
import { Defect } from '../types';
import { searchDefects } from '../services/defectSearchService';

interface DefectSearchBarProps {
  onSelect: (defect: Defect) => void;
  onVoiceClick: () => void;
}

export default function DefectSearchBar({ onSelect, onVoiceClick }: DefectSearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Defect[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.trim()) {
      const matches = searchDefects(query);
      setResults(matches);
      setIsOpen(matches.length > 0);
      setHighlightIndex(0);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (defect: Defect) => {
    setQuery('');
    setIsOpen(false);
    onSelect(defect);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && results[highlightIndex]) {
      e.preventDefault();
      handleSelect(results[highlightIndex]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query.trim() && results.length > 0 && setIsOpen(true)}
          placeholder="Search defects (e.g. blis, dent, paint, pin)"
          autoComplete="off"
          className="w-full touch-target pl-4 pr-24 py-4 text-lg rounded-xl border-2 border-gray-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
        />
        <button
          type="button"
          onClick={onVoiceClick}
          className="absolute right-3 top-1/2 -translate-y-1/2 touch-target p-3 rounded-xl bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300"
          aria-label="Voice search"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          </svg>
        </button>
      </div>

      {isOpen && (
        <ul
          role="listbox"
          className="absolute z-30 mt-2 w-full max-h-64 overflow-y-auto bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-600 rounded-xl shadow-xl"
        >
          {results.map((defect, index) => (
            <li key={defect.id} role="option" aria-selected={index === highlightIndex}>
              <button
                type="button"
                onClick={() => handleSelect(defect)}
                className={`w-full text-left px-4 py-4 text-lg font-medium touch-target transition-colors ${
                  index === highlightIndex
                    ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-900 dark:text-blue-100'
                    : 'text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {defect.name}
                <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                  ({defect.frequency}×)
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

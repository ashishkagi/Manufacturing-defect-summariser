import Fuse from 'fuse.js';
import { Defect } from '../types';
import { MOCK_DEFECTS } from './mockData';

const fuse = new Fuse(MOCK_DEFECTS, {
  keys: ['name'],
  threshold: 0.4,
  distance: 100,
  minMatchCharLength: 1,
  includeScore: true,
});

/** Smart defect search — partial, fuzzy, typo-tolerant */
export function searchDefects(query: string): Defect[] {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const fuseResults = fuse.search(trimmed).map((r) => r.item);

  // Also include simple partial matches for short queries like "den", "pin"
  const lower = trimmed.toLowerCase();
  const partial = MOCK_DEFECTS.filter((d) => d.name.toLowerCase().includes(lower));

  const seen = new Set<string>();
  return [...fuseResults, ...partial].filter((d) => {
    if (seen.has(d.id)) return false;
    seen.add(d.id);
    return true;
  });
}

export function getFrequentDefects(limit = 6): Defect[] {
  return [...MOCK_DEFECTS].sort((a, b) => b.frequency - a.frequency).slice(0, limit);
}

export function getAllDefectsSorted(): Defect[] {
  return [...MOCK_DEFECTS].sort((a, b) => a.name.localeCompare(b.name));
}

export function findDefectById(id: string): Defect | undefined {
  return MOCK_DEFECTS.find((d) => d.id === id);
}

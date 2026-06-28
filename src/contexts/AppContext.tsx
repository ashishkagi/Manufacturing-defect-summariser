import React, { createContext, useContext, useState } from 'react';
import { InspectionContext } from '../types';
import { MOCK_BATCH } from '../services/mockData';

interface AppContextType {
  inspection: InspectionContext | null;
  startInspection: (ctx: InspectionContext) => void;
  clearInspection: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [inspection, setInspection] = useState<InspectionContext | null>(() => {
    const stored = localStorage.getItem('inspection');
    return stored ? JSON.parse(stored) : null;
  });

  const startInspection = (ctx: InspectionContext) => {
    setInspection(ctx);
    localStorage.setItem('inspection', JSON.stringify(ctx));
  };

  const clearInspection = () => {
    setInspection(null);
    localStorage.removeItem('inspection');
  };

  return (
    <AppContext.Provider value={{ inspection, startInspection, clearInspection }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export { MOCK_BATCH };

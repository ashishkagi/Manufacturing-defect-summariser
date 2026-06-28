import React, { createContext, useContext, useState, useEffect } from 'react';
import { Worker } from '../types';
import { login as loginApi } from '../services/apiService';

interface AuthContextType {
  worker: Worker | null;
  isAuthenticated: boolean;
  login: (employeeId: string, password: string, rememberDevice: boolean) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [worker, setWorker] = useState<Worker | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedWorker = localStorage.getItem('worker');
    if (storedWorker) {
      setWorker(JSON.parse(storedWorker));
    }
  }, []);

  const login = async (
    employeeId: string,
    password: string,
    rememberDevice: boolean
  ): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await loginApi({ employeeId, password, rememberDevice });

      if (response.success && response.user) {
        setWorker(response.user);
        if (rememberDevice) {
          localStorage.setItem('worker', JSON.stringify(response.user));
          if (response.token) {
            localStorage.setItem('token', response.token);
          }
        }
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setWorker(null);
    localStorage.removeItem('worker');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider
      value={{
        worker,
        isAuthenticated: !!worker,
        login,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

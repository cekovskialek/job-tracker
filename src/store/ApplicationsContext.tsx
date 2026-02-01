import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from './AuthContext';

export type ApplicationStatus = 'Applied' | 'Interview' | 'Offer' | 'Rejected';

export type Application = {
  id: string;
  company: string;
  position: string;
  status: ApplicationStatus;

  deadlineDate: string;
  notes: string;

  contactName: string;
  contactLink: string;

  interviewPrepNotes: string;
  prepChecklist: {
    researchCompany: boolean;
    reviewJobDescription: boolean;
    practiceQuestions: boolean;
  };
};

type ApplicationsContextValue = {
  applications: Application[];
  addApplication: (app: Application) => void;
  deleteApplication: (id: string) => void;
  updateApplication: (app: Application) => void;
  isLoading: boolean;
};

const ApplicationsContext = createContext<ApplicationsContextValue | null>(null);

function appsKey(username: string) {
  return `apps.applications.${username}`;
}

export function ApplicationsProvider({ children }: { children: React.ReactNode }) {
  const { currentUser } = useAuth();
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const storageKey = useMemo(() => (currentUser ? appsKey(currentUser) : null), [currentUser]);

  useEffect(() => {
    const load = async () => {
      if (!storageKey) {
        setApplications([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        const raw = await AsyncStorage.getItem(storageKey);
        setApplications(raw ? JSON.parse(raw) : []);
      } catch {
        setApplications([]);
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, [storageKey]);

  useEffect(() => {
    if (!storageKey) return;
    if (isLoading) return;
    AsyncStorage.setItem(storageKey, JSON.stringify(applications)).catch(() => {});
  }, [applications, storageKey, isLoading]);

  const addApplication = (app: Application) => setApplications(prev => [...prev, app]);
  const deleteApplication = (id: string) => setApplications(prev => prev.filter(a => a.id !== id));
  const updateApplication = (updated: Application) =>
    setApplications(prev => prev.map(a => (a.id === updated.id ? updated : a)));

  return (
    <ApplicationsContext.Provider value={{ applications, addApplication, deleteApplication, updateApplication, isLoading }}>
      {children}
    </ApplicationsContext.Provider>
  );
}

export function useApplications() {
  const ctx = useContext(ApplicationsContext);
  if (!ctx) throw new Error('useApplications must be used within ApplicationsProvider');
  return ctx;
}

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from './AuthContext';

export type Goal = {
  id: string;
  title: string;
  target: number;
  progress: number;
};

type GoalsContextType = {
  goals: Goal[];
  increment: (id: string) => void;
  decrement: (id: string) => void;
  addGoal: (title: string, target: number) => void;
  deleteGoal: (id: string) => void;
  isLoading: boolean;
};

const GoalsContext = createContext<GoalsContextType | undefined>(undefined);

function goalsKey(username: string) {
  return `goals.items.${username}`;
}

export function GoalsProvider({ children }: { children: React.ReactNode }) {
  const { currentUser } = useAuth();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const storageKey = useMemo(() => (currentUser ? goalsKey(currentUser) : null), [currentUser]);

  useEffect(() => {
    const load = async () => {
      if (!storageKey) {
        setGoals([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        const raw = await AsyncStorage.getItem(storageKey);
        setGoals(raw ? JSON.parse(raw) : []);
      } catch {
        setGoals([]);
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, [storageKey]);

  useEffect(() => {
    if (!storageKey) return;
    if (isLoading) return;
    AsyncStorage.setItem(storageKey, JSON.stringify(goals)).catch(() => {});
  }, [goals, storageKey, isLoading]);

  const addGoal = (title: string, target: number) => {
    const t = title.trim();
    if (!t || !Number.isFinite(target) || target <= 0) return;

    setGoals(prev => [...prev, { id: Date.now().toString(), title: t, target, progress: 0 }]);
  };

  const deleteGoal = (id: string) => setGoals(prev => prev.filter(g => g.id !== id));

  const increment = (id: string) =>
    setGoals(prev => prev.map(g => (g.id === id && g.progress < g.target ? { ...g, progress: g.progress + 1 } : g)));

  const decrement = (id: string) =>
    setGoals(prev => prev.map(g => (g.id === id && g.progress > 0 ? { ...g, progress: g.progress - 1 } : g)));

  return (
    <GoalsContext.Provider value={{ goals, increment, decrement, addGoal, deleteGoal, isLoading }}>
      {children}
    </GoalsContext.Provider>
  );
}

export function useGoals() {
  const context = useContext(GoalsContext);
  if (!context) throw new Error('useGoals must be used within GoalsProvider');
  return context;
}

import { useMemo } from 'react';
import { useApplications } from '../../../store/ApplicationsContext';

type Nav = any;

function parseYYYYMMDD(dateStr?: string | null): Date | null {
  if (!dateStr) return null;

  // Expecting YYYY-MM-DD
  const parts = dateStr.split('-').map(p => Number(p));
  if (parts.length !== 3) return null;

  const [y, m, d] = parts;
  if (!y || !m || !d) return null;

  const dt = new Date(y, m - 1, d);
  if (Number.isNaN(dt.getTime())) return null;

  // Validate that it didn't overflow (e.g. 2026-02-40)
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;

  return dt;
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function diffDaysFromToday(deadline: Date): number {
  const today = startOfDay(new Date());
  const dl = startOfDay(deadline);
  const ms = dl.getTime() - today.getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

export function useApplicationsListLogic(navigation: Nav) {
  const { applications } = useApplications();

  const goToAdd = () => navigation.navigate('ApplicationForm');
  const goToProfile = () => navigation.navigate('Profile');
  const goToGoals = () => navigation.navigate('Goals');
  const openDetails = (id: string) => navigation.navigate('ApplicationDetails', { id });

  const enriched = useMemo(() => {
    return applications.map(app => {
      const deadlineDateObj = parseYYYYMMDD(app.deadlineDate);
      const daysLeft = deadlineDateObj ? diffDaysFromToday(deadlineDateObj) : null;

      return {
        ...app,
        _deadlineObj: deadlineDateObj,
        _daysLeft: daysLeft,
      };
    });
  }, [applications]);

  const sorted = useMemo(() => {
    const withDeadline = enriched
      .filter(a => a._deadlineObj)
      .sort((a, b) => (a._daysLeft ?? 999999) - (b._daysLeft ?? 999999));

    const noDeadline = enriched.filter(a => !a._deadlineObj);

    return [...withDeadline, ...noDeadline];
  }, [enriched]);

  const UPCOMING_WINDOW_DAYS = 14;

  const upcoming = useMemo(() => {
    return sorted.filter(a => a._daysLeft !== null && a._daysLeft <= UPCOMING_WINDOW_DAYS);
  }, [sorted]);

  const others = useMemo(() => {
    return sorted.filter(a => !(a._daysLeft !== null && a._daysLeft <= UPCOMING_WINDOW_DAYS));
  }, [sorted]);

  const getDeadlineBadge = (daysLeft: number | null) => {
    if (daysLeft === null) {
      return { label: 'No deadline', tone: 'neutral' as const };
    }
    if (daysLeft < 0) {
      return { label: `Overdue (${Math.abs(daysLeft)}d)`, tone: 'danger' as const };
    }
    if (daysLeft === 0) {
      return { label: 'Due today', tone: 'warning' as const };
    }
    if (daysLeft === 1) {
      return { label: 'Due in 1 day', tone: 'warning' as const };
    }
    if (daysLeft <= 3) {
      return { label: `Due in ${daysLeft} days`, tone: 'warning' as const };
    }
    return { label: `Due in ${daysLeft} days`, tone: 'neutral' as const };
  };

  return {
    applications: sorted,
    upcoming,
    others,
    goToAdd,
    goToProfile,
    goToGoals,
    openDetails,
    getDeadlineBadge,
  };
}

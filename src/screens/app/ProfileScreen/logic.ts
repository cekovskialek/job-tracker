import { useMemo } from 'react';
import { useAuth } from '../../../store/AuthContext';

export function useProfileLogic(navigation: any) {
  const { currentUser, logout } = useAuth();

  const displayUser = currentUser ?? '—';

  const initials = useMemo(() => {
    if (!currentUser) return 'U';
    return currentUser.trim().slice(0, 1).toUpperCase();
  }, [currentUser]);

  const goToGoals = () => navigation.navigate('Goals');

  const handleLogout = () => logout();

  return {
    displayUser,
    initials,
    goToGoals,
    handleLogout,
  };
}

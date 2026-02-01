import { useMemo, useState } from 'react';
import { useAuth } from '../../../store/AuthContext';

export function useRegisterLogic(navigation: any) {
  const { register } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const usernameOk = useMemo(() => username.trim().length >= 3, [username]);
  const passwordOk = useMemo(() => password.length >= 4, [password]);

  const canRegister = usernameOk && passwordOk;

  const handleRegister = async () => {
    if (!canRegister || loading) return;

    setLoading(true);
    setError(null);

    try {
      const res = await register(username.trim(), password);
      if (!res.ok) setError(res.message);
    } finally {
      setLoading(false);
    }
  };

  const goToLogin = () => navigation.navigate('Login');

  return {
    username,
    setUsername,
    password,
    setPassword,

    error,
    loading,

    usernameOk,
    passwordOk,
    canRegister,

    handleRegister,
    goToLogin,
  };
}

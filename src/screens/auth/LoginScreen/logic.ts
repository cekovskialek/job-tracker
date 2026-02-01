import { useState } from 'react';
import { useAuth } from '../../../store/AuthContext';

export function useLoginLogic(navigation: any) {
  const { login } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const canLogin = username.trim().length > 0 && password.length > 0;

  const handleLogin = async () => {
    if (!canLogin || loading) return;

    setLoading(true);
    setError(null);

    try {
      const res = await login(username.trim(), password);
      if (!res.ok) setError(res.message);
    } finally {
      setLoading(false);
    }
  };

  const goToRegister = () => navigation.navigate('Register');

  return {
    username,
    setUsername,
    password,
    setPassword,
    error,
    loading,
    canLogin,
    handleLogin,
    goToRegister,
  };
}

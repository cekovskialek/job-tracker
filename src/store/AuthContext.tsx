import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import EncryptedStorage from 'react-native-encrypted-storage';
import SHA256 from 'crypto-js/sha256';

type StoredUser = {
  username: string;
  passwordHash: string;
};

type AuthContextValue = {
  isLoggedIn: boolean;
  isLoading: boolean;
  currentUser: string | null;
  register: (username: string, password: string) => Promise<{ ok: true } | { ok: false; message: string }>;
  login: (username: string, password: string) => Promise<{ ok: true } | { ok: false; message: string }>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const USERS_KEY = 'secure.auth.users';
const CURRENT_USER_KEY = 'secure.auth.currentUser';
const IS_LOGGED_IN_KEY = 'secure.auth.isLoggedIn';

function normalizeUsername(input: string) {
  return input.trim().toLowerCase();
}

function hashPassword(password: string) {
  return SHA256(password).toString();
}

async function readUsers(): Promise<StoredUser[]> {
  try {
    const raw = await EncryptedStorage.getItem(USERS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeUsers(users: StoredUser[]) {
  await EncryptedStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadSession = async () => {
      try {
        const logged = await EncryptedStorage.getItem(IS_LOGGED_IN_KEY);
        const user = await EncryptedStorage.getItem(CURRENT_USER_KEY);

        setIsLoggedIn(logged === 'true');
        setCurrentUser(user ? user : null);
      } catch {
        setIsLoggedIn(false);
        setCurrentUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    loadSession();
  }, []);

  const register: AuthContextValue['register'] = async (username, password) => {
    const u = normalizeUsername(username);
    const p = password;

    if (u.length < 3) return { ok: false, message: 'Username must be at least 3 characters.' };
    if (p.length < 4) return { ok: false, message: 'Password must be at least 4 characters.' };

    const users = await readUsers();
    if (users.some(x => x.username === u)) return { ok: false, message: 'Username already exists.' };

    const updated = [...users, { username: u, passwordHash: hashPassword(p) }];
    await writeUsers(updated);

    // auto login
    await EncryptedStorage.setItem(CURRENT_USER_KEY, u);
    await EncryptedStorage.setItem(IS_LOGGED_IN_KEY, 'true');
    setCurrentUser(u);
    setIsLoggedIn(true);

    return { ok: true };
  };

  const login: AuthContextValue['login'] = async (username, password) => {
    const u = normalizeUsername(username);
    const users = await readUsers();

    const found = users.find(x => x.username === u);
    if (!found) return { ok: false, message: 'User not found. Please register.' };

    if (found.passwordHash !== hashPassword(password)) return { ok: false, message: 'Wrong password.' };

    await EncryptedStorage.setItem(CURRENT_USER_KEY, u);
    await EncryptedStorage.setItem(IS_LOGGED_IN_KEY, 'true');
    setCurrentUser(u);
    setIsLoggedIn(true);

    return { ok: true };
  };

  const logout = async () => {
    await EncryptedStorage.setItem(IS_LOGGED_IN_KEY, 'false');
    await EncryptedStorage.removeItem(CURRENT_USER_KEY);
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  const value = useMemo(
    () => ({ isLoggedIn, isLoading, currentUser, register, login, logout }),
    [isLoggedIn, isLoading, currentUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

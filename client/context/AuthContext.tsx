import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type User = { id: string; name: string; email: string } | null;

type AuthContextValue = {
  user: User;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const KEY = "d360_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const raw = localStorage.getItem(KEY);
    if (raw) setUser(JSON.parse(raw));
    setLoading(false);
  }, []);

  const save = (u: User) => {
    setUser(u);
    if (u) localStorage.setItem(KEY, JSON.stringify(u));
    else localStorage.removeItem(KEY);
  };

  const login = useCallback(async (email: string, _password: string) => {
    // Demo-only: accept any credentials
    const name = email.split("@")[0];
    save({ id: crypto.randomUUID(), name, email });
  }, []);

  const signup = useCallback(async (name: string, email: string, _password: string) => {
    save({ id: crypto.randomUUID(), name, email });
  }, []);

  const logout = useCallback(() => save(null), []);

  const value = useMemo(() => ({ user, loading, login, signup, logout }), [user, loading, login, signup, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

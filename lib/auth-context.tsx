"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export interface AuthUser {
  _id: string;
  fullName: string;
  username: string;
}

interface AuthCtx {
  user: AuthUser | null;
  hydrated: boolean; // true once localStorage has been read on the client
  setUser: (u: AuthUser | null) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthCtx>({
  user: null,
  hydrated: false,
  setUser: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  // Always start null — same on server and client first render
  const [user, setUserState] = useState<AuthUser | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // After mount, read localStorage — this only runs on the client
  useEffect(() => {
    try {
      const raw = localStorage.getItem("cce_user");
      if (raw) setUserState(JSON.parse(raw));
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  function setUser(u: AuthUser | null) {
    setUserState(u);
    if (u) localStorage.setItem("cce_user", JSON.stringify(u));
    else localStorage.removeItem("cce_user");
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, hydrated, setUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

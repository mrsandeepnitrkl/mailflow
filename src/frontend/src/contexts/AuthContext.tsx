import { createActor } from "@/backend";
import type { PublicUser } from "@/backend";
import { UserRole } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const SESSION_KEY = "mf_session_token";

interface LoginResult {
  mustChangePassword: boolean;
}

interface AuthContextValue {
  currentUser: PublicUser | null;
  sessionToken: string | null;
  isAdmin: boolean;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<LoginResult>;
  logout: () => Promise<void>;
  changePassword: (currentPw: string, newPw: string) => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { actor, isFetching } = useActor(createActor);
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<PublicUser | null>(null);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = !!sessionToken && !!currentUser;
  const isAdmin = currentUser?.role === UserRole.Admin;

  // On mount: restore session from localStorage
  useEffect(() => {
    if (isFetching || !actor) return;
    const token = localStorage.getItem(SESSION_KEY);
    if (!token) {
      setIsLoading(false);
      return;
    }
    (async () => {
      try {
        const result = await actor.validateSession(token);
        if (result.__kind__ === "ok") {
          setCurrentUser(result.ok);
          setSessionToken(token);
        } else {
          localStorage.removeItem(SESSION_KEY);
        }
      } catch {
        localStorage.removeItem(SESSION_KEY);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [actor, isFetching]);

  const login = useCallback(
    async (email: string, password: string): Promise<LoginResult> => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.loginWithPassword(email, password);
      if (result.__kind__ === "err") throw new Error(result.err);
      const { token, user } = result.ok;
      localStorage.setItem(SESSION_KEY, token);
      setSessionToken(token);
      setCurrentUser(user);
      return { mustChangePassword: user.mustChangePassword };
    },
    [actor],
  );

  const logout = useCallback(async () => {
    if (actor && sessionToken) {
      try {
        await actor.logout(sessionToken);
      } catch {
        // ignore errors on logout
      }
    }
    localStorage.removeItem(SESSION_KEY);
    setSessionToken(null);
    setCurrentUser(null);
    navigate({ to: "/login" });
  }, [actor, sessionToken, navigate]);

  const changePassword = useCallback(
    async (currentPw: string, newPw: string) => {
      if (!actor || !sessionToken) throw new Error("Not authenticated");
      const result = await actor.changePassword(sessionToken, currentPw, newPw);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    [actor, sessionToken],
  );

  const refreshUser = useCallback(async () => {
    if (!actor || !sessionToken) return;
    try {
      const result = await actor.validateSession(sessionToken);
      if (result.__kind__ === "ok") {
        setCurrentUser(result.ok);
      }
    } catch {
      // silently fail
    }
  }, [actor, sessionToken]);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        sessionToken,
        isAdmin,
        isAuthenticated,
        isLoading,
        login,
        logout,
        changePassword,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}


import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { supabase } from "../../lib/supabase/client";
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from "../../features/auth/api/auth.api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  const loadProfile = useCallback(async () => {
    try {
      const currentProfile = await getCurrentUser();
      setProfile(currentProfile);
      setAuthError(null);
      return currentProfile;
    } catch (error) {
      setProfile(null);
      setAuthError(
        error.normalized?.message || "Unable to load your account profile.",
      );
      throw error;
    }
  }, []);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, newSession) => {
      setSession(newSession);

      if (event === "SIGNED_OUT" || !newSession) {
        setProfile(null);
        setIsLoading(false);
        return;
      }

      if (event === "INITIAL_SESSION" || event === "SIGNED_IN") {
        queueMicrotask(async () => {
          try {
            await loadProfile();
          } catch {
            setProfile(null);
          } finally {
            setIsLoading(false);
          }
        });
      }
    });

    return () => subscription.unsubscribe();
  }, [loadProfile]);

  const login = useCallback(
    async (payload) => {
      setAuthError(null);

      try {
        const result = await loginUser(payload);

        const { access_token, refresh_token } = result;

        if (!access_token || !refresh_token) {
          throw new Error("The server did not return a valid session.");
        }

        const { error } = await supabase.auth.setSession({
          access_token,
          refresh_token,
        });

        if (error) {
          throw error;
        }

        const currentProfile = await loadProfile();

        return {
          ...result,
          user: currentProfile,
        };
      } catch (error) {
        const message =
          error.normalized?.message ||
          error.message ||
          "Login failed. Please try again.";

        setAuthError(message);
        throw error;
      }
    },
    [loadProfile],
  );

 
const register = useCallback(
  async (payload) => {
    setAuthError(null);

    try {
      const result = await registerUser(payload);

      if (result.access_token && result.refresh_token) {
        const { error } = await supabase.auth.setSession({
          access_token: result.access_token,
          refresh_token: result.refresh_token,
        });

        if (error) {
          throw error;
        }

        await loadProfile();
      }

      return result;
    } catch (error) {
      const message =
        error.normalized?.message ||
        error.message ||
        "Registration failed. Please try again.";

      setAuthError(message);
      throw error;
    }
  },
  [loadProfile],
);


  const logout = useCallback(async () => {
    setAuthError(null);

    try {
      await logoutUser();
    } catch {
      // Clear the local session even if the backend logout request fails.
    } finally {
      await supabase.auth.signOut();
      setSession(null);
      setProfile(null);
    }
  }, []);

  const clearAuthError = useCallback(() => {
    setAuthError(null);
  }, []);

  const value = useMemo(
    () => ({
      session,
      profile,
      role: profile?.role || null,
      isLoading,
      isAuthenticated: Boolean(session?.access_token),
      authError,
      login,
      register,
      logout,
      clearAuthError,
      refreshProfile: loadProfile,
    }),
    [
      session,
      profile,
      isLoading,
      authError,
      login,
      register,
      logout,
      clearAuthError,
      loadProfile,
    ],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider.");
  }

  return context;
}

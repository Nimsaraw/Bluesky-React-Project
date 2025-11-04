import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useEffect, useMemo, useState } from "react";

type AuthContextType = {
  userId: string | null;
  isLoading: boolean;
  signIn: (id: string) => Promise<void>;   // ✅ Added
  signUp: (id: string) => Promise<void>;
  signOut: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const USER_ID_KEY = "userId"; // Key used in AsyncStorage

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userId, setUserId] = useState<string | null>(null);
  const [isLoading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedId = await AsyncStorage.getItem(USER_ID_KEY);
        setUserId(storedId);
      } catch (error) {
        console.warn("Error restoring userId", error);
      } finally {
        // Small splash/loading delay
        setTimeout(() => {
          setLoading(false);
        }, 1500);
      }
    };
    loadUser();
  }, []);

  // ✅ Sign In (store ID in AsyncStorage)
  const signIn = async (id: string) => {
    await AsyncStorage.setItem(USER_ID_KEY, id);
    setUserId(id);
  };

  // ✅ Sign Up (for now, same as signIn — can add registration logic later)
  const signUp = async (id: string) => {
    await AsyncStorage.setItem(USER_ID_KEY, id);
    setUserId(id);
  };

  // ✅ Sign Out
  const signOut = async () => {
    await AsyncStorage.removeItem(USER_ID_KEY);
    setUserId(null);
  };

  // Memoized context value
  const value = useMemo(
    () => ({ userId, isLoading, signIn, signUp, signOut }),
    [userId, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};


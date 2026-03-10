"use client";

import React, { createContext, useContext } from 'react';
import { useUser, useAuth as useFirebaseAuth } from '@/firebase';
import { signOut, User } from 'firebase/auth';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const auth = useFirebaseAuth();
  const router = useRouter();

  const logout = async () => {
    try {
      await signOut(auth);
      // Redirect to login page after sign out
      router.push('/login');
    } catch (error) {
      console.error("Erro ao sair:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading: isUserLoading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    // If used outside of AuthProvider, we still want it to be robust
    // but now that it's in layout.tsx, this should rarely be hit.
    return { 
      user: null, 
      loading: true, 
      logout: async () => {} 
    };
  }
  return context;
}

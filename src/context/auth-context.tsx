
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
      // Redireciona para a raiz, que por sua vez levará ao cadastro inicial
      router.push('/');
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
    const { user, isUserLoading } = useUser();
    const auth = useFirebaseAuth();
    const router = useRouter();
    
    const logout = async () => {
      await signOut(auth);
      router.push('/');
    };

    return { user, loading: isUserLoading, logout };
  }
  return context;
}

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

// Mantemos o Provider para compatibilidade com o código existente, 
// mas agora ele consome o hook useUser padrão do sistema.
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const auth = useFirebaseAuth();
  const router = useRouter();

  const logout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, loading: isUserLoading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// O componente de layout agora envolve o app com FirebaseClientProvider.
// Se você ainda tiver o AuthProvider em algum lugar, ele deve estar dentro dele.
// Para simplificar, vamos garantir que o AuthProvider ainda funcione se usado.

export function useAuth() {
  const context = useContext(AuthContext);
  // Fallback para o hook padrão se o context não estiver disponível
  if (context === undefined) {
    const { user, isUserLoading } = useUser();
    return { user, loading: isUserLoading, logout: async () => {} };
  }
  return context;
}

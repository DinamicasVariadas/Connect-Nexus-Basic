'use client';

import { initializeFirebase } from '@/firebase';

// Unificando a inicialização para usar a configuração oficial do Studio
const { firebaseApp, auth, firestore } = initializeFirebase();

export const app = firebaseApp;
export { auth };
export const db = firestore;

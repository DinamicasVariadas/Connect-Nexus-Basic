
"use client";

import { useState, useEffect } from 'react';
import { 
  collection, 
  onSnapshot, 
  setDoc, 
  doc, 
  query, 
  where, 
  serverTimestamp 
} from 'firebase/firestore';
import { useFirestore, useUser, useMemoFirebase } from '@/firebase';

export function useProgress() {
  const { user } = useUser();
  const db = useFirestore();
  const [completedModuleIds, setCompletedModuleIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Memoize the collection query to follow backend.json: /users/{userId}/userModuleProgresses
  const progressQuery = useMemoFirebase(() => {
    if (!db || !user) return null;
    return collection(db, 'users', user.uid, 'userModuleProgresses');
  }, [db, user]);

  useEffect(() => {
    if (!progressQuery) {
      setCompletedModuleIds([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = onSnapshot(
      progressQuery,
      (snapshot) => {
        const completed = snapshot.docs
          .filter(d => d.data().status === 'completed')
          .map(d => d.data().moduleId);
        setCompletedModuleIds(completed);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching progress:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [progressQuery]);

  const markAsComplete = async (moduleId: string) => {
    if (!user || !db) return;

    // The document ID for the progress could be the moduleId itself to avoid duplicates
    const progressDocRef = doc(db, 'users', user.uid, 'userModuleProgresses', moduleId);
    
    // Non-blocking update using setDoc
    setDoc(progressDocRef, {
      id: moduleId,
      userId: user.uid,
      moduleId: moduleId,
      status: 'completed',
      completedAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    }, { merge: true });
  };

  return { completedModuleIds, markAsComplete, loading };
}


"use client";

import { useState, useEffect } from 'react';
import { doc, getDoc, setDoc, updateDoc, arrayUnion } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/auth-context';

export function useProgress() {
  const { user } = useAuth();
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setCompletedModules([]);
      setLoading(false);
      return;
    }

    const fetchProgress = async () => {
      try {
        const docRef = doc(db, 'userProgress', user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setCompletedModules(docSnap.data().completedModules || []);
        } else {
          // Initialize progress document if it doesn't exist
          await setDoc(docRef, { completedModules: [] });
          setCompletedModules([]);
        }
      } catch (error) {
        console.error("Error fetching progress:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, [user]);

  const markAsComplete = async (moduleName: string) => {
    if (!user) return;

    try {
      const docRef = doc(db, 'userProgress', user.uid);
      await updateDoc(docRef, {
        completedModules: arrayUnion(moduleName)
      });
      setCompletedModules(prev => [...new Set([...prev, moduleName])]);
    } catch (error) {
      console.error("Error updating progress:", error);
    }
  };

  return { completedModules, markAsComplete, loading };
}

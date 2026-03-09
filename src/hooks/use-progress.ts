
"use client";

import { useState, useEffect } from 'react';
import { 
  collection, 
  onSnapshot, 
  setDoc, 
  doc, 
  getDoc,
  serverTimestamp,
  DocumentData 
} from 'firebase/firestore';
import { useFirestore, useUser, useMemoFirebase } from '@/firebase';

export function useProgress() {
  const { user } = useUser();
  const db = useFirestore();
  const [completedModuleIds, setCompletedModuleIds] = useState<string[]>([]);
  const [moduleProgressData, setModuleProgressData] = useState<Record<string, { completedChapters: string[], status: string }>>({});
  const [loading, setLoading] = useState(true);

  // Query all module progress for the dashboard
  const progressCollection = useMemoFirebase(() => {
    if (!db || !user) return null;
    return collection(db, 'users', user.uid, 'userModuleProgresses');
  }, [db, user]);

  useEffect(() => {
    if (!progressCollection) {
      setCompletedModuleIds([]);
      setModuleProgressData({});
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = onSnapshot(
      progressCollection,
      (snapshot) => {
        const completed: string[] = [];
        const progressMap: Record<string, { completedChapters: string[], status: string }> = {};

        snapshot.docs.forEach(d => {
          const data = d.data();
          if (data.status === 'completed') {
            completed.push(data.moduleId);
          }
          progressMap[data.moduleId] = {
            completedChapters: data.completedChapters || [],
            status: data.status || 'not_started'
          };
        });

        setCompletedModuleIds(completed);
        setModuleProgressData(progressMap);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching progress:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [progressCollection]);

  const toggleChapterCompletion = async (moduleId: string, chapterId: string) => {
    if (!user || !db) return;

    const progressDocRef = doc(db, 'users', user.uid, 'userModuleProgresses', moduleId);
    
    // Get current data to toggle
    const currentProgress = moduleProgressData[moduleId] || { completedChapters: [], status: 'in_progress' };
    const isCompleted = currentProgress.completedChapters.includes(chapterId);
    
    let newCompletedChapters: string[];
    if (isCompleted) {
      newCompletedChapters = currentProgress.completedChapters.filter(id => id !== chapterId);
    } else {
      newCompletedChapters = [...currentProgress.completedChapters, chapterId];
    }

    setDoc(progressDocRef, {
      id: moduleId,
      userId: user.uid,
      moduleId: moduleId,
      completedChapters: newCompletedChapters,
      status: 'in_progress', // We keep it in_progress unless explicitly finished or all done
      updatedAt: serverTimestamp()
    }, { merge: true });
  };

  const markModuleAsComplete = async (moduleId: string) => {
    if (!user || !db) return;

    const progressDocRef = doc(db, 'users', user.uid, 'userModuleProgresses', moduleId);
    
    setDoc(progressDocRef, {
      status: 'completed',
      completedAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    }, { merge: true });
  };

  return { 
    completedModuleIds, 
    moduleProgressData,
    toggleChapterCompletion, 
    markModuleAsComplete,
    loading 
  };
}

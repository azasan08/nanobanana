import { db } from './firebase';
import { collection, addDoc, serverTimestamp, query, where, getDocs, orderBy, doc, deleteDoc } from 'firebase/firestore';
import type { ApiPart, HistoryItem } from '../types';

const getHistoryCollection = (uid: string) => {
    return collection(db, 'users', uid, 'history');
}

// Add a new generation to the user's history
export const addHistory = async (uid: string, prompt: string, parts: ApiPart[]): Promise<HistoryItem> => {
    const historyCollection = getHistoryCollection(uid);
    const newDocRef = await addDoc(historyCollection, {
        prompt,
        parts,
        createdAt: serverTimestamp(),
    });
    return {
        id: newDocRef.id,
        prompt,
        parts,
        createdAt: { seconds: Date.now() / 1000, nanoseconds: 0 } // Approximate for immediate UI update
    };
};

// Get the user's history
export const getHistory = async (uid: string): Promise<HistoryItem[]> => {
    const historyCollection = getHistoryCollection(uid);
    const q = query(historyCollection, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
    })) as HistoryItem[];
};

// Delete a history item
export const deleteHistoryItem = async (uid: string, historyId: string): Promise<void> => {
    const docRef = doc(db, 'users', uid, 'history', historyId);
    await deleteDoc(docRef);
}

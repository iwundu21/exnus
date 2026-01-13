'use client';
import {
  Firestore,
  addDoc,
  collection,
  serverTimestamp,
} from 'firebase/firestore';
import { addDocumentNonBlocking } from './non-blocking-updates';

export type Subscriber = {
  id?: string;
  email: string;
  subscribedAt?: any;
};

export async function addSubscriber(
  db: Firestore,
  subscriber: Subscriber
): Promise<void> {
  if (!db) {
    throw new Error('Firestore is not initialized');
  }
  const subscribersCollection = collection(db, 'subscribers');
  await addDocumentNonBlocking(subscribersCollection, {
    ...subscriber,
    subscribedAt: serverTimestamp(),
  });
}

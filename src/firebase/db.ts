'use client';
import {
  Firestore,
  addDoc,
  collection,
  query,
  where,
  getDocs,
  serverTimestamp,
} from 'firebase/firestore';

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

  // Check if email already exists
  const q = query(subscribersCollection, where("email", "==", subscriber.email));
  const querySnapshot = await getDocs(q);

  if (!querySnapshot.empty) {
    // Throw an error if the email already exists
    throw new Error("This email is already subscribed.");
  }
  
  // Add the new subscriber if it doesn't exist
  await addDoc(subscribersCollection, {
    ...subscriber,
    subscribedAt: serverTimestamp(),
  });
}

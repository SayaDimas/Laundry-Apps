import {
    addDoc,
    collection,
    doc,
    getDoc,
    getDocs,
    orderBy,
    query,
    where,
} from 'firebase/firestore';
import { db } from '../config/firebaseConfig';

export const createOrder = async (order: any) => {
  return addDoc(collection(db, 'orders'), order);
};

export const getUserOrders = async (userId: string) => {
  const q = query(
    collection(db, 'orders'),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  );

  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const getOrderById = async (orderId: string) => {
  const snap = await getDoc(doc(db, 'orders', orderId));
  return snap.exists() ? snap.data() : null;
};

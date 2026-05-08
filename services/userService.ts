import { auth, db } from '@/config/firebaseConfig';
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';

export const getUserProfile = async () => {
  const user = auth.currentUser;
  if (!user) return null;

  const ref = doc(db, 'users', user.uid);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    // buat profile awal kalau belum ada
    const initialProfile = {
      name: user.email?.split('@')[0] || 'User',
      phone: '',
      address: '',
      email: user.email,
      createdAt: serverTimestamp(),
    };

    await setDoc(ref, initialProfile);
    return initialProfile;
  }

  return snap.data();
};

export const updateUserProfile = async (data: {
  name: string;
  phone: string;
  address: string;
}) => {
  const user = auth.currentUser;
  if (!user) return;

  const ref = doc(db, 'users', user.uid);
  await updateDoc(ref, data);
};

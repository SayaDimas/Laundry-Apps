// app/history.tsx
import {
  Box,
  Button,
  ButtonText,
  Text,
} from '@gluestack-ui/themed';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList } from 'react-native';

import { auth, db } from '@/config/firebaseConfig';
import { collection, getDocs, orderBy, query, where } from 'firebase/firestore';

export default function HistoryScreen() {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const loadHistory = async () => {
      const user = auth.currentUser;
      if (!user) return;

      try {
        const q = query(
          collection(db, 'orders'),
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );

        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));

        setHistory(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, []);

  if (loading) {
    return (
      <Box flex={1} justifyContent="center" alignItems="center">
        <Text>Memuat riwayat...</Text>
      </Box>
    );
  }

  return (
    <Box flex={1} p="$5" bg="$backgroundLight50">
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Box
            p="$4"
            mb="$3"
            borderWidth={1}
            borderRadius="$md"
            borderColor="$coolGray200"
            bg="$white"
          >
            <Text bold>{item.serviceName}</Text>

            <Text>
              Total: Rp {item.total.toLocaleString('id-ID')}
            </Text>

            <Text>Status: {item.status}</Text>

            <Button
              mt="$2"
              size="sm"
              onPress={() =>
                router.push({
                  pathname: '/invoice',
                  params: { orderId: item.id },
                })
              }
            >
              <ButtonText>Lihat Invoice</ButtonText>
            </Button>
          </Box>
        )}
        ListEmptyComponent={
          <Box flex={1} alignItems="center" mt="$10">
            <Text>Belum ada pesanan</Text>
          </Box>
        }
      />
    </Box>
  );
}

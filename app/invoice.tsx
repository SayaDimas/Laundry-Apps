// app/(tabs)/invoice.tsx
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import {
  Box,
  Button,
  ButtonText,
  Heading,
  HStack,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';

import { db } from '@/config/firebaseConfig';
import { doc, getDoc, Timestamp } from 'firebase/firestore';

export default function InvoiceScreen() {
  const router = useRouter();
  const { orderId } = useLocalSearchParams<{ orderId?: string }>();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadInvoice = async () => {
      if (!orderId) return;

      try {
        const orderRef = doc(db, 'orders', orderId);
        const snapshot = await getDoc(orderRef);

        if (snapshot.exists()) {
          setOrder(snapshot.data());
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadInvoice();
  }, [orderId]);

  const formatDateTime = (timestamp?: Timestamp) => {
    if (!timestamp) return '-';
    return timestamp
      .toDate()
      .toLocaleString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
  };

  const weatherLabel = (weather?: string) => {
    switch (weather) {
      case 'Rain':
        return 'Hujan 🌧️';
      case 'Clouds':
        return 'Berawan ☁️';
      case 'Clear':
        return 'Cerah ☀️';
      default:
        return weather || '-';
    }
  };

  if (loading) {
    return (
      <Box flex={1} justifyContent="center" alignItems="center">
        <Text>Memuat invoice...</Text>
      </Box>
    );
  }

  if (!order) {
    return (
      <Box flex={1} justifyContent="center" alignItems="center">
        <Text>Invoice tidak ditemukan</Text>
      </Box>
    );
  }

  return (
    <Box flex={1} p="$5" bg="$backgroundLight50">
      <HStack alignItems="center" space="md" mb="$4">
        <MaterialIcons name="receipt" size={24} color="#2E86C1" />
        <Heading size="lg">Invoice Pesanan</Heading>
      </HStack>

      <VStack space="md" bg="$white" p="$4" borderRadius="$md">
        {/* Detail Layanan */}
        <HStack justifyContent="space-between">
          <Text bold>Layanan</Text>
          <Text>{order.serviceName}</Text>
        </HStack>

        <HStack justifyContent="space-between">
          <Text bold>Harga / {order.serviceUnit}</Text>
          <Text>
            Rp {order.pricePerUnit.toLocaleString('id-ID')}
          </Text>
        </HStack>

        <HStack justifyContent="space-between">
          <Text bold>Jumlah</Text>
          <Text>
            {order.quantity} {order.serviceUnit}
          </Text>
        </HStack>

        <HStack justifyContent="space-between">
          <Text bold>Catatan</Text>
          <Text>{order.notes || '-'}</Text>
        </HStack>

        {/* Informasi Proses */}
        <Box mt="$3" pt="$3" borderTopWidth={1} borderColor="$coolGray200">
          <HStack justifyContent="space-between">
            <Text mb="$3" bold>Status</Text>
            <Text>{order.status}</Text>
          </HStack>

          <HStack justifyContent="space-between">
            <Text bold mb="$3" >Cuaca Saat Proses</Text>
            <Text>{weatherLabel(order.weather)}</Text>
          </HStack>

          <HStack justifyContent="space-between">
            <Text bold mb="$3" >Estimasi Pengerjaan</Text>
            <Text>{order.estimatedDays} hari</Text>
          </HStack>

          <HStack justifyContent="space-between">
            <Text bold>Perkiraan Selesai</Text>
            <Text>{formatDateTime(order.estimatedFinishAt)}</Text>
          </HStack>
        </Box>

        {/* Total */}
        <HStack
          justifyContent="space-between"
          mt="$3"
          pt="$3"
          borderTopWidth={1}
          borderColor="$coolGray200"
        >
          <Text size="lg" bold>Total</Text>
          <Text size="lg" bold>
            Rp {order.total.toLocaleString('id-ID')}
          </Text>
        </HStack>
      </VStack>

      <Button
        action="primary"
        size="lg"
        mt="$6"
        onPress={() => router.push('/')}
      >
        <ButtonText>Pilih Layanan Lain</ButtonText>
      </Button>
    </Box>
  );
}

// app/order.tsx
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import {
  Alert,
  AlertText,
  Box,
  Button,
  ButtonText,
  Heading,
  HStack,
  Input,
  InputField,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';

import { auth, db } from '@/config/firebaseConfig';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  Timestamp,
} from 'firebase/firestore';

import {
  OPENWEATHER_API_KEY,
  LAUNDRY_ID,
  CAPACITY_PER_DAY
} from '../config/openweatherconfig';

/* ===============================
   HELPER FUNCTIONS
================================ */

// Ambil lokasi laundry
const getLaundryLocation = async () => {
  const ref = doc(db, 'laundries', LAUNDRY_ID);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    throw new Error('Data laundry tidak ditemukan');
  }

  return snap.data().laundryLocation; // { lat, lon }
};

// Ambil cuaca
const getWeather = async (lat: number, lon: number) => {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}&units=metric`
  );
  return res.json();
};

// Mapping cuaca → faktor waktu
const getWeatherFactor = (weather: string) => {
  if (weather === 'Rain') return 1.5;
  if (weather === 'Clouds') return 1.2;
  return 1.0; // Clear / lainnya
};

// Hitung estimasi selesai
const calculateEstimate = (quantity: number, weather: string) => {
  const baseDays = quantity / CAPACITY_PER_DAY;
  const factor = getWeatherFactor(weather);

  const estimatedDays = Math.ceil(baseDays * factor);

  const finishDate = new Date();
  finishDate.setDate(finishDate.getDate() + estimatedDays);

  return {
    estimatedDays,
    finishDate,
  };
};

/* ===============================
   SCREEN
================================ */

export default function OrderScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    serviceName?: string;
    servicePrice?: string;
    serviceUnit?: string;
  }>();

  const serviceName = params.serviceName ?? 'Layanan';
  const serviceUnit = params.serviceUnit ?? 'kg';
  const priceNum = params.servicePrice
    ? parseFloat(params.servicePrice)
    : 0;

  const [quantity, setQuantity] = useState('');
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const qty = parseFloat(quantity) || 0;
  const total = priceNum * qty;

  const handleSubmitOrder = async () => {
    if (qty <= 0) return;

    const user = auth.currentUser;
    if (!user) {
      alert('User belum login');
      return;
    }

    setIsLoading(true);

    try {
      // 1️⃣ Ambil lokasi laundry
      const location = await getLaundryLocation();

      const weatherRes = await getWeather(
        location.latitude,
        location.longitude
      );

      if (!weatherRes || !weatherRes.weather) {
        throw new Error('Gagal ambil data cuaca');
      }

      const weatherMain = weatherRes.weather[0].main;

      // 3️⃣ Hitung estimasi
      const { estimatedDays, finishDate } =
        calculateEstimate(qty, weatherMain);

      // 4️⃣ Simpan order ke Firestore
      const orderRef = await addDoc(collection(db, 'orders'), {
        userId: user.uid,
        serviceName,
        serviceUnit,
        pricePerUnit: priceNum,
        quantity: qty,
        notes,
        total,
        status: 'diproses',
        weather: weatherMain,
        estimatedDays,
        estimatedFinishAt: Timestamp.fromDate(finishDate),
        createdAt: Timestamp.now(),
      });

      // 5️⃣ Redirect ke invoice
      router.push({
        pathname: '/invoice',
        params: {
          orderId: orderRef.id,
        },
      });
    } catch (error) {
      console.error(error);
      alert('Gagal membuat pesanan');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box flex={1} p="$5" bg="$backgroundLight50">
      <Heading size="lg" mb="$2" color="$blue700">
        Buat Pesanan
      </Heading>

      <Text size="md" color="$gray600" mb="$5">
        Harga per {serviceUnit}: Rp{' '}
        {priceNum.toLocaleString('id-ID')}
      </Text>

      <VStack space="lg">
        <VStack space="xs">
          <Text size="md" bold>
            Jumlah/Berat ({serviceUnit})
          </Text>
          <Input variant="outline" size="xl">
            <InputField
              placeholder={`Masukkan jumlah dalam ${serviceUnit}`}
              keyboardType="numeric"
              value={quantity}
              onChangeText={setQuantity}
            />
          </Input>
        </VStack>

        <VStack space="xs">
          <Text size="md" bold>
            Catatan Tambahan (Opsional)
          </Text>
          <Input variant="outline" size="lg">
            <InputField
              placeholder="Contoh: Tolong pisahkan baju putih."
              value={notes}
              onChangeText={setNotes}
              multiline
            />
          </Input>
        </VStack>

        <HStack
          justifyContent="space-between"
          alignItems="center"
          p="$4"
          bg="$white"
          borderRadius="$md"
        >
          <Text size="lg" bold color="$blue700">
            Total
          </Text>
          <Text size="lg" bold color="$blue700">
            Rp {total.toLocaleString('id-ID')}
          </Text>
        </HStack>

        <Alert action="info" variant="outline">
          <MaterialIcons
            name="info"
            size={18}
            style={{ marginRight: 8 }}
          />
          <AlertText>
            Estimasi selesai akan dihitung otomatis berdasarkan
            jumlah cucian dan cuaca.
          </AlertText>
        </Alert>

        <Button
          onPress={handleSubmitOrder}
          isDisabled={isLoading || qty <= 0}
          action="primary"
          size="xl"
        >
          <ButtonText>
            {isLoading ? 'Memproses...' : 'Pesan Sekarang'}
          </ButtonText>
        </Button>
      </VStack>
    </Box>
  );
}

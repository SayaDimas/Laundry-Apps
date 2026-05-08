import ServiceCard from '@/components/service-card';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import {
  Box,
  Heading,
  HStack,
  Input,
  InputField,
  Text,
  VStack
} from '@gluestack-ui/themed';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet } from 'react-native';




const SERVICES = [
  { name: 'Cuci Kering', price: 7000, unit: 'kg', iconName: 'local-laundry-service', color: '#2E86C1' },
  { name: 'Setrika', price: 5000, unit: 'kg', iconName: 'cleaning-services', color: '#C0392B' },
  { name: 'Cuci + Setrika', price: 9000, unit: 'kg', iconName: 'local-laundry-service', color: '#27AE60' },
  { name: 'Dry Clean', price: 15000, unit: 'item', iconName: 'dry-cleaning', color: '#8E44AD' },
] as const;

export default function HomeScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SERVICES;
    return SERVICES.filter(s => s.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <Box flex={1} bg="$backgroundLight50">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 10 }}
      >
        {/* Hero Header */}
        <Box style={styles.hero}>
          <HStack alignItems="center" justifyContent="space-between">
            <VStack>
              <Heading size="2xl" color="$white">Laundry Bersih</Heading>
              <Text color="$white" size="sm">Cepat, rapi dan wangi selalu.</Text>
            </VStack>
            <Image source={require('@/assets/images/logo-icon.png')} style={styles.heroIcon} />
          </HStack>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: 8 }}
          >
            <HStack space="sm">
              <Pressable onPress={() => router.push('/about')}>
                <Box px="$3" py="$2" bg="$white" borderRadius="$md" style={{
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.2,
                  shadowRadius: 3,
                  elevation: 4, // Android
                }}>
                  <Text bold size="sm">Tentang Aplikasi</Text>
                </Box>
              </Pressable>

              <Pressable onPress={() => router.push('/faq')}>
                <Box px="$3" py="$2" bg="$white" borderRadius="$md" style={{
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.2,
                  shadowRadius: 3,
                  elevation: 4, // Android
                }}>
                  <Text bold size="sm">FAQ / Bantuan</Text>
                </Box>
              </Pressable>

              <Pressable onPress={() => router.push('/terms')}>
                <Box px="$3" py="$2" bg="$white" borderRadius="$md" style={{
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.2,
                  shadowRadius: 3,
                  elevation: 4, // Android
                }}>
                  <Text bold size="sm">Syarat & Ketentuan</Text>
                </Box>
              </Pressable>

              <Pressable onPress={() => router.push('/privacy')}>
                <Box px="$3" py="$2" bg="$white" borderRadius="$md" style={{
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.2,
                  shadowRadius: 3,
                  elevation: 4, // Android
                }}>
                  <Text bold size="sm">Kebijakan Privasi</Text>
                </Box>
              </Pressable>

              <Pressable onPress={() => router.push('/contact')}>
                <Box px="$3" py="$2" bg="$white" borderRadius="$md" style={{
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.2,
                  shadowRadius: 3,
                  elevation: 4, // Android
                }}>
                  <Text bold size="sm">Kontak Kami</Text>
                </Box>
              </Pressable>
            </HStack>
          </ScrollView>

        </Box>

        <Box p="$5">
          {/* Pencarian layanan */}
          <Input variant="outline" size="lg" mb="$4">
            <InputField
              placeholder="Cari layanan (mis. setrika, dry clean)"
              value={query}
              onChangeText={setQuery}
            />
          </Input>

          {/* Promo card sederhana */}
          <HStack alignItems="center" bg="$blue100" borderRadius="$md" p="$4" mb="$5" space="md">
            <MaterialIcons name="local-offer" size={22} color="#007AFF" />
            <Text size="sm">Promo akhir pekan: Diskon 10% untuk Cuci + Setrika!</Text>
          </HStack>

          {/* Daftar layanan */}
          <VStack space="lg">
            {filtered.map(({ name, price, unit, iconName, color }, idx) => (
              <ServiceCard
                key={idx}
                name={name}
                price={price}
                unit={unit}
                iconName={iconName as any}
                color={color}
                onPress={() =>
                  router.push({
                    pathname: '/order',
                    params: { serviceName: name, servicePrice: String(price), serviceUnit: unit },
                  })
                }
              />
            ))}
          </VStack>
        </Box>
        <Box
          mt="$10"
          py="$6"
          px="$4"
          borderTopWidth={1}
          borderColor="$borderLight200"
          alignItems="center"
        >
          <Text bold size="sm" mb="$2">
            Informasi Terkini
          </Text>

          <Text size="xs" color="$textLight600" textAlign="center">
            ⏰ Jam Operasional: 08.00 – 21.00{'\n'}
            📍 Antar–Jemput Area Sidoarjo - Surabaya{'\n'}
            🎉 Promo dapat berubah sewaktu-waktu
          </Text>

          <Text size="xs" mt="$3" color="$textLight400">
            © 2026 Laundry Bersih
          </Text>
        </Box>

      </ScrollView>
      <Pressable
        style={styles.waButton}
        onPress={() =>
          Linking.openURL(
            'https://wa.me/6281934675896?text=Halo%20Laundry%20Bersih,%20saya%20ingin%20info%20layanan'
          )
        }
      >
        <FontAwesome name="whatsapp" size={28} color="white" />
      </Pressable>
    </Box>
  );
}

const styles = StyleSheet.create({
  hero: {
    width: '100%',
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
    backgroundColor: '#2E86C1',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    shadowColor: '#000',      // iOS
    shadowOffset: { width: 0, height: 4 }, // bayangan ke bawah
    shadowOpacity: 0.25,
    shadowRadius: 6,

    elevation: 6, // Android
  },

  heroIcon: {
    width: 72,
    height: 72,
  },
  waButton: {
    position: 'absolute',
    right: 20,
    bottom: 50, // 👈 aman dari bottom tab
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#25D366',
    alignItems: 'center',
    justifyContent: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
  },
});
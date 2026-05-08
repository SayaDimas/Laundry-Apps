import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Box, Heading, HStack, Text, VStack } from '@gluestack-ui/themed';
import { ScrollView } from 'react-native';

export default function AboutScreen() {
    return (
        <ScrollView
            contentContainerStyle={{
                flexGrow: 1,
                paddingHorizontal: 24,
                paddingVertical: 40,
            }}
        >
            <Box flex={1} justifyContent="center">
                <VStack space="lg">
                    <Heading textAlign="center">Tentang Laundry Bersih</Heading>

                    <HStack space="sm">
                        <MaterialIcons name="info-outline" size={22} color="#2E86C1" />
                        <Text flex={1}>
                            Laundry Bersih adalah aplikasi layanan laundry modern yang
                            dirancang untuk memberikan kemudahan dan kenyamanan bagi pelanggan.
                        </Text>
                    </HStack>

                    <HStack space="sm">
                        <MaterialIcons name="design-services" size={22} color="#27AE60" />
                        <Text flex={1}>
                            Aplikasi ini mengusung antarmuka sederhana agar mudah digunakan
                            oleh berbagai kalangan.
                        </Text>
                    </HStack>

                    <HStack space="sm">
                        <MaterialIcons name="school" size={22} color="#8E44AD" />
                        <Text flex={1}>
                            Dikembangkan sebagai proyek akademik untuk memenuhi Ujian Akhir
                            Semester.
                        </Text>
                    </HStack>
                </VStack>
            </Box>
        </ScrollView>
    );
}

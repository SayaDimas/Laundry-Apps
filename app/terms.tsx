import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Box, Heading, HStack, Text, VStack } from '@gluestack-ui/themed';
import { ScrollView } from 'react-native';

const Item = ({ text }: { text: string }) => (
    <HStack space="sm">
        <MaterialIcons name="check-circle-outline" size={20} color="#2ECC71" />
        <Text flex={1}>{text}</Text>
    </HStack>
);

export default function TermsScreen() {
    return (
        <ScrollView
            contentContainerStyle={{
                flexGrow: 1,
                paddingHorizontal: 24,
                paddingVertical: 40,
            }}
        >
            <Box flex={1} justifyContent="center">
                <VStack space="md">
                    <Heading textAlign="center">Syarat & Ketentuan</Heading>

                    <Item text="Pengguna wajib memberikan informasi yang benar terkait layanan." />
                    <Item text="Laundry Bersih tidak bertanggung jawab atas kesalahan pengguna." />
                    <Item text="Ketentuan dapat berubah sewaktu-waktu demi peningkatan layanan." />
                    <Item text="Dengan menggunakan aplikasi, pengguna menyetujui semua ketentuan." />
                </VStack>
            </Box>
        </ScrollView>
    );
}

import { Box, Heading, Text, VStack } from '@gluestack-ui/themed';
import { ScrollView } from 'react-native';

export default function PrivacyScreen() {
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
                    <Heading textAlign="center">Kebijakan Privasi</Heading>

                    <Box bg="$blue100" p="$4" borderRadius="$md">
                        <Text>
                            Laundry Bersih berkomitmen menjaga kerahasiaan data pribadi pengguna.
                        </Text>
                    </Box>

                    <Text>
                        Informasi pengguna hanya digunakan untuk keperluan layanan dan
                        pengembangan aplikasi.
                    </Text>

                    <Box bg="$backgroundLight200" p="$4" borderRadius="$md">
                        <Text>
                            Data tidak akan dibagikan kepada pihak lain tanpa persetujuan
                            pengguna, kecuali diwajibkan oleh hukum.
                        </Text>
                    </Box>
                </VStack>
            </Box>
        </ScrollView>
    );
}

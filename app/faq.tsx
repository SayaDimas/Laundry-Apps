import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Box, Heading, HStack, Text, VStack } from '@gluestack-ui/themed';
import { ScrollView } from 'react-native';

export default function FAQScreen() {
    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
                paddingVertical: 40,
                paddingHorizontal: 25,
            }}
        >
            <VStack space="lg">
                <Heading textAlign="center">FAQ & Bantuan</Heading>

                {/* Q1 */}
                <HStack space="sm" alignItems="flex-start">
                    <MaterialIcons name="record-voice-over" size={22} color="#2E86C1" />
                    <Box
                        bg="$blue100"
                        p="$3"
                        borderRadius="$md"
                        maxWidth="75%"
                    >
                        <Text size="sm" bold>
                            Apa itu aplikasi Laundry Bersih?
                        </Text>
                    </Box>
                </HStack>

                <HStack justifyContent="flex-end">
                    <Box
                        bg="$backgroundLight200"
                        p="$3"
                        borderRadius="$md"
                        maxWidth="75%"
                    >
                        <Text size="sm">
                            Laundry Bersih adalah aplikasi layanan laundry yang memudahkan
                            pengguna dalam memperoleh informasi serta layanan pencucian
                            pakaian secara praktis dan efisien.
                        </Text>
                    </Box>
                </HStack>

                {/* Q2 */}
                <HStack space="sm" alignItems="flex-start">
                    <MaterialIcons name="record-voice-over" size={22} color="#2E86C1" />
                    <Box bg="$blue100" p="$3" borderRadius="$md" maxWidth="75%">
                        <Text size="sm" bold>
                            Bagaimana cara melakukan pemesanan?
                        </Text>
                    </Box>
                </HStack>

                <HStack justifyContent="flex-end">
                    <Box bg="$backgroundLight200" p="$3" borderRadius="$md" maxWidth="75%">
                        <Text size="sm">
                            Pengguna dapat memilih layanan laundry pada halaman utama
                            aplikasi, kemudian mengikuti langkah pemesanan yang telah
                            disediakan.
                        </Text>
                    </Box>
                </HStack>

                {/* Q3 */}
                <HStack space="sm" alignItems="flex-start">
                    <MaterialIcons name="record-voice-over" size={22} color="#2E86C1" />
                    <Box bg="$blue100" p="$3" borderRadius="$md" maxWidth="75%">
                        <Text size="sm" bold>
                            Berapa lama proses pengerjaan laundry?
                        </Text>
                    </Box>
                </HStack>

                <HStack justifyContent="flex-end">
                    <Box bg="$backgroundLight200" p="$3" borderRadius="$md" maxWidth="75%">
                        <Text size="sm">
                            Waktu pengerjaan disesuaikan dengan jenis layanan, mulai dari
                            layanan reguler hingga layanan express dengan estimasi waktu
                            tertentu.
                        </Text>
                    </Box>
                </HStack>

                {/* Q4 */}
                <HStack space="sm" alignItems="flex-start">
                    <MaterialIcons name="record-voice-over" size={22} color="#2E86C1" />
                    <Box bg="$blue100" p="$3" borderRadius="$md" maxWidth="75%">
                        <Text size="sm" bold>
                            Apakah tersedia layanan antar dan jemput?
                        </Text>
                    </Box>
                </HStack>

                <HStack justifyContent="flex-end">
                    <Box bg="$backgroundLight200" p="$3" borderRadius="$md" maxWidth="75%">
                        <Text size="sm">
                            Ya, Laundry Bersih menyediakan layanan antar dan jemput untuk area
                            tertentu guna meningkatkan kenyamanan pelanggan.
                        </Text>
                    </Box>
                </HStack>

                {/* Q5 */}
                <HStack space="sm" alignItems="flex-start">
                    <MaterialIcons name="record-voice-over" size={22} color="#2E86C1" />
                    <Box bg="$blue100" p="$3" borderRadius="$md" maxWidth="75%">
                        <Text size="sm" bold>
                            Bagaimana cara menghubungi layanan pelanggan?
                        </Text>
                    </Box>
                </HStack>

                <HStack justifyContent="flex-end">
                    <Box bg="$backgroundLight200" p="$3" borderRadius="$md" maxWidth="75%">
                        <Text size="sm">
                            Pengguna dapat menghubungi layanan pelanggan melalui menu Kontak
                            Kami yang tersedia pada aplikasi Laundry Bersih.
                        </Text>
                    </Box>
                </HStack>

            </VStack>
        </ScrollView>
    );
}

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Box, Heading, HStack, Text, VStack } from '@gluestack-ui/themed';
import { ScrollView } from 'react-native';

const ContactItem = ({ icon, text }: any) => (
    <HStack space="sm" alignItems="center">
        <MaterialIcons name={icon} size={22} color="#2E86C1" />
        <Text>{text}</Text>
    </HStack>
);

export default function ContactScreen() {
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
                    <Heading textAlign="center">Kontak Kami</Heading>

                    <ContactItem icon="phone" text="WhatsApp: 0819-3467-5896" />
                    <ContactItem icon="email" text="Email: support@laundrybersih.com" />
                    <ContactItem icon="location-on" text="Sidoarjo – Surabaya" />

                    <Box bg="$blue100" p="$4" borderRadius="$md">
                        <Text>
                            Kami siap membantu Anda selama jam operasional yang berlaku.
                        </Text>
                    </Box>
                </VStack>
            </Box>
        </ScrollView>
    );
}

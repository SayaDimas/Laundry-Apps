import React from 'react';
import { HStack, VStack, Box, Text, Button, ButtonText } from '@gluestack-ui/themed';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export type ServiceCardProps = {
  name: string;
  price: number;
  unit: string;
  iconName: React.ComponentProps<typeof MaterialIcons>['name'];
  color?: string;
  onPress?: () => void;
};

export default function ServiceCard({ name, price, unit, iconName, color = '#2E86C1', onPress }: ServiceCardProps) {
  return (
    <Box
      bg="$white"
      borderRadius="$md"
      p="$4"
      // sedikit bayangan/elevation agar terlihat menonjol
      style={{ shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 2 }}
    >
      <HStack alignItems="center" justifyContent="space-between">
        <HStack alignItems="center" space="md">
          <MaterialIcons name={iconName} color={color} size={28} />
          <VStack>
            <Text bold size="lg">{name}</Text>
            <Text size="sm" color="$gray600">Rp {price.toLocaleString('id-ID')} / {unit}</Text>
          </VStack>
        </HStack>

        <Button action="primary" size="sm" onPress={onPress}>
          <ButtonText>Pesan</ButtonText>
        </Button>
      </HStack>
    </Box>
  );
}
import { auth } from '@/config/firebaseConfig';
import { getUserProfile, updateUserProfile } from '@/services/userService';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import {
  Alert,
  AlertText,
  Avatar,
  AvatarFallbackText,
  Box,
  Button,
  ButtonText,
  Heading,
  Input,
  InputField,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import React, { useEffect, useState } from 'react';

export default function ProfileScreen() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  // LOAD PROFILE DARI FIRESTORE
  useEffect(() => {
    const loadProfile = async () => {
      const profile = await getUserProfile();
      if (profile) {
        setName(profile.name || '');
        setPhone(profile.phone || '');
        setAddress(profile.address || '');
      }
      setLoading(false);
    };

    loadProfile();
  }, []);

  const handleSave = async () => {
    await updateUserProfile({ name, phone, address });
    setIsEditing(false);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.replace('/(auth)/login');
  };

  if (loading) {
    return (
      <Box flex={1} justifyContent="center" alignItems="center">
        <Text>Memuat profil...</Text>
      </Box>
    );
  }

  return (
    <Box flex={1} p="$5" bg="$backgroundLight100">
      <VStack alignItems="center" mb="$8">
        <Avatar bgColor="$blue500" size="xl" borderRadius="$full">
          <AvatarFallbackText>{name.charAt(0)}</AvatarFallbackText>
        </Avatar>
        <Heading size="xl" mt="$3">{name}</Heading>
        <Text color="$gray500">Pelanggan</Text>
      </VStack>

      {isSaved && (
        <Alert action="success" variant="solid" mb="$4" sx={{ bg: '$green500' }}>
          <MaterialIcons name="check-circle" size={20} color="#fff" />
          <AlertText color="$white" ml="$2">
            Profil berhasil diperbarui
          </AlertText>
        </Alert>
      )}

      <VStack space="md">
        <Text bold>Nama Lengkap</Text>
        <Input isDisabled={!isEditing}>
          <InputField value={name} onChangeText={setName} />
        </Input>

        <Text bold>Nomor Telepon</Text>
        <Input isDisabled={!isEditing}>
          <InputField value={phone} onChangeText={setPhone} placeholder="Belum diisi" />
        </Input>

        <Text bold>Alamat</Text>
        <Input isDisabled={!isEditing}>
          <InputField
            value={address}
            onChangeText={setAddress}
            placeholder="Belum diisi"
            multiline
          />
        </Input>
      </VStack>

      <Button
        mt="$6"
        size="lg"
        action={isEditing ? 'positive' : 'primary'}
        onPress={isEditing ? handleSave : () => setIsEditing(true)}
      >
        <MaterialIcons
          name={isEditing ? 'save' : 'edit'}
          size={20}
          color="#fff"
          style={{ marginRight: 8 }}
        />
        <ButtonText>{isEditing ? 'Simpan' : 'Edit Profil'}</ButtonText>
      </Button>

      <Button mt="$4" size="lg" action="negative" onPress={handleLogout}>
        <MaterialIcons name="logout" size={20} color="#fff" style={{ marginRight: 8 }} />
        <ButtonText>Logout</ButtonText>
      </Button>
    </Box>
  );
}

import { auth } from '@/config/firebaseConfig';
import { Box, Button, ButtonText, Input, InputField, Text, VStack } from '@gluestack-ui/themed';
import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';

export default function RegisterScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async () => {
    setLoading(true);
    setError('');

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      router.replace('/(tabs)');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box flex={1} justifyContent="center" p="$5">
      <VStack space="md">
        <Text size="xl" bold textAlign="center">Register</Text>

        <Input>
          <InputField
            placeholder="Email"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
        </Input>

        <Input>
          <InputField
            placeholder="Password (min 6 karakter)"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </Input>

        {error !== '' && <Text color="$red600">{error}</Text>}

        <Button onPress={handleRegister} isDisabled={loading}>
          <ButtonText>{loading ? 'Loading...' : 'Daftar'}</ButtonText>
        </Button>

        <Button variant="link" onPress={() => router.back()}>
          <ButtonText>Sudah punya akun? Login</ButtonText>
        </Button>
      </VStack>
    </Box>
  );
}

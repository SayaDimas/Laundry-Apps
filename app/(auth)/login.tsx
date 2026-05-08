import { auth } from '@/config/firebaseConfig';
import { Box, Button, ButtonText, Input, InputField, Text, VStack } from '@gluestack-ui/themed';
import { useRouter } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setLoading(true);
    setError('');

    try {
      await signInWithEmailAndPassword(auth, email, password);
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
        <Text size="xl" bold textAlign="center">Login</Text>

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
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </Input>

        {error !== '' && <Text color="$red600">{error}</Text>}

        <Button onPress={handleLogin} isDisabled={loading}>
          <ButtonText>{loading ? 'Loading...' : 'Login'}</ButtonText>
        </Button>

        <Button variant="link" onPress={() => router.push('/(auth)/register')}>
          <ButtonText>Belum punya akun? Daftar</ButtonText>
        </Button>
      </VStack>
    </Box>
  );
}

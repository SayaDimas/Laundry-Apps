import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveToken = async (token: string) => {
  await AsyncStorage.setItem('token', token);
};

export const getToken = async () => {
  return await AsyncStorage.getItem('token');
};

export const logout = async () => {
  await AsyncStorage.removeItem('token');
};

// HISTORY
export const saveHistory = async (data: any) => {
  const history = await AsyncStorage.getItem('history');
  const parsed = history ? JSON.parse(history) : [];
  parsed.push(data);
  await AsyncStorage.setItem('history', JSON.stringify(parsed));
};

export const getHistory = async () => {
  const history = await AsyncStorage.getItem('history');
  return history ? JSON.parse(history) : [];
};

// PROFILE
export const saveProfile = async (profile: any) => {
  await AsyncStorage.setItem('profile', JSON.stringify(profile));
};

export const getProfile = async () => {
  const data = await AsyncStorage.getItem('profile');
  return data ? JSON.parse(data) : null;
};


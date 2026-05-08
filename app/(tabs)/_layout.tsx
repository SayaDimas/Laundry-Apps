// app/(tabs)/_layout.tsx

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Tabs
      initialRouteName="index"
      screenOptions={{
        tabBarActiveTintColor: '#007AFF',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Layanan',
          tabBarIcon: ({ color }) => (
            <MaterialIcons
              name="local-laundry-service"
              color={color}
              size={24}
            />
          ),
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="history"
        options={{
          title: 'Riwayat',
          tabBarIcon: ({ color }) => (
            <MaterialIcons
              name="history"
              color={color}
              size={24}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color }) => (
            <MaterialIcons
              name="person"
              color={color}
              size={24}
            />
          ),
        }}
      />
    </Tabs>
  );
}

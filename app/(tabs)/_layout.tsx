import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  
  const iconColor = colorScheme === 'dark' ? '#FFFFFF' : '#000000'; 

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
           
            position: 'absolute',
            backgroundColor: 'transparent', 
          },
          default: {
            backgroundColor: Colors[colorScheme ?? 'light'].background, 
          },
        }),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={iconColor} style={{ opacity: 1 }} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="paperplane.fill" color={iconColor} style={{ opacity: 1 }} />
          ),
        }}
      />
<Tabs.Screen
  name="profile"
  options={{
    title: 'Profile',
    tabBarIcon: ({ color }) => (
      <Ionicons name="person" size={28} color={iconColor} />
    ),
  }}
/>
<Tabs.Screen
  name="favorites"
  options={{
    title: 'Favorites',
    tabBarIcon: ({ color }) => (
      <Ionicons name="heart" size={28} color={iconColor} />
    ),
  }}
/>
   </Tabs>
  );
}

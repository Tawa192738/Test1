import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Stack } from 'expo-router';
import { useRouter, usePathname } from 'expo-router';
import { Button } from 'react-native';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
    </Tabs>
  );
   const router = useRouter();
    const pathname = usePathname();

    // Only show the button if we're NOT on the AboutUs page
    const showAboutUsButton = pathname !== '/(tabs)/AboutUs';

    return (
      <Stack
        screenOptions={{
          headerRight: () =>
            showAboutUsButton ? (
              <Button
                title="About Us"
                onPress={() => router.push('/(tabs)/AboutUs')}
              />
            ) : null,
        }}
      />
    );
}

import { router } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { Pressable, Text } from 'react-native';

import { accent } from '@/lessons/practice-style';

export default function DrawerDemoLayout() {
  return (
    <Drawer screenOptions={{
      drawerActiveTintColor: accent,
      headerRight: () => (
        <Pressable accessibilityRole="button" onPress={() => router.dismissTo('/')} className="mr-4 px-2 py-3">
          <Text style={{ color: accent, fontWeight: '600' }}>Back to lesson</Text>
        </Pressable>
      ),
    }}>
      <Drawer.Screen name="index" options={{ title: 'Home', drawerLabel: 'Home' }} />
      <Drawer.Screen name="notifications" options={{ title: 'Notifications' }} />
      <Drawer.Screen name="about" options={{ title: 'About' }} />
    </Drawer>
  );
}

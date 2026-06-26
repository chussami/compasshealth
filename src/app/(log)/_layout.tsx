import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import { Pressable } from 'react-native';

import { Brand } from '@/constants/theme';

function CloseButton() {
  const router = useRouter();
  return (
    <Pressable onPress={() => router.back()} hitSlop={12} accessibilityLabel="Close">
      <Ionicons name="close" size={24} color={Brand.textPrimary} />
    </Pressable>
  );
}

// Logging flows are presented as a modal group from the root stack.
export default function LogLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Brand.background },
        headerShadowVisible: false,
        headerTintColor: Brand.textPrimary,
        headerTitleStyle: { fontWeight: '700' },
        contentStyle: { backgroundColor: Brand.background },
        headerRight: () => <CloseButton />,
      }}>
      <Stack.Screen name="symptoms" options={{ title: 'Log symptoms' }} />
      <Stack.Screen name="medication" options={{ title: 'Log medication' }} />
      <Stack.Screen name="food" options={{ title: 'Log food' }} />
      <Stack.Screen name="sleep" options={{ title: 'Log sleep' }} />
      <Stack.Screen name="stress" options={{ title: 'Log stress' }} />
    </Stack>
  );
}

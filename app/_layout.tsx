import { Stack } from 'expo-router';
import 'react-native-reanimated';

export default function RootLayout() {

  return (
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="verify" options={{ headerShown: false }} />
        <Stack.Screen name="otp" options={{ headerShown: false }} />
              <Stack.Screen
        name="(tabs)"  // <- Important: Tabs parent
        options={{ headerShown: false }}
      />
      </Stack>
  );
}

import { Stack } from 'expo-router';
import 'react-native-reanimated';

export default function RootLayout() {
  return (
 
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="verify" options={{ headerShown: false }} />
        <Stack.Screen name="otp" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="chats/[id]" options={{ headerShown: false }} />
      </Stack>
    
  );
}

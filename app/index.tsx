import Container from '@/components/Container';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import tw from 'twrnc';

export default function Index() {
  const router = useRouter();

  return (
    <Container className="bg-white">
      <View style={tw`flex-1 justify-between px-4`}>
        
        {/* Top illustration */}
        <View style={tw`items-center mt-10`}>
          <Image
            source={require('../assets/images/welcome.png')}
            style={tw`w-64 h-64`}
            resizeMode="contain"
          />
        </View>

        {/* Text section */}
        <View style={tw`items-center px-4`}>
          <Text style={tw`text-2xl font-bold text-gray-900 text-center`}>
            Welcome to ChatApp
          </Text>

          <Text style={tw`text-center text-gray-500 mt-3 leading-5`}>
            Read our{' '}
            <Text style={tw`text-green-600`}>Privacy Policy</Text>.  
            Tap “Agree and continue” to accept the{' '}
            <Text style={tw`text-green-600`}>Terms of Service</Text>.
          </Text>
        </View>

        {/* Bottom button */}
        <View style={tw`mb-8`}>
          <Pressable
            onPress={() => router.push('/verify')}
            style={({ pressed }) => [
              tw`bg-green-600 rounded-full py-3`,
              pressed && tw`opacity-90`,
            ]}
          >
            <Text style={tw`text-white text-center text-base font-semibold`}>
              AGREE AND CONTINUE
            </Text>
          </Pressable>
        </View>

      </View>
    </Container>
  );
}

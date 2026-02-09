import Container from '@/components/Container';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from 'react-native';
import tw from 'twrnc';

export default function Verify() {
  const router = useRouter();
  const [email, setEmail] = useState('');

  const isValidEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  return (
    <Container className="bg-white">
      <KeyboardAvoidingView
        style={tw`flex-1`}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'android' ? 80 : 0}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={tw`px-4 min-h-full`}
        >

          {/* Header */}
          <View style={tw`mt-8`}>
            <Text style={tw`text-2xl font-bold text-gray-900`}>
              Verify your email
            </Text>
            <Text style={tw`text-gray-500 mt-2`}>
              Enter your email address to receive a verification code
            </Text>
          </View>

          {/* Email input */}
          <View style={tw`mt-10`}>
            <Text style={tw`text-sm text-gray-600 mb-1`}>
              Email address
            </Text>

            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="example@gmail.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              style={tw`border border-gray-300 rounded-lg px-4 py-3 text-base`}
            />

            {email.length > 0 && !isValidEmail(email) && (
              <Text style={tw`text-red-500 text-sm mt-2`}>
                Enter a valid email address
              </Text>
            )}
          </View>

          {/* Spacer */}
          <View style={tw`flex-1`} />

          {/* Button */}
          <View style={tw`mb-8 mt-0`}>
            <Pressable
              disabled={!isValidEmail(email)}
              onPress={() => router.push('/otp')}
              style={({ pressed }) => [
                tw`rounded-full py-3`,
                isValidEmail(email)
                  ? tw`bg-blue-600`
                  : tw`bg-gray-300`,
                pressed && isValidEmail(email) && tw`opacity-90`,
              ]}
            >
              <Text style={tw`text-white text-center text-base font-semibold`}>
                NEXT
              </Text>
            </Pressable>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </Container>
  );
}

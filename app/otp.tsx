import Container from '@/components/Container';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import tw from 'twrnc';

const CELL_COUNT = 6;

export default function Otp() {
  const router = useRouter();
  const [value, setValue] = useState('');
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] =
    useClearByFocusCell({ value, setValue });


const handleConfirm = () => {
  // OTP verify success
  router.replace('/(tabs)/chats');
};
  return (
    <Container className="bg-white">
      <View style={tw`flex-1 px-4 justify-between`}>

        {/* Header */}
        <View style={tw`mt-8`}>
          <Text style={tw`text-2xl font-bold text-gray-900`}>
            Verify your email
          </Text>
          <Text style={tw`text-gray-500 mt-2`}>
            Enter the 6-digit code we sent to your email
          </Text>
        </View>

        {/* OTP input */}
        <View style={tw`mt-10`}>
          <CodeField
            ref={ref}
            {...props}
            value={value}
            onChangeText={setValue}
            cellCount={CELL_COUNT}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            rootStyle={tw`justify-between`}
            renderCell={({ index, symbol, isFocused }) => (
              <View
                key={index}
                onLayout={getCellOnLayoutHandler(index)}
                style={[
                  tw`w-12 h-14 border rounded-lg justify-center items-center`,
                  isFocused
                    ? tw`border-blue-600`
                    : tw`border-gray-300`,
                ]}
              >
                <Text style={tw`text-xl font-semibold text-gray-900`}>
                  {symbol || (isFocused ? <Cursor /> : null)}
                </Text>
              </View>
            )}
          />
        </View>

        {/* Resend */}
        <View style={tw`items-center mt-6`}>
          <Text style={tw`text-gray-500`}>
            Didn’t get the code?
            <Text style={tw`text-blue-600 font-medium`}>
              {' '}Resend
            </Text>
          </Text>
        </View>

        {/* Confirm button */}
        <View style={tw`mb-8`}>
          <Pressable
            disabled={value.length !== CELL_COUNT}
            style={({ pressed }) => [
              tw`rounded-full py-3`,
              value.length === CELL_COUNT
                ? tw`bg-blue-600`
                : tw`bg-gray-300`,
              pressed && value.length === CELL_COUNT && tw`opacity-90`,
            ]}
            onPress={handleConfirm}
          >
            <Text style={tw`text-white text-center text-base font-semibold`}>
              CONFIRM
            </Text>
          </Pressable>
        </View>

      </View>
    </Container>
  );
}

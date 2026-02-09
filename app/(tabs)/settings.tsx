import Container from '@/components/Container';
import React from 'react';
import { Text, View } from 'react-native';
import tw from 'twrnc';
export default function Settings() {
  return (
    <Container className="bg-white">
      <View style={tw`flex-1 justify-center items-center`}>
        <Text style={tw`text-xl font-bold`}>Settings</Text>
      </View>
    </Container>
  )
}
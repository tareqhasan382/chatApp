import { settingsData } from '@/assets/data/settingsDummy';
import Container from '@/components/Container';
import React from 'react';
import { FlatList, Text, View } from 'react-native';
import tw from 'twrnc';


export default function Settings() {
  const renderItem = ({ item }: any) => (
    <View style={tw`py-4 border-b border-gray-200 px-4`}>
      <Text style={tw`text-base font-semibold text-gray-900`}>{item.title}</Text>
      <Text style={tw`text-gray-500 text-sm mt-1`}>{item.subtitle}</Text>
    </View>
  );

  return (
    <Container className="bg-white">
      <View style={tw`flex-1`}>
        <View style={tw`px-4 py-3 border-b border-gray-200`}>
          <Text style={tw`text-xl font-bold text-gray-900`}>Settings</Text>
        </View>

        <FlatList
          data={settingsData}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
        />
      </View>
    </Container>
  );
}

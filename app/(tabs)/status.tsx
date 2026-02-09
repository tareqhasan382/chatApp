import { statusData } from '@/assets/data/statusDummy';
import Container from '@/components/Container';
import React from 'react';
import { FlatList, Text, View } from 'react-native';
import tw from 'twrnc';

export default function Status() {
  const renderItem = ({ item }: any) => (
    <View style={tw`flex-row items-center py-3 border-b border-gray-200 px-2`}>
      <View style={tw`w-12 h-12 bg-gray-300 rounded-full justify-center items-center`}>
        <Text style={tw`text-white font-bold`}>
          {item.name.charAt(0)}
        </Text>
      </View>
      <View style={tw`flex-1 ml-3`}>
        <Text style={tw`text-base font-semibold text-gray-900`}>{item.name}</Text>
        <Text style={tw`text-gray-500 text-sm mt-1`}>{item.time}</Text>
      </View>
    </View>
  );

  return (
    <Container className="bg-white">
      <View style={tw`flex-1`}>
        <View style={tw`px-4 py-3 border-b border-gray-200`}>
          <Text style={tw`text-xl font-bold text-gray-900`}>Status</Text>
        </View>

        <FlatList
          data={statusData}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
        />
      </View>
    </Container>
  );
}

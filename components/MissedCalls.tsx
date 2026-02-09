import { Call } from '@/assets/data/dummyCalls';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import tw from 'twrnc';

interface Props {
  data: Call[];
}

export default function MissedCalls({ data }: Props) {
  const missed = data.filter((c) => c.type === 'missed');

  const renderItem = ({ item }: { item: Call }) => (
    <Pressable style={tw`flex-row items-center py-3 border-b border-gray-200 px-4`}>
      <View style={tw`w-12 h-12 bg-gray-300 rounded-full justify-center items-center`}>
        <Text style={tw`text-white font-bold text-lg`}>{item.name.charAt(0)}</Text>
      </View>

      <View style={tw`flex-1 ml-3`}>
        <Text style={tw`text-base font-semibold text-gray-900`}>{item.name}</Text>
        <View style={tw`flex-row items-center mt-1`}>
          <Ionicons name="call-outline" size={16} color="red" style={tw`mr-1`} />
          <Text style={tw`text-gray-500 text-sm`}>{item.time}</Text>
        </View>
      </View>

      <Pressable style={tw`ml-2 p-2 rounded-full bg-green-600`}>
        <Ionicons name="call-outline" size={20} color="white" />
      </Pressable>
    </Pressable>
  );

  return <FlatList data={missed} keyExtractor={(item) => item.id} renderItem={renderItem} contentContainerStyle={tw`pb-20`} />;
}

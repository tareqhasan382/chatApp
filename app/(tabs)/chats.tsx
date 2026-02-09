import Container from '@/components/Container';
import React from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import tw from 'twrnc';

import { chats } from '@/assets/data/dummyChats';
import { useRouter } from 'expo-router';

export default function Chats() {
  const router = useRouter();

  const renderItem = ({ item }: any) => (
    <Pressable
      //onPress={() => router.push('/chat/' + item.id)}
      style={tw`flex-row items-center py-3 border-b border-gray-200 px-2`}
    >
      {/* Avatar */}
      <View style={tw`w-12 h-12 bg-gray-300 rounded-full justify-center items-center`}>
        <Text style={tw`text-white font-bold`}>
          {item.name.charAt(0)}
        </Text>
      </View>

      {/* Name + last message */}
      <View style={tw`flex-1 ml-3`}>
        <Text style={tw`text-base font-semibold text-gray-900`}>
          {item.name}
        </Text>
        <Text
          numberOfLines={1}
          style={tw`text-gray-500 mt-1`}
        >
          {item.message}
        </Text>
      </View>

      {/* Time + unread badge */}
      <View style={tw`items-end`}>
        <Text style={tw`text-gray-400 text-xs`}>
          {item.time}
        </Text>
        {item.unread > 0 && (
          <View style={tw`bg-green-600 px-2 py-1 rounded-full mt-1`}>
            <Text style={tw`text-white text-xs font-bold`}>
              {item.unread}
            </Text>
          </View>
        )}
      </View>
    </Pressable>
  );

  return (
    <Container className="bg-white">
      <View style={tw`flex-1`}>
        {/* Header */}
        <View style={tw`px-4 py-3 border-b border-gray-200`}>
          <Text style={tw`text-xl font-bold text-gray-900`}>Chats</Text>
        </View>

        {/* Chat List */}
        <FlatList
          data={chats}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
        />
      </View>
    </Container>
  );
}

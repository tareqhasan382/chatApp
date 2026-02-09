import Container from '@/components/Container';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, ListRenderItem, Pressable, Text, TextInput, View } from 'react-native';
import tw from 'twrnc';

import { ChatItem, chats } from '@/assets/data/dummyChats';
import { useRouter } from 'expo-router';

export default function Chats() {
  const router = useRouter();
  const [search, setSearch] = useState('');

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(search.toLowerCase())
  );

  const renderItem: ListRenderItem<ChatItem> = ({ item }) => (
    <Pressable
      onPress={() =>
        router.push({
          pathname: '/chats/[id]',
          params: { id: item.id },
        })
      }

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
        <Text numberOfLines={1} style={tw`text-gray-500 mt-1`}>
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
        <View>
          <View style={tw`px-2`}>
            <Text style={tw`text-xl font-bold text-gray-900`}>Chats</Text>
          </View>

          {/* Search Input */}
          <View style={tw`px-2 py-2`}>
            <View style={tw`flex-row items-center bg-gray-200 rounded-md px-3`}>
              <Ionicons name="search-outline" size={20} color="gray" />
              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder="Search"
                style={tw`ml-2 flex-1 py-2 text-base`}
              />
            </View>
          </View>
        </View>

        {/* Chat List */}
        <FlatList
          data={filteredChats}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
        />
      </View>
    </Container>
  );
}

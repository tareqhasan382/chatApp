import { messagesByChat } from '@/assets/data/dummyMessages';
import Container from '@/components/Container';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Pressable,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View
} from 'react-native';
import tw from 'twrnc';

export default function Conversation() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [input, setInput] = useState('');
  const messages = messagesByChat[id ?? ''] || [];
  const flatListRef = useRef<FlatList>(null);

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages.length]);

  const handleSend = () => {
    if (!input.trim()) return;
    console.log('Sending:', input);
    setInput('');
    Keyboard.dismiss();
    setTimeout(scrollToBottom, 50);
  };

  return (
    <Container className="bg-white">
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior='padding'//ios' ? 'padding' : 'padding'}
        keyboardVerticalOffset={90}//</Container>{Platform.OS === 'ios' ? 0 : 20}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={tw`flex-1`}>
            {/* Header */}
            <View style={tw`flex-row items-center px-4 py-3 border-b border-gray-200`}>
              <Pressable onPress={() => router.back()}>
                <Ionicons name="arrow-back" size={24} />
              </Pressable>
              <View style={tw`ml-3`}>
                <Text style={tw`text-lg font-bold`}>Chat #{id}</Text>
                <Text style={tw`text-xs text-gray-500`}>online</Text>
              </View>
            </View>

            {/* Messages */}
            <FlatList
              ref={flatListRef}
              data={messages}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={tw`px-4 py-2`}
              renderItem={({ item }) => (
                <View
                  style={[
                    tw`mb-2 max-w-[75%] px-3 py-2 rounded-lg`,
                    item.sender === 'me'
                      ? tw`bg-blue-600 self-end`
                      : tw`bg-gray-200 self-start`,
                  ]}
                >
                  <Text
                    style={[
                      tw`text-sm`,
                      item.sender === 'me'
                        ? tw`text-white`
                        : tw`text-gray-900`,
                    ]}
                  >
                    {item.text}
                  </Text>
                  <Text
                    style={[
                      tw`text-[10px] mt-1 text-right`,
                      item.sender === 'me'
                        ? tw`text-blue-100`
                        : tw`text-gray-500`,
                    ]}
                  >
                    {item.time}
                  </Text>
                </View>
              )}
              onContentSizeChange={scrollToBottom}
            />

            {/* Input */}
            <View style={tw`flex-row items-end px-3 py-2 border-t border-gray-200 bg-white`}>
              <TextInput
                value={input}
                onChangeText={setInput}
                placeholder="Type a message"
                multiline
                style={[tw`flex-1 bg-gray-100 rounded-2xl px-4 py-2`, { maxHeight: 120 }]}
                onSubmitEditing={handleSend}
                blurOnSubmit={false}
              />
              <Pressable onPress={handleSend} style={tw`ml-2 bg-blue-600 p-3 rounded-full`}>
                <Ionicons name="send" size={18} color="white" />
              </Pressable>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </Container>
  );
}
import { calls } from '@/assets/data/dummyCalls';
import AllCalls from '@/components/AllCalls';
import Container from '@/components/Container';
import MissedCalls from '@/components/MissedCalls';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import tw from 'twrnc';


export default function Calls() {
  const [filter, setFilter] = useState<'all' | 'missed'>('all');

  return (
    <Container className="bg-white">
      <View style={tw`flex-1`}>
        {/* Header */}
        <View style={tw`px-2 pb-2 border-b border-gray-200 bg-white`}>
          <Text style={tw`text-2xl font-bold text-gray-900 mb-3`}>Calls</Text>
          <View style={tw`flex-row`}>
            <Pressable
              onPress={() => setFilter('all')}
              style={[
                tw`mr-4 pb-1`,
                filter === 'all' ? tw`border-b-2 border-blue-600` : null,
              ]}
            >
              <Text style={tw`text-base font-semibold ${filter === 'all' ? 'text-blue-600' : 'text-gray-500'}`}>
                All
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setFilter('missed')}
              style={[
                tw`pb-1`,
                filter === 'missed' ? tw`border-b-2 border-blue-600` : null,
              ]}
            >
              <Text style={tw`text-base font-semibold ${filter === 'missed' ? 'text-blue-600' : 'text-gray-500'}`}>
                Missed
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Calls List */}
        {filter === 'all' ? <AllCalls data={calls} /> : <MissedCalls data={calls} />}
      </View>
    </Container>
  );
}

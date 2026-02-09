import { settingsData, SettingsItem, SettingsSection } from '@/assets/data/settingsData';
import Container from '@/components/Container';
import {
  Bell,
  ChevronRight,
  Database,
  HelpCircle,
  Lock,
  LogOut,
  Share2,
  Shield
} from 'lucide-react-native';
import React from 'react';
import { FlatList, Text, View } from 'react-native';
import tw from 'twrnc';

const iconMap: Record<string, React.ReactElement> = {
  'shield': <Shield size={20} color="#666" />,
  'lock': <Lock size={20} color="#666" />,
  'bell': <Bell size={20} color="#666" />,
  'database': <Database size={20} color="#666" />,
  'help-circle': <HelpCircle size={20} color="#666" />,
  'share-2': <Share2 size={20} color="#666" />,
  'log-out': <LogOut size={20} color="#dc2626" />,
};

export default function Settings() {
  const renderItem = ({ item }: { item: SettingsItem }) => {
    const icon = item.icon ? iconMap[item.icon] : null;

    return (
      <View style={tw`flex-row items-center justify-between py-4 px-2 border-b border-gray-100`}>
        <View style={tw`flex-row items-center`}>
          {icon && <View style={tw`mr-4`}>{icon}</View>}
          <Text style={[
            tw`text-base`,
            item.isDestructive ? tw`text-red-600` : tw`text-gray-800`
          ]}>
            {item.title}
          </Text>
        </View>
        <ChevronRight size={18} color={item.isDestructive ? '#dc2626' : '#999'} />
      </View>
    );
  };

  const renderSection = ({ item }: { item: SettingsSection }) => (
    <View style={tw`mb-2`}>
      {item.section && (
        <View style={tw`py-3 px-2 bg-gray-50`}>
          <Text style={tw`text-sm font-semibold text-gray-500 uppercase`}>
            {item.section}
          </Text>
        </View>
      )}
      <FlatList
        data={item.items}
        keyExtractor={(subItem) => subItem.id}
        renderItem={renderItem}
        scrollEnabled={false}
      />
    </View>
  );

  return (
    <Container className="bg-white">
      <View style={tw`flex-1 bg-gray-50`}>
        {/* Header */}
        <View style={tw`bg-white pb-4 px-2 border-b border-gray-200`}>
          <Text style={tw`text-2xl font-bold text-gray-900`}>Settings</Text>
        </View>

        {/* Settings List */}
        <FlatList
          data={settingsData}
          keyExtractor={(item) => item.id}
          renderItem={renderSection}
          contentContainerStyle={tw`pb-4`}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </Container>
  );
}
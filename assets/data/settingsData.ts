export interface SettingsItem {
  id: string;
  title: string;
  icon?: string | null;
  isDestructive?: boolean;
}

export interface SettingsSection {
  id: string;
  section: string;
  items: SettingsItem[];
}

export const settingsData: SettingsSection[] = [
  {
    id: '1',
    section: 'General',
    items: [
      { id: '1-1', title: 'Broadcast Lists', icon: null },
      { id: '1-2', title: 'Starred Messages', icon: null },
      { id: '1-3', title: 'Linked Devices', icon: null },
    ]
  },
  {
    id: '2',
    section: 'Account',
    items: [
      { id: '2-1', title: 'Account', icon: 'shield' },
      { id: '2-2', title: 'Privacy', icon: 'lock' },
      { id: '2-3', title: 'Chats', icon: null },
      { id: '2-4', title: 'Notifications', icon: 'bell' },
      { id: '2-5', title: 'Storage and Data', icon: 'database' },
    ]
  },
  {
    id: '3',
    section: 'Support',
    items: [
      { id: '3-1', title: 'Help', icon: 'help-circle' },
      { id: '3-2', title: 'Tell a Friend', icon: 'share-2' },
    ]
  },
  {
    id: '4',
    section: 'Action',
    items: [
      { id: '4-1', title: 'Log Out', icon: 'log-out', isDestructive: true },
    ]
  }
];
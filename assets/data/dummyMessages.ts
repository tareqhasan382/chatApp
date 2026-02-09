export interface Message {
  id: string;
  text: string;
  sender: 'me' | 'other';
  time: string;
}

export const messagesByChat: Record<string, Message[]> = {
  '1': [
    { id: '1', text: 'Hey!', sender: 'other', time: '12:40 PM' },
    { id: '2', text: 'Hi, how are you?', sender: 'me', time: '12:41 PM' },
    { id: '3', text: 'All good 😄', sender: 'other', time: '12:42 PM' },
    { id: '4', text: 'All good 😄', sender: 'me', time: '12:42 PM' },
    { id: '5', text: 'All good 😄', sender: 'other', time: '12:42 PM' },
    { id: '6', text: 'All good 😄', sender: 'me', time: '12:42 PM' },
    { id: '7', text: 'All good 😄', sender: 'other', time: '12:42 PM' },
    { id: '8', text: 'All good 😄', sender: 'me', time: '12:42 PM' },
    { id: '9', text: 'All goodd 😄', sender: 'other', time: '12:42 PM' },
    { id: '10', text: 'All goodd 😄', sender: 'me', time: '12:42 PM' },
  ],
  '2': [
    { id: '1', text: 'Meeting tomorrow?', sender: 'other', time: '11:00 AM' },
    { id: '2', text: 'Yes, sure 👍', sender: 'me', time: '11:02 AM' },
    { id: '3', text: 'Yes, sure 👍', sender: 'me', time: '11:02 AM' },
    { id: '4', text: 'Yes, sure 👍', sender: 'me', time: '11:02 AM' },
    { id: '5', text: 'Yes, sure 👍', sender: 'me', time: '11:02 AM' },
    { id: '6', text: 'Yes, sure 👍', sender: 'me', time: '11:02 AM' },
    { id: '7', text: 'Yes, sure 👍', sender: 'me', time: '11:02 AM' },
    { id: '8', text: 'Yes, sure 👍', sender: 'me', time: '11:02 AM' },
    { id: '9', text: 'Yes, sure 👍', sender: 'me', time: '11:02 AM' },
  ],
};

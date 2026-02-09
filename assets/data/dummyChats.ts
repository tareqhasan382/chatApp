export interface ChatItem {
  id: string;
  name: string;
  message: string;
  time: string;
  unread: number;
}

export const chats = [
  { id: '1', name: 'Alice', message: 'Hey! How are you?', time: '12:45 PM', unread: 2 },
  { id: '2', name: 'Bob', message: 'Let’s meet tomorrow', time: '11:30 AM', unread: 0 },
  { id: '3', name: 'Charlie', message: 'Check this out!', time: 'Yesterday', unread: 1 },
  { id: '4', name: 'David', message: 'Cool 😎', time: 'Mon', unread: 0 },
  { id: '5', name: 'Eve', message: 'Got the files.', time: '10:15 AM', unread: 0 },
  { id: '6', name: 'Frank', message: 'See you soon!', time: '9:45 AM', unread: 3 },
  { id: '7', name: 'Grace', message: 'Happy Birthday 🎉', time: 'Yesterday', unread: 0 },
  { id: '8', name: 'Hannah', message: 'Call me when free', time: 'Mon', unread: 1 },
  { id: '9', name: 'Ivy', message: 'Let’s catch up', time: 'Sun', unread: 0 },
  { id: '10', name: 'Jack', message: 'Thanks a lot!', time: 'Sat', unread: 0 },
  { id: '11', name: 'Kim', message: 'On my way', time: 'Fri', unread: 2 },
  { id: '12', name: 'Leo', message: 'Good night 🌙', time: 'Thu', unread: 0 },
  { id: '13', name: 'Mia', message: 'Check your email', time: 'Wed', unread: 1 },
  { id: '14', name: 'Noah', message: 'Can we reschedule?', time: 'Tue', unread: 0 },
  { id: '15', name: 'Olivia', message: 'Let’s go!', time: 'Mon', unread: 0 },
  { id: '16', name: 'Peter', message: 'See you tomorrow', time: 'Sun', unread: 0 },
  { id: '17', name: 'Quinn', message: 'LOL 😂', time: 'Sat', unread: 1 },
  { id: '18', name: 'Rachel', message: 'Meeting at 3 PM', time: 'Fri', unread: 0 },
  { id: '19', name: 'Sam', message: 'I got it', time: 'Thu', unread: 0 },
  { id: '20', name: 'Tina', message: 'Where are you?', time: 'Wed', unread: 2 },
  { id: '21', name: 'Uma', message: 'Sounds good', time: 'Tue', unread: 0 },
  { id: '22', name: 'Victor', message: 'See attached', time: 'Mon', unread: 0 },
  { id: '23', name: 'Wendy', message: 'Thanks 😊', time: 'Sun', unread: 0 },
  { id: '24', name: 'Xander', message: 'Working on it', time: 'Sat', unread: 1 },
  { id: '25', name: 'Yara', message: 'Let’s meet soon', time: 'Fri', unread: 0 },
  { id: '26', name: 'Zack', message: 'Done ✅', time: 'Thu', unread: 0 },
  { id: '27', name: 'Amy', message: 'Check this link', time: 'Wed', unread: 0 },
  { id: '28', name: 'Brian', message: 'Call me later', time: 'Tue', unread: 1 },
  { id: '29', name: 'Clara', message: 'Great job!', time: 'Mon', unread: 0 },
  { id: '30', name: 'Derek', message: 'See you at 5', time: 'Sun', unread: 0 },
];

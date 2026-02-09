export type CallType = 'missed' | 'incoming' | 'outgoing';

export interface Call {
  id: string;
  name: string;
  type: CallType;
  time: string;
}

export const calls: Call[] = [
  { id: '1', name: 'Alice', type: 'missed', time: '12:45 PM' },
  { id: '2', name: 'Bob', type: 'incoming', time: '11:30 AM' },
  { id: '3', name: 'Charlie', type: 'outgoing', time: 'Yesterday' },
  { id: '4', name: 'David', type: 'missed', time: 'Mon' },
  { id: '5', name: 'Eve', type: 'incoming', time: '10:15 AM' },
  { id: '6', name: 'Frank', type: 'missed', time: '9:45 AM' },
  { id: '7', name: 'Grace', type: 'outgoing', time: 'Yesterday' },
  { id: '8', name: 'Hannah', type: 'missed', time: 'Mon' },
  { id: '9', name: 'Ivy', type: 'incoming', time: 'Tue' },
  { id: '10', name: 'Jack', type: 'outgoing', time: 'Wed' },
  { id: '11', name: 'Kim', type: 'missed', time: 'Thu' },
  { id: '12', name: 'Leo', type: 'incoming', time: 'Fri' },
  { id: '13', name: 'Mia', type: 'outgoing', time: 'Sat' },
  { id: '14', name: 'Nina', type: 'missed', time: 'Sun' },
  { id: '15', name: 'Oscar', type: 'incoming', time: '10:00 AM' },
  { id: '16', name: 'Paul', type: 'outgoing', time: 'Yesterday' },
  { id: '17', name: 'Quinn', type: 'missed', time: 'Mon' },
  { id: '18', name: 'Ray', type: 'incoming', time: 'Tue' },
  { id: '19', name: 'Sophia', type: 'outgoing', time: 'Wed' },
  { id: '20', name: 'Tom', type: 'missed', time: 'Thu' },
  { id: '21', name: 'Uma', type: 'incoming', time: 'Fri' },
  { id: '22', name: 'Victor', type: 'outgoing', time: 'Sat' },
  { id: '23', name: 'Wendy', type: 'missed', time: 'Sun' },
  { id: '24', name: 'Xander', type: 'incoming', time: '12:00 PM' },
  { id: '25', name: 'Yara', type: 'outgoing', time: 'Yesterday' },
  { id: '26', name: 'Zack', type: 'missed', time: 'Mon' },
  { id: '27', name: 'Amy', type: 'incoming', time: 'Tue' },
  { id: '28', name: 'Brian', type: 'outgoing', time: 'Wed' },
  { id: '29', name: 'Clara', type: 'missed', time: 'Thu' },
  { id: '30', name: 'Derek', type: 'incoming', time: 'Fri' },
];

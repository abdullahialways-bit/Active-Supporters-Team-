
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  state: string;
  lga: string;
  ward: string;
  avatar?: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
  type: 'text' | 'voice' | 'video-call';
  duration?: string;
}

export interface ChatRoom {
  id: string;
  name: string;
  lastMessage?: string;
  lastTimestamp?: Date;
  avatar: string;
  isGroup: boolean;
}

export enum AuthView {
  LOGIN,
  REGISTER,
  FORGOT_PASSWORD
}

export enum AppView {
  DASHBOARD,
  CHAT,
  COMMUNITY,
  PROFILE
}

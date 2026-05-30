/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Story {
  id: string;
  name: string;
  imageUrl: string;
  active: boolean;
}

export interface Post {
  id: string;
  authorName: string;
  authorAvatar: string;
  timeAgo: string;
  imageUrl: string;
  caption: string;
  likes: number;
  commentsCount: number;
  likedByMe?: boolean;
  comments?: Comment[];
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  time: string;
}

export interface CatLocation {
  id: string;
  name: string;
  rating: number;
  distance: string;
  type: 'cafe' | 'clinic' | 'shop';
  icon: string;
  isOpen: boolean;
  left: string; // positioning on custom map in %
  top: string; // positioning on custom map in %
  phone: string;
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'them';
  text: string;
  timestamp: string;
}

export interface ChatChannel {
  id: string;
  name: string;
  avatarUrl: string;
  lastMessage: string;
  time: string;
  unreadCount: number;
  messages: ChatMessage[];
  breed?: string;
  online?: boolean;
}

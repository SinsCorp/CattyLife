/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Send, 
  ArrowLeft, 
  Smile, 
  Paperclip, 
  CheckCheck,
  X,
  Sparkles,
  Footprints
} from 'lucide-react';
import { ChatChannel, ChatMessage } from '../types';

interface ChatViewProps {
  channels: ChatChannel[];
  setChannels: React.Dispatch<React.SetStateAction<ChatChannel[]>>;
}

export default function ChatView({ channels, setChannels }: ChatViewProps) {
  const [selectedChannelId, setSelectedChannelId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [typedMessage, setTypedMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Filter channels based on Search input
  const searchedChannels = channels.filter(ch => 
    ch.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    ch.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedChannel = channels.find(ch => ch.id === selectedChannelId);

  // Scroll to bottom when a message arrives
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedChannel?.messages?.length]);

  const handleSendMessage = () => {
    if (!typedMessage.trim() || !selectedChannelId) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'me',
      text: typedMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Update parent channels structure
    setChannels(prev => prev.map(ch => {
      if (ch.id === selectedChannelId) {
        return {
          ...ch,
          lastMessage: typedMessage,
          time: 'Just now',
          unreadCount: 0,
          messages: [...ch.messages, newMessage]
        };
      }
      return ch;
    }));

    const userMsg = typedMessage;
    setTypedMessage('');

    // Trigger cute automated simulation response from the cat / parent!
    setTimeout(() => {
      const parentAnswers = [
        "Aww, that is so beautiful! Meow-back from us! 🐾 Let's set up a playdate soon!",
        "Purrfectly agreed! Have you brought your furry pal to Whisker Haven Cafe yet? ☕🐱",
        "Haha, absolutely hilarious! Cat life is truly full of beautiful wonder isn't it? 😻✨",
        "Oh yes! We should definitely chat about organic cat diets and treats during next cat park picnic! 🌿😽",
        "Indeed! Whiskers really sends you and your kitten warmest head-butts and cuddles! 🥰🐾"
      ];
      
      const randomReply = parentAnswers[Math.floor(Math.random() * parentAnswers.length)];
      
      const responseMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'them',
        text: randomReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChannels(prev => prev.map(ch => {
        if (ch.id === selectedChannelId) {
          return {
            ...ch,
            lastMessage: randomReply,
            time: 'Just now',
            messages: [...ch.messages, responseMsg]
          };
        }
        return ch;
      }));
    }, 1500);
  };

  const handleChannelClick = (chId: string) => {
    setSelectedChannelId(chId);
    
    // Clear unread indicator
    setChannels(prev => prev.map(ch => {
      if (ch.id === chId) {
        return {
          ...ch,
          unreadCount: 0
        };
      }
      return ch;
    }));
  };

  // If inside detail chat view
  if (selectedChannel) {
    return (
      <div className="flex flex-col h-[calc(100vh-180px)] min-h-[500px] bg-white rounded-3xl overflow-hidden border border-[#f5ece8] shadow-sm animate-fade-in">
        {/* Chat partner details Header */}
        <div className="bg-brand-surface-container-low px-5 py-3.5 border-b border-[#f5ece8] flex items-center justify-between shadow-[0_2px_10px_rgba(137,80,50,0.02)]">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSelectedChannelId(null)}
              className="p-1.5 hover:bg-brand-surface-container-high rounded-full text-brand-on-surface-variant transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-brand-primary" />
            </button>
            
            <div className="relative">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-[#e9e1dd]">
                <img 
                  alt={selectedChannel.name} 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                  src={selectedChannel.avatarUrl} 
                />
              </div>
              {selectedChannel.online && (
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></div>
              )}
            </div>

            <div>
              <h3 className="text-sm font-bold text-brand-on-surface flex items-center gap-1">
                {selectedChannel.name}
              </h3>
              <p className="text-[10px] text-brand-on-surface-variant font-bold uppercase tracking-wider">
                {selectedChannel.breed || 'Cat Parent'} • Active online
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="bg-brand-primary-container text-brand-on-primary-container text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1 animate-pulse">
              <Footprints className="w-3 h-3 fill-current" /> Match
            </span>
          </div>
        </div>

        {/* Message streams lists */}
        <div className="flex-1 p-4 overflow-y-auto no-scrollbar bg-brand-background space-y-3 flex flex-col">
          <div className="mx-auto text-center my-2 select-none">
            <span className="bg-brand-surface-container-high text-brand-on-surface-variant font-semibold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider">
              Encounter secure chatroom
            </span>
          </div>

          {selectedChannel.messages.map(msg => {
            const isMe = msg.sender === 'me';
            return (
              <div 
                key={msg.id}
                className={`max-w-[75%] flex flex-col p-3 rounded-2xl relative shadow-sm ${
                  isMe 
                    ? 'bg-brand-primary text-white ml-auto rounded-tr-none' 
                    : 'bg-white text-brand-on-surface mr-auto rounded-tl-none border border-[#f5ece8]'
                }`}
              >
                <p className="text-xs font-medium leading-relaxed">{msg.text}</p>
                <div className="flex items-center justify-end gap-1 mt-1 shrink-0">
                  <span className={`text-[9px] font-bold ${isMe ? 'text-brand-primary-container' : 'text-brand-on-surface-variant'}`}>
                    {msg.timestamp}
                  </span>
                  {isMe && <CheckCheck className="w-3 h-3 text-brand-primary-container" />}
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Messaging footer input bar */}
        <div className="p-3 bg-white border-t border-[#f5ece8] flex items-center gap-2">
          <button className="p-2 hover:bg-brand-surface-container-low rounded-full text-brand-outline transition-colors shrink-0">
            <Paperclip className="w-4.5 h-4.5" />
          </button>
          
          <input 
            type="text" 
            value={typedMessage}
            onChange={(e) => setTypedMessage(e.target.value)}
            placeholder={`Message ${selectedChannel.name}...`}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSendMessage();
            }}
            className="flex-1 bg-brand-surface-container-low text-xs px-4 py-2.5 rounded-full border border-brand-outline-variant/30 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary"
          />

          <button className="p-2 hover:bg-brand-surface-container-low rounded-full text-brand-outline transition-colors shrink-0">
            <Smile className="w-4.5 h-4.5" />
          </button>

          <button 
            onClick={handleSendMessage}
            className="p-2.5 bg-brand-primary hover:opacity-95 text-white rounded-full transition-all active:scale-95 shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // Active Standard screen list channels
  return (
    <div className="space-y-4 animate-fade-in">
      {/* Search Input Bar */}
      <div className="bg-brand-surface-container-low rounded-full px-4 py-2.5 border border-[#e9e1dd]/40 flex items-center gap-3">
        <Search className="w-4.5 h-4.5 text-brand-on-surface-variant/70" />
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Find a purr-pal..."
          className="bg-transparent border-0 ring-0 focus:ring-0 text-xs w-full text-brand-on-surface placeholder:text-brand-on-surface-variant/40 outline-none"
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} className="p-1 text-brand-outline hover:text-brand-primary">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Stories Active bubbles */}
      <section className="bg-white rounded-2xl p-4 shadow-sm border border-[#f5ece8]">
        <h2 className="text-[10px] font-bold text-brand-on-surface-variant uppercase tracking-wider mb-2">
          Active now
        </h2>
        <div className="flex gap-4 overflow-x-auto no-scrollbar">
          {channels.filter(ch => ch.online).map(ch => (
            <button key={ch.id} onClick={() => handleChannelClick(ch.id)} className="flex flex-col items-center gap-1 flex-shrink-0 animate-scale-up">
              <div className="relative p-0.5 rounded-full border-2 border-brand-primary/80 ring-2 ring-brand-primary-container/20">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-brand-surface-container relative">
                  <img 
                    alt={ch.name} 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                    src={ch.avatarUrl} 
                  />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                </div>
              </div>
              <span className="text-[11px] font-semibold text-brand-on-surface truncate max-w-[50px]">{ch.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Chat messages list */}
      <div className="space-y-1">
        {searchedChannels.length > 0 ? (
          searchedChannels.map(ch => (
            <button 
              key={ch.id} 
              onClick={() => handleChannelClick(ch.id)}
              className="w-full flex items-center gap-4 px-4 py-3.5 bg-white rounded-2xl border border-brand-outline-variant/5 hover:bg-brand-surface-container-low transition-colors duration-200 text-left cursor-pointer z-10"
            >
              <div className="relative flex-shrink-0">
                <div className="w-14 h-14 rounded-full overflow-hidden border border-brand-outline-variant/20">
                  <img 
                    alt={ch.name} 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                    src={ch.avatarUrl} 
                  />
                </div>
                {ch.online && (
                  <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-sm font-extrabold text-brand-on-surface truncate">
                    {ch.name}
                  </h3>
                  <span className={`text-[10px] font-bold ${ch.unreadCount > 0 ? 'text-brand-primary' : 'text-brand-on-surface-variant'}`}>
                    {ch.time}
                  </span>
                </div>
                
                <p className={`text-xs truncate text-brand-on-surface-variant ${ch.unreadCount > 0 ? 'font-black text-brand-on-surface' : 'font-medium'}`}>
                  {ch.lastMessage}
                </p>
              </div>

              {ch.unreadCount > 0 && (
                <div className="w-3.5 h-3.5 bg-brand-primary text-[8px] font-black text-white rounded-full flex items-center justify-center shrink-0 shadow-[0_0_8px_rgba(137,80,50,0.3)] shrink-0 animate-bounce">
                  <span>{ch.unreadCount}</span>
                </div>
              )}
            </button>
          ))
        ) : (
          <div className="text-center py-10 bg-white rounded-2xl border border-dashed border-[#e9e1dd] text-brand-on-surface-variant italic text-xs">
            No matching cat-pals found in directories.
          </div>
        )}
      </div>
    </div>
  );
}

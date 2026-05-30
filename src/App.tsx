/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Rss, 
  Map, 
  MessageSquare, 
  User, 
  Bell, 
  Search, 
  Footprints,
  Sparkles,
  Heart,
  X
} from 'lucide-react';
import { Story, Post, CatLocation, ChatChannel } from './types';
import FeedView from './components/FeedView';
import MapView from './components/MapView';
import ChatView from './components/ChatView';
import ProfileView from './components/ProfileView';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'feed' | 'map' | 'chat' | 'profile'>('feed');
  const [showNotifications, setShowNotifications] = useState(false);

  // Initialize state with LocalStorage persistence to keep added items durably
  const [stories, setStories] = useState<Story[]>(() => {
    const saved = localStorage.getItem('catty_stories');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'story-your',
        name: 'Your Story',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDIEKPIsyYnYthyStzNX_0b6R71F3F3aYO12A-HFudSUy8nkSOcdqCic4mJqZ5Qy1KfhS7sebbX81BebZyDgyrlZPTH52Tflf4ubcgXV1aaMwM67L3Dn6Sp5M252nHHUjrqhLscvYUy5kE3llsm_2G95y0JaJJCa4wvq8iy8NfTVYRu-T5dBGml2jQYXIGV3vlJc1gt-5T65rnJ0BTEzP3moLG756CHnKq09Va-tKYc0UXHEWcAnPOcsSX5liUV5-GVrewJCz61Kw',
        active: true
      },
      {
        id: 'story-milo',
        name: 'Milo',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBo5TG-Fpgvz5klNdwJgxWH-0a-rq6T6umVRc84WoV4JYfprrNi6wbYhVXyYu3N-ml2w7N30vMUgLaaNDkDNlgnDNRperL2UL3_BgYEuyjwvUGIkKhXuCwrzwS8XnP7WlIOKWhoSARSwR6BTnTb-pIsVoqW7vqZIIin4cX_R5TZIptbQnDpWFim-JAiMqkyeHX4Re32xIixlsTabaskW_i_xwmgo5J3dWULwiiZQteNV6W96L4Hth0_Tna-PpT9fwRPtC7xS_DwNg',
        active: true
      },
      {
        id: 'story-luna',
        name: 'Luna',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_R-4KSpUxZd4UjhclvEUbjHWpXtMSeT-MSFvm2-zNoYesXYuQfkxifhB8ZVkLhWx7ZXEWz-BGLtVF1pv_7sgk4Dur_OSGUuJ3POFCzAns4eGFjvZQsRDT84LYmgYmhd5SDceDUNEySmoIlAy8nPfPQwgV8RO5ZWteFKSRl9KX0udU0ilZQZ6hW4c4tgIJQayjxZW9GxELmDuf1wv3XFky_IwGTNr-Ehx1GAgvX6ABb8rmeslzvWDnez9m8z1P0cVnLfbIyb7Q0Q',
        active: true
      },
      {
        id: 'story-sarah',
        name: 'Sarah',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAB_IkjCQJDL52GTXTr3dYKGxdjBSChr-YunB7j-5EflGm_vjTSexq7cMGDY4cxBNmqv8SIaGHJiQPKpU8q0Y_04JKYU-u5CPVuVBQD4Z_36xzN6maz19iYPZLgdS8_LKImmYTUAnxDxH6NjuHip4cw2QltRJCPpZ2BaGBkEk_izrSrCE5oiFqop1emyONV8oftFisqG8IkV1VU1aOIQ7PVfMRtyohNTmgWHwinOWjUt1SBBcOvotOCRofRUGpVgtVtnI31B6wilg',
        active: true
      },
      {
        id: 'story-oliver',
        name: 'Oliver',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACe4qO499ycvTkgLsW2msHCwNXfjrpD_gqLPT_I2Cmg2cg2Fgt5LsTuNnAihch3bkAOZF4tME4s-PH2-mlN2QSVQAj8hxa9eeYLdalKRx07zekq58OwVoKt5qVKgTuoH_E-rD-ww5_FNEqB9DP3m04KanSuqyJhKeaduQQFqyDinInJA5pdKpJZ2Vi7FJELQCbgicEFoaVWJZWvho4vv_9Eb2gEuVxNNH1x2rj4JZKGARitNTwv7ftoaTBUqHWCy8t3V8__9Pfyg',
        active: true
      },
      {
        id: 'story-cookie',
        name: 'Cookie',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD01fODQArgas_0AkI-4Ye7CMekRaZglJHe92KP-NTzovDjOHwsyzpvZEBJ5JG-lIta_eUO26RValy8Ih0HU3HIE4qBMLYnl9ICzNmAhmsOcNciuTTIKCfvVdCHSb9ujQ6UjX41DcvqcfOjfU67WVAtXVssxfHaJEwK8CggfYvyso_VLlpIjjf9Kcrf5VGHf2QDobh7_x3scBK_-1fFic4zplQk0liIiXJYHKvj5V2l0je0Pkl6srt_L3dUJAwUUpwm3dAfMc0OJQ',
        active: true
      }
    ];
  });

  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('catty_posts');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'post-oliver',
        authorName: 'Oliver',
        authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmVsRnRmCdbKfwl_3a6Ea2p9qtWkrE6BNlcAZpRjvHur7EVlfjRka-7wMQBLTZbfKrfucHjCvXFY54738Ywt_0WqaY7dCvg4eFJQ6IXYiLdWFJjPCyVCjQXUbFeHEqAmDo6HHyD6WSnx0aZ402G2Oun3jlXZuwD1Id4TJ2G20rZxRlRlzr345K5MVYoRk_C2j5i2qm_AoPIIUVBcc1YvvbVEkysI9a8P_0K1rcCPeaocIp-U27D6dRVuPNCaLbkh8C41ods7wCLg',
        timeAgo: '2 hours ago',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4hsMbM15Ea7cXg1XlwXVBjIjJ1e5YIFzZR6KFAVe9u4bTBQ10sMsguNSv-dz86aGTZ_P14KrcwDqwPdTW_sxaArkHpCpAKTmP8F3VP5HAy6eyLTr9_vs2gmTtcgubhfa2cFC7goqNsoPLGxNI3jhd_YLb0suhhFSMzRssX5MSNXj1LYCqbtKP9BpUff45NiaLBqCBMjMe8txbyzBma3AfGiLz5dZGEUwfkBfCKsCgj3NUnourk2SRhGdZqjRknFuN21ibYpVzuw',
        caption: 'Playing with my new toy! 🧶 Best morning ever.',
        likes: 124,
        commentsCount: 18,
        likedByMe: false,
        comments: [
          { id: '1', author: 'Luna', text: 'You jump so high! 😻', time: '1h ago' },
          { id: '2', author: "Milo's Dad", text: 'Cutest morning energy!', time: '45m ago' }
        ]
      },
      {
        id: 'post-whiskers',
        authorName: 'Whiskers',
        authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAau9zFgG7jcRP1Ch-IEUzTHaoxSCRWn6z0y02gp0dhU1X2rCnClPPnA4koipCBFFW9T_CZJEfqNdzTh0X77_9DAyxySR67v8R2ZtCnsphrGUbUeSks-2Q1Fx-VSCUsBXKbLYWL3CiVsMxr6dOIc_VTM9iJR-KJDSj6UKy2bLil9SGUkPQgBua5vmlzF1t2lrF879wb8AbLLs2FIafdLg-QQGx9yW_yhRtkMTTD_CQJE-OWR6sSB854h84GsQiJ7avm8yQP51xlIQ',
        timeAgo: '5 hours ago',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAweFiySnleMMcMiTeqYF7SP1UA6V66f1--v3m1VfKh92YngbXmpwrXqpn0hbXbUB83tnmTo5m2oSegqqE6ZRxnca_VsLQzCw2INrD8FZxJEg88cNApMOSWA62U8w8MHb0Gm69mj-I4u_XeiuXZ534lRPH4Ymclu2HzWpPEGSz8LbUl0ceQ4vhuFrLWXYm890dC3G5F8B6fO83trzQWogDfzmKExiRzqozpyKrEtGLcHPmGOux1ywH48P8W_EGUCU0I-t6na30Otw',
        caption: 'Sunbeams are my favorite snacks ☀️💤',
        likes: 342,
        commentsCount: 45,
        likedByMe: true,
        comments: [
          { id: '1', author: 'Sarah Johnson', text: 'Professional solar panel 😸', time: '4h ago' },
          { id: '2', author: 'Toby', text: 'Can I join in the napping session? 🛌', time: '2h ago' }
        ]
      }
    ];
  });

  const [locations, setLocations] = useState<CatLocation[]>(() => {
    const saved = localStorage.getItem('catty_locations');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'loc-whisker',
        name: 'Whisker Haven Cafe',
        rating: 4.9,
        distance: '0.4 km',
        type: 'cafe',
        icon: 'cafe',
        isOpen: true,
        left: '33%',
        top: '25%',
        phone: '+1 (555) 321-MEOW'
      },
      {
        id: 'loc-purrfect',
        name: 'Purrfect Health Clinic',
        rating: 4.8,
        distance: '1.2 km',
        type: 'clinic',
        icon: 'medical_services',
        isOpen: true,
        left: '72%',
        top: '52%',
        phone: '+1 (555) 999-CLINIC'
      },
      {
        id: 'loc-kitty',
        name: 'Kitty Kingdom Supplies',
        rating: 4.7,
        distance: '0.8 km',
        type: 'shop',
        icon: 'shopping_bag',
        isOpen: true,
        left: '49%',
        top: '64%',
        phone: '+1 (555) 777-KITTYS'
      }
    ];
  });

  const [chatChannels, setChatChannels] = useState<ChatChannel[]>(() => {
    const saved = localStorage.getItem('catty_chats');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'chat-milo',
        name: "Milo's Dad",
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNzjX8JAQMcy7E07Fon4_VeGok0DmoL1oCTvwBw5V1tFoFwD7vmt6l2ieWmdaqNYsN3ehBljBGiOTR7P9OV7GLhnJ5zdCkH2nXEdIqFydE-Bh4ZhnXfVJSvd71u38JiYZ8GL16h2aRYdQoEejlgDhVcxjJKfdhOtJUCMV6UKlRXaOAgyPnEGjRns0QlTEOCxavUjxunDYibgrCydaXU-lWeyMvlEX88vYuIRvxOc4teilmQtXOAc15IYgO-b1MAHaDL8hR2dltZw',
        lastMessage: 'He just did the cutest zoomies! 🐾',
        time: '14:20',
        unreadCount: 1,
        online: true,
        breed: 'Ginger Tabby Parent',
        messages: [
          { id: '1', sender: 'them', text: 'Hey there! Is Whiskers down for a playground layout walk today?', timestamp: '14:15' },
          { id: '2', sender: 'me', text: 'Whiskers is currently recharging in a massive sunbeam ☀️', timestamp: '14:18' },
          { id: '3', sender: 'them', text: 'He just did the cutest zoomies! 🐾', timestamp: '14:20' }
        ]
      },
      {
        id: 'chat-elena',
        name: 'Elena G.',
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDEX7tfu-HsU_eX0XcA-PrVVa8Dij-Yvx3iqr0dF1KYkA-np1i__WGvdRbpIo1aDGFePZXNemGk6aa8_XFHo-TjIo3xznTILbCJNV0fJZ7iOSDbuMsO1inHezZnpsa8xjPdVcwm88BCUL4dXFhqVAQZPR4REqxTNL-kALsHJsDoVN7cR8sK_3D_LEy9ERYoTFn32IW8c-Aphp9-QtDTUwr-q8G1WXg4dELeixE2sZkPuaKiU3lvIjxS9P4_ZrzvNiAjU-my4IaYQ',
        lastMessage: "The vet said he's doing much better now...",
        time: '12:05',
        unreadCount: 0,
        online: true,
        breed: 'Persian White Parent',
        messages: [
          { id: '1', sender: 'me', text: 'How is Luna doing after the checkup?', timestamp: '11:50' },
          { id: '2', sender: 'them', text: "The vet said he's doing much better now...", timestamp: '12:05' }
        ]
      },
      {
        id: 'chat-sasha',
        name: 'Sasha & Blue',
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhubSf9YxRuXfofCXid9duj65IXqC8RwYtNXNwOWgpe2ZzAexkcZy2ug4WbkelpO1eqkzQRbH9dk5oEfFMK1pQedF8XMKgTry7fhYqOmlfDmHDCPC5ags3sfmgnfmEq3Xili7rQ_FX0zTqLpRbQTlkkBk1c0_v8fCFsLrPQQ-Ofh7z2SOSQnb9jkZmOPabOjDhO4Oc_amAHL3rfJ0HN68iBGlGiTWWHxjshuiUnRpH1CrYnIg_H7KV1PG56SNhlZJjWFEfo2Xd0w',
        lastMessage: 'Do you have any tips for organic treats?',
        time: 'Yesterday',
        unreadCount: 0,
        online: false,
        breed: 'Siamese Blue Co-Op',
        messages: [
          { id: '1', sender: 'them', text: 'Hi Whiskers! Do you have any tips for organic treats?', timestamp: 'Yesterday' }
        ]
      },
      {
        id: 'chat-haven',
        name: 'Kitten Haven',
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKHsGYdRBzvxXgttV1F_LUgyxv9CRjHi3b5n271CL8K8F7aZGwYz1Jyb4vE-e-bI6maBRnEogdN14OOJPjvfmqqFkzzPgIaJvxCuUOD99MNQgFH1ewwtYjvwiSxCQbQmmAwBpx6OQUNvKXBezWxNJWBSR3lW8rMhPJrcYbS4h_ShWhXIDUzF2v7CC_0NTlWabDYVNpBRctSOq53qSMKM5UMy8qXRjZDMB4yzoqJC_ZQBO5RtlQtSZnHMFExwt_HX6Jf23SWEYxkw',
        lastMessage: "Shared a photo of 'Noodle'",
        time: 'Yesterday',
        unreadCount: 0,
        online: false,
        breed: 'Active Community Center',
        messages: [
          { id: '1', sender: 'them', text: "Hey! We opened a new nap zone! Shared a photo of 'Noodle'", timestamp: 'Yesterday' }
        ]
      },
      {
        id: 'chat-toby',
        name: 'Toby',
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBg96jWyNXegECKjcQf5P2hz_BJXlP85pTgKmCTOLs0-7RO0oX6ayFCWfBOtswVVFImZovGWhDXOx9gSYYIuXHZPH0nb5vzWqh44k5ypLu4P1qwxabl1R_uCQVlwvYvvs9n4ej-1g6Ns-9HP9LjuYpenbcXVwLCyJ2bkCKwtUef1cB6FwPyu9Abxc71rw0FYOa5Y3XFoRQ5j3ByEnOxf2QWA052qp61pKCB4klhwixzxdbpD9Y9yr7886_YSXPoecFSiaFLKCuINg',
        lastMessage: 'Wait, did you see the new park map?',
        time: 'Monday',
        unreadCount: 0,
        online: false,
        breed: 'Calico Parent',
        messages: [
          { id: '1', sender: 'them', text: 'Wait, did you see the new park map?', timestamp: 'Monday' }
        ]
      }
    ];
  });

  // Sync to local storage for interactive memory
  useEffect(() => {
    localStorage.setItem('catty_stories', JSON.stringify(stories));
  }, [stories]);

  useEffect(() => {
    localStorage.setItem('catty_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('catty_locations', JSON.stringify(locations));
  }, [locations]);

  useEffect(() => {
    localStorage.setItem('catty_chats', JSON.stringify(chatChannels));
  }, [chatChannels]);

  // Handler for deep redirection from Profile "Message Owner" trigger
  const handleRedirectToOwnerChat = () => {
    setCurrentTab('chat');
  };

  const renderActiveView = () => {
    switch (currentTab) {
      case 'feed':
        return (
          <FeedView 
            posts={posts} 
            setPosts={setPosts} 
            stories={stories} 
            setStories={setStories} 
          />
        );
      case 'map':
        return (
          <MapView 
            locations={locations} 
            setLocations={setLocations} 
          />
        );
      case 'chat':
        return (
          <ChatView 
            channels={chatChannels} 
            setChannels={setChatChannels} 
          />
        );
      case 'profile':
        return (
          <ProfileView 
            onMessageOwnerTrigger={handleRedirectToOwnerChat} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-brand-background flex flex-col font-sans relative antialiased text-brand-on-surface">
      
      {/* Top Header AppBar */}
      <header className="bg-white dark:bg-white shadow-[0_4px_24px_-4px_rgba(137,80,50,0.06)] flex justify-between items-center w-full px-5 h-16 sticky top-0 z-40 border-b border-[#f5ece8]">
        <div className="flex items-center gap-2.5">
          <div className="w-8.5 h-8.5 bg-brand-primary rounded-full flex items-center justify-center text-white p-1 shadow-sm">
            <Footprints className="w-5 h-5 fill-current rotate-[20deg]" />
          </div>
          <h1 className="text-xl font-black text-brand-primary tracking-tight font-sans">
            CattyLife
          </h1>
        </div>
        
        <div className="flex items-center gap-3.5">
          {/* Quick search button */}
          <button 
            onClick={() => {
              setCurrentTab('chat');
            }}
            className="text-brand-on-surface-variant hover:text-brand-primary hover:bg-brand-surface-container-low rounded-full p-2 transition-colors relative"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Notifications Trigger */}
          <button 
            onClick={() => setShowNotifications(prev => !prev)}
            className="text-brand-on-surface-variant hover:text-brand-primary hover:bg-brand-surface-container-low rounded-full p-2 transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            <div className="absolute top-1 right-1 w-2.5 h-2.5 bg-brand-primary rounded-full ring-2 ring-white"></div>
          </button>
        </div>
      </header>

      {/* Main Core Window canvas viewport */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-5 pt-5 pb-32">
        {renderActiveView()}
      </main>

      {/* Dynamic Popups for system Notifications */}
      {showNotifications && (
        <div className="fixed inset-x-5 top-20 z-50 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl max-w-md mx-auto p-4 border border-brand-outline-variant/30 animate-scale-up">
          <div className="flex justify-between items-center border-b border-[#f5ece8] pb-2 mb-3">
            <h4 className="text-xs font-extrabold text-brand-primary uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Purr notifications
            </h4>
            <button 
              onClick={() => setShowNotifications(false)}
              className="p-1 hover:bg-brand-surface-container-low rounded-full text-brand-on-surface-variant/70"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          
          <div className="space-y-3.5">
            <div className="flex gap-3 text-xs bg-brand-surface-container-low/60 rounded-xl p-2.5 border border-[#fbf2ee]">
              <div className="w-8 h-8 rounded-full overflow-hidden bg-brand-primary-container shrink-0">
                <img src={chatChannels[0].avatarUrl} alt="notification profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <p className="font-bold text-brand-on-surface">New Message from Milo's Dad</p>
                <p className="text-brand-on-surface-variant mt-0.5 mt-0.5">"He just did the cutest zoomies! 🐾"</p>
              </div>
            </div>

            <div className="flex gap-3 text-xs bg-brand-surface-container-low/60 rounded-xl p-2.5 border border-[#fbf2ee]">
              <div className="w-8 h-8 rounded-full bg-brand-secondary-container flex items-center justify-center shrink-0">
                <Footprints className="w-4.5 h-4.5 text-brand-on-secondary-container fill-current" />
              </div>
              <div>
                <p className="font-bold text-brand-on-surface">New playzone mapped!</p>
                <p className="text-brand-on-surface-variant mt-0.5">Whisker Haven Cafe is trending in Tokyo today. ☕😸</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Sticky Tab Navigationbar */}
      <nav className="fixed bottom-0 left-0 w-full z-40 bg-white/90 backdrop-blur-md border-t border-[#f2e6e1]/80 shadow-[0_-8px_30px_rgba(137,80,50,0.06)] rounded-t-3xl max-w-md mx-auto left-1/2 -translate-x-1/2">
        <div className="flex justify-around items-center px-4 py-3 pb-safe-bottom">
          
          {/* Feed */}
          <button 
            onClick={() => setCurrentTab('feed')}
            className={`flex flex-col items-center justify-center p-2 rounded-2xl transition-all duration-300 outline-none ${
              currentTab === 'feed' 
                ? 'bg-brand-primary-container text-brand-on-primary-container font-black scale-102 px-4 shadow-[0_4px_12px_rgba(255,179,142,0.3)]' 
                : 'text-brand-on-surface-variant hover:text-brand-primary'
            }`}
          >
            <Rss className={`w-5 h-5 ${currentTab === 'feed' ? 'animate-bounce' : ''}`} />
            <span className="text-[10px] font-extrabold uppercase tracking-wide mt-1">Feed</span>
          </button>

          {/* Map */}
          <button 
            onClick={() => setCurrentTab('map')}
            className={`flex flex-col items-center justify-center p-2 rounded-2xl transition-all duration-300 outline-none ${
              currentTab === 'map' 
                ? 'bg-brand-primary-container text-brand-on-primary-container font-black scale-102 px-4 shadow-[0_4px_12px_rgba(255,179,142,0.3)]' 
                : 'text-brand-on-surface-variant hover:text-brand-primary'
            }`}
          >
            <Map className={`w-5 h-5 ${currentTab === 'map' ? 'animate-[pulse_1.5s_infinite]' : ''}`} />
            <span className="text-[10px] font-extrabold uppercase tracking-wide mt-1">Map</span>
          </button>

          {/* Chat */}
          <button 
            onClick={() => setCurrentTab('chat')}
            className={`flex flex-col items-center justify-center p-2 rounded-2xl transition-all duration-300 outline-none relative ${
              currentTab === 'chat' 
                ? 'bg-brand-primary-container text-brand-on-primary-container font-black scale-102 px-4 shadow-[0_4px_12px_rgba(255,179,142,0.3)]' 
                : 'text-brand-on-surface-variant hover:text-brand-primary'
            }`}
          >
            <MessageSquare className="w-5 h-5" />
            <span className="text-[10px] font-extrabold uppercase tracking-wide mt-1">Chat</span>
            {chatChannels.some(ch => ch.unreadCount > 0) && (
              <div className="absolute top-2 right-4 w-2 h-2 bg-brand-primary rounded-full animate-ping"></div>
            )}
          </button>

          {/* Profile */}
          <button 
            onClick={() => setCurrentTab('profile')}
            className={`flex flex-col items-center justify-center p-2 rounded-2xl transition-all duration-300 outline-none ${
              currentTab === 'profile' 
                ? 'bg-brand-primary-container text-brand-on-primary-container font-black scale-102 px-4 shadow-[0_4px_12px_rgba(255,179,142,0.3)]' 
                : 'text-brand-on-surface-variant hover:text-brand-primary'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px] font-extrabold uppercase tracking-wide mt-1">Profile</span>
          </button>

        </div>
      </nav>

    </div>
  );
}

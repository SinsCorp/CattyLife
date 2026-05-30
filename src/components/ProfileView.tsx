/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  MapPin, 
  MessageSquare, 
  Smile, 
  Bed, 
  Heart, 
  UtensilsCrossed, 
  ChevronRight, 
  X, 
  Camera, 
  Plus, 
  HeartHandshake,
  Check
} from 'lucide-react';

interface ProfileViewProps {
  onMessageOwnerTrigger: () => void;
}

export default function ProfileView({ onMessageOwnerTrigger }: ProfileViewProps) {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  
  // Custom interactive bio edit
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [profileBio, setProfileBio] = useState(
    "Whiskers is a professional napper and an amateur acrobat. When he's not busy chasing the elusive red dot, he enjoys sunbathing on the windowsill and critiquing the local bird population. He's looking for friends who understand the importance of 3 AM zoomies."
  );

  // Custom interactive gallery
  const [galleryImages, setGalleryImages] = useState<string[]>([
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDdTKOJ4XGjR6AYlYipJgtobD0X3f3Rbl1reDG2T4SIF5RMMMg3GVOWOPGZbMoUjpNcqfryjsv1SxZ5DdJHGSB2Or1cNg3jKWszs9ydGRgYmhn8SMQTCmGtzY07CTPZK5YpJqp2J_F3pgah43IXgV8wDN7kFCRHPYBE-iYFT1yMFuaBCfc--Kho9_dQpbON9glgJP3K8sN2LhELuMKU_WzJb_TRT6Z_lYoHwVdgfEDp1ShnNnmsKCb0NwNq22ADg60H-c6qNJsZ2A', // fireplace orange
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAP3fxZCGl5qznE5t-xyNrcVi6NMJM3uXhdgPJQpLSHo1pUsRQg7LjmhkqQAf9D0U949aFVO4IAB0HqPkS0Ue8vNjE2-5Z4NekSwYzzskAV9-gZ1fPy8d80wUgTwtYT8-JupjNGsm9m_eOwuyi1xtH8TCwH7oKpMKzaluh76zuCJQKStTT1Cj-wbC7Xw4gbpbMlOKfKjAFZgo5EtYoPQiVKwwuvGJ82SNEsP553ASvHp-tCQpYw_LdzPoT4YDn2_3xFPG2xzN3A2A', // playful ball
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAoLLGbLKm_sGz0YOfIL6Z45Afr--RWF35Rfk_2_pnaECBWiYz0iL_0YkGV-2c2f3a7E2nuF_mecUh24xviVT3hvZa0mJiEUN00yZ5xnfaroALk0DlLL0SHXrs_pm_GvG6rQqD_JE7QIoaOGddNNq6ULMq2PzF5-Bpfe7K-ADxdoIXGOH_5z0Q5mp3y96NaQRTFE35ZnRUkvorGMHnXyGwcJ8gFLTA8hq1s7GH6V3GwHwnVFYEdk6YG-oRBLh1WK-rPM742LOed1w', // cute close up
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC0BOvzn0vXDgQkxnM13g2BGzBvWuAPI115Vllw8ZRjWJBYD6Rrsl8PyaYjZMw6jcj7bZb_qlEqzZEFtgrTUGZy5doM4kwDF-sFHhwKerBQa8P_5rUUspt7dAK-825n59epmChHpKimqkNx02TXA96VT7BSD0cGcpgA3dTI5nYgea4cq10lFB382SCuEnIeTAbBy2ybdB2jCc1wAJqMSI25cipLgP2iSV3TtJ5kIPnNjNopcue35tZKEAtG9Qhvpn8QFOqKIf8pdg'  // ginger basket
  ]);

  const presetGalleryOptions = [
    'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600',
    'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?w=600',
    'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600',
    'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600'
  ];

  const handleAddPresetPhoto = () => {
    // pick one not already in gallery
    const unusedPreset = presetGalleryOptions.find(opt => !galleryImages.includes(opt));
    if (unusedPreset) {
      setGalleryImages(prev => [...prev, unusedPreset]);
    } else {
      // otherwise just append random
      const rIdx = Math.floor(Math.random() * presetGalleryOptions.length);
      setGalleryImages(prev => [...prev, presetGalleryOptions[rIdx]]);
    }
  };

  const [activeTraits, setActiveTraits] = useState({
    Playful: true,
    Lazy: true,
    Cuddly: true,
    Foodie: true
  });

  const toggleTrait = (trait: 'Playful' | 'Lazy' | 'Cuddly' | 'Foodie') => {
    setActiveTraits(prev => ({
      ...prev,
      [trait]: !prev[trait]
    }));
  };

  return (
    <div className="space-y-6">
      {/* Top Hero Photo & Back action card */}
      <section className="relative w-full h-[320px] md:h-[420px] rounded-3xl overflow-hidden shadow-md">
        <img 
          alt="Whiskers profile hero" 
          className="w-full h-full object-cover" 
          referrerPolicy="no-referrer"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_abLmJCixhRZZpaXUiGBCrnGXxUwJ3GV-Bc8SdjLDfmI7tSRFBJhqxyziBflhru6LFfJLP0OifurPBQXI0BDnRI5GgxAeOAbxJ48lN0CBBXOoUGSLCLSwZSN34mgwpQ_pWbenTf8O1s3uts8RZziIVxHpn3Gduwj7InQfZZMtPZ7iL9_yH2AKYzKs9QN5tixn6jKqsD__q-Skn7ssDGKz2KFOpMtblhRiWQKzt47oEiBwj2OAA_ZF4mSXdMAwxHajDo_HjZPbTw" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        
        {/* Identity Category overlays on top */}
        <div className="absolute bottom-6 left-6 text-white md:left-8">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="bg-brand-secondary-container text-brand-on-secondary-container text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
              British Shorthair
            </span>
            <span className="bg-brand-tertiary-container text-brand-on-tertiary-container text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
              3 Years Old
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight drop-shadow-sm">
            Whiskers
          </h1>
          <p className="text-xs font-bold text-brand-primary-container flex items-center gap-1 mt-1.5 opacity-90">
            <MapPin className="w-3.5 h-3.5" /> Brooklyn, NY
          </p>
        </div>
      </section>

      {/* Main interaction panels */}
      <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(137,80,50,0.03)] border border-[#f5ece8] space-y-6">
        
        {/* Message Owner trigger & custom prompt details */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-1 border-b border-[#f5ece8] pb-5">
          <div>
            <span className="text-[10px] font-extrabold text-brand-primary uppercase tracking-wider">
              Encounter Matches
            </span>
            <p className="text-xs text-brand-on-surface-variant font-medium mt-0.5">
              Whiskers and parent are active nearby!
            </p>
          </div>
          <button 
            onClick={onMessageOwnerTrigger}
            className="w-full md:w-auto px-6 py-3 rounded-full bg-brand-primary text-white font-bold text-xs flex items-center justify-center gap-2 hover:opacity-95 active:scale-95 transition-all shadow-md outline-none"
          >
            <MessageSquare className="w-4 h-4" /> Message Owner
          </button>
        </div>

        {/* Traits Bento Grid with dynamic highlight toggle states */}
        <div>
          <h3 className="text-xs font-extrabold text-brand-on-surface-variant uppercase tracking-wider mb-3">
            Interactive Traits
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { key: 'Playful', icon: <Smile className="w-5 h-5" />, label: 'Playful' },
              { key: 'Lazy', icon: <Bed className="w-5 h-5" />, label: 'Lazy napper' },
              { key: 'Cuddly', icon: <Heart className="w-5 h-5" />, label: 'Cuddly head-butts' },
              { key: 'Foodie', icon: <UtensilsCrossed className="w-5 h-5" />, label: 'Treat Foodie' }
            ].map((trait) => {
              const isActive = activeTraits[trait.key as 'Playful' | 'Lazy' | 'Cuddly' | 'Foodie'];
              return (
                <button
                  key={trait.key}
                  onClick={() => toggleTrait(trait.key as any)}
                  className={`p-4 rounded-xl flex flex-col items-center text-center gap-2 border transition-all duration-300 ${
                    isActive 
                      ? 'bg-brand-primary-container/20 border-brand-primary text-brand-primary scale-102 shadow-sm' 
                      : 'bg-brand-surface-container-low border-transparent text-brand-on-surface-variant/60 hover:text-brand-on-surface hover:bg-brand-surface-container'
                  }`}
                >
                  {trait.icon}
                  <span className="text-xs font-bold leading-tight">{trait.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Biography Section */}
        <div className="space-y-3 pb-1">
          <div className="flex justify-between items-center">
            <h2 className="text-sm font-extrabold text-brand-on-surface uppercase tracking-wider">
              About Whiskers
            </h2>
            <button 
              onClick={() => {
                if (isEditingBio) {
                  setIsEditingBio(false);
                } else {
                  setIsEditingBio(true);
                }
              }}
              className="text-xs font-bold text-brand-primary hover:underline outline-none"
            >
              {isEditingBio ? 'Save Changes' : 'Customize Bio'}
            </button>
          </div>
          
          {isEditingBio ? (
            <textarea
              value={profileBio}
              onChange={(e) => setProfileBio(e.target.value)}
              className="w-full bg-brand-surface-container-low p-4 rounded-2xl text-xs border border-brand-outline-variant text-brand-on-surface leading-normal focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary h-28"
            />
          ) : (
            <p className="text-xs font-medium text-brand-on-surface-variant leading-relaxed">
              {profileBio}
            </p>
          )}
        </div>

        {/* Detailed Gallery Grid */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-brand-on-surface uppercase tracking-wider">
              Photo Gallery
            </h2>
            <button 
              onClick={handleAddPresetPhoto}
              className="text-xs font-bold text-brand-primary hover:underline flex items-center gap-0.5"
            >
              <Plus className="w-3.5 h-3.5" /> Post Photo
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {galleryImages.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setLightboxImage(img)}
                className="aspect-square rounded-2xl overflow-hidden relative group border border-brand-outline-variant/10 cursor-zoom-in"
              >
                <img 
                  alt={`whiskers-gallery-${idx}`} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  referrerPolicy="no-referrer"
                  src={img} 
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center">
                  <Camera className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Owner Mini Profile card */}
        <div className="pt-5 border-t border-[#f5ece8] flex items-center gap-4">
          <div className="cat-ears-avatar w-14 h-14 bg-brand-primary-container overflow-hidden shrink-0 shadow-sm">
            <img 
              alt="Sarah Johnson profile" 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHvaND7CHWXNOEiy3RNQYkOiFu3RoAO75UaWpiHmyFKu_M26Mj4o02hn8Qv5bxNkhA6RBQcHIcC3U07PggcnP4aZp_KxvYgpMyQN62T-emXPGqwYKzpZEh0Uq5xu8tqEreyPq86ailucA2xGTZPooXxXeEIHC2-P7TqtzkssdWTy2tSuXtBIfLXofu-fBHWFoStpzY1eqDFMQy7NPlse_uLCwBnSY6Es8XQ28hAd5G-mEhGeSLufNoJormz9j9AGTwigkFpX76Mw" 
            />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-[10px] font-extrabold text-brand-primary uppercase tracking-wider">
              Owner parent
            </span>
            <h3 className="text-sm font-extrabold text-brand-on-surface truncate">
              Sarah Johnson
            </h3>
            <p className="text-[10px] text-brand-on-surface-variant font-semibold">Active 2h ago</p>
          </div>
          <button 
            onClick={onMessageOwnerTrigger}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-brand-surface-container-high hover:bg-brand-primary hover:text-white text-brand-primary transition-all active:scale-95 shadow-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>

      {/* Lightbox zoom photo overlay */}
      {lightboxImage && (
        <div 
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 cursor-zoom-out animate-fade-in"
        >
          <div className="relative max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setLightboxImage(null)}
              className="absolute -top-12 right-0 p-1.5 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img 
              alt="lightbox main" 
              className="max-h-[80vh] max-w-full rounded-2xl object-contain border border-white/15 shadow-2xl mx-auto" 
              src={lightboxImage} 
              referrerPolicy="no-referrer"
            />
            <div className="bg-white rounded-xl p-3 mt-3 shadow-lg border border-[#f5ece8] text-center max-w-xs mx-auto text-[11px] font-bold text-brand-primary flex items-center justify-center gap-1.5">
              <HeartHandshake className="w-4 h-4" />
              <span>Whiskers cozy snap album</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

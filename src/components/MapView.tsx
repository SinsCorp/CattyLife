/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, 
  MapPin, 
  Coffee, 
  ShoppingBag, 
  HeartPulse, 
  Star, 
  X, 
  Phone, 
  Compass, 
  Navigation,
  Check,
  AlertCircle
} from 'lucide-react';
import { CatLocation } from '../types';

interface MapViewProps {
  locations: CatLocation[];
  setLocations: React.Dispatch<React.SetStateAction<CatLocation[]>>;
}

export default function MapView({ locations, setLocations }: MapViewProps) {
  const [selectedLocation, setSelectedLocation] = useState<CatLocation | null>(locations[0] || null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'cafe' | 'clinic' | 'shop'>('all');
  const [showingDirections, setShowingDirections] = useState(false);
  const [showAddSpotDialog, setShowAddSpotDialog] = useState(false);
  const [clickCoordinates, setClickCoordinates] = useState<{ x: number; y: number } | null>(null);

  // New spot form
  const [spotName, setSpotName] = useState('');
  const [spotType, setSpotType] = useState<'cafe' | 'clinic' | 'shop'>('cafe');
  const [spotRating, setSpotRating] = useState(4.8);
  const [spotPhone, setSpotPhone] = useState('+1 (555) 555-4321');

  // Filter locations
  const filteredLocations = activeFilter === 'all' 
    ? locations 
    : locations.filter(loc => loc.type === activeFilter);

  // Handle map click to drop a pin
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Offset calculation
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // Save click coords & trigger modal
    setClickCoordinates({ x, y });
    setShowAddSpotDialog(true);
  };

  const createSpot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clickCoordinates || !spotName.trim()) return;

    const newSpot: CatLocation = {
      id: Date.now().toString(),
      name: spotName,
      rating: spotRating,
      distance: `${(Math.random() * 2).toFixed(1)} km`,
      type: spotType,
      icon: spotType === 'cafe' ? 'coffee' : spotType === 'clinic' ? 'heart_and_safety' : 'storefront',
      isOpen: true,
      left: `${clickCoordinates.x}%`,
      top: `${clickCoordinates.y}%`,
      phone: spotPhone
    };

    setLocations(prev => [...prev, newSpot]);
    setSelectedLocation(newSpot);
    setSpotName('');
    setClickCoordinates(null);
    setShowAddSpotDialog(false);
    setShowingDirections(false);
  };

  const getPinColorClass = (type: 'cafe' | 'clinic' | 'shop', isSelected: boolean) => {
    if (isSelected) return 'bg-brand-primary scale-110 ring-4 ring-brand-primary-container z-30';
    switch (type) {
      case 'cafe': return 'bg-brand-primary text-white hover:bg-brand-primary/95 z-10';
      case 'clinic': return 'bg-brand-secondary text-white hover:bg-brand-secondary/95 z-10';
      case 'shop': return 'bg-brand-tertiary text-white hover:bg-brand-tertiary/95 z-10';
    }
  };

  const getPinIcon = (type: 'cafe' | 'clinic' | 'shop') => {
    switch (type) {
      case 'cafe': return <Coffee className="w-5 h-5" />;
      case 'clinic': return <HeartPulse className="w-5 h-5" />;
      case 'shop': return <ShoppingBag className="w-5 h-5" />;
    }
  };

  return (
    <div className="relative rounded-3xl overflow-hidden shadow-lg border border-[#f5ece8] bg-brand-surface-container-highest flex-1 h-[calc(100vh-180px)] min-h-[500px]">
      
      {/* Top Filter Chips */}
      <div className="absolute top-4 left-0 w-full flex gap-2 px-5 overflow-x-auto no-scrollbar z-20">
        <button 
          onClick={() => setActiveFilter('all')}
          className={`px-4 py-2 rounded-full text-xs font-bold shadow-sm whitespace-nowrap transition-all ${
            activeFilter === 'all' 
              ? 'bg-brand-primary text-white scale-105' 
              : 'bg-white text-brand-on-surface-variant hover:bg-brand-surface-container border border-brand-outline-variant/20'
          }`}
        >
          All Places
        </button>
        <button 
          onClick={() => setActiveFilter('cafe')}
          className={`px-4 py-2 rounded-full text-xs font-bold shadow-sm flex items-center gap-1.5 whitespace-nowrap transition-all ${
            activeFilter === 'cafe' 
              ? 'bg-brand-primary text-white scale-105' 
              : 'bg-white text-brand-on-surface-variant hover:bg-brand-surface-container border border-brand-outline-variant/20'
          }`}
        >
          <Coffee className="w-3.5 h-3.5" /> Cafes
        </button>
        <button 
          onClick={() => setActiveFilter('clinic')}
          className={`px-4 py-2 rounded-full text-xs font-bold shadow-sm flex items-center gap-1.5 whitespace-nowrap transition-all ${
            activeFilter === 'clinic' 
              ? 'bg-brand-secondary text-white scale-105' 
              : 'bg-white text-brand-on-surface-variant hover:bg-brand-surface-container border border-brand-outline-variant/20'
          }`}
        >
          <HeartPulse className="w-3.5 h-3.5" /> Clinics
        </button>
        <button 
          onClick={() => setActiveFilter('shop')}
          className={`px-4 py-2 rounded-full text-xs font-bold shadow-sm flex items-center gap-1.5 whitespace-nowrap transition-all ${
            activeFilter === 'shop' 
              ? 'bg-brand-tertiary text-white scale-105' 
              : 'bg-white text-brand-on-surface-variant hover:bg-brand-surface-container border border-brand-outline-variant/20'
          }`}
        >
          <ShoppingBag className="w-3.5 h-3.5" /> Shops
        </button>
      </div>

      {/* Mini interactive prompt banner */}
      <div className="absolute top-16 left-5 right-5 z-20 pointer-events-none">
        <div className="mx-auto max-w-xs bg-brand-surface-container-lowest/90 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-[0_4px_20px_rgba(137,80,50,0.06)] border border-[#fbf2ee] text-[11px] font-bold text-brand-primary text-center flex items-center justify-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-brand-primary shrink-0 animate-bounce" />
          <span>Tap anywhere on the map to add a cozy Cat spot!</span>
        </div>
      </div>

      {/* Main Interactive Map Canvas */}
      <div 
        onClick={handleMapClick}
        className="absolute inset-0 z-0 cursor-crosshair overflow-hidden"
      >
        <img 
          alt="Artistic map background" 
          className="w-full h-full object-cover select-none filter brightness-[1.01] contrast-[0.97]" 
          referrerPolicy="no-referrer"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAa6s0VKQtw378YViyGndjSB_GDQx0thW0E3PGO_eGrnfgmB71Qj8v7dFtpyTUgK32zb4m9W7kJnhffbwhfMKjvhqUMLB-XlDhU20Z4-Affs4A4v4ZieZXUHCYETJDh3jfJ6rzUkOyg50p1WrBJcM3bfSwgrfdEgB1LGO0CCjq9VWk-4iHLJdgO2wL0zvcS1fNvGdX7Kgng3bQfgeHx8Flmf0bg2lKx-eo0FVSxpKeE69lNmgdn-UrFWLMdORmyni894o5PZevhxA" 
        />

        {/* Dynamic Directions / Paws trail line overlay */}
        {showingDirections && selectedLocation && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
            <defs>
              <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#895032" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#ffb38e" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <path 
              d={`M 50 85 C 35 70, ${parseFloat(selectedLocation.left) - 10} ${parseFloat(selectedLocation.top) + 10}, ${selectedLocation.left} ${selectedLocation.top}`}
              fill="none"
              stroke="url(#gradient-line)"
              strokeWidth="4"
              strokeDasharray="8,6"
              className="animate-[dash_20s_linear_infinite]"
              style={{
                strokeLinecap: 'round'
              }}
            />
            {/* little markers */}
            <circle cx="50" cy="85" r="6" className="fill-brand-primary stroke-white stroke-2 shadow" />
          </svg>
        )}

        {/* Render Map pins */}
        {filteredLocations.map(loc => {
          const isSelected = selectedLocation?.id === loc.id;
          return (
            <button
              key={loc.id}
              onClick={(e) => {
                e.stopPropagation(); // Prevent map click callback
                setSelectedLocation(loc);
                setShowingDirections(false);
              }}
              style={{ 
                left: loc.left, 
                top: loc.top 
              }}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 p-2.5 rounded-full shadow-lg transition-all duration-300 ${getPinColorClass(loc.type, isSelected)}`}
            >
              <div className="relative">
                {getPinIcon(loc.type)}
                {/* little pin base triangle */}
                <div className={`absolute -bottom-3 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 ${
                  isSelected ? 'bg-brand-primary' : loc.type === 'cafe' ? 'bg-brand-primary' : loc.type === 'clinic' ? 'bg-brand-secondary' : 'bg-brand-tertiary'
                }`} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Spot Details sliding card overlay */}
      {selectedLocation && (
        <div className="absolute bottom-4 left-4 right-4 z-20 transition-all duration-500 transform translate-y-0">
          <div className="bg-white rounded-2xl p-4 shadow-[0_12px_40px_rgba(137,80,50,0.18)] border border-brand-outline-variant/10 flex items-center gap-4 animate-scale-up">
            {/* Visual Icon Box */}
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm ${
              selectedLocation.type === 'cafe' 
                ? 'bg-brand-primary-container text-brand-on-primary-container' 
                : selectedLocation.type === 'clinic' 
                ? 'bg-brand-secondary-container text-brand-on-secondary-container' 
                : 'bg-brand-tertiary-container text-brand-on-tertiary-container'
            }`}>
              {getPinIcon(selectedLocation.type)}
            </div>

            {/* Core Text details */}
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start gap-1">
                <h3 className="text-sm font-bold text-brand-on-surface truncate pr-2">
                  {selectedLocation.name}
                </h3>
                <div className="flex items-center gap-0.5 text-brand-primary shrink-0">
                  <Star className="w-3.5 h-3.5 fill-current text-brand-primary" />
                  <span className="text-[11px] font-bold">{selectedLocation.rating}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className="text-xs font-semibold text-brand-on-surface-variant flex items-center gap-0.5">
                  <Compass className="w-3 h-3 text-brand-outline" />
                  {selectedLocation.distance} away
                </span>
                <span className="w-1 h-1 rounded-full bg-brand-outline-variant/60"></span>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                  selectedLocation.isOpen ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                }`}>
                  {selectedLocation.isOpen ? 'Open Now' : 'Closed'}
                </span>
              </div>

              {/* Multi action triggers */}
              <div className="flex gap-2.5 mt-2.5">
                <button 
                  onClick={() => setShowingDirections(prev => !prev)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold flex-1 flex items-center justify-center gap-1 shadow-sm transition-all duration-300 outline-none ${
                    showingDirections 
                      ? 'bg-emerald-600 text-white' 
                      : 'bg-brand-primary text-white hover:opacity-95'
                  }`}
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>{showingDirections ? 'Path Active!' : 'Directions'}</span>
                </button>
                <a 
                  href={`tel:${selectedLocation.phone}`}
                  className="bg-brand-secondary-container text-brand-on-secondary-container px-4 py-1.5 rounded-full text-xs font-bold hover:opacity-95 active:scale-95 transition-all text-center flex items-center gap-1 justify-center shadow-sm"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call</span>
                </a>
              </div>
            </div>

            {/* Close card button */}
            <button 
              onClick={() => {
                setSelectedLocation(null);
                setShowingDirections(false);
              }}
              className="self-start text-brand-on-surface-variant hover:bg-brand-surface-container rounded-full p-1 transition-colors"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      )}

      {/* Add Spot Dialogue Modal */}
      {showAddSpotDialog && clickCoordinates && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-sm p-6 relative shadow-2xl animate-scale-up border border-[#f5ece8]">
            <button 
              onClick={() => {
                setShowAddSpotDialog(false);
                setClickCoordinates(null);
              }}
              className="absolute top-4 right-4 p-1.5 bg-brand-surface-container-low hover:bg-brand-surface-container rounded-full text-brand-on-surface-variant transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="text-lg font-bold text-brand-primary flex items-center gap-2 mb-1">
              <Plus className="w-5 h-5" /> Create Cat Spot
            </h3>
            <p className="text-xs text-brand-on-surface-variant font-medium mb-4">
              Drop a pin on your coordinates: {clickCoordinates.x.toFixed(0)}%, {clickCoordinates.y.toFixed(0)}%
            </p>
            
            <form onSubmit={createSpot} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-brand-on-surface-variant mb-1 uppercase">
                  Spot Name
                </label>
                <input 
                  type="text" 
                  value={spotName}
                  onChange={(e) => setSpotName(e.target.value)}
                  className="w-full bg-brand-surface-container-low px-4 py-2.5 rounded-full border border-brand-outline-variant/30 text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary"
                  placeholder="e.g. Purrfect Afternoon Tea"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-on-surface-variant mb-1 uppercase">
                  Spot Type
                </label>
                <select 
                  value={spotType}
                  onChange={(e) => setSpotType(e.target.value as any)}
                  className="w-full bg-brand-surface-container-low px-4 py-2.5 rounded-full border border-brand-outline-variant/30 text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary appearance-none cursor-pointer"
                >
                  <option value="cafe">🐱 Cat-friendly Cafe</option>
                  <option value="clinic">🏥 Health & Veterinary Clinic</option>
                  <option value="shop">🛍️ Meow Supply Shop</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-on-surface-variant mb-1 uppercase">
                  Community Rating (1.0 to 5.0)
                </label>
                <input 
                  type="number" 
                  step="0.1" 
                  min="1.0" 
                  max="5.0"
                  value={spotRating}
                  onChange={(e) => setSpotRating(parseFloat(e.target.value))}
                  className="w-full bg-brand-surface-container-low px-4 py-2.5 rounded-full border border-brand-outline-variant/30 text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-on-surface-variant mb-1 uppercase">
                  Phone Number
                </label>
                <input 
                  type="text" 
                  value={spotPhone}
                  onChange={(e) => setSpotPhone(e.target.value)}
                  className="w-full bg-brand-surface-container-low px-4 py-2.5 rounded-full border border-brand-outline-variant/30 text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary"
                  placeholder="+1 (555) 555-4321"
                  required
                />
              </div>

              <div className="pt-2">
                <button 
                  type="submit"
                  className="w-full bg-brand-primary text-white py-3 rounded-full hover:opacity-95 font-bold text-xs shadow-md active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4" /> Add spot to community Map
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

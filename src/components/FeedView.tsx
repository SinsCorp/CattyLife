/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Heart, 
  MessageSquare, 
  Share2, 
  MoreVertical, 
  Footprints, 
  Plus, 
  X, 
  Send,
  Sparkles,
  Camera,
  Image,
  Flame,
  User,
  HeartHandshake
} from 'lucide-react';
import { Post, Story, Comment } from '../types';

interface FeedViewProps {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  stories: Story[];
  setStories: React.Dispatch<React.SetStateAction<Story[]>>;
}

export default function FeedView({ posts, setPosts, stories, setStories }: FeedViewProps) {
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showStoryAdder, setShowStoryAdder] = useState(false);
  
  // Create Post fields
  const [newPostCaption, setNewPostCaption] = useState('');
  const [newPostImage, setNewPostImage] = useState('https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600');
  const [newPostCat, setNewPostCat] = useState('My Cat');
  const [newStoryName, setNewStoryName] = useState('');
  const [newStoryImage, setNewStoryImage] = useState('https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=400');

  // Comment state
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [newCommentText, setNewCommentText] = useState('');

  // Sample templates for images
  const sampleCatImages = [
    { url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600', label: 'Playful Orange' },
    { url: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=600', label: 'Trendy Cool Cat' },
    { url: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600', label: 'Curious Ginger' },
    { url: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600', label: 'Happy Puppy (Guest)' },
    { url: 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=600', label: 'Elegant Abyssinian' },
    { url: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?w=600', label: 'Lazy Slumber' }
  ];

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const liked = !post.likedByMe;
        return {
          ...post,
          likedByMe: liked,
          likes: liked ? post.likes + 1 : post.likes - 1
        };
      }
      return post;
    }));
  };

  const submitPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostCaption.trim()) return;

    const newPost: Post = {
      id: Date.now().toString(),
      authorName: newPostCat,
      authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBg96jWyNXegECKjcQf5P2hz_BJXlP85pTgKmCTOLs0-7RO0oX6ayFCWfBOtswVVFImZovGWhDXOx9gSYYIuXHZPH0nb5vzWqh44k5ypLu4P1qwxabl1R_uCQVlwvYvvs9n4ej-1g6Ns-9HP9LjuYpenbcXVwLCyJ2bkCKwtUef1cB6FwPyu9Abxc71rw0FYOa5Y3XFoRQ5j3ByEnOxf2QWA052qp61pKCB4klhwixzxdbpD9Y9yr7886_YSXPoecFSiaFLKCuINg',
      timeAgo: 'Just now',
      imageUrl: newPostImage,
      caption: newPostCaption,
      likes: 1,
      commentsCount: 0,
      likedByMe: true,
      comments: []
    };

    setPosts(prev => [newPost, ...prev]);
    setNewPostCaption('');
    setShowCreatePost(false);
  };

  const handleCreateStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStoryName.trim()) return;

    const newStory: Story = {
      id: Date.now().toString(),
      name: newStoryName,
      imageUrl: newStoryImage,
      active: true
    };

    setStories(prev => {
      // Keep "Your Story" first if it exists
      const yourStory = prev.find(s => s.name === 'Your Story');
      const otherStories = prev.filter(s => s.name !== 'Your Story');
      return yourStory 
        ? [yourStory, newStory, ...otherStories]
        : [newStory, ...prev];
    });
    setNewStoryName('');
    setShowStoryAdder(false);
  };

  const handleAddComment = (postId: string) => {
    if (!newCommentText.trim()) return;

    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const comments = post.comments || [];
        const newComment: Comment = {
          id: Date.now().toString(),
          author: 'Me',
          text: newCommentText,
          time: 'Just now'
        };
        return {
          ...post,
          commentsCount: post.commentsCount + 1,
          comments: [...comments, newComment]
        };
      }
      return post;
    }));

    setNewCommentText('');
  };

  return (
    <div className="space-y-6">
      {/* Dynamic Stories Reels */}
      <section className="bg-white rounded-2xl p-4 shadow-sm border border-[#f5ece8] overflow-hidden">
        <h2 className="text-xs font-bold text-brand-on-surface-variant uppercase tracking-wider mb-3">
          Purr-fect Moments
        </h2>
        <div className="flex gap-4 overflow-x-auto no-scrollbar py-1">
          {/* Add story bubble */}
          <div className="flex-shrink-0 flex flex-col items-center gap-1 group">
            <button 
              onClick={() => setShowStoryAdder(true)}
              className="w-16 h-16 rounded-full border-2 border-dashed border-brand-primary flex items-center justify-center bg-brand-surface-container-low transition-transform group-hover:scale-105"
            >
              <Plus className="w-6 h-6 text-brand-primary" />
            </button>
            <span className="text-xs font-medium text-brand-on-surface-variant">Add Story</span>
          </div>

          {stories.map(story => (
            <button 
              key={story.id} 
              onClick={() => setActiveStory(story)}
              className="flex-shrink-0 flex flex-col items-center gap-1 group focus:outline-none"
            >
              <div className="w-16 h-16 rounded-full border-2 border-brand-primary p-0.5 transition-transform group-hover:scale-105 bg-white">
                <div className="cat-avatar-container text-brand-primary w-full h-full relative overflow-hidden rounded-full">
                  <img 
                    alt={story.name} 
                    className="w-full h-full object-cover rounded-full" 
                    referrerPolicy="no-referrer"
                    src={story.imageUrl} 
                  />
                </div>
              </div>
              <span className="text-xs font-semibold text-brand-on-surface-variant max-w-[70px] truncate">
                {story.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Social Posts Feed */}
      <div className="space-y-6">
        {posts.map(post => {
          const isCommentsOpen = activeCommentPostId === post.id;
          return (
            <article 
              key={post.id} 
              id={`post-${post.id}`}
              className="bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(137,80,50,0.04)] border border-[#f5ece8] transition-all hover:shadow-[0_12px_40px_rgb(137,80,50,0.08)]"
            >
              {/* Header */}
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-brand-surface-container border border-brand-outline-variant/30 flex-shrink-0">
                    <img 
                      alt={post.authorName} 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                      src={post.authorAvatar} 
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-brand-on-surface flex items-center gap-1.5">
                      {post.authorName}
                      <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
                    </h3>
                    <p className="text-xs text-brand-on-surface-variant font-medium">{post.timeAgo}</p>
                  </div>
                </div>
                <button className="text-brand-on-surface-variant hover:bg-brand-surface-container rounded-full p-2 transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              {/* Image with zoom hover */}
              <div className="px-4 pb-2 relative group overflow-hidden">
                <img 
                  alt={post.authorName} 
                  className="w-full h-[320px] md:h-[400px] object-cover rounded-2xl shadow-sm transition-transform duration-500 group-hover:scale-[1.01]" 
                  referrerPolicy="no-referrer"
                  src={post.imageUrl} 
                />
              </div>

              {/* Caption & Interactivity */}
              <div className="p-4 pt-2">
                <p className="text-sm font-medium text-brand-on-surface mb-3 leading-relaxed">
                  {post.caption}
                </p>

                <div className="flex items-center justify-between border-t border-brand-surface-container pt-3">
                  <div className="flex items-center gap-5">
                    {/* Footprint-themed Paw button */}
                    <button 
                      onClick={() => handleLike(post.id)}
                      className={`group flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full transition-all duration-200 ${
                        post.likedByMe 
                          ? 'bg-brand-primary-container text-brand-on-primary-container shadow-sm scale-105' 
                          : 'text-brand-on-surface-variant hover:text-brand-primary bg-brand-surface-container-low'
                      }`}
                    >
                      <Footprints className={`w-4 h-4 transition-transform duration-300 ${
                        post.likedByMe ? 'rotate-[25deg] fill-current' : 'group-hover:scale-110'
                      }`} />
                      <span>{post.likes} Paws</span>
                    </button>

                    <button 
                      onClick={() => setActiveCommentPostId(isCommentsOpen ? null : post.id)}
                      className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full transition-colors ${
                        isCommentsOpen 
                          ? 'bg-brand-secondary-container text-brand-on-secondary-container' 
                          : 'text-brand-on-surface-variant hover:text-brand-secondary bg-brand-surface-container-low'
                      }`}
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>{post.commentsCount} Comments</span>
                    </button>
                  </div>

                  <button className="text-brand-on-surface-variant hover:text-brand-primary p-1.5 rounded-full hover:bg-brand-surface-container transition-colors">
                    <Share2 className="w-4.5 h-4.5" />
                  </button>
                </div>

                {/* Animated Comments Panel */}
                {isCommentsOpen && (
                  <div className="mt-4 pt-4 border-t border-brand-surface-container space-y-3 bg-brand-surface-container-low rounded-2xl p-3 animate-fade-in">
                    <h4 className="text-xs font-bold text-brand-on-surface-variant flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5" /> Discussion
                    </h4>
                    
                    {/* Existing Comments */}
                    <div className="space-y-2.5 max-h-[160px] overflow-y-auto no-scrollbar">
                      {post.comments && post.comments.length > 0 ? (
                        post.comments.map(c => (
                          <div key={c.id} className="text-xs bg-white rounded-xl p-2.5 border border-[#f5ece8] shadow-[0_2px_4px_rgba(0,0,0,0.01)]">
                            <div className="flex justify-between items-center mb-1">
                              <span className="font-bold text-brand-primary">{c.author}</span>
                              <span className="text-[10px] text-brand-on-surface-variant font-semibold">{c.time}</span>
                            </div>
                            <p className="text-brand-on-surface font-medium">{c.text}</p>
                          </div>
                        ))
                      ) : (
                        <p className="text-xs text-brand-on-surface-variant italic py-2 text-center">
                          No comment crumbs yet. Be the first to leave a paw-pint!
                        </p>
                      )}
                    </div>

                    {/* New Comment Input */}
                    <div className="flex items-center gap-2 mt-2">
                      <input 
                        type="text" 
                        value={newCommentText}
                        onChange={(e) => setNewCommentText(e.target.value)}
                        placeholder="Say something nice..." 
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleAddComment(post.id);
                        }}
                        className="flex-1 bg-white text-xs px-3.5 py-2 rounded-full border border-brand-outline-variant/30 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary placeholder:text-brand-on-surface-variant/40"
                      />
                      <button 
                        onClick={() => handleAddComment(post.id)}
                        className="p-2 bg-brand-primary text-white rounded-full hover:opacity-90 active:scale-95 transition-all text-xs"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Floating post creation bar */}
      <div className="fixed bottom-24 right-6 flex flex-col gap-2 z-40">
        <button 
          onClick={() => setShowCreatePost(true)}
          className="w-14 h-14 bg-brand-primary text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all outline-none"
        >
          <Camera className="w-6 h-6" />
        </button>
      </div>

      {/* Fullscreen Story Viewer Modal */}
      {activeStory && (
        <div className="fixed inset-0 bg-black/95 z-50 flex flex-col justify-between p-4 md:p-6 select-none animate-fade-in">
          {/* Top Info */}
          <div className="flex items-center justify-between text-white mt-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-brand-primary p-0.5 relative">
                <img 
                  alt={activeStory.name} 
                  className="w-full h-full object-cover rounded-full" 
                  referrerPolicy="no-referrer"
                  src={activeStory.imageUrl} 
                />
              </div>
              <div>
                <h4 className="font-bold text-sm tracking-wide">{activeStory.name}</h4>
                <p className="text-[10px] text-brand-primary-container font-semibold">Active Story</p>
              </div>
            </div>
            <button 
              onClick={() => setActiveStory(null)}
              className="p-1.5 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Centered Image */}
          <div className="flex-1 flex items-center justify-center py-4">
            <img 
              alt="Story main" 
              className="max-h-[70vh] max-w-full rounded-2xl object-contain border border-white/10" 
              src={activeStory.imageUrl} 
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Interactive footer */}
          <div className="flex flex-col items-center gap-4 text-white pb-6">
            <div className="bg-brand-primary text-white py-1.5 px-4 rounded-full text-xs font-bold flex items-center gap-1.5">
              <Flame className="w-4 h-4 inline" /> Love from {activeStory.name}
            </div>
            <button 
              onClick={() => setActiveStory(null)}
              className="text-xs text-white/60 hover:text-white transition-colors"
            >
              Swipe down to close
            </button>
          </div>
        </div>
      )}

      {/* Create Post Dialogue Modal */}
      {showCreatePost && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 relative shadow-2xl animate-scale-up border border-[#f5ece8]">
            <button 
              onClick={() => setShowCreatePost(false)}
              className="absolute top-4 right-4 p-1.5 bg-brand-surface-container-low hover:bg-brand-surface-container rounded-full text-brand-on-surface-variant transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="text-lg font-bold text-brand-primary flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5" /> Share Cat Moment
            </h3>
            
            <form onSubmit={submitPost} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-brand-on-surface-variant mb-1 uppercase">
                  Cat / Author Name
                </label>
                <input 
                  type="text" 
                  value={newPostCat}
                  onChange={(e) => setNewPostCat(e.target.value)}
                  className="w-full bg-brand-surface-container-low px-4 py-2.5 rounded-full border border-brand-outline-variant/30 text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary"
                  placeholder="e.g. Whiskers Jr"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-on-surface-variant mb-1 uppercase">
                  What's happening? (Caption)
                </label>
                <textarea 
                  value={newPostCaption}
                  onChange={(e) => setNewPostCaption(e.target.value)}
                  className="w-full bg-brand-surface-container-low px-4 py-2.5 rounded-2xl border border-brand-outline-variant/30 text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary h-24 resize-none"
                  placeholder="Playing under sunbeams..."
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-on-surface-variant mb-1 uppercase">
                  Select a Photo
                </label>
                <div className="grid grid-cols-3 gap-2 py-1 max-h-[120px] overflow-y-auto no-scrollbar">
                  {sampleCatImages.map((tmpl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setNewPostImage(tmpl.url)}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                        newPostImage === tmpl.url ? 'border-brand-primary scale-95 shadow-sm' : 'border-transparent opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img src={tmpl.url} alt={tmpl.label} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button 
                  type="submit"
                  className="w-full bg-brand-primary text-white py-3 rounded-full hover:opacity-95 font-bold text-xs shadow-md active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Camera className="w-4 h-4" /> Publish Paw-st
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Story Adder Dialogue Modal */}
      {showStoryAdder && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-sm p-6 relative shadow-2xl animate-scale-up border border-[#f5ece8]">
            <button 
              onClick={() => setShowStoryAdder(false)}
              className="absolute top-4 right-4 p-1.5 bg-brand-surface-container-low hover:bg-brand-surface-container rounded-full text-brand-on-surface-variant transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="text-lg font-bold text-brand-secondary flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5" /> Create Story
            </h3>
            
            <form onSubmit={handleCreateStory} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-brand-on-surface-variant mb-1 uppercase">
                  Who's story is this?
                </label>
                <input 
                  type="text" 
                  value={newStoryName}
                  onChange={(e) => setNewStoryName(e.target.value)}
                  className="w-full bg-brand-surface-container-low px-4 py-2.5 rounded-full border border-brand-outline-variant/30 text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary"
                  placeholder="e.g. Whiskers"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-on-surface-variant mb-1 uppercase">
                  Select Story Photo
                </label>
                <div className="grid grid-cols-3 gap-2 py-1">
                  {sampleCatImages.map((tmpl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setNewStoryImage(tmpl.url)}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                        newStoryImage === tmpl.url ? 'border-brand-secondary scale-95 shadow-sm' : 'border-transparent opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img src={tmpl.url} alt={tmpl.label} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button 
                  type="submit"
                  className="w-full bg-brand-secondary text-white py-3 rounded-full hover:opacity-95 font-bold text-xs shadow-md active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" /> Publish story
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

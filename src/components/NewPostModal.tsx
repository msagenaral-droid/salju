import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Calendar,
  Film,
  Layers,
  Image as ImageIcon,
  Tag,
  Loader2,
  Clock,
  Send,
} from 'lucide-react';
import { InstagramAccount, InstagramPost } from '../types';

interface NewPostModalProps {
  account: InstagramAccount;
  onClose: () => void;
  onPostCreated: (post: InstagramPost) => void;
}

export const NewPostModal: React.FC<NewPostModalProps> = ({
  account,
  onClose,
  onPostCreated,
}) => {
  const [type, setType] = useState<'image' | 'carousel' | 'reel'>('carousel');
  const [mediaUrl, setMediaUrl] = useState(
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&fit=crop&q=80'
  );
  const [caption, setCaption] = useState('');
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [status, setStatus] = useState<'published' | 'scheduled'>('published');
  const [scheduledDate, setScheduledDate] = useState('2026-07-30T14:00');

  // AI Prompt Helper states
  const [aiTopic, setAiTopic] = useState('');
  const [aiTone, setAiTone] = useState('aesthetic & inspiring');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const sampleImages = [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&auto=format&fit=crop&q=80',
  ];

  const handleGenerateAiCaption = async () => {
    setIsAiLoading(true);
    try {
      const res = await fetch('/api/ai/generate-caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: aiTopic || 'Minimalist interior aesthetic',
          tone: aiTone,
          niche: account.category,
          includeEmoji: true,
          includeHashtags: true,
          callToAction: 'Save this post for your next project inspiration!',
        }),
      });
      const data = await res.json();
      if (data.caption) {
        setCaption(data.caption);
        if (data.hashtags) setHashtags(data.hashtags);
      }
    } catch (err) {
      console.error('Caption generation error:', err);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accountHandle: account.handle,
          type,
          mediaUrl,
          caption,
          hashtags,
          status,
          postedAt: status === 'scheduled' ? new Date(scheduledDate).toISOString() : new Date().toISOString(),
        }),
      });
      const newPost = await res.json();
      onPostCreated(newPost);
      onClose();
    } catch (err) {
      console.error('Create post failed:', err);
    }
  };

  return (
    <div
      id="new-post-modal"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 my-8">
        {/* Header */}
        <div className="p-5 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white shadow-xs">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Create or Schedule Post</h3>
              <p className="text-xs text-slate-500">Publish to @{account.handle}</p>
            </div>
          </div>
          <button
            id="close-new-post-modal"
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Format Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
              Select Post Format
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'carousel', label: 'Carousel (Multi-slide)', icon: Layers },
                { id: 'reel', label: 'Reel (Video)', icon: Film },
                { id: 'image', label: 'Single Photo', icon: ImageIcon },
              ].map((fmt) => {
                const Icon = fmt.icon;
                const isSelected = type === fmt.id;
                return (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => setType(fmt.id as any)}
                    className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-2.5 ${
                      isSelected
                        ? 'border-rose-500 bg-rose-50/50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 font-bold shadow-xs'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="text-xs">{fmt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Media URL / Quick Select */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
              Media Asset URL
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="flex-1 px-4 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-hidden"
              />
            </div>

            {/* Quick Unsplash thumbnails */}
            <div className="flex gap-2 mt-2">
              {sampleImages.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setMediaUrl(img)}
                  className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                    mediaUrl === img ? 'border-rose-500 scale-105' : 'border-transparent opacity-70'
                  }`}
                >
                  <img src={img} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Gemini AI Caption Writer Section */}
          <div className="p-4 rounded-2xl bg-purple-50/60 dark:bg-purple-950/30 border border-purple-100 dark:border-purple-900/50 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-900 dark:text-purple-200 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                Gemini AI Caption & Hashtag Assistant
              </span>
              <button
                type="button"
                onClick={handleGenerateAiCaption}
                disabled={isAiLoading}
                className="px-3 py-1 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all flex items-center gap-1 shadow-xs"
              >
                {isAiLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                Generate Caption
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={aiTopic}
                onChange={(e) => setAiTopic(e.target.value)}
                placeholder="Topic / Image description..."
                className="px-3 py-1.5 rounded-lg text-xs bg-white dark:bg-slate-800 border border-purple-200 dark:border-purple-900 text-slate-900 dark:text-white focus:outline-hidden"
              />
              <select
                value={aiTone}
                onChange={(e) => setAiTone(e.target.value)}
                className="px-3 py-1.5 rounded-lg text-xs bg-white dark:bg-slate-800 border border-purple-200 dark:border-purple-900 text-slate-900 dark:text-white focus:outline-hidden"
              >
                <option value="aesthetic & inspiring">Aesthetic & Inspiring</option>
                <option value="professional & educational">Professional & Educational</option>
                <option value="witty & viral">Witty & Viral</option>
                <option value="salesy & call-to-action">Sales & Promotion</option>
              </select>
            </div>
          </div>

          {/* Caption Text Area */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Caption Editor
            </label>
            <textarea
              rows={4}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write your caption here..."
              className="w-full p-3 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-hidden leading-relaxed"
            />
          </div>

          {/* Hashtags display */}
          {hashtags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {hashtags.map((tag, i) => (
                <span key={i} className="text-xs text-rose-500 font-medium">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Publishing Mode: Publish Now vs Schedule */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStatus('published')}
              className={`p-3 rounded-xl border text-center transition-all ${
                status === 'published'
                  ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-bold'
                  : 'border-slate-200 dark:border-slate-800 text-slate-600'
              }`}
            >
              Publish Now
            </button>
            <button
              type="button"
              onClick={() => setStatus('scheduled')}
              className={`p-3 rounded-xl border text-center transition-all ${
                status === 'scheduled'
                  ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-bold'
                  : 'border-slate-200 dark:border-slate-800 text-slate-600'
              }`}
            >
              Schedule Date & Time
            </button>
          </div>

          {status === 'scheduled' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Select Date & Time
              </label>
              <input
                type="datetime-local"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                className="w-full p-2.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-hidden"
              />
            </div>
          )}

          {/* Actions */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white font-bold text-xs shadow-md hover:opacity-95 transition-opacity"
            >
              {status === 'scheduled' ? 'Confirm Schedule' : 'Publish to Instagram'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

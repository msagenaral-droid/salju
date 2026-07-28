import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  Grid3X3,
  Smartphone,
  Plus,
  Clock,
  CheckCircle2,
  Move,
  Film,
  Layers,
  Sparkles,
} from 'lucide-react';
import { InstagramPost, InstagramAccount } from '../types';

interface FeedPlannerProps {
  posts: InstagramPost[];
  account: InstagramAccount;
  onOpenNewPost: () => void;
}

export const FeedPlanner: React.FC<FeedPlannerProps> = ({ posts, account, onOpenNewPost }) => {
  const [plannerView, setPlannerView] = useState<'grid' | 'calendar'>('grid');

  // Filter published + scheduled posts
  const gridPosts = posts.filter((p) => p.status === 'published' || p.status === 'scheduled').slice(0, 9);
  const scheduledPosts = posts.filter((p) => p.status === 'scheduled');

  return (
    <div id="feed-planner-container" className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-yellow-500 via-pink-600 to-purple-700 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-white/20 text-white border border-white/30 backdrop-blur-xs">
              <Sparkles className="w-4 h-4" />
            </span>
            <h3 className="text-base font-bold tracking-tight">Visual Grid Planner & Content Calendar</h3>
          </div>
          <p className="text-xs text-pink-100 max-w-xl">
            Preview how new photos, carousels, and reels align on your mobile feed grid before publishing.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-slate-800/80 p-1 rounded-xl border border-slate-700">
            <button
              id="planner-view-grid"
              onClick={() => setPlannerView('grid')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                plannerView === 'grid' ? 'bg-rose-500 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              Feed Simulator
            </button>
            <button
              id="planner-view-calendar"
              onClick={() => setPlannerView('calendar')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                plannerView === 'calendar' ? 'bg-rose-500 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              <CalendarIcon className="w-3.5 h-3.5" />
              Calendar
            </button>
          </div>

          <button
            id="schedule-post-main-btn"
            onClick={onOpenNewPost}
            className="px-4 py-2 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4 text-rose-500" />
            Schedule Post
          </button>
        </div>
      </div>

      {plannerView === 'grid' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Mobile Phone Mockup Feed Simulator */}
          <div className="lg:col-span-2 flex justify-center">
            <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-[40px] border-8 border-slate-900 dark:border-slate-800 shadow-2xl p-4 overflow-hidden space-y-4">
              {/* Phone Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <img src={account.avatar} alt={account.name} className="w-9 h-9 rounded-full object-cover" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1">
                      @{account.handle}
                      {account.verified && <CheckCircle2 className="w-3 h-3 text-blue-500 fill-blue-500 text-white" />}
                    </h4>
                    <p className="text-[10px] text-slate-400">{account.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {(account.followersCount / 1000).toFixed(1)}k
                  </span>
                  <p className="text-[10px] text-slate-400">followers</p>
                </div>
              </div>

              {/* Bio snippet */}
              <p className="text-[11px] text-slate-700 dark:text-slate-300 line-clamp-2">{account.bio}</p>

              {/* 3x3 Grid Simulator */}
              <div className="grid grid-cols-3 gap-1">
                {gridPosts.map((post, idx) => (
                  <div
                    key={post.id}
                    className="relative aspect-square bg-slate-100 dark:bg-slate-800 overflow-hidden group cursor-pointer"
                  >
                    <img src={post.mediaUrl} alt={post.caption} className="w-full h-full object-cover" />
                    {post.status === 'scheduled' && (
                      <div className="absolute inset-0 bg-amber-500/30 backdrop-blur-[1px] border-2 border-amber-500 flex flex-col items-center justify-center text-white p-1 text-center">
                        <Clock className="w-4 h-4 mb-0.5" />
                        <span className="text-[9px] font-bold uppercase">Scheduled</span>
                      </div>
                    )}
                    <div className="absolute top-1 right-1 p-1 bg-black/50 rounded-sm text-white text-[9px]">
                      {post.type === 'reel' ? <Film className="w-2.5 h-2.5" /> : <Layers className="w-2.5 h-2.5" />}
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center pt-2">
                <span className="text-[10px] text-slate-400 flex items-center justify-center gap-1">
                  <Move className="w-3 h-3 text-rose-500" />
                  Live Preview: Drag or reorder posts in schedule view
                </span>
              </div>
            </div>
          </div>

          {/* Upcoming Queue List */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center justify-between">
              <span>Scheduled Queue ({scheduledPosts.length})</span>
              <span className="text-xs text-rose-500 font-semibold cursor-pointer hover:underline" onClick={onOpenNewPost}>
                + Add
              </span>
            </h3>

            {scheduledPosts.length === 0 ? (
              <div className="text-center py-8 space-y-2">
                <Clock className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="text-xs text-slate-500">No scheduled posts yet.</p>
                <button
                  onClick={onOpenNewPost}
                  className="px-3 py-1.5 rounded-xl bg-rose-500 text-white text-xs font-semibold"
                >
                  Schedule Your First Post
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {scheduledPosts.map((post) => (
                  <div
                    key={post.id}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-center gap-3"
                  >
                    <img src={post.mediaUrl} alt="Scheduled thumbnail" className="w-12 h-12 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                        {post.caption}
                      </p>
                      <p className="text-[10px] text-amber-600 dark:text-amber-400 font-medium flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3" />
                        {new Date(post.postedAt).toLocaleString([], {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Calendar View */
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Content Publishing Calendar — July 2026</h3>
            <span className="text-xs text-slate-500">Showing published & scheduled items</span>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-2">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 31 }).map((_, i) => {
              const dayNum = i + 1;
              const dateStr = `2026-07-${dayNum < 10 ? '0' + dayNum : dayNum}`;
              const postsOnDay = posts.filter((p) => p.postedAt.startsWith(dateStr));

              return (
                <div
                  key={dayNum}
                  className="min-h-[90px] p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex flex-col justify-between"
                >
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{dayNum}</span>
                  <div className="space-y-1">
                    {postsOnDay.map((p) => (
                      <div
                        key={p.id}
                        className={`p-1 rounded-md text-[9px] font-bold flex items-center gap-1 truncate ${
                          p.status === 'scheduled'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        }`}
                      >
                        <img src={p.mediaUrl} className="w-3.5 h-3.5 rounded-xs object-cover shrink-0" />
                        <span className="truncate">{p.caption}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

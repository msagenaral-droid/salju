import React from 'react';
import {
  Film,
  Play,
  Clock,
  TrendingUp,
  Music,
  Share2,
  Heart,
  Eye,
  Zap,
} from 'lucide-react';
import { InstagramPost } from '../types';

interface ReelsAnalyticsProps {
  posts: InstagramPost[];
}

export const ReelsAnalytics: React.FC<ReelsAnalyticsProps> = ({ posts }) => {
  const reels = posts.filter((p) => p.type === 'reel');

  return (
    <div id="reels-analytics-container" className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Film className="w-5 h-5 text-yellow-100" />
            <h3 className="text-base font-bold tracking-tight">Reels Performance & Virality Hub</h3>
          </div>
          <p className="text-xs text-yellow-50 max-w-xl">
            Reels account for 68% of new reach. Track completion rates, hook retention curves, and trending audio tracks.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20">
          <div>
            <p className="text-[10px] text-amber-100 uppercase tracking-wider font-semibold">Total Reel Plays</p>
            <p className="text-base font-bold">853,000</p>
          </div>
          <div className="w-px h-8 bg-white/20" />
          <div>
            <p className="text-[10px] text-amber-100 uppercase tracking-wider font-semibold">Avg Retention</p>
            <p className="text-base font-bold text-emerald-300">80.4%</p>
          </div>
        </div>
      </div>

      {/* Reels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reels.map((reel) => {
          const metrics = reel.reelMetrics || {
            playCount: 145000,
            avgWatchTime: '16.5s',
            completionRate: 76.5,
            audioName: 'Original Audio',
          };

          return (
            <div
              key={reel.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden flex flex-col justify-between hover:shadow-md transition-all"
            >
              <div>
                {/* Thumbnail Preview */}
                <div className="relative aspect-[9/16] bg-black overflow-hidden max-h-[360px]">
                  <img src={reel.mediaUrl} alt={reel.caption} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                  {/* Play Count Badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold flex items-center gap-1.5">
                    <Play className="w-3.5 h-3.5 fill-white text-white" />
                    {metrics.playCount.toLocaleString()} plays
                  </div>

                  {/* Retention Tag */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-500/90 text-white text-xs font-bold flex items-center gap-1 shadow-md">
                    <Zap className="w-3 h-3 fill-white" />
                    {metrics.completionRate}% completion
                  </div>

                  {/* Caption snippet overlay */}
                  <div className="absolute bottom-3 left-3 right-3 text-white space-y-1">
                    <p className="text-xs line-clamp-2 font-medium drop-shadow-sm">{reel.caption}</p>
                    <div className="flex items-center gap-1 text-[10px] text-amber-300 font-semibold">
                      <Music className="w-3 h-3" />
                      <span className="truncate">{metrics.audioName}</span>
                    </div>
                  </div>
                </div>

                {/* Metrics detail bar */}
                <div className="p-4 grid grid-cols-3 gap-2 text-center border-b border-slate-100 dark:border-slate-800">
                  <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                    <p className="text-[10px] text-slate-400">Watch Time</p>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{metrics.avgWatchTime}</p>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                    <p className="text-[10px] text-slate-400">Likes</p>
                    <p className="text-xs font-bold text-rose-500">{reel.likesCount.toLocaleString()}</p>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                    <p className="text-[10px] text-slate-400">Shares</p>
                    <p className="text-xs font-bold text-purple-500">{reel.sharesCount.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              {/* Reel Virality Score */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Virality Index:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  Top 5% Performance
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

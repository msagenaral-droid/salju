import React, { useState } from 'react';
import {
  Grid,
  List,
  Film,
  Layers,
  Image as ImageIcon,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Eye,
  TrendingUp,
  Sparkles,
  Pin,
  X,
  Search,
  Filter,
  Trash2,
  Calendar,
} from 'lucide-react';
import { InstagramPost } from '../types';

interface ContentFeedProps {
  posts: InstagramPost[];
  onDeletePost: (id: string) => void;
  onOpenNewPost: () => void;
}

export const ContentFeed: React.FC<ContentFeedProps> = ({
  posts,
  onDeletePost,
  onOpenNewPost,
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'cards' | 'table'>('grid');
  const [filterType, setFilterType] = useState<'all' | 'image' | 'carousel' | 'reel' | 'scheduled'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<InstagramPost | null>(null);

  const filteredPosts = posts.filter((post) => {
    if (filterType === 'image' && post.type !== 'image') return false;
    if (filterType === 'carousel' && post.type !== 'carousel') return false;
    if (filterType === 'reel' && post.type !== 'reel') return false;
    if (filterType === 'scheduled' && post.status !== 'scheduled') return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchCaption = post.caption.toLowerCase().includes(q);
      const matchTags = post.hashtags.some((t) => t.toLowerCase().includes(q));
      return matchCaption || matchTags;
    }
    return true;
  });

  return (
    <div id="content-feed-container" className="space-y-6">
      {/* Controls Header */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        {/* Filter Pills */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: 'all', label: 'All Posts' },
            { id: 'reel', label: 'Reels', icon: Film },
            { id: 'carousel', label: 'Carousels', icon: Layers },
            { id: 'image', label: 'Photos', icon: ImageIcon },
            { id: 'scheduled', label: 'Scheduled', icon: Calendar },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = filterType === item.id;
            return (
              <button
                key={item.id}
                id={`filter-${item.id}`}
                onClick={() => setFilterType(item.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-rose-500 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {Icon && <Icon className="w-3.5 h-3.5" />}
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Search & View Mode Switcher */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="post-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search captions or #hashtags..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-rose-500/50"
            />
          </div>

          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200/80 dark:border-slate-700/60 shrink-0">
            <button
              id="view-mode-grid"
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
              title="Instagram Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              id="view-mode-cards"
              onClick={() => setViewMode('cards')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'cards'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
              title="Detailed Cards View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid Mode (Instagram Signature 3-Column Profile Grid) */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              id={`grid-post-${post.id}`}
              onClick={() => setSelectedPost(post)}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 cursor-pointer shadow-xs border border-slate-200/60 dark:border-slate-800 transition-all hover:scale-[1.01]"
            >
              <img
                src={post.mediaUrl}
                alt={post.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Format Badge Overlay */}
              <div className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 backdrop-blur-md text-white shadow-md">
                {post.type === 'reel' && <Film className="w-3.5 h-3.5" />}
                {post.type === 'carousel' && <Layers className="w-3.5 h-3.5" />}
                {post.type === 'image' && <ImageIcon className="w-3.5 h-3.5" />}
              </div>

              {/* Pinned Tag */}
              {post.pinned && (
                <div className="absolute top-2 left-2 p-1.5 rounded-lg bg-rose-500/90 text-white shadow-md flex items-center gap-1 text-[10px] font-bold">
                  <Pin className="w-3 h-3 fill-white" />
                  Pinned
                </div>
              )}

              {/* Scheduled Banner */}
              {post.status === 'scheduled' && (
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-amber-500 text-white font-bold text-[10px]">
                  Scheduled
                </div>
              )}

              {/* Hover Stats Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4 text-white">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="truncate max-w-[70%]">{new Date(post.postedAt).toLocaleDateString()}</span>
                  <span className="px-2 py-0.5 rounded-full bg-rose-500 font-bold text-[10px]">
                    {post.engagementRate}% ER
                  </span>
                </div>

                <div className="flex items-center justify-center gap-4 text-sm font-bold">
                  <span className="flex items-center gap-1">
                    <Heart className="w-4 h-4 fill-white" />
                    {post.likesCount > 1000 ? `${(post.likesCount / 1000).toFixed(1)}k` : post.likesCount}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4 fill-white" />
                    {post.commentsCount}
                  </span>
                </div>

                <p className="text-[11px] line-clamp-2 text-slate-200">{post.caption}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Cards List Mode */}
      {viewMode === 'cards' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              id={`card-post-${post.id}`}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden flex flex-col justify-between hover:shadow-md transition-all"
            >
              <div>
                <div className="relative aspect-video bg-slate-100 dark:bg-slate-800">
                  <img src={post.mediaUrl} alt={post.caption} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-black/70 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-1">
                    {post.type === 'reel' && <Film className="w-3.5 h-3.5" />}
                    {post.type === 'carousel' && <Layers className="w-3.5 h-3.5" />}
                    {post.type === 'image' && <ImageIcon className="w-3.5 h-3.5" />}
                    <span className="capitalize">{post.type}</span>
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <p className="text-xs text-slate-800 dark:text-slate-200 line-clamp-3 font-medium">
                    {post.caption}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {post.hashtags.slice(0, 4).map((tag, i) => (
                      <span key={i} className="text-[11px] text-rose-500 font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Stats */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 text-rose-500" />
                    {post.likesCount}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5 text-purple-500" />
                    {post.commentsCount}
                  </span>
                  <span className="flex items-center gap-1">
                    <Bookmark className="w-3.5 h-3.5 text-amber-500" />
                    {post.savesCount}
                  </span>
                </div>

                <button
                  id={`view-detail-${post.id}`}
                  onClick={() => setSelectedPost(post)}
                  className="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-[11px] hover:bg-rose-500 hover:text-white transition-colors"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Post Detail Modal */}
      {selectedPost && (
        <div
          id="post-detail-modal"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-slate-200 dark:border-slate-800">
            {/* Left Media Preview */}
            <div className="md:w-1/2 bg-black flex items-center justify-center relative min-h-[300px]">
              <img
                src={selectedPost.mediaUrl}
                alt={selectedPost.caption}
                className="max-h-[80vh] w-full object-contain"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 text-white text-xs font-semibold flex items-center gap-1.5 backdrop-blur-md">
                {selectedPost.type === 'reel' ? <Film className="w-3.5 h-3.5 text-amber-400" /> : <Layers className="w-3.5 h-3.5 text-purple-400" />}
                <span className="capitalize">{selectedPost.type}</span>
              </div>
            </div>

            {/* Right Details Panel */}
            <div className="md:w-1/2 p-6 flex flex-col justify-between overflow-y-auto space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 font-bold text-xs">
                      {selectedPost.engagementRate}% Engagement
                    </span>
                    <span className="text-xs text-slate-400">
                      {new Date(selectedPost.postedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <button
                    id="close-detail-modal"
                    onClick={() => setSelectedPost(null)}
                    className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                  {selectedPost.caption}
                </p>

                <div className="flex flex-wrap gap-1">
                  {selectedPost.hashtags.map((tag, i) => (
                    <span key={i} className="text-xs text-rose-500 font-medium">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-4 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-center">
                    <Heart className="w-4 h-4 text-rose-500 mx-auto mb-1" />
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{selectedPost.likesCount}</p>
                    <p className="text-[10px] text-slate-400">Likes</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-center">
                    <MessageCircle className="w-4 h-4 text-purple-500 mx-auto mb-1" />
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{selectedPost.commentsCount}</p>
                    <p className="text-[10px] text-slate-400">Comments</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-center">
                    <Share2 className="w-4 h-4 text-emerald-500 mx-auto mb-1" />
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{selectedPost.sharesCount}</p>
                    <p className="text-[10px] text-slate-400">Shares</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-center">
                    <Bookmark className="w-4 h-4 text-amber-500 mx-auto mb-1" />
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{selectedPost.savesCount}</p>
                    <p className="text-[10px] text-slate-400">Saves</p>
                  </div>
                </div>

                {/* Comments Section */}
                {selectedPost.comments && selectedPost.comments.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">Recent Top Comments</h4>
                    <div className="space-y-2">
                      {selectedPost.comments.map((comment) => (
                        <div
                          key={comment.id}
                          className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-start justify-between gap-2"
                        >
                          <div className="flex items-start gap-2">
                            <img
                              src={comment.userAvatar}
                              alt={comment.username}
                              className="w-6 h-6 rounded-full object-cover shrink-0 mt-0.5"
                            />
                            <div>
                              <p className="text-[11px] font-bold text-slate-900 dark:text-white">
                                @{comment.username}
                              </p>
                              <p className="text-xs text-slate-600 dark:text-slate-300">{comment.text}</p>
                            </div>
                          </div>
                          <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 font-semibold shrink-0">
                            Positive
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action buttons */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  id={`delete-post-${selectedPost.id}`}
                  onClick={() => {
                    onDeletePost(selectedPost.id);
                    setSelectedPost(null);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400 text-xs font-semibold hover:bg-rose-100 transition-colors flex items-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete Post
                </button>

                <button
                  id="close-modal-done"
                  onClick={() => setSelectedPost(null)}
                  className="px-4 py-1.5 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

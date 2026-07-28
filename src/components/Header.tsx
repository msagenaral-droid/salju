import React from 'react';
import {
  Menu,
  Sparkles,
  Calendar,
  RefreshCw,
  Plus,
} from 'lucide-react';
import { TimeRange, InstagramAccount } from '../types';

interface HeaderProps {
  activeTab: string;
  activeAccount: InstagramAccount;
  timeRange: TimeRange;
  onChangeTimeRange: (range: TimeRange) => void;
  onOpenMobileSidebar: () => void;
  onOpenAIAuditor: () => void;
  onOpenNewPost: () => void;
  onRefreshData: () => void;
  isRefreshing: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  activeAccount,
  timeRange,
  onChangeTimeRange,
  onOpenMobileSidebar,
  onOpenAIAuditor,
  onOpenNewPost,
  onRefreshData,
  isRefreshing,
}) => {
  const getTabTitle = (tab: string) => {
    switch (tab) {
      case 'analytics':
        return 'Analytics & Audience Insights';
      case 'content':
        return 'Content Feed & Performance';
      case 'planner':
        return 'Visual Feed Planner & Schedule';
      case 'reels':
        return 'Reels & Short Video Analytics';
      case 'inbox':
        return 'Direct Messages & Leads';
      case 'ai-auditor':
        return 'AI Account Audit & Strategy';
      default:
        return 'Dashboard';
    }
  };

  return (
    <header
      id="app-header"
      className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 px-4 lg:px-8 py-3.5 flex items-center justify-between gap-4"
    >
      {/* Left Title & Mobile Menu */}
      <div className="flex items-center gap-3">
        <button
          id="mobile-sidebar-toggle"
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base lg:text-lg font-bold text-slate-900 dark:text-white">
              {getTabTitle(activeTab)}
            </h2>
            <span className="hidden sm:inline-block text-xs font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
              @{activeAccount.handle}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
            Real-time performance metrics & AI recommendations
          </p>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Refresh Button */}
        <button
          id="refresh-data-btn"
          onClick={onRefreshData}
          title="Refresh analytics data"
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-rose-500' : ''}`} />
        </button>

        {/* Time Range Selector (shown in Analytics & Content) */}
        {(activeTab === 'analytics' || activeTab === 'content') && (
          <div className="hidden sm:flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200/80 dark:border-slate-700/60">
            <Calendar className="w-3.5 h-3.5 text-slate-400 ml-2 mr-1" />
            {(['7d', '30d', '90d', '1y'] as TimeRange[]).map((range) => (
              <button
                key={range}
                id={`time-range-${range}`}
                onClick={() => onChangeTimeRange(range)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                  timeRange === range
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {range.toUpperCase()}
              </button>
            ))}
          </div>
        )}

        {/* AI Content Lab Trigger Button */}
        <button
          id="header-ai-lab-btn"
          onClick={onOpenAIAuditor}
          className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/50 hover:bg-purple-100 dark:hover:bg-purple-900/60 border border-purple-200/80 dark:border-purple-800/60 text-purple-700 dark:text-purple-300 font-semibold text-xs transition-all flex items-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
          <span className="hidden sm:inline">AI Growth Audit</span>
        </button>

        {/* Quick Create Post */}
        <button
          id="header-new-post-btn"
          onClick={onOpenNewPost}
          className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">New Post</span>
        </button>
      </div>
    </header>
  );
};

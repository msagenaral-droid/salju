import React, { useState } from 'react';
import {
  BarChart3,
  Grid,
  Calendar,
  Film,
  MessageSquare,
  Sparkles,
  Instagram,
  ChevronDown,
  PlusCircle,
  Plus,
  Moon,
  Sun,
  X,
  CheckCircle2,
  UserPlus,
} from 'lucide-react';
import { InstagramAccount } from '../types';

interface SidebarProps {
  accounts: InstagramAccount[];
  activeAccount: InstagramAccount;
  onSelectAccount: (account: InstagramAccount) => void;
  onAddAccount?: (handle: string) => void;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onOpenNewPost: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  accounts,
  activeAccount,
  onSelectAccount,
  onAddAccount,
  activeTab,
  onSelectTab,
  onOpenNewPost,
  darkMode,
  onToggleDarkMode,
  isMobileOpen,
  onCloseMobile,
}) => {
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);
  const [handleInput, setHandleInput] = useState('s.aljjjaas__');

  const handleConnectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (handleInput.trim() && onAddAccount) {
      onAddAccount(handleInput.trim());
      setIsConnectModalOpen(false);
      setAccountDropdownOpen(false);
    }
  };

  const navItems = [
    { id: 'analytics', label: 'Analytics Overview', icon: BarChart3, badge: null },
    { id: 'content', label: 'Content & Feed Grid', icon: Grid, badge: null },
    { id: 'planner', label: 'Feed Planner & Schedule', icon: Calendar, badge: 'New' },
    { id: 'reels', label: 'Reels Hub', icon: Film, badge: 'Viral' },
    { id: 'inbox', label: 'DM Inbox & Leads', icon: MessageSquare, badge: '2' },
    { id: 'ai-auditor', label: 'AI Strategy Advisor', icon: Sparkles, badge: 'AI' },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          id="sidebar-backdrop"
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={onCloseMobile}
        />
      )}

      <aside
        id="app-sidebar"
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo & Brand Header */}
        <div className="p-5 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-0.5 shadow-md flex items-center justify-center">
              <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[10px] flex items-center justify-center">
                <Instagram className="w-5 h-5 text-pink-600" />
              </div>
            </div>
            <div>
              <h1 className="font-bold text-slate-900 dark:text-white text-base tracking-tight flex items-center gap-1.5">
                InstaMetrics
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-pink-100 text-pink-600 dark:bg-pink-950/60 dark:text-pink-400 font-semibold">
                  PRO
                </span>
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Dashboard & AI Studio</p>
            </div>
          </div>
          <button
            id="mobile-close-btn"
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Account Switcher Dropdown */}
        <div className="p-3 relative border-b border-slate-100 dark:border-slate-800">
          <button
            id="account-switcher-toggle"
            onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between transition-colors text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={activeAccount.avatar}
                alt={activeAccount.name}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-rose-500/30"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-slate-900 dark:text-white truncate flex items-center gap-1">
                  @{activeAccount.handle}
                  {activeAccount.verified && (
                    <CheckCircle2 className="w-3 h-3 text-blue-500 fill-blue-500 text-white" />
                  )}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {(activeAccount.followersCount / 1000).toFixed(1)}k followers
                </p>
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
          </button>

          {accountDropdownOpen && (
            <div
              id="account-switcher-menu"
              className="absolute left-3 right-3 top-16 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-1 z-20"
            >
              <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Switch Profile
              </div>
              {accounts.map((acc) => (
                <button
                  key={acc.id}
                  id={`select-acc-${acc.handle}`}
                  onClick={() => {
                    onSelectAccount(acc);
                    setAccountDropdownOpen(false);
                  }}
                  className={`w-full px-3 py-2 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${
                    acc.id === activeAccount.id ? 'bg-rose-50/50 dark:bg-rose-950/20' : ''
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={acc.avatar}
                      alt={acc.name}
                      className="w-7 h-7 rounded-full object-cover"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate">
                        @{acc.handle}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate">{acc.category}</p>
                    </div>
                  </div>
                  {acc.id === activeAccount.id && (
                    <div className="w-2 h-2 rounded-full bg-rose-500" />
                  )}
                </button>
              ))}

              <div className="p-1 border-t border-slate-100 dark:border-slate-700/80">
                <button
                  id="connect-account-btn"
                  onClick={() => {
                    setIsConnectModalOpen(true);
                    setAccountDropdownOpen(false);
                  }}
                  className="w-full px-3 py-2 text-left text-xs font-bold text-pink-600 dark:text-pink-400 hover:bg-pink-50 dark:hover:bg-pink-950/40 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <UserPlus className="w-4 h-4" />
                  + Connect Instagram Account
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Action Button: Create Post */}
        <div className="p-3">
          <button
            id="sidebar-create-post-btn"
            onClick={onOpenNewPost}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-500 via-purple-600 to-indigo-600 text-white font-medium text-xs shadow-md shadow-rose-500/20 hover:shadow-lg hover:shadow-rose-500/30 hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            Create or Schedule
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-tab-${item.id}`}
                onClick={() => {
                  onSelectTab(item.id);
                  onCloseMobile();
                }}
                className={`w-full px-3 py-2.5 rounded-xl text-xs font-medium flex items-center justify-between transition-all ${
                  isActive
                    ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400 font-semibold shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-rose-500' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`px-1.5 py-0.5 text-[10px] rounded-full font-semibold ${
                      item.badge === 'AI'
                        ? 'bg-purple-100 text-purple-600 dark:bg-purple-950 dark:text-purple-300'
                        : item.badge === 'Viral'
                        ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-rose-100 text-rose-600 dark:bg-rose-950 dark:text-rose-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Pro Banner */}
        <div className="mx-3 my-2 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-3.5 rounded-2xl text-white space-y-2 shadow-md">
          <p className="text-[10px] font-bold opacity-80 uppercase tracking-wider">Pro Creator Plan</p>
          <p className="text-xs font-bold leading-tight">Unlock AI Viral Hooks & Auto-Scheduling</p>
          <button onClick={onOpenNewPost} className="w-full bg-white text-indigo-600 py-1.5 rounded-xl text-xs font-bold shadow-xs hover:bg-slate-50 transition-colors">
            Explore Features
          </button>
        </div>

        {/* Sidebar Footer: Theme Toggle & Status */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <button
            id="theme-toggle-btn"
            onClick={onToggleDarkMode}
            className="w-full px-3 py-2 rounded-xl text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition-colors"
          >
            <span className="flex items-center gap-2">
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-500" />}
              {darkMode ? 'Light Mode' : 'Dark Mode'}
            </span>
            <span className="text-[10px] text-slate-400">{darkMode ? 'ON' : 'OFF'}</span>
          </button>

          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/80 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Instagram API: Connected
            </span>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">Syncing</span>
          </div>
        </div>
      </aside>

      {/* Connect Account Modal */}
      {isConnectModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 flex items-center justify-center text-white shadow-xs">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">Connect Instagram Account</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Sync profile & live analytics dashboard</p>
                </div>
              </div>
              <button
                onClick={() => setIsConnectModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConnectSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Instagram Handle / Username
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-slate-400 text-sm font-semibold">@</span>
                  <input
                    type="text"
                    value={handleInput}
                    onChange={(e) => setHandleInput(e.target.value)}
                    placeholder="e.g. s.aljjjaas__"
                    className="w-full pl-8 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-hidden focus:ring-2 focus:ring-pink-500"
                    required
                  />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  Connects feed posts, reels, metrics, and engagement for @{handleInput.replace(/^@/, '') || 'handle'}.
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsConnectModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white font-bold text-xs shadow-md hover:opacity-95 transition-opacity flex items-center gap-1.5"
                >
                  <UserPlus className="w-4 h-4" />
                  Connect Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

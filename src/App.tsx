import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { AnalyticsOverview } from './components/AnalyticsOverview';
import { ContentFeed } from './components/ContentFeed';
import { FeedPlanner } from './components/FeedPlanner';
import { ReelsAnalytics } from './components/ReelsAnalytics';
import { InboxManager } from './components/InboxManager';
import { AIAuditor } from './components/AIAuditor';
import { NewPostModal } from './components/NewPostModal';
import {
  InstagramAccount,
  AccountAnalytics,
  InstagramPost,
  DirectMessage,
  TimeRange,
} from './types';
import { mockAccounts, mockAnalyticsMap, mockPosts, mockMessages } from './mockData';

export default function App() {
  const [accounts, setAccounts] = useState<InstagramAccount[]>(mockAccounts);
  const [activeAccount, setActiveAccount] = useState<InstagramAccount>(
    mockAccounts.find((a) => a.handle === 's.aljjjaas__') || mockAccounts[0]
  );
  const [analytics, setAnalytics] = useState<AccountAnalytics>(
    mockAnalyticsMap['s.aljjjaas__'] || mockAnalyticsMap['urban_aesthetics']
  );
  const [posts, setPosts] = useState<InstagramPost[]>(mockPosts);
  const [messages, setMessages] = useState<DirectMessage[]>(mockMessages);

  const [activeTab, setActiveTab] = useState('analytics');
  const [timeRange, setTimeRange] = useState<TimeRange>('30d');
  const [darkMode, setDarkMode] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isNewPostOpen, setIsNewPostOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleAddAccount = (rawHandle: string) => {
    const cleanHandle = rawHandle.trim().replace(/^@/, '');
    if (!cleanHandle) return;

    const existing = accounts.find((a) => a.handle.toLowerCase() === cleanHandle.toLowerCase());
    if (existing) {
      setActiveAccount(existing);
      return;
    }

    const newAcc: InstagramAccount = {
      id: `acc_${Date.now()}`,
      handle: cleanHandle,
      name: `@${cleanHandle}`,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      category: 'Digital Creator',
      bio: `Connected account @${cleanHandle} | Verified Instagram Profile ✨`,
      followersCount: 342800,
      followingCount: 290,
      mediaCount: 412,
      verified: true,
      website: `https://instagram.com/${cleanHandle}`,
    };

    setAccounts((prev) => [newAcc, ...prev]);
    setActiveAccount(newAcc);
  };

  // Initialize Dark Mode Class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Fetch Accounts & Data from Server API
  const loadAccountData = async (handle: string) => {
    setIsRefreshing(true);
    try {
      const [analyticsRes, postsRes, messagesRes] = await Promise.all([
        fetch(`/api/analytics/${handle}`),
        fetch(`/api/posts/${handle}`),
        fetch(`/api/messages/${handle}`),
      ]);

      if (analyticsRes.ok) {
        const data = await analyticsRes.json();
        setAnalytics(data);
      }
      if (postsRes.ok) {
        const data = await postsRes.json();
        setPosts(data);
      }
      if (messagesRes.ok) {
        const data = await messagesRes.json();
        setMessages(data);
      }
    } catch (err) {
      console.error('Data fetch error, using local fallback:', err);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadAccountData(activeAccount.handle);
  }, [activeAccount]);

  const handleSelectAccount = (acc: InstagramAccount) => {
    setActiveAccount(acc);
  };

  const handleDeletePost = async (id: string) => {
    try {
      await fetch(`/api/posts/${id}`, { method: 'DELETE' });
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setPosts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleSendMessage = async (id: string, text: string) => {
    try {
      const res = await fetch('/api/messages/reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messageId: id, text }),
      });
      if (res.ok) {
        const updatedChat = await res.json();
        setMessages((prev) => prev.map((m) => (m.id === id ? updatedChat : m)));
      }
    } catch (err) {
      console.error('Send message error:', err);
    }
  };

  const handlePostCreated = (newPost: InstagramPost) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  return (
    <div id="app-root-container" className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex font-sans antialiased">
      {/* Sidebar Navigation */}
      <Sidebar
        accounts={accounts}
        activeAccount={activeAccount}
        onSelectAccount={handleSelectAccount}
        onAddAccount={handleAddAccount}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenNewPost={() => setIsNewPostOpen(true)}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0 min-h-screen">
        <Header
          activeTab={activeTab}
          activeAccount={activeAccount}
          timeRange={timeRange}
          onChangeTimeRange={setTimeRange}
          onOpenMobileSidebar={() => setIsMobileOpen(true)}
          onOpenAIAuditor={() => setActiveTab('ai-auditor')}
          onOpenNewPost={() => setIsNewPostOpen(true)}
          onRefreshData={() => loadAccountData(activeAccount.handle)}
          isRefreshing={isRefreshing}
        />

        <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {activeTab === 'analytics' && (
            <AnalyticsOverview analytics={analytics} account={activeAccount} />
          )}

          {activeTab === 'content' && (
            <ContentFeed
              posts={posts}
              onDeletePost={handleDeletePost}
              onOpenNewPost={() => setIsNewPostOpen(true)}
            />
          )}

          {activeTab === 'planner' && (
            <FeedPlanner
              posts={posts}
              account={activeAccount}
              onOpenNewPost={() => setIsNewPostOpen(true)}
            />
          )}

          {activeTab === 'reels' && <ReelsAnalytics posts={posts} />}

          {activeTab === 'inbox' && (
            <InboxManager messages={messages} onSendMessage={handleSendMessage} />
          )}

          {activeTab === 'ai-auditor' && <AIAuditor account={activeAccount} />}
        </main>
      </div>

      {/* New Post / Schedule Modal */}
      {isNewPostOpen && (
        <NewPostModal
          account={activeAccount}
          onClose={() => setIsNewPostOpen(false)}
          onPostCreated={handlePostCreated}
        />
      )}
    </div>
  );
}

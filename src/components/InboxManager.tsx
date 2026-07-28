import React, { useState } from 'react';
import {
  MessageSquare,
  Sparkles,
  Send,
  UserCheck,
  Tag,
  Search,
  CheckCircle2,
  Clock,
  Loader2,
} from 'lucide-react';
import { DirectMessage } from '../types';

interface InboxManagerProps {
  messages: DirectMessage[];
  onSendMessage: (id: string, text: string) => void;
}

export const InboxManager: React.FC<InboxManagerProps> = ({ messages, onSendMessage }) => {
  const [selectedMessageId, setSelectedMessageId] = useState<string>(messages[0]?.id || '');
  const [inputText, setInputText] = useState('');
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const activeChat = messages.find((m) => m.id === selectedMessageId) || messages[0];

  const handleSend = () => {
    if (!inputText.trim() || !activeChat) return;
    onSendMessage(activeChat.id, inputText);
    setInputText('');
  };

  const handleAiSmartReply = async () => {
    if (!activeChat) return;
    setIsAiGenerating(true);
    try {
      const res = await fetch('/api/ai/smart-dm-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contactName: activeChat.senderName,
          contactMessage: activeChat.lastMessage,
          tone: 'Warm, professional, & concise',
        }),
      });
      const data = await res.json();
      if (data.reply) {
        setInputText(data.reply);
      }
    } catch (err) {
      console.error('AI Reply error:', err);
    } finally {
      setIsAiGenerating(false);
    }
  };

  return (
    <div id="inbox-manager-container" className="h-[calc(100vh-140px)] min-h-[500px] rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden flex flex-col md:flex-row">
      {/* Left Conversations Sidebar */}
      <div className="w-full md:w-80 border-r border-slate-200 dark:border-slate-800 flex flex-col bg-slate-50/50 dark:bg-slate-900/50 shrink-0">
        <div className="p-4 border-b border-slate-200/80 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-rose-500" />
              Direct Messages
            </h3>
            <span className="px-2 py-0.5 text-[10px] rounded-full bg-rose-100 text-rose-600 dark:bg-rose-950 dark:text-rose-400 font-bold">
              3 Conversations
            </span>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search leads or handle..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-hidden"
            />
          </div>
        </div>

        {/* Conversation list */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60">
          {messages.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setSelectedMessageId(chat.id)}
              className={`w-full p-3.5 text-left flex items-start gap-3 transition-colors ${
                chat.id === activeChat?.id
                  ? 'bg-white dark:bg-slate-800/80 shadow-xs'
                  : 'hover:bg-slate-100/60 dark:hover:bg-slate-800/40'
              }`}
            >
              <div className="relative shrink-0">
                <img src={chat.senderAvatar} alt={chat.senderName} className="w-10 h-10 rounded-full object-cover" />
                {chat.unread && <span className="w-2.5 h-2.5 rounded-full bg-rose-500 absolute top-0 right-0 ring-2 ring-white dark:ring-slate-900" />}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {chat.senderName}
                  </p>
                  <span className="text-[10px] text-slate-400 shrink-0">{chat.timestamp}</span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {chat.lastMessage}
                </p>
                {chat.tag && (
                  <span className="mt-1 inline-block px-1.5 py-0.2 text-[9px] font-bold rounded-md bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                    {chat.tag}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right Active Chat View */}
      {activeChat ? (
        <div className="flex-1 flex flex-col bg-white dark:bg-slate-900">
          {/* Chat Header */}
          <div className="p-4 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={activeChat.senderAvatar} alt={activeChat.senderName} className="w-9 h-9 rounded-full object-cover" />
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1">
                  {activeChat.senderName}
                  <span className="text-[11px] text-slate-400 font-normal">@{activeChat.senderHandle}</span>
                </h4>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">Active now</span>
              </div>
            </div>

            <button
              onClick={handleAiSmartReply}
              disabled={isAiGenerating}
              className="px-3 py-1.5 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 hover:bg-purple-200 font-bold text-xs transition-all flex items-center gap-1.5"
            >
              {isAiGenerating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-purple-500" />}
              <span>Draft AI Reply</span>
            </button>
          </div>

          {/* Messages Bubble History */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/30 dark:bg-slate-900/30">
            {activeChat.messages.map((m) => {
              const isUser = m.sender === 'user';
              return (
                <div key={m.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-xs space-y-1 ${
                      isUser
                        ? 'bg-rose-500 text-white rounded-br-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-bl-xs'
                    }`}
                  >
                    <p>{m.text}</p>
                    <p className={`text-[9px] text-right ${isUser ? 'text-rose-200' : 'text-slate-400'}`}>
                      {m.timestamp}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Chat Input Bar */}
          <div className="p-3 border-t border-slate-200/80 dark:border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 rounded-xl text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-hidden"
            />
            <button
              onClick={handleSend}
              className="p-2.5 rounded-xl bg-rose-500 text-white font-semibold hover:bg-rose-600 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center p-8 text-center text-slate-400">
          Select a message to view conversation
        </div>
      )}
    </div>
  );
};

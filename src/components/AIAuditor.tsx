import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Target,
  RefreshCw,
  Zap,
  Tag,
  Lightbulb,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import { AIAuditReport, InstagramAccount } from '../types';

interface AIAuditorProps {
  account: InstagramAccount;
}

export const AIAuditor: React.FC<AIAuditorProps> = ({ account }) => {
  const [report, setReport] = useState<AIAuditReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [topicInput, setTopicInput] = useState('');
  const [generatedIdeas, setGeneratedIdeas] = useState<string[]>([]);
  const [generatingIdeas, setGeneratingIdeas] = useState(false);

  const handleRunAudit = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/audit-account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          handle: account.handle,
          accountStats: {
            followersCount: account.followersCount,
            reach: 842000,
          },
          topPostType: 'Reels & Carousels',
        }),
      });
      const data = await res.json();
      setReport(data);
    } catch (err) {
      console.error('Audit failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateIdeas = async () => {
    if (!topicInput.trim()) return;
    setGeneratingIdeas(true);
    try {
      const res = await fetch('/api/ai/content-ideas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          niche: account.category,
          topic: topicInput,
        }),
      });
      const data = await res.json();
      if (data.caption) {
        setGeneratedIdeas([data.caption, ...data.hashtags]);
      } else {
        setGeneratedIdeas([
          `1. "5 Mistakes beginners make in ${topicInput}" (Educational Reel)`,
          `2. "Behind the scenes process: Creating ${topicInput}" (Carousel)`,
          `3. "3 minimal hacks for ${topicInput} enthusiasts" (Single Image)`,
        ]);
      }
    } catch (err) {
      setGeneratedIdeas([
        `1. "3 secrets to mastering ${topicInput} in 2026"`,
        `2. "A day in the life: ${topicInput} aesthetic"`,
      ]);
    } finally {
      setGeneratingIdeas(false);
    }
  };

  return (
    <div id="ai-auditor-container" className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-white/20 text-white border border-white/30 backdrop-blur-xs">
              <Sparkles className="w-5 h-5 text-yellow-300" />
            </span>
            <h3 className="text-base font-bold tracking-tight">Gemini AI Brand Strategist & Auditor</h3>
          </div>
          <p className="text-xs text-pink-100 max-w-xl">
            Run an instant full-account audit analyzing engagement rates, posting frequency, caption sentiment, and viral hooks.
          </p>
        </div>

        <button
          id="run-ai-audit-btn"
          onClick={handleRunAudit}
          disabled={loading}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-rose-500 hover:from-purple-600 hover:to-rose-600 text-white font-bold text-xs shadow-lg transition-all flex items-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Analyzing Account...
            </>
          ) : (
            <>
              <Zap className="w-4 h-4 fill-white" />
              Generate Live Audit
            </>
          )}
        </button>
      </div>

      {report ? (
        <div className="space-y-6">
          {/* Audit Score & Executive Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col items-center justify-center text-center space-y-2">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-rose-500 to-purple-600 p-1 flex items-center justify-center shadow-lg">
                <div className="w-full h-full bg-white dark:bg-slate-900 rounded-full flex flex-col items-center justify-center">
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    {report.overallScore}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">/ 100 Health</span>
                </div>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Account Health Score</h4>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Top 10% in {account.category}</p>
            </div>

            <div className="md:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Target className="w-4 h-4 text-purple-500" />
                Executive AI Insights
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {report.summary}
              </p>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
                {report.trendingHashtags.map((tag, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 font-semibold text-xs flex items-center gap-1">
                    <Tag className="w-3 h-3" /> {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Strengths & Weaknesses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Key Account Strengths
              </h4>
              <ul className="space-y-2">
                {report.strengths.map((str, i) => (
                  <li key={i} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    {str}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" /> Areas for Growth
              </h4>
              <ul className="space-y-2">
                {report.weaknesses.map((wk, i) => (
                  <li key={i} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                    {wk}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Items */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-rose-500" />
              Strategic Growth Recommendations
            </h4>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {report.growthRecommendations.map((rec, i) => (
                <div key={i} className="py-3 flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold text-purple-600 dark:text-purple-400">
                      {rec.category}
                    </span>
                    <p className="text-xs text-slate-800 dark:text-slate-200 font-medium">
                      {rec.actionItem}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 shrink-0">
                    {rec.expectedImpact} Impact
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="p-12 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-center space-y-3">
          <Sparkles className="w-10 h-10 text-purple-500 mx-auto" />
          <h4 className="text-base font-bold text-slate-900 dark:text-white">Ready for your Account Audit?</h4>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Click "Generate Live Audit" above to let Gemini analyze @{account.handle}'s performance data and generate custom growth strategies.
          </p>
        </div>
      )}

      {/* AI Content Idea Generator Widget */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-amber-500" />
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">AI Trending Content Idea Generator</h4>
            <p className="text-xs text-slate-500">Enter a topic or product concept to generate viral post concepts</p>
          </div>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={topicInput}
            onChange={(e) => setTopicInput(e.target.value)}
            placeholder="e.g. Minimalist home office, AI productivity, Monstera plant care..."
            className="flex-1 px-4 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-hidden"
          />
          <button
            onClick={handleGenerateIdeas}
            disabled={generatingIdeas}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5"
          >
            {generatingIdeas ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
            Generate
          </button>
        </div>

        {generatedIdeas.length > 0 && (
          <div className="p-4 rounded-xl bg-purple-50/50 dark:bg-purple-950/30 border border-purple-100 dark:border-purple-900/50 space-y-2">
            <h5 className="text-xs font-bold text-purple-900 dark:text-purple-200">Generated Strategy & Concepts:</h5>
            {generatedIdeas.map((idea, idx) => (
              <p key={idx} className="text-xs text-slate-700 dark:text-slate-300">
                {idea}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

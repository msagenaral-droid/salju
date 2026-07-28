import React from 'react';
import {
  Users,
  Eye,
  TrendingUp,
  TrendingDown,
  MousePointer,
  UserCheck,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Clock,
  PieChart as PieIcon,
  HelpCircle,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { AccountAnalytics, InstagramAccount } from '../types';

interface AnalyticsOverviewProps {
  analytics: AccountAnalytics;
  account: InstagramAccount;
}

export const AnalyticsOverview: React.FC<AnalyticsOverviewProps> = ({ analytics, account }) => {
  const kpiCards = [
    {
      id: 'kpi-followers',
      label: 'Total Followers',
      value: account.followersCount.toLocaleString(),
      change: analytics.totalFollowers.change,
      trend: analytics.totalFollowers.trend,
      icon: Users,
      color: 'from-rose-500/10 to-rose-500/5 text-rose-600 dark:text-rose-400',
    },
    {
      id: 'kpi-reach',
      label: 'Accounts Reached',
      value: analytics.accountsReached.value.toLocaleString(),
      change: analytics.accountsReached.change,
      trend: analytics.accountsReached.trend,
      icon: Eye,
      color: 'from-purple-500/10 to-purple-500/5 text-purple-600 dark:text-purple-400',
    },
    {
      id: 'kpi-engaged',
      label: 'Accounts Engaged',
      value: analytics.accountsEngaged.value.toLocaleString(),
      change: analytics.accountsEngaged.change,
      trend: analytics.accountsEngaged.trend,
      icon: UserCheck,
      color: 'from-emerald-500/10 to-emerald-500/5 text-emerald-600 dark:text-emerald-400',
    },
    {
      id: 'kpi-impressions',
      label: 'Total Impressions',
      value: analytics.totalImpressions.value.toLocaleString(),
      change: analytics.totalImpressions.change,
      trend: analytics.totalImpressions.trend,
      icon: TrendingUp,
      color: 'from-blue-500/10 to-blue-500/5 text-blue-600 dark:text-blue-400',
    },
    {
      id: 'kpi-visits',
      label: 'Profile Visits',
      value: analytics.profileVisits.value.toLocaleString(),
      change: analytics.profileVisits.change,
      trend: analytics.profileVisits.trend,
      icon: Users,
      color: 'from-amber-500/10 to-amber-500/5 text-amber-600 dark:text-amber-400',
    },
    {
      id: 'kpi-clicks',
      label: 'Website Bio Clicks',
      value: analytics.websiteClicks.value.toLocaleString(),
      change: analytics.websiteClicks.change,
      trend: analytics.websiteClicks.trend,
      icon: MousePointer,
      color: 'from-cyan-500/10 to-cyan-500/5 text-cyan-600 dark:text-cyan-400',
    },
  ];

  return (
    <div id="analytics-overview-container" className="space-y-6">
      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon;
          const isUp = kpi.trend === 'up';
          return (
            <div
              key={kpi.id}
              id={kpi.id}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-xl bg-gradient-to-br ${kpi.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div
                  className={`flex items-center gap-0.5 text-[11px] font-bold px-1.5 py-0.5 rounded-full ${
                    isUp
                      ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400'
                      : 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400'
                  }`}
                >
                  {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {isUp ? '+' : ''}
                  {kpi.change}%
                </div>
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{kpi.label}</p>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight mt-0.5">
                  {kpi.value}
                </h3>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Charts Section: Follower Growth & Engagement Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Follower Growth Chart */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                Follower Growth Trajectory
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Net followers gained vs unfollows</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                Total
              </span>
              <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                Gained
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.followerGrowthHistory}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#33415520" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} domain={['dataMin - 100', 'dataMax + 100']} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Line type="monotone" dataKey="followers" name="Total Followers" stroke="#e11d48" strokeWidth={3} dot={{ r: 4, fill: '#e11d48' }} />
                <Line type="monotone" dataKey="gained" name="New Followers" stroke="#10b981" strokeWidth={2} strokeDasharray="4 4" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Engagement History Chart */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                Audience Interactions Breakdown
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Likes, comments, shares & saves per day</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                <Heart className="w-3.5 h-3.5 text-rose-500" /> Likes
              </span>
              <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                <Share2 className="w-3.5 h-3.5 text-purple-500" /> Shares
              </span>
              <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                <Bookmark className="w-3.5 h-3.5 text-amber-500" /> Saves
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.engagementHistory}>
                <defs>
                  <linearGradient id="likesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="sharesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#33415520" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="likes" name="Likes" stroke="#f43f5e" fillOpacity={1} fill="url(#likesGradient)" strokeWidth={2} />
                <Area type="monotone" dataKey="shares" name="Shares" stroke="#a855f7" fillOpacity={1} fill="url(#sharesGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Format Performance & Best Time to Post Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Content Format Comparison */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Content Format Virality</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Average engagement rate by post type</p>
          </div>

          <div className="space-y-3">
            {analytics.contentFormatPerformance.map((item) => (
              <div key={item.format} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    {item.format}
                    <span className="text-[10px] text-slate-400 font-normal">({item.postCount} posts)</span>
                  </span>
                  <span className="font-bold text-rose-600 dark:text-rose-400">{item.avgEngagement}% Avg ER</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-rose-500 to-purple-600 transition-all duration-500"
                    style={{ width: `${Math.min(100, item.avgEngagement * 10)}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-400 text-right">
                  Avg Reach: {item.avgReach.toLocaleString()} users
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Best Times to Post Heatmap Matrix */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-rose-500" />
                Audience Activity Heatmap (Best Posting Times)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Darker squares indicate highest active follower density</p>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
              <span>Low</span>
              <div className="w-3 h-3 rounded-xs bg-rose-100 dark:bg-slate-800" />
              <div className="w-3 h-3 rounded-xs bg-rose-300 dark:bg-rose-950" />
              <div className="w-3 h-3 rounded-xs bg-rose-500 dark:bg-rose-600" />
              <div className="w-3 h-3 rounded-xs bg-rose-700 dark:bg-rose-500" />
              <span>Peak</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[480px] space-y-1.5">
              {/* Hour Header */}
              <div className="grid grid-cols-13 text-[10px] font-semibold text-slate-400 text-center">
                <span className="text-left">Day</span>
                {Array.from({ length: 12 }).map((_, i) => (
                  <span key={i}>{i * 2}h</span>
                ))}
              </div>

              {/* Heatmap Rows */}
              {analytics.bestTimesToPost.map((row) => (
                <div key={row.day} className="grid grid-cols-13 items-center gap-1">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{row.day}</span>
                  {row.hours.map((val, hIdx) => {
                    let bgClass = 'bg-slate-100 dark:bg-slate-800/80';
                    if (val > 80) bgClass = 'bg-rose-600 text-white font-bold dark:bg-rose-500';
                    else if (val > 60) bgClass = 'bg-rose-400 text-white dark:bg-rose-700';
                    else if (val > 35) bgClass = 'bg-rose-200 dark:bg-rose-900/60';
                    else if (val > 15) bgClass = 'bg-rose-100 dark:bg-rose-950/40';

                    return (
                      <div
                        key={hIdx}
                        title={`${row.day} at ${hIdx * 2}:00 - ${val}% active audience`}
                        className={`h-7 rounded-md flex items-center justify-center text-[10px] cursor-pointer hover:ring-2 ring-rose-500/50 transition-all ${bgClass}`}
                      >
                        {val > 80 ? '🔥' : ''}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Audience Demographics Section */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <PieIcon className="w-4 h-4 text-purple-500" />
            Audience Demographics & Top Geography
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Age distribution, gender ratio, and top follower locations</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Gender Split */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-3">
            <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300">Gender Ratio</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600 dark:text-slate-400">Female ({analytics.demographics.gender.female}%)</span>
                <span className="text-slate-600 dark:text-slate-400">Male ({analytics.demographics.gender.male}%)</span>
              </div>
              <div className="w-full h-3 rounded-full overflow-hidden flex bg-slate-200 dark:bg-slate-700">
                <div
                  className="h-full bg-rose-500"
                  style={{ width: `${analytics.demographics.gender.female}%` }}
                />
                <div
                  className="h-full bg-blue-500"
                  style={{ width: `${analytics.demographics.gender.male}%` }}
                />
                <div
                  className="h-full bg-purple-400"
                  style={{ width: `${analytics.demographics.gender.custom}%` }}
                />
              </div>
            </div>
          </div>

          {/* Age Distribution */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-3">
            <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300">Age Group Split</h4>
            <div className="space-y-1.5">
              {analytics.demographics.ageGroups.map((group) => (
                <div key={group.range} className="flex items-center gap-2 text-xs">
                  <span className="w-10 text-slate-500 font-medium">{group.range}</span>
                  <div className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div className="h-full bg-purple-500 rounded-full" style={{ width: `${group.percentage}%` }} />
                  </div>
                  <span className="w-8 text-right font-bold text-slate-700 dark:text-slate-300">{group.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Locations */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-3">
            <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300">Top Cities</h4>
            <div className="space-y-2">
              {analytics.demographics.topCities.map((loc) => (
                <div key={loc.city} className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {loc.city}, <span className="text-slate-400 font-normal">{loc.country}</span>
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white">{loc.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Cards from Vibrant Palette Theme */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 rounded-2xl p-4 flex items-center space-x-4 shadow-xs">
          <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-lg">+</div>
          <div>
            <p className="text-sm font-bold text-indigo-900 dark:text-indigo-200">Schedule Post</p>
            <p className="text-xs text-indigo-700 dark:text-indigo-300">Recommended slot: 6:00 PM today</p>
          </div>
        </div>
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/50 rounded-2xl p-4 flex items-center space-x-4 shadow-xs">
          <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white text-sm">🔥</div>
          <div>
            <p className="text-sm font-bold text-emerald-900 dark:text-emerald-200">Top Hashtag</p>
            <p className="text-xs text-emerald-700 dark:text-emerald-300">#creativelife (+18% ER boost)</p>
          </div>
        </div>
        <div className="bg-pink-50 dark:bg-pink-950/40 border border-pink-100 dark:border-pink-900/50 rounded-2xl p-4 flex items-center space-x-4 shadow-xs">
          <div className="w-10 h-10 rounded-full bg-pink-600 flex items-center justify-center text-white text-sm">👤</div>
          <div>
            <p className="text-sm font-bold text-pink-900 dark:text-pink-200">New Followers</p>
            <p className="text-xs text-pink-700 dark:text-pink-300">82 new followers today</p>
          </div>
        </div>
      </div>
    </div>
  );
};

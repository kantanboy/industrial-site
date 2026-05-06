'use client';

import { useState, useEffect } from 'react';
import { RefreshCw, Globe, Users, Eye, Clock, TrendingUp } from 'lucide-react';
import type { AnalyticsStats } from '@/types/analytics';

interface Props {
  token: string;
  locale: string;
}

export default function AnalyticsDashboard({ token, locale }: Props) {
  const [stats, setStats] = useState<AnalyticsStats | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = () => {
    setLoading(true);
    fetch('/api/analytics/stats', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setStats).finally(() => setLoading(false));
  };

  useEffect(() => { fetchStats(); }, [token]);

  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="animate-spin w-8 h-8 border-2 border-industrial-600 border-t-accent-cyan rounded-full mx-auto" />
        <p className="text-industrial-400 mt-3">{locale === 'zh' ? '加载数据...' : 'Loading...'}</p>
      </div>
    );
  }

  if (!stats) return null;

  const cn = (num: number) => num.toLocaleString();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">{locale === 'zh' ? '客户数据分析' : 'Customer Analytics'}</h2>
        <button onClick={fetchStats} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-industrial-400 hover:text-white hover:bg-industrial-800 text-sm">
          <RefreshCw size={14} />{locale === 'zh' ? '刷新' : 'Refresh'}
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {[
          { icon: Eye, l: locale === 'zh' ? '总访问量(30天)' : 'Total (30d)', v: cn(stats.totalVisits), color: 'text-accent-cyan' },
          { icon: Users, l: locale === 'zh' ? '独立访客' : 'Unique Visitors', v: cn(stats.uniqueVisitors), color: 'text-blue-400' },
          { icon: TrendingUp, l: locale === 'zh' ? '今日访问' : 'Today', v: cn(stats.visitsToday), color: 'text-green-400' },
          { icon: Clock, l: locale === 'zh' ? '平均停留(秒)' : 'Avg Duration(s)', v: cn(stats.averageDuration), color: 'text-amber-400' },
          { icon: Globe, l: locale === 'zh' ? '跳出率' : 'Bounce Rate', v: `${(stats.bounceRate * 100).toFixed(0)}%`, color: 'text-purple-400' },
        ].map((card, i) => (
          <div key={i} className="gradient-card rounded-xl p-4">
            <card.icon size={22} className={card.color + ' mb-2'} />
            <div className="text-3xl font-bold text-white">{card.v}</div>
            <div className="text-industrial-400 text-xs mt-1">{card.l}</div>
          </div>
        ))}
      </div>

      {/* Country & City */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="gradient-card rounded-xl p-5">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2"><Globe size={16} className="text-accent-cyan" />{locale === 'zh' ? '国家分布' : 'Country Distribution'}</h3>
          {Object.keys(stats.countryDistribution).length === 0 ? (
            <p className="text-industrial-400 text-sm">{locale === 'zh' ? '暂无数据' : 'No data yet'}</p>
          ) : (
            <div className="space-y-3">
              {Object.entries(stats.countryDistribution).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([country, count]) => (
                <div key={country}>
                  <div className="flex justify-between text-sm mb-1"><span className="text-industrial-200">{country}</span><span className="text-accent-cyan font-medium">{count}</span></div>
                  <div className="h-1.5 bg-industrial-700 rounded-full overflow-hidden">
                    <div className="h-full bg-accent-cyan/60 rounded-full" style={{ width: `${(count / stats.totalVisits * 100).toFixed(1)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="gradient-card rounded-xl p-5">
          <h3 className="text-white font-semibold mb-4">{locale === 'zh' ? '城市分布 (Top 10)' : 'City Distribution (Top 10)'}</h3>
          {Object.keys(stats.cityDistribution).length === 0 ? (
            <p className="text-industrial-400 text-sm">{locale === 'zh' ? '暂无数据' : 'No data yet'}</p>
          ) : (
            <div className="space-y-3 max-h-[300px] overflow-y-auto">
              {Object.entries(stats.cityDistribution).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([city, count]) => (
                <div key={city} className="flex justify-between items-center">
                  <span className="text-industrial-200 text-sm">{city}</span>
                  <span className="text-accent-cyan text-sm font-medium">{count}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Visitor Class */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {([
          { key: 'browsing' as const, l: locale === 'zh' ? '浏览型' : 'Browsing', l2: locale === 'zh' ? '随意浏览' : 'Casual browsing', color: 'bg-blue-500' },
          { key: 'interested' as const, l: locale === 'zh' ? '兴趣型' : 'Interested', l2: locale === 'zh' ? '深度浏览/咨询' : 'Deep browsing/inquiry', color: 'bg-amber-500' },
          { key: 'ready-to-buy' as const, l: locale === 'zh' ? '意向型' : 'Ready to Buy', l2: locale === 'zh' ? '提交表单/深度聊' : 'Form submitted/deep chat', color: 'bg-green-500' },
        ]).map((cls) => (
          <div key={cls.key} className="gradient-card rounded-xl p-5 text-center">
            <div className={`w-3 h-3 rounded-full ${cls.color} mx-auto mb-3`} />
            <div className="text-2xl font-bold text-white">{stats.visitorClassBreakdown[cls.key] || 0}</div>
            <div className="text-white text-sm font-medium">{cls.l}</div>
            <div className="text-industrial-400 text-xs mt-1">{cls.l2}</div>
          </div>
        ))}
      </div>

      {/* Top Pages */}
      <div className="gradient-card rounded-xl p-5 mb-8">
        <h3 className="text-white font-semibold mb-4">{locale === 'zh' ? '热门页面' : 'Top Pages'}</h3>
        <div className="space-y-2">
          {stats.topPages.map((p, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-industrial-600/20 last:border-0">
              <span className="text-industrial-200 text-sm truncate flex-1 mr-4">{p.pageUrl}</span>
              <span className="text-accent-cyan text-sm font-medium flex-shrink-0">{p.count} {locale === 'zh' ? '次' : 'views'}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Trend */}
      <div className="gradient-card rounded-xl p-5">
        <h3 className="text-white font-semibold mb-4">{locale === 'zh' ? '访问趋势 (30天)' : 'Visit Trend (30 days)'}</h3>
        <div className="flex items-end gap-1 h-40">
          {stats.dailyVisits.map((d) => {
            const max = Math.max(...stats.dailyVisits.map(x => x.count), 1);
            const h = `${(d.count / max * 100).toFixed(0)}%`;
            return (
              <div key={d.date} className="flex-1 flex flex-col items-center justify-end h-full group relative">
                <div className="w-full bg-accent-cyan/30 hover:bg-accent-cyan/60 rounded-t transition-colors" style={{ height: h }} />
                <div className="absolute -bottom-6 text-[9px] text-industrial-500 opacity-0 group-hover:opacity-100 whitespace-nowrap">{d.date} : {d.count}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Users, BookOpen, Activity, TrendingUp, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { ALL_TOPICS, getTopicTitle, getTopicCategory } from '@/visualizers';

export default function AdminPage() {
  const navigate = useNavigate();
  const { user, isAdmin, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && (!user || !isAdmin)) {
      navigate('/');
    }
  }, [user, isAdmin, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-gray-400">加载中...</div>
      </div>
    );
  }

  if (!user || !isAdmin) return null;

  const stats = [
    {
      title: '总用户数',
      value: '156',
      change: '+12%',
      icon: Users,
      color: 'text-blue-400',
      bg: 'bg-blue-600/10',
    },
    {
      title: '今日活跃',
      value: '42',
      change: '+8%',
      icon: Activity,
      color: 'text-emerald-400',
      bg: 'bg-emerald-600/10',
    },
    {
      title: '学习主题数',
      value: String(ALL_TOPICS.length),
      change: '',
      icon: BookOpen,
      color: 'text-purple-400',
      bg: 'bg-purple-600/10',
    },
    {
      title: '总学习时长',
      value: '2,847h',
      change: '+23%',
      icon: TrendingUp,
      color: 'text-amber-400',
      bg: 'bg-amber-600/10',
    },
  ];

  const topicStats = ALL_TOPICS.map((topic, i) => ({
    topic: getTopicTitle(topic),
    category: getTopicCategory(topic),
    views: [320, 285, 198, 245, 310, 267, 420][i],
    avgTime: ['15m', '22m', '28m', '35m', '18m', '20m', '45m'][i],
  }));

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-gray-100">
      {/* Header */}
      <header className="border-b border-gray-800 bg-[#111827]/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-400 hover:text-white hover:bg-gray-800"
              onClick={() => navigate('/')}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3">
              <BarChart3 className="h-5 w-5 text-blue-400" />
              <h1 className="text-lg font-bold text-gray-100">管理后台</h1>
            </div>
          </div>
          <Badge variant="secondary" className="bg-purple-900/40 text-purple-400">
            管理员: {user.name || 'Admin'}
          </Badge>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.title} className="bg-[#111827] border-gray-800">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-lg ${stat.bg}`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  {stat.change && (
                    <span className="text-xs text-emerald-400 bg-emerald-900/30 px-2 py-1 rounded">
                      {stat.change}
                    </span>
                  )}
                </div>
                <div className="mt-4">
                  <p className="text-2xl font-bold text-gray-100">{stat.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{stat.title}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Topic stats table */}
        <Card className="bg-[#111827] border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-100 text-lg">主题学习统计</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">
                      主题
                    </th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">
                      分类
                    </th>
                    <th className="text-right py-3 px-4 text-xs font-semibold text-gray-500 uppercase">
                      浏览次数
                    </th>
                    <th className="text-right py-3 px-4 text-xs font-semibold text-gray-500 uppercase">
                      平均用时
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {topicStats.map((t, i) => (
                    <tr
                      key={i}
                      className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors"
                    >
                      <td className="py-3 px-4 text-sm text-gray-200">{t.topic}</td>
                      <td className="py-3 px-4">
                        <Badge
                          variant="secondary"
                          className="text-[10px] bg-white/10 text-gray-300"
                        >
                          {t.category}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-300 text-right font-mono">
                        {t.views}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-300 text-right font-mono">
                        {t.avgTime}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

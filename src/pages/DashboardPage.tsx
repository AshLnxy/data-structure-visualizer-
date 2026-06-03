import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import {
  ArrowLeft,
  BookOpen,
  Clock,
  Trophy,
  RotateCcw,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/hooks/useAuth';
import { ALL_TOPICS, getTopicTitle, getTopicDifficulty } from '@/visualizers';

// Mock learning progress data
const mockProgress: Record<string, { completed: number; total: number; timeSpent: number }> = {
  array: { completed: 24, total: 24, timeSpent: 15 },
  linkedlist: { completed: 18, total: 24, timeSpent: 22 },
  circular: { completed: 12, total: 24, timeSpent: 18 },
  doubly: { completed: 8, total: 24, timeSpent: 25 },
  stack: { completed: 20, total: 24, timeSpent: 16 },
  queue: { completed: 16, total: 24, timeSpent: 19 },
  recursion: { completed: 6, total: 24, timeSpent: 42 },
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/login');
    }
  }, [user, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-gray-400">加载中...</div>
      </div>
    );
  }

  if (!user) return null;

  const completedTopics = ALL_TOPICS.filter(
    (t) => (mockProgress[t]?.completed || 0) >= (mockProgress[t]?.total || 24)
  ).length;

  const totalTimeSpent = Object.values(mockProgress).reduce((sum, p) => sum + p.timeSpent, 0);

  const stats = [
    {
      title: '已完成主题',
      value: `${completedTopics}/${ALL_TOPICS.length}`,
      icon: Trophy,
      color: 'text-amber-400',
      bg: 'bg-amber-600/10',
    },
    {
      title: '学习时长',
      value: `${totalTimeSpent}m`,
      icon: Clock,
      color: 'text-blue-400',
      bg: 'bg-blue-600/10',
    },
    {
      title: '总完成度',
      value: `${Math.round(
        (Object.values(mockProgress).reduce((s, p) => s + p.completed, 0) /
          Object.values(mockProgress).reduce((s, p) => s + p.total, 0)) *
          100
      )}%`,
      icon: BookOpen,
      color: 'text-emerald-400',
      bg: 'bg-emerald-600/10',
    },
  ];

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
            <h1 className="text-lg font-bold text-gray-100">学习仪表盘</h1>
          </div>
          <Badge variant="secondary" className="bg-blue-900/40 text-blue-400">
            {user.name || '学习者'}
          </Badge>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.title} className="bg-[#111827] border-gray-800">
              <CardContent className="p-5">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-lg ${stat.bg}`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-gray-100">{stat.value}</p>
                    <p className="text-xs text-gray-500">{stat.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Progress List */}
        <Card className="bg-[#111827] border-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-100 text-lg">学习进度</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {ALL_TOPICS.map((topic) => {
              const progress = mockProgress[topic];
              const pct = progress
                ? Math.round((progress.completed / progress.total) * 100)
                : 0;
              const diff = getTopicDifficulty(topic);
              const diffColor =
                diff === '简单'
                  ? 'text-green-400 bg-green-900/30'
                  : diff === '中等'
                  ? 'text-yellow-400 bg-yellow-900/30'
                  : 'text-red-400 bg-red-900/30';

              return (
                <div key={topic} className="group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-200">
                        {getTopicTitle(topic)}
                      </span>
                      <Badge variant="secondary" className={`text-[10px] ${diffColor}`}>
                        {diff}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-500 font-mono">
                        {progress?.completed || 0}/{progress?.total || 24} 步
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs text-blue-400 hover:text-blue-300 hover:bg-blue-900/20 gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => navigate(`/visualizer/${topic}`)}
                      >
                        {pct === 100 ? (
                          <>
                            <RotateCcw className="h-3 w-3" />
                            复习
                          </>
                        ) : (
                          <>
                            继续
                            <ChevronRight className="h-3 w-3" />
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                  <Progress
                    value={pct}
                    className="h-2 bg-gray-800"
                  />
                  <div className="flex justify-between mt-1">
                    <span className="text-[10px] text-gray-600">
                      已用时 {progress?.timeSpent || 0}m
                    </span>
                    <span className="text-[10px] text-gray-600">{pct}%</span>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

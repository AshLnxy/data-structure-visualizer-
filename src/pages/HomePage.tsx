import { useNavigate } from 'react-router';
import { Code2, BarChart3, Settings, LogIn, LogOut, User, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import TopicCard from '@/components/TopicCard';
import { ALL_TOPICS } from '@/visualizers';
import { useAuth } from '@/hooks/useAuth';

export default function HomePage() {
  const navigate = useNavigate();
  const { user, isAdmin, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-gray-100">
      {/* Navbar */}
      <nav className="border-b border-gray-800 bg-[#111827]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600/20 rounded-lg">
              <Code2 className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-100">数据结构可视化</h1>
              <p className="text-[10px] text-gray-500 -mt-0.5">Data Structure Visualizer</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isAdmin && (
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-white hover:bg-gray-800 gap-1.5"
                onClick={() => navigate('/admin')}
              >
                <Shield className="h-4 w-4" />
                <span className="hidden sm:inline">管理后台</span>
              </Button>
            )}
            {user ? (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-400 hover:text-white hover:bg-gray-800 gap-1.5"
                  onClick={() => navigate('/dashboard')}
                >
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">{user.name || '用户'}</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-400 hover:text-white hover:bg-gray-800 gap-1.5"
                  onClick={logout}
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">退出</span>
                </Button>
              </>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-white hover:bg-gray-800 gap-1.5"
                onClick={() => navigate('/login')}
              >
                <LogIn className="h-4 w-4" />
                <span>登录</span>
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="/hero-bg.jpg"
            alt=""
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/60 via-transparent to-[#0A0A0A]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-20 sm:py-28 text-center">
          <Badge
            variant="secondary"
            className="mb-6 bg-blue-900/30 text-blue-300 border border-blue-800/50"
          >
            交互式学习平台
          </Badge>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            看见代码的灵魂
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              理解数据的结构
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            通过逐步动画演示，深入理解每种数据结构的内部工作原理。
            <br className="hidden sm:block" />
            代码执行一行，动画前进一步。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-base rounded-xl shadow-lg shadow-blue-900/30"
              onClick={() => {
                const el = document.getElementById('topics');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              开始学习
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-gray-700 text-gray-300 hover:bg-gray-800 px-8 py-6 text-base rounded-xl"
              onClick={() => navigate('/visualizer/array')}
            >
              快速体验
            </Button>
          </div>
        </div>
      </section>

      {/* Topics Grid */}
      <section id="topics" className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-2xl font-bold text-gray-100 mb-1">选择数据结构</h3>
            <p className="text-sm text-gray-500">7种核心数据结构，逐行代码动画演示</p>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500">
            <BarChart3 className="h-4 w-4" />
            <span>共 {ALL_TOPICS.length} 个主题</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {ALL_TOPICS.map((topic) => (
            <TopicCard key={topic} topic={topic} />
          ))}
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="max-w-7xl mx-auto px-4 py-16 border-t border-gray-800/50">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Code2 className="h-6 w-6 text-blue-400" />
            </div>
            <h4 className="text-lg font-bold text-gray-100 mb-2">代码与动画同步</h4>
            <p className="text-sm text-gray-500 leading-relaxed">
              每行代码执行时，Canvas 动画实时展示对应的数据变化，直观理解算法执行流程
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-purple-600/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Settings className="h-6 w-6 text-purple-400" />
            </div>
            <h4 className="text-lg font-bold text-gray-100 mb-2">完全可控</h4>
            <p className="text-sm text-gray-500 leading-relaxed">
              支持播放、暂停、单步前进后退、速度调节，按照自己的节奏学习每个细节
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-emerald-600/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="h-6 w-6 text-emerald-400" />
            </div>
            <h4 className="text-lg font-bold text-gray-100 mb-2">学习进度追踪</h4>
            <p className="text-sm text-gray-500 leading-relaxed">
              登录后自动记录学习进度，随时回顾已学内容，系统化掌握数据结构知识
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-600">
            数据结构与算法可视化平台 - 让代码可见，让学习更简单
          </p>
        </div>
      </footer>
    </div>
  );
}

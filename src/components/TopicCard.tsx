import { useNavigate } from 'react-router';
import {
  Layers,
  List,
  CircleDot,
  ArrowLeftRight,
  SquareStack,
  ArrowDownUp,
  GitFork,
} from 'lucide-react';
import type { VisualizerType } from '@/visualizers';
import {
  getTopicTitle,
  getTopicDescription,
  getTopicCategory,
  getTopicDifficulty,
} from '@/visualizers';
import { Badge } from '@/components/ui/badge';

const iconMap: Record<VisualizerType, React.ReactNode> = {
  array: <Layers className="h-8 w-8" />,
  linkedlist: <List className="h-8 w-8" />,
  circular: <CircleDot className="h-8 w-8" />,
  doubly: <ArrowLeftRight className="h-8 w-8" />,
  stack: <SquareStack className="h-8 w-8" />,
  queue: <ArrowDownUp className="h-8 w-8" />,
  recursion: <GitFork className="h-8 w-8" />,
};

const colorMap: Record<VisualizerType, string> = {
  array: 'from-blue-600/20 to-blue-800/10 border-blue-700/30 text-blue-400',
  linkedlist: 'from-purple-600/20 to-purple-800/10 border-purple-700/30 text-purple-400',
  circular: 'from-pink-600/20 to-pink-800/10 border-pink-700/30 text-pink-400',
  doubly: 'from-teal-600/20 to-teal-800/10 border-teal-700/30 text-teal-400',
  stack: 'from-emerald-600/20 to-emerald-800/10 border-emerald-700/30 text-emerald-400',
  queue: 'from-amber-600/20 to-amber-800/10 border-amber-700/30 text-amber-400',
  recursion: 'from-rose-600/20 to-rose-800/10 border-rose-700/30 text-rose-400',
};

interface TopicCardProps {
  topic: VisualizerType;
}

export default function TopicCard({ topic }: TopicCardProps) {
  const navigate = useNavigate();
  const title = getTopicTitle(topic);
  const desc = getTopicDescription(topic);
  const category = getTopicCategory(topic);
  const difficulty = getTopicDifficulty(topic);

  const diffColor =
    difficulty === '简单'
      ? 'bg-green-900/40 text-green-400'
      : difficulty === '中等'
      ? 'bg-yellow-900/40 text-yellow-400'
      : 'bg-red-900/40 text-red-400';

  return (
    <div
      onClick={() => navigate(`/visualizer/${topic}`)}
      className={`group relative p-6 rounded-xl border bg-gradient-to-br ${colorMap[topic]} 
        cursor-pointer transition-all duration-300 
        hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-900/20
        active:scale-[0.98]`}
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

      <div className="relative">
        {/* Icon */}
        <div className="mb-4 p-3 rounded-lg bg-black/30 w-fit">
          {iconMap[topic]}
        </div>

        {/* Category & Difficulty */}
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="secondary" className="text-[10px] bg-white/10 text-gray-300">
            {category}
          </Badge>
          <Badge variant="secondary" className={`text-[10px] ${diffColor}`}>
            {difficulty}
          </Badge>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-100 mb-2 group-hover:text-white transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
          {desc}
        </p>

        {/* Arrow */}
        <div className="mt-4 flex items-center text-xs text-gray-500 group-hover:text-gray-300 transition-colors">
          <span>开始演示</span>
          <svg
            className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
}

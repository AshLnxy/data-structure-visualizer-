import { useMemo } from 'react';
import { createVisualizer, type VisualizerType } from '@/visualizers';

interface CodePanelProps {
  topic: VisualizerType;
  currentLine: number;
  explanation: string;
}

export default function CodePanel({ topic, currentLine, explanation }: CodePanelProps) {
  const code = useMemo(() => {
    const viz = createVisualizer(topic);
    return viz.getCode();
  }, [topic]);

  return (
    <div className="flex flex-col h-full bg-[#111827] rounded-xl border border-gray-800 overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-800 bg-[#1a2236]">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="ml-2 text-xs text-gray-400 font-mono">source.c</span>
        </div>
      </div>

      {/* Code area */}
      <div className="flex-1 overflow-auto p-0">
        <div className="font-mono text-sm">
          {code.map((line, idx) => (
            <div
              key={idx}
              className={`flex px-4 py-[3px] transition-colors duration-200 ${
                idx === currentLine
                  ? 'bg-yellow-900/30 border-l-2 border-yellow-500'
                  : 'border-l-2 border-transparent hover:bg-gray-800/50'
              }`}
            >
              <span className="w-8 text-right text-gray-600 select-none mr-4 text-xs leading-6">
                {idx + 1}
              </span>
              <span className={`flex-1 leading-6 ${
                idx === currentLine ? 'text-yellow-100' : 'text-gray-300'
              }`}>
                {line.line || ' '}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Explanation panel */}
      <div className="px-4 py-3 border-t border-gray-800 bg-[#1a2236] min-h-[60px]">
        <div className="flex items-start gap-2">
          <span className="text-blue-400 text-xs mt-0.5">&#9654;</span>
          <p className="text-sm text-blue-200 leading-relaxed">
            {explanation || '准备开始...'}
          </p>
        </div>
      </div>
    </div>
  );
}

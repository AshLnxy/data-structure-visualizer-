import { Play, Pause, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import type { PlayState } from '@/types/visualizer';

interface ControlBarProps {
  playState: PlayState;
  currentStep: number;
  totalSteps: number;
  speed: number;
  onPlay: () => void;
  onPause: () => void;
  onReset: () => void;
  onStepForward: () => void;
  onStepBackward: () => void;
  onSpeedChange: (speed: number) => void;
}

export default function ControlBar({
  playState,
  currentStep,
  totalSteps,
  speed,
  onPlay,
  onPause,
  onReset,
  onStepForward,
  onStepBackward,
  onSpeedChange,
}: ControlBarProps) {
  const progress = totalSteps > 0 ? ((currentStep + 1) / totalSteps) * 100 : 0;

  return (
    <div className="flex flex-col gap-3 p-4 bg-[#111827] rounded-xl border border-gray-800">
      {/* Progress bar */}
      <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center justify-between">
        {/* Controls */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 text-gray-400 hover:text-white hover:bg-gray-800"
            onClick={onReset}
            title="重置"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 text-gray-400 hover:text-white hover:bg-gray-800"
            onClick={onStepBackward}
            title="上一步"
          >
            <SkipBack className="h-4 w-4" />
          </Button>

          {playState === 'playing' ? (
            <Button
              variant="default"
              size="icon"
              className="h-10 w-10 bg-blue-600 hover:bg-blue-700 text-white rounded-full"
              onClick={onPause}
              title="暂停"
            >
              <Pause className="h-5 w-5" />
            </Button>
          ) : (
            <Button
              variant="default"
              size="icon"
              className="h-10 w-10 bg-blue-600 hover:bg-blue-700 text-white rounded-full"
              onClick={onPlay}
              title="播放"
            >
              <Play className="h-5 w-5 ml-0.5" />
            </Button>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 text-gray-400 hover:text-white hover:bg-gray-800"
            onClick={onStepForward}
            title="下一步"
          >
            <SkipForward className="h-4 w-4" />
          </Button>
        </div>

        {/* Step counter */}
        <div className="text-sm font-mono text-gray-400">
          <span className="text-blue-400">{currentStep + 1}</span>
          <span className="mx-1">/</span>
          <span>{totalSteps}</span>
        </div>

        {/* Speed control */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500">速度</span>
          <Slider
            className="w-24"
            min={0.5}
            max={3}
            step={0.5}
            value={[speed]}
            onValueChange={(v) => onSpeedChange(v[0])}
          />
          <span className="text-xs font-mono text-gray-400 w-8">{speed}x</span>
        </div>
      </div>
    </div>
  );
}

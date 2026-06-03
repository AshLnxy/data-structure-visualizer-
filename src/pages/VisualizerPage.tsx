import { useEffect, useRef, useCallback, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import CanvasStage from '@/components/CanvasStage';
import CodePanel from '@/components/CodePanel';
import ControlBar from '@/components/ControlBar';
import VariableMonitor from '@/components/VariableMonitor';
import {
  createVisualizer,
  type VisualizerType,
  getTopicTitle,
  getTopicDescription,
  getTopicDifficulty,
  getTopicCategory,
} from '@/visualizers';
import { useVisualizerStore } from '@/stores/visualizerStore';

export default function VisualizerPage() {
  const { topic } = useParams<{ topic: string }>();
  const navigate = useNavigate();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const {
    playState,
    currentStep,
    speed,
    currentLine,
    variables,
    explanation,
    setTopic,
    setPlayState,
    setSpeed,
    nextStep,
    prevStep,
    reset,
  } = useVisualizerStore();

  const validTopic = (topic as VisualizerType) || 'stack';
  const viz = useMemo(() => createVisualizer(validTopic), [validTopic]);
  const totalSteps = useMemo(() => viz.getTotalSteps(), [viz]);

  useEffect(() => {
    setTopic(validTopic);
    useVisualizerStore.setState({ totalSteps });
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [validTopic, setTopic, totalSteps]);

  // Auto-play logic
  useEffect(() => {
    if (playState === 'playing') {
      const interval = setInterval(() => {
        useVisualizerStore.getState().nextStep();
      }, 1500 / speed);
      intervalRef.current = interval;
      return () => clearInterval(interval);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, [playState, speed]);

  // Sync code line with step
  useEffect(() => {
    const code = viz.getCode();
    if (currentStep >= 0 && currentStep < totalSteps) {
      // Find the corresponding code line for this step
      const lineIndex = Math.min(currentStep, code.length - 1);
      useVisualizerStore.setState({
        currentLine: lineIndex,
        explanation: code[lineIndex]?.explanation || '',
      });
    }
  }, [currentStep, totalSteps, viz]);

  // Check finished
  useEffect(() => {
    if (currentStep >= totalSteps - 1) {
      setPlayState('finished');
    }
  }, [currentStep, totalSteps, setPlayState]);

  const handlePlay = useCallback(() => {
    if (currentStep >= totalSteps - 1) {
      reset();
    }
    setPlayState('playing');
  }, [currentStep, totalSteps, reset, setPlayState]);

  const handlePause = useCallback(() => {
    setPlayState('paused');
  }, [setPlayState]);

  const handleReset = useCallback(() => {
    reset();
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, [reset]);

  const handleStepForward = useCallback(() => {
    setPlayState('paused');
    nextStep();
  }, [nextStep, setPlayState]);

  const handleStepBackward = useCallback(() => {
    setPlayState('paused');
    prevStep();
  }, [prevStep, setPlayState]);

  const diffColor =
    getTopicDifficulty(validTopic) === '简单'
      ? 'bg-green-900/40 text-green-400'
      : getTopicDifficulty(validTopic) === '中等'
      ? 'bg-yellow-900/40 text-yellow-400'
      : 'bg-red-900/40 text-red-400';

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-gray-100">
      {/* Header */}
      <header className="border-b border-gray-800 bg-[#111827]/80 backdrop-blur-sm">
        <div className="max-w-[1600px] mx-auto px-4 py-3 flex items-center justify-between">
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
              <BookOpen className="h-5 w-5 text-blue-400" />
              <div>
                <h1 className="text-lg font-bold text-gray-100">
                  {getTopicTitle(validTopic)}
                </h1>
                <p className="text-xs text-gray-500 hidden sm:block">
                  {getTopicDescription(validTopic)}
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-[10px] bg-white/10 text-gray-300">
              {getTopicCategory(validTopic)}
            </Badge>
            <Badge variant="secondary" className={`text-[10px] ${diffColor}`}>
              {getTopicDifficulty(validTopic)}
            </Badge>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="max-w-[1600px] mx-auto px-4 py-4">
        <div className={`flex gap-4 ${isMobile ? 'flex-col' : 'flex-row'} h-[calc(100vh-140px)]`}>
          {/* Left panel: Code */}
          <div className={`${isMobile ? 'h-[400px]' : 'w-[420px] flex-shrink-0'} flex flex-col gap-3`}>
            <div className="flex-1 min-h-0">
              <CodePanel
                topic={validTopic}
                currentLine={currentLine}
                explanation={explanation}
              />
            </div>

            {/* Variable Monitor */}
            <div className="flex-shrink-0">
              <VariableMonitor variables={variables} />
            </div>

            {/* Control Bar */}
            <div className="flex-shrink-0">
              <ControlBar
                playState={playState}
                currentStep={currentStep}
                totalSteps={totalSteps}
                speed={speed}
                onPlay={handlePlay}
                onPause={handlePause}
                onReset={handleReset}
                onStepForward={handleStepForward}
                onStepBackward={handleStepBackward}
                onSpeedChange={setSpeed}
              />
            </div>
          </div>

          {/* Right panel: Canvas Animation */}
          <div className="flex-1 min-h-0">
            <CanvasStage topic={validTopic} step={currentStep} />
          </div>
        </div>
      </div>
    </div>
  );
}

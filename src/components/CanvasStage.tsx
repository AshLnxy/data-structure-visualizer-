import { useRef, useEffect } from 'react';
import { createVisualizer, type VisualizerType } from '@/visualizers';
import { BaseVisualizer } from '@/visualizers/BaseVisualizer';

interface CanvasStageProps {
  topic: VisualizerType;
  step: number;
}

export default function CanvasStage({ topic, step }: CanvasStageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const vizRef = useRef<BaseVisualizer | null>(null);
  const topicRef = useRef<VisualizerType>(topic);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Create new visualizer if topic changed
    if (topicRef.current !== topic || !vizRef.current) {
      if (vizRef.current) {
        vizRef.current.destroy();
      }
      const viz = createVisualizer(topic);
      viz.init(canvasRef.current);
      vizRef.current = viz;
      topicRef.current = topic;
    }

    // Apply step
    if (vizRef.current) {
      vizRef.current.setStep(step);
    }
  }, [topic]);

  useEffect(() => {
    if (vizRef.current) {
      vizRef.current.setStep(step);
    }
  }, [step]);

  useEffect(() => {
    const handleResize = () => {
      if (vizRef.current) {
        vizRef.current.resize();
        vizRef.current.setStep(step);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [step]);

  return (
    <div className="relative w-full h-full bg-[#0A0A0A] rounded-xl overflow-hidden border border-gray-800">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: 'block' }}
      />
    </div>
  );
}

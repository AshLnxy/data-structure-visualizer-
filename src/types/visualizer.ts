export interface CodeLine {
  line: string;
  explanation: string;
}

export interface VisualizerStep {
  lineIndex: number;
  variables: Record<string, string | number>;
  explanation: string;
}

export interface TopicConfig {
  key: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  icon: string;
  code: CodeLine[];
  steps: VisualizerStep[];
}

export interface NodeState {
  id: string;
  value: string | number;
  x: number;
  y: number;
  width: number;
  height: number;
  opacity: number;
  color: string;
  scale: number;
  highlighted: boolean;
}

export interface ArrowState {
  from: string;
  to: string;
  color: string;
  opacity: number;
  label?: string;
  dashed?: boolean;
}

export interface VisualizerState {
  nodes: NodeState[];
  arrows: ArrowState[];
  currentNodeId?: string;
  message: string;
}

export type PlayState = 'idle' | 'playing' | 'paused' | 'finished';

export interface VisualizerStore {
  currentTopic: string | null;
  playState: PlayState;
  currentStep: number;
  totalSteps: number;
  speed: number;
  currentLine: number;
  variables: Record<string, string | number>;
  explanation: string;
  setTopic: (topic: string) => void;
  setPlayState: (state: PlayState) => void;
  setStep: (step: number) => void;
  setSpeed: (speed: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  reset: () => void;
}

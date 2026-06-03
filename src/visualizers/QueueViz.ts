import { BaseVisualizer } from './BaseVisualizer';
import type { NodeState } from '@/types/visualizer';

export class QueueViz extends BaseVisualizer {
  private queueData: number[] = [10, 20, 30];
  private front = 0;
  private rear = 2;
  private operation = 'init';
  private enqueueVal = 0;
  private highlightIdx = -1;

  getTotalSteps() { return 24; }

  getCode() {
    return [
      { line: '#define MAX_SIZE 100', explanation: '定义队列的最大容量' },
      { line: 'typedef struct {', explanation: '定义队列的结构体' },
      { line: '    int data[MAX_SIZE];', explanation: '存储数据的数组' },
      { line: '    int front, rear;', explanation: '队头指针和队尾指针' },
      { line: '} Queue;', explanation: '结构体类型别名' },
      { line: '', explanation: '' },
      { line: 'void enqueue(Queue *q, int val) {', explanation: '入队操作函数' },
      { line: '    if (q->rear >= MAX_SIZE - 1) {', explanation: '检查队列是否已满' },
      { line: '        printf("Queue Full!");', explanation: '队列已满错误提示' },
      { line: '        return;', explanation: '无法入队，直接返回' },
      { line: '    }', explanation: '结束判断' },
      { line: '    q->rear++;', explanation: '队尾指针后移' },
      { line: '    q->data[q->rear] = val;', explanation: '将值存入队尾位置' },
      { line: '}', explanation: '函数结束' },
      { line: '', explanation: '' },
      { line: 'int dequeue(Queue *q) {', explanation: '出队操作函数' },
      { line: '    if (q->front > q->rear) {', explanation: '检查队列是否为空' },
      { line: '        printf("Queue Empty!");', explanation: '空队列错误提示' },
      { line: '        return -1;', explanation: '返回错误值' },
      { line: '    }', explanation: '结束判断' },
      { line: '    int val = q->data[q->front];', explanation: '取出队头元素' },
      { line: '    q->front++;', explanation: '队头指针后移' },
      { line: '    return val;', explanation: '返回队头值' },
      { line: '}', explanation: '函数结束' },
    ];
  }

  applyStep(stepIndex: number) {
    const steps: Record<number, () => void> = {
      0: () => { this.operation = 'init'; this.front = 0; this.rear = -1; this.queueData = []; this.message = '初始化队列结构'; },
      1: () => { this.operation = 'struct'; this.message = '定义队列结构体'; },
      2: () => { this.operation = 'data'; this.message = 'data数组存储队列元素'; },
      3: () => { this.operation = 'pointers'; this.message = 'front指向队头，rear指向队尾'; },
      4: () => { this.operation = 'typedef'; this.message = '类型别名定义完成'; },
      5: () => { this.operation = 'idle'; this.message = ''; },
      6: () => { this.operation = 'enq_func'; this.enqueueVal = 10; this.message = '调用enqueue函数，准备入队10'; },
      7: () => { this.operation = 'check_full'; this.message = '检查队列是否已满: rear=-1 < 99'; },
      8: () => { this.operation = 'not_full'; this.message = '队列未满，可以继续入队'; },
      9: () => { this.operation = 'skip_error'; this.message = ''; },
      10: () => { this.operation = 'end_check'; this.message = ''; },
      11: () => { this.operation = 'rear_inc'; this.rear = 0; this.message = 'rear++: 队尾指针变为0'; },
      12: () => { this.operation = 'store'; this.queueData = [10]; this.highlightIdx = 0; this.message = 'data[0]=10: 元素10入队'; },
      13: () => { this.operation = 'enq_end'; this.message = '入队完成'; },
      14: () => { this.operation = 'idle'; this.message = ''; },
      15: () => { this.operation = 'enq_func'; this.enqueueVal = 20; this.message = '调用enqueue函数，准备入队20'; },
      16: () => { this.operation = 'check_full'; this.message = '检查队列是否已满: rear=0 < 99'; },
      17: () => { this.operation = 'rear_inc'; this.rear = 1; this.message = 'rear++: 队尾指针变为1'; },
      18: () => { this.operation = 'store'; this.queueData = [10, 20]; this.highlightIdx = 1; this.message = 'data[1]=20: 元素20入队'; },
      19: () => { this.operation = 'enq_end'; this.message = '入队完成'; },
      20: () => { this.operation = 'deq_func'; this.message = '调用dequeue函数，准备出队'; },
      21: () => { this.operation = 'check_empty'; this.message = '检查队列是否为空: front=0 <= rear=1'; },
      22: () => { this.operation = 'get_val'; this.message = '取出队头元素: val=10'; this.highlightIdx = 0; },
      23: () => { this.operation = 'front_inc'; this.front = 1; this.message = 'front++: 队头指针变为1，10出队'; this.queueData = [10, 20]; },
    };
    steps[stepIndex]?.();
    this.buildNodes();
  }

  private buildNodes() {
    const startX = this.width * 0.15;
    const centerY = this.height / 2;
    const nodeW = 70;
    const nodeH = 50;
    const gap = 8;

    this.nodes = [];
    this.arrows = [];

    for (let i = 0; i < this.queueData.length; i++) {
      const isFront = i === this.front;
      const isRear = i === this.rear;
      const isHighlighted = i === this.highlightIdx;
      const node: NodeState = {
        id: `queue_${i}`,
        value: this.queueData[i],
        x: startX + i * (nodeW + gap) + nodeW / 2,
        y: centerY,
        width: nodeW,
        height: nodeH,
        opacity: 1,
        color: isFront ? '#10B981' : isRear ? '#8B5CF6' : '#3B82F6',
        scale: isHighlighted ? 1.1 : 1,
        highlighted: isFront || isRear || isHighlighted,
      };
      this.nodes.push(node);
    }

    // Front pointer
    if (this.front >= 0 && this.front < this.queueData.length) {
      this.nodes.push({
        id: 'front_label',
        value: '',
        x: startX + this.front * (nodeW + gap) + nodeW / 2,
        y: centerY - nodeH / 2 - 35,
        width: 50,
        height: 25,
        opacity: 1,
        color: '#10B981',
        scale: 1,
        highlighted: true,
      });
      this.arrows.push({
        from: 'front_label',
        to: `queue_${this.front}`,
        color: '#10B981',
        opacity: 1,
        label: `front=${this.front}`,
      });
    }

    // Rear pointer
    if (this.rear >= 0 && this.rear < this.queueData.length) {
      this.nodes.push({
        id: 'rear_label',
        value: '',
        x: startX + this.rear * (nodeW + gap) + nodeW / 2,
        y: centerY + nodeH / 2 + 35,
        width: 50,
        height: 25,
        opacity: 1,
        color: '#8B5CF6',
        scale: 1,
        highlighted: true,
      });
      this.arrows.push({
        from: `queue_${this.rear}`,
        to: 'rear_label',
        color: '#8B5CF6',
        opacity: 1,
        label: `rear=${this.rear}`,
      });
    }
  }
}

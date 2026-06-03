import { BaseVisualizer } from './BaseVisualizer';
import type { NodeState } from '@/types/visualizer';

export class StackViz extends BaseVisualizer {
  private stackData: number[] = [30, 20, 10];
  private operation = 'init';
  private highlightIndex = -1;
  private topIndex = 2;
  private pushValue = 0;
  private animOffset = 0;

  getTotalSteps() { return 24; }

  getCode() {
    return [
      { line: '#define MAX_SIZE 100', explanation: '定义栈的最大容量' },
      { line: 'typedef struct {', explanation: '定义栈的结构体' },
      { line: '    int data[MAX_SIZE];', explanation: '存储数据的数组' },
      { line: '    int top;', explanation: '栈顶指针，-1表示空栈' },
      { line: '} Stack;', explanation: '结构体类型别名' },
      { line: '', explanation: '' },
      { line: 'void push(Stack *s, int val) {', explanation: '入栈操作函数' },
      { line: '    if (s->top >= MAX_SIZE - 1) {', explanation: '检查栈是否已满' },
      { line: '        printf("Stack Overflow!");', explanation: '溢出错误提示' },
      { line: '        return;', explanation: '无法入栈，直接返回' },
      { line: '    }', explanation: '结束判断' },
      { line: '    s->top++;', explanation: '栈顶指针上移' },
      { line: '    s->data[s->top] = val;', explanation: '将值存入栈顶位置' },
      { line: '}', explanation: '函数结束' },
      { line: '', explanation: '' },
      { line: 'int pop(Stack *s) {', explanation: '出栈操作函数' },
      { line: '    if (s->top < 0) {', explanation: '检查栈是否为空' },
      { line: '        printf("Stack Empty!");', explanation: '空栈错误提示' },
      { line: '        return -1;', explanation: '返回错误值' },
      { line: '    }', explanation: '结束判断' },
      { line: '    int val = s->data[s->top];', explanation: '取出栈顶元素' },
      { line: '    s->top--;', explanation: '栈顶指针下移' },
      { line: '    return val;', explanation: '返回栈顶值' },
      { line: '}', explanation: '函数结束' },
    ];
  }

  applyStep(stepIndex: number) {
    this.animOffset = 0;
    const steps: Record<number, () => void> = {
      0: () => { this.operation = 'init'; this.highlightIndex = -1; this.message = '初始化栈结构'; },
      1: () => { this.operation = 'struct'; this.message = '定义结构体'; },
      2: () => { this.operation = 'data'; this.message = 'data数组存储栈元素'; },
      3: () => { this.operation = 'top_ptr'; this.message = 'top指向栈顶，初始为-1'; this.topIndex = -1; },
      4: () => { this.operation = 'typedef'; this.message = '类型别名定义完成'; },
      5: () => { this.operation = 'idle'; this.message = ''; },
      6: () => { this.operation = 'push_func'; this.pushValue = 40; this.message = '调用push函数，准备入栈40'; },
      7: () => { this.operation = 'check_full'; this.message = '检查栈是否已满: top=-1 < 99'; },
      8: () => { this.operation = 'not_full'; this.message = '栈未满，可以继续入栈'; },
      9: () => { this.operation = 'skip_error'; this.message = ''; },
      10: () => { this.operation = 'end_check'; this.message = ''; },
      11: () => { this.operation = 'top_inc'; this.topIndex = 0; this.message = 'top++: 栈顶指针变为0'; },
      12: () => { this.operation = 'store'; this.stackData = [40]; this.highlightIndex = 0; this.message = 'data[0]=40: 元素40入栈'; },
      13: () => { this.operation = 'push_end'; this.message = '入栈完成'; },
      14: () => { this.operation = 'idle'; this.message = ''; },
      15: () => { this.operation = 'push_func'; this.pushValue = 50; this.message = '调用push函数，准备入栈50'; },
      16: () => { this.operation = 'check_full'; this.message = '检查栈是否已满: top=0 < 99'; },
      17: () => { this.operation = 'top_inc'; this.topIndex = 1; this.message = 'top++: 栈顶指针变为1'; },
      18: () => { this.operation = 'store'; this.stackData = [40, 50]; this.highlightIndex = 1; this.message = 'data[1]=50: 元素50入栈'; },
      19: () => { this.operation = 'push_end'; this.message = '入栈完成'; },
      20: () => { this.operation = 'pop_func'; this.message = '调用pop函数，准备出栈'; },
      21: () => { this.operation = 'check_empty'; this.message = '检查栈是否为空: top=1 >= 0'; },
      22: () => { this.operation = 'get_val'; this.message = '取出栈顶元素: val=50'; },
      23: () => { this.operation = 'top_dec'; this.topIndex = 0; this.stackData = [40]; this.highlightIndex = 0; this.message = 'top--: 栈顶指针变为0，50出栈'; },
    };
    steps[stepIndex]?.();
    this.buildNodes();
  }

  private buildNodes() {
    const centerX = this.width / 2;
    const baseY = this.height * 0.75;
    const nodeW = 80;
    const nodeH = 50;
    const gap = 4;

    this.nodes = [];
    this.arrows = [];

    // Draw container outline
    const containerH = (nodeH + gap) * 5 + gap;
    const containerW = nodeW + 30;

    // Container border (visual only, not a node)
    if (this.ctx) {
      this.ctx.save();
      this.ctx.strokeStyle = '#3B82F680';
      this.ctx.lineWidth = 2;
      this.ctx.setLineDash([4, 4]);
      this.ctx.strokeRect(centerX - containerW / 2, baseY - containerH, containerW, containerH);
      this.ctx.setLineDash([]);
      this.ctx.restore();
    }

    // Stack nodes (bottom to top)
    for (let i = 0; i < this.stackData.length; i++) {
      const isTop = i === this.stackData.length - 1;
      const y = baseY - (this.stackData.length - 1 - i) * (nodeH + gap) - nodeH / 2;
      const node: NodeState = {
        id: `stack_${i}`,
        value: this.stackData[i],
        x: centerX,
        y: y,
        width: nodeW,
        height: nodeH,
        opacity: 1,
        color: isTop ? '#10B981' : '#3B82F6',
        scale: isTop ? 1.05 : 1,
        highlighted: isTop || i === this.highlightIndex,
      };
      this.nodes.push(node);
    }

    // Top pointer
    if (this.topIndex >= 0 && this.stackData.length > 0) {
      const topNode = this.nodes.find(n => n.id === `stack_${this.stackData.length - 1}`);
      if (topNode) {
        this.arrows.push({
          from: 'top_label',
          to: topNode.id,
          color: '#F59E0B',
          opacity: 1,
          label: `top=${this.topIndex}`,
        });
      }
    }

    // Top pointer label as node
    if (this.topIndex >= 0) {
      this.nodes.push({
        id: 'top_label',
        value: '',
        x: centerX + nodeW / 2 + 50,
        y: baseY - (this.stackData.length - 1) * (nodeH + gap) - nodeH / 2,
        width: 60,
        height: 30,
        opacity: 1,
        color: '#F59E0B',
        scale: 1,
        highlighted: true,
      });
    }
  }

  protected render() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.drawBackground();

    // Draw container
    const centerX = this.width / 2;
    const baseY = this.height * 0.75;
    const nodeW = 80;
    const nodeH = 50;
    const gap = 4;
    const containerH = (nodeH + gap) * 5 + gap;
    const containerW = nodeW + 30;

    this.ctx.save();
    this.ctx.strokeStyle = '#3B82F640';
    this.ctx.lineWidth = 2;
    this.ctx.setLineDash([4, 4]);
    this.ctx.strokeRect(centerX - containerW / 2, baseY - containerH, containerW, containerH);
    this.ctx.setLineDash([]);
    this.ctx.restore();

    this.drawArrows();
    this.drawNodes();
    this.drawMessage();

    // Draw operation label
    if (this.operation === 'push_func' || this.operation === 'store') {
      this.ctx.save();
      this.ctx.fillStyle = '#10B981';
      this.ctx.font = 'bold 13px "JetBrains Mono", monospace';
      this.ctx.textAlign = 'center';
      this.ctx.fillText(`PUSH: ${this.pushValue}`, centerX, baseY - containerH - 20);
      this.ctx.restore();
    } else if (this.operation === 'pop_func' || this.operation === 'top_dec') {
      this.ctx.save();
      this.ctx.fillStyle = '#F43F5E';
      this.ctx.font = 'bold 13px "JetBrains Mono", monospace';
      this.ctx.textAlign = 'center';
      this.ctx.fillText('POP', centerX, baseY - containerH - 20);
      this.ctx.restore();
    }
  }
}

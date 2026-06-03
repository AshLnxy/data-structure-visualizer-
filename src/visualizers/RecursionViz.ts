import { BaseVisualizer } from './BaseVisualizer';
import type { NodeState } from '@/types/visualizer';

interface Frame {
  id: string;
  n: number;
  result: number | null;
  level: number;
  status: 'active' | 'waiting' | 'returned';
}

export class RecursionViz extends BaseVisualizer {
  private frames: Frame[] = [];
  private operation = 'init';
  private highlightFrame = '';
  private callDepth = 0;

  getTotalSteps() { return 24; }

  getCode() {
    return [
      { line: '// 递归计算阶乘 n!', explanation: '阶乘的递归定义' },
      { line: 'int factorial(int n) {', explanation: '阶乘函数定义' },
      { line: '    if (n <= 1) {', explanation: '递归基准条件' },
      { line: '        return 1;', explanation: '0! = 1! = 1' },
      { line: '    }', explanation: '结束基准判断' },
      { line: '    int sub = factorial(n - 1);', explanation: '递归调用，问题规模减1' },
      { line: '    int result = n * sub;', explanation: '合并子问题结果' },
      { line: '    return result;', explanation: '返回当前结果' },
      { line: '}', explanation: '函数结束' },
      { line: '', explanation: '' },
      { line: '// 调用: factorial(4)', explanation: '主函数中调用factorial(4)' },
      { line: '// 递归展开过程:', explanation: '递归调用的展开' },
      { line: '// factorial(4)', explanation: '第1层调用' },
      { line: '//   factorial(3)', explanation: '第2层调用' },
      { line: '//     factorial(2)', explanation: '第3层调用' },
      { line: '//       factorial(1)', explanation: '第4层调用，到达基准条件' },
      { line: '//       return 1', explanation: '1! = 1 返回' },
      { line: '//     return 2 * 1 = 2', explanation: '2! = 2 返回' },
      { line: '//   return 3 * 2 = 6', explanation: '3! = 6 返回' },
      { line: '// return 4 * 6 = 24', explanation: '4! = 24 返回' },
      { line: '', explanation: '' },
      { line: '// 递归核心思想:', explanation: '递归的三个要素' },
      { line: '// 1.基准条件 2.递归调用 3.结果合并', explanation: '缺一不可' },
    ];
  }

  applyStep(stepIndex: number) {
    const steps: Record<number, () => void> = {
      0: () => { this.operation = 'init'; this.frames = []; this.message = '递归：函数调用自身的编程技巧'; },
      1: () => { this.operation = 'func_def'; this.message = 'factorial函数定义：计算n的阶乘'; },
      2: () => { this.operation = 'base_cond'; this.message = '基准条件：递归的终止条件'; },
      3: () => { this.operation = 'base_ret'; this.message = '当n<=1时返回1'; },
      4: () => { this.operation = 'base_end'; this.message = ''; },
      5: () => { this.operation = 'rec_call'; this.message = '递归调用：factorial(n-1)'; },
      6: () => { this.operation = 'combine'; this.message = '合并结果：n * sub'; },
      7: () => { this.operation = 'return'; this.message = '返回当前层结果'; },
      8: () => { this.operation = 'func_end'; this.message = ''; },
      9: () => { this.operation = 'idle'; this.message = ''; },
      10: () => { this.operation = 'main_call'; this.frames = [{ id: 'f0', n: 4, result: null, level: 0, status: 'active' }]; this.callDepth = 1; this.highlightFrame = 'f0'; this.message = '调用 factorial(4)'; },
      11: () => { this.operation = 'expand'; this.message = '递归展开过程开始'; },
      12: () => { this.operation = 'call4'; this.frames = [{ id: 'f0', n: 4, result: null, level: 0, status: 'waiting' }, { id: 'f1', n: 3, result: null, level: 1, status: 'active' }]; this.callDepth = 2; this.highlightFrame = 'f1'; this.message = 'factorial(4) 调用 factorial(3)'; },
      13: () => { this.operation = 'call3'; this.frames = [{ id: 'f0', n: 4, result: null, level: 0, status: 'waiting' }, { id: 'f1', n: 3, result: null, level: 1, status: 'waiting' }, { id: 'f2', n: 2, result: null, level: 2, status: 'active' }]; this.callDepth = 3; this.highlightFrame = 'f2'; this.message = 'factorial(3) 调用 factorial(2)'; },
      14: () => { this.operation = 'call2'; this.frames = [{ id: 'f0', n: 4, result: null, level: 0, status: 'waiting' }, { id: 'f1', n: 3, result: null, level: 1, status: 'waiting' }, { id: 'f2', n: 2, result: null, level: 2, status: 'waiting' }, { id: 'f3', n: 1, result: null, level: 3, status: 'active' }]; this.callDepth = 4; this.highlightFrame = 'f3'; this.message = 'factorial(2) 调用 factorial(1)'; },
      15: () => { this.operation = 'base_hit'; this.frames = [{ id: 'f0', n: 4, result: null, level: 0, status: 'waiting' }, { id: 'f1', n: 3, result: null, level: 1, status: 'waiting' }, { id: 'f2', n: 2, result: null, level: 2, status: 'waiting' }, { id: 'f3', n: 1, result: 1, level: 3, status: 'returned' }]; this.highlightFrame = 'f3'; this.message = '到达基准条件！factorial(1) = 1'; },
      16: () => { this.operation = 'ret1'; this.frames = [{ id: 'f0', n: 4, result: null, level: 0, status: 'waiting' }, { id: 'f1', n: 3, result: null, level: 1, status: 'waiting' }, { id: 'f2', n: 2, result: 2, level: 2, status: 'returned' }, { id: 'f3', n: 1, result: 1, level: 3, status: 'returned' }]; this.highlightFrame = 'f2'; this.message = 'factorial(2) = 2 * 1 = 2，返回2'; },
      17: () => { this.operation = 'ret2'; this.frames = [{ id: 'f0', n: 4, result: null, level: 0, status: 'waiting' }, { id: 'f1', n: 3, result: 6, level: 1, status: 'returned' }, { id: 'f2', n: 2, result: 2, level: 2, status: 'returned' }, { id: 'f3', n: 1, result: 1, level: 3, status: 'returned' }]; this.highlightFrame = 'f1'; this.message = 'factorial(3) = 3 * 2 = 6，返回6'; },
      18: () => { this.operation = 'ret3'; this.frames = [{ id: 'f0', n: 4, result: 24, level: 0, status: 'returned' }, { id: 'f1', n: 3, result: 6, level: 1, status: 'returned' }, { id: 'f2', n: 2, result: 2, level: 2, status: 'returned' }, { id: 'f3', n: 1, result: 1, level: 3, status: 'returned' }]; this.highlightFrame = 'f0'; this.message = 'factorial(4) = 4 * 6 = 24，返回24'; },
      19: () => { this.operation = 'final'; this.message = '最终结果: factorial(4) = 24'; },
      20: () => { this.operation = 'idle'; this.message = ''; },
      21: () => { this.operation = 'summary'; this.highlightFrame = ''; this.message = '递归的三个核心要素'; },
      22: () => { this.operation = 'elements'; this.message = '1.基准条件 2.递归调用 3.结果合并'; },
      23: () => { this.operation = 'done'; this.message = ''; },
    };
    steps[stepIndex]?.();
    this.buildNodes();
  }

  private buildNodes() {
    const centerX = this.width / 2;
    const startY = this.height * 0.15;
    const frameW = 180;
    const frameH = 70;
    const levelGap = 90;

    this.nodes = [];
    this.arrows = [];

    for (let i = 0; i < this.frames.length; i++) {
      const frame = this.frames[i];
      const isHighlighted = frame.id === this.highlightFrame;
      const y = startY + frame.level * levelGap;

      // Function frame
      const node: NodeState = {
        id: frame.id,
        value: `f(${frame.n})${frame.result !== null ? ` = ${frame.result}` : ''}`,
        x: centerX,
        y,
        width: frameW,
        height: frameH,
        opacity: frame.status === 'returned' ? 0.7 : 1,
        color: frame.status === 'returned' ? '#10B981' : frame.status === 'active' ? '#F59E0B' : '#3B82F6',
        scale: isHighlighted ? 1.1 : 1,
        highlighted: isHighlighted,
      };
      this.nodes.push(node);

      // Arrow to next level
      if (i < this.frames.length - 1) {
        this.arrows.push({
          from: frame.id,
          to: this.frames[i + 1].id,
          color: '#8B5CF6',
          opacity: 0.7,
        });
      }
    }

    // Call depth indicator
    if (this.callDepth > 0) {
      this.nodes.push({
        id: 'depth_label',
        value: `递归深度: ${this.callDepth}`,
        x: this.width - 100,
        y: 30,
        width: 120,
        height: 30,
        opacity: 1,
        color: '#F43F5E',
        scale: 1,
        highlighted: true,
      });
    }
  }

  protected drawNode(node: NodeState) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = node.opacity;

    const x = node.x;
    const y = node.y;
    const w = node.width * node.scale;
    const h = node.height * node.scale;
    const halfW = w / 2;
    const halfH = h / 2;
    const r = 10;

    // Shadow
    ctx.shadowColor = node.highlighted ? node.color + '60' : 'transparent';
    ctx.shadowBlur = node.highlighted ? 15 : 0;

    // Body
    ctx.beginPath();
    ctx.moveTo(x - halfW + r, y - halfH);
    ctx.lineTo(x + halfW - r, y - halfH);
    ctx.quadraticCurveTo(x + halfW, y - halfH, x + halfW, y - halfH + r);
    ctx.lineTo(x + halfW, y + halfH - r);
    ctx.quadraticCurveTo(x + halfW, y + halfH, x + halfW - r, y + halfH);
    ctx.lineTo(x - halfW + r, y + halfH);
    ctx.quadraticCurveTo(x - halfW, y + halfH, x - halfW, y + halfH - r);
    ctx.lineTo(x - halfW, y - halfH + r);
    ctx.quadraticCurveTo(x - halfW, y - halfH, x - halfW + r, y - halfH);
    ctx.closePath();

    ctx.fillStyle = node.color + '20';
    ctx.fill();
    ctx.strokeStyle = node.color;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Text
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#F3F4F6';
    ctx.font = `bold ${15 * node.scale}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(node.value), x, y);

    ctx.restore();
  }
}

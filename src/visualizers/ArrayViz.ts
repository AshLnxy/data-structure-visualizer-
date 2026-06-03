import { BaseVisualizer } from './BaseVisualizer';
import type { NodeState } from '@/types/visualizer';

export class ArrayViz extends BaseVisualizer {
  private arrayData: (number | null)[] = [10, 20, 30, null, null];
  private size = 3;
  private capacity = 5;
  private operation = 'init';
  private insertPos = -1;
  private insertVal = 0;
  private scanIdx = -1;

  getTotalSteps() { return 24; }

  getCode() {
    return [
      { line: '#define MAX_SIZE 10', explanation: '定义顺序表最大容量' },
      { line: 'typedef struct {', explanation: '定义顺序表结构体' },
      { line: '    int data[MAX_SIZE];', explanation: '存储元素的数组' },
      { line: '    int size;', explanation: '当前元素个数' },
      { line: '} SeqList;', explanation: '类型别名' },
      { line: '', explanation: '' },
      { line: 'void insert(SeqList *L, int pos, int val) {', explanation: '插入操作函数' },
      { line: '    if (pos < 0 || pos > L->size) {', explanation: '检查插入位置是否合法' },
      { line: '        printf("Invalid position!");', explanation: '位置非法错误提示' },
      { line: '        return;', explanation: '无法插入，直接返回' },
      { line: '    }', explanation: '结束判断' },
      { line: '    for (int i = L->size; i > pos; i--) {', explanation: '从后向前移动元素' },
      { line: '        L->data[i] = L->data[i-1];', explanation: '元素后移一位' },
      { line: '    }', explanation: '循环结束' },
      { line: '    L->data[pos] = val;', explanation: '在指定位置插入新值' },
      { line: '    L->size++;', explanation: '元素个数增加' },
      { line: '}', explanation: '函数结束' },
      { line: '', explanation: '' },
      { line: 'int get(SeqList *L, int pos) {', explanation: '按位置取值函数' },
      { line: '    if (pos < 0 || pos >= L->size) {', explanation: '检查位置是否合法' },
      { line: '        return -1;', explanation: '返回错误值' },
      { line: '    }', explanation: '结束判断' },
      { line: '    return L->data[pos];', explanation: '返回指定位置的值' },
      { line: '}', explanation: '函数结束' },
    ];
  }

  applyStep(stepIndex: number) {
    const steps: Record<number, () => void> = {
      0: () => { this.operation = 'init'; this.size = 3; this.arrayData = [10, 20, 30, null, null]; this.message = '初始化顺序表'; },
      1: () => { this.operation = 'struct'; this.message = '定义顺序表结构体'; },
      2: () => { this.operation = 'data_arr'; this.message = 'data数组存储元素'; },
      3: () => { this.operation = 'size_field'; this.message = 'size记录当前元素个数=3'; },
      4: () => { this.operation = 'typedef'; this.message = '类型别名定义完成'; },
      5: () => { this.operation = 'idle'; this.message = ''; },
      6: () => { this.operation = 'ins_func'; this.insertPos = 1; this.insertVal = 15; this.message = '调用insert函数，在位置1插入15'; },
      7: () => { this.operation = 'check_pos'; this.message = '检查位置合法性: pos=1, size=3'; },
      8: () => { this.operation = 'pos_ok'; this.message = '位置合法，0 <= 1 <= 3'; },
      9: () => { this.operation = 'skip_err'; this.message = ''; },
      10: () => { this.operation = 'end_check'; this.message = ''; },
      11: () => { this.operation = 'for_loop'; this.scanIdx = 3; this.message = '开始循环: i从3递减到1'; },
      12: () => { this.operation = 'shift'; this.arrayData = [10, 20, 30, 30, null]; this.scanIdx = 2; this.message = 'data[3]=data[2]: 元素30后移'; },
      13: () => { this.operation = 'shift'; this.arrayData = [10, 20, 20, 30, null]; this.scanIdx = 1; this.message = 'data[2]=data[1]: 元素20后移'; },
      14: () => { this.operation = 'insert'; this.arrayData = [10, 15, 20, 30, null]; this.scanIdx = -1; this.message = 'data[1]=15: 在位置1插入15'; },
      15: () => { this.operation = 'size_inc'; this.size = 4; this.message = 'size++: 元素个数变为4'; },
      16: () => { this.operation = 'ins_end'; this.message = '插入操作完成'; },
      17: () => { this.operation = 'idle'; this.message = ''; },
      18: () => { this.operation = 'get_func'; this.message = '调用get函数，获取位置2的值'; },
      19: () => { this.operation = 'check_get'; this.message = '检查位置: 0 <= 2 < size=4'; },
      20: () => { this.operation = 'valid'; this.message = '位置合法'; },
      21: () => { this.operation = 'return'; this.scanIdx = 2; this.message = '返回data[2]=20'; },
      22: () => { this.operation = 'got_val'; this.message = '获取成功: value = 20'; },
      23: () => { this.operation = 'idle'; this.scanIdx = -1; this.message = ''; },
    };
    steps[stepIndex]?.();
    this.buildNodes();
  }

  private buildNodes() {
    const startX = this.width * 0.1;
    const centerY = this.height * 0.4;
    const nodeW = 70;
    const nodeH = 55;
    const gap = 6;

    this.nodes = [];
    this.arrows = [];

    for (let i = 0; i < this.capacity; i++) {
      const hasValue = i < this.size && this.arrayData[i] !== null;
      const isHighlighted = i === this.scanIdx;
      const node: NodeState = {
        id: `arr_${i}`,
        value: hasValue ? this.arrayData[i]! : '',
        x: startX + i * (nodeW + gap) + nodeW / 2,
        y: centerY,
        width: nodeW,
        height: nodeH,
        opacity: hasValue ? 1 : 0.3,
        color: isHighlighted ? '#F59E0B' : hasValue ? '#3B82F6' : '#6B7280',
        scale: isHighlighted ? 1.15 : 1,
        highlighted: isHighlighted,
      };
      this.nodes.push(node);

      // Index label
      if (this.ctx) {
        this.ctx.save();
        this.ctx.fillStyle = '#9CA3AF';
        this.ctx.font = '12px "JetBrains Mono", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(String(i), startX + i * (nodeW + gap) + nodeW / 2, centerY + nodeH / 2 + 25);
        this.ctx.restore();
      }
    }

    // Size indicator
    this.nodes.push({
      id: 'size_label',
      value: `size=${this.size}`,
      x: startX + this.capacity * (nodeW + gap) + 30,
      y: centerY,
      width: 80,
      height: 30,
      opacity: 1,
      color: '#10B981',
      scale: 1,
      highlighted: true,
    });
  }

  protected render() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.drawBackground();

    const startX = this.width * 0.1;
    const centerY = this.height * 0.4;
    const nodeW = 70;
    const nodeH = 55;
    const gap = 6;

    // Draw index labels
    for (let i = 0; i < this.capacity; i++) {
      this.ctx.save();
      this.ctx.fillStyle = '#9CA3AF';
      this.ctx.font = '12px "JetBrains Mono", monospace';
      this.ctx.textAlign = 'center';
      this.ctx.fillText(String(i), startX + i * (nodeW + gap) + nodeW / 2, centerY + nodeH / 2 + 28);
      this.ctx.restore();
    }

    this.drawArrows();
    this.drawNodes();
    this.drawMessage();

    // Bracket
    this.ctx.save();
    this.ctx.strokeStyle = '#3B82F660';
    this.ctx.lineWidth = 3;
    this.ctx.beginPath();
    this.ctx.moveTo(startX - 15, centerY - nodeH / 2 - 10);
    this.ctx.lineTo(startX - 5, centerY - nodeH / 2 - 10);
    this.ctx.lineTo(startX - 5, centerY + nodeH / 2 + 10);
    this.ctx.lineTo(startX - 15, centerY + nodeH / 2 + 10);
    this.ctx.stroke();
    this.ctx.beginPath();
    this.ctx.moveTo(startX + this.capacity * (nodeW + gap) - gap + 15, centerY - nodeH / 2 - 10);
    this.ctx.lineTo(startX + this.capacity * (nodeW + gap) - gap + 5, centerY - nodeH / 2 - 10);
    this.ctx.lineTo(startX + this.capacity * (nodeW + gap) - gap + 5, centerY + nodeH / 2 + 10);
    this.ctx.lineTo(startX + this.capacity * (nodeW + gap) - gap + 15, centerY + nodeH / 2 + 10);
    this.ctx.stroke();
    this.ctx.restore();
  }
}

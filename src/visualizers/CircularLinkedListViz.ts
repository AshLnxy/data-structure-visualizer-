import { BaseVisualizer } from './BaseVisualizer';
import type { NodeState } from '@/types/visualizer';

export class CircularLinkedListViz extends BaseVisualizer {
  private listData: number[] = [10, 20, 30, 40];
  private currentIdx = -1;
  private operation = 'init';
  private highlightIdx = -1;
  private traversalCount = 0;

  getTotalSteps() { return 24; }

  getCode() {
    return [
      { line: 'typedef struct CNode {', explanation: '定义循环链表节点' },
      { line: '    int data;', explanation: '节点数据' },
      { line: '    struct CNode *next;', explanation: '指针（最后一个指向头节点）' },
      { line: '} CNode;', explanation: '类型别名' },
      { line: '', explanation: '' },
      { line: 'CNode* createCircular(int arr[], int n) {', explanation: '创建循环链表' },
      { line: '    CNode *head = malloc(sizeof(CNode));', explanation: '创建头节点' },
      { line: '    head->data = arr[0];', explanation: '设置头节点数据' },
      { line: '    CNode *tail = head;', explanation: 'tail初始指向head' },
      { line: '    for (int i = 1; i < n; i++) {', explanation: '依次创建后续节点' },
      { line: '        CNode *newNode = malloc(sizeof(CNode));', explanation: '分配新节点' },
      { line: '        newNode->data = arr[i];', explanation: '设置数据' },
      { line: '        tail->next = newNode;', explanation: '尾节点指向新节点' },
      { line: '        tail = newNode;', explanation: 'tail后移' },
      { line: '    }', explanation: '循环结束' },
      { line: '    tail->next = head;', explanation: '尾节点指向头，形成循环' },
      { line: '    return head;', explanation: '返回头指针' },
      { line: '}', explanation: '函数结束' },
      { line: '', explanation: '' },
      { line: 'void traverse(CNode *head) {', explanation: '遍历循环链表' },
      { line: '    CNode *p = head;', explanation: 'p指向头节点' },
      { line: '    do {', explanation: '至少执行一次' },
      { line: '        printf("%d ", p->data);', explanation: '输出当前节点数据' },
      { line: '        p = p->next;', explanation: 'p移动到下一个' },
      { line: '    } while (p != head);', explanation: '回到头节点时结束' },
      { line: '}', explanation: '函数结束' },
    ];
  }

  applyStep(stepIndex: number) {
    const steps: Record<number, () => void> = {
      0: () => { this.operation = 'init'; this.currentIdx = -1; this.message = '初始化循环链表'; },
      1: () => { this.operation = 'struct'; this.message = '定义循环链表节点结构体'; },
      2: () => { this.operation = 'data'; this.message = 'data字段存储节点值'; },
      3: () => { this.operation = 'next_ptr'; this.message = 'next指针形成闭环'; },
      4: () => { this.operation = 'typedef'; this.message = '类型别名'; },
      5: () => { this.operation = 'create_func'; this.message = '调用createCircular函数'; },
      6: () => { this.operation = 'malloc_head'; this.listData = [10]; this.highlightIdx = 0; this.message = 'malloc: 创建头节点'; },
      7: () => { this.operation = 'head_data'; this.message = 'head->data = 10'; },
      8: () => { this.operation = 'tail_head'; this.message = 'tail = head: tail指针指向头节点'; },
      9: () => { this.operation = 'for_loop'; this.message = '开始for循环: i从1到3'; },
      10: () => { this.operation = 'malloc_new'; this.listData = [10, 20]; this.highlightIdx = 1; this.message = 'malloc: 创建节点2'; },
      11: () => { this.operation = 'new_data'; this.message = 'newNode->data = 20'; },
      12: () => { this.operation = 'tail_link'; this.message = 'tail->next = newNode: 10指向20'; },
      13: () => { this.operation = 'tail_move'; this.message = 'tail = newNode: tail后移到20'; },
      14: () => { this.operation = 'loop_again'; this.listData = [10, 20, 30]; this.highlightIdx = 2; this.message = '继续循环，创建节点3'; },
      15: () => { this.operation = 'add30'; this.listData = [10, 20, 30, 40]; this.highlightIdx = 3; this.message = '创建节点4，data=40'; },
      16: () => { this.operation = 'circle'; this.message = 'tail->next = head: 40指向10，形成循环！'; },
      17: () => { this.operation = 'return'; this.message = '返回头指针'; },
      18: () => { this.operation = 'idle'; this.highlightIdx = -1; this.message = '循环链表创建完成: 10→20→30→40→(回到10)'; },
      19: () => { this.operation = 'trav_func'; this.currentIdx = 0; this.message = '调用traverse函数，开始遍历'; },
      20: () => { this.operation = 'p_head'; this.message = 'p = head: p指向头节点10'; },
      21: () => { this.operation = 'do_start'; this.highlightIdx = 0; this.message = '进入do-while循环'; },
      22: () => { this.operation = 'print'; this.highlightIdx = 0; this.traversalCount = 1; this.message = '输出: 10'; },
      23: () => { this.operation = 'p_next'; this.currentIdx = 1; this.highlightIdx = 1; this.message = 'p = p->next: p移动到20'; },
    };
    steps[stepIndex]?.();
    this.buildNodes();
  }

  private buildNodes() {
    const cx = this.width / 2;
    const cy = this.height * 0.45;
    const radius = Math.min(this.width, this.height) * 0.22;
    const nodeW = 65;
    const nodeH = 45;

    this.nodes = [];
    this.arrows = [];

    const count = this.listData.length;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
      const x = cx + Math.cos(angle) * radius;
      const y = cy + Math.sin(angle) * radius;
      const isHighlighted = i === this.highlightIdx;
      const isCurrent = i === this.currentIdx;

      const node: NodeState = {
        id: `cll_${i}`,
        value: this.listData[i],
        x,
        y,
        width: nodeW,
        height: nodeH,
        opacity: 1,
        color: isCurrent ? '#10B981' : isHighlighted ? '#F59E0B' : '#3B82F6',
        scale: isCurrent ? 1.15 : isHighlighted ? 1.08 : 1,
        highlighted: isCurrent || isHighlighted,
      };
      this.nodes.push(node);

      // Arrow to next (circular)
      const nextIdx = (i + 1) % count;

      // Draw curved arrow
      this.arrows.push({
        from: `cll_${i}`,
        to: `cll_${nextIdx}`,
        color: i === count - 1 ? '#F43F5E' : '#8B5CF6',
        opacity: 0.8,
        dashed: i === count - 1,
      });
    }

    // Center label
    if (this.operation === 'circle' || this.traversalCount > 0) {
      this.nodes.push({
        id: 'center_info',
        value: this.traversalCount > 0 ? `遍历#${this.traversalCount}` : 'CIRCULAR',
        x: cx,
        y: cy,
        width: 100,
        height: 35,
        opacity: 0.6,
        color: '#F43F5E',
        scale: 1,
        highlighted: false,
      });
    }
  }
}

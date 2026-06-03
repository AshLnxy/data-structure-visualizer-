import { BaseVisualizer } from './BaseVisualizer';
import type { NodeState } from '@/types/visualizer';

export class DoublyLinkedListViz extends BaseVisualizer {
  private listData: Array<{ val: number; prev: number | null; next: number | null }> = [
    { val: 10, prev: null, next: 1 },
    { val: 20, prev: 0, next: 2 },
    { val: 30, prev: 1, next: null },
  ];
  private pPtr: number | null = null;
  private operation = 'init';
  private highlightIdx = -1;

  getTotalSteps() { return 24; }

  getCode() {
    return [
      { line: 'typedef struct DNode {', explanation: '定义双向链表节点' },
      { line: '    int data;', explanation: '节点数据' },
      { line: '    struct DNode *prev;', explanation: '指向前驱的指针' },
      { line: '    struct DNode *next;', explanation: '指向后继的指针' },
      { line: '} DNode;', explanation: '类型别名' },
      { line: '', explanation: '' },
      { line: 'void insertAfter(DNode *p, int val) {', explanation: '在p节点后插入' },
      { line: '    DNode *newNode = malloc(sizeof(DNode));', explanation: '分配新节点内存' },
      { line: '    newNode->data = val;', explanation: '设置新节点数据' },
      { line: '    newNode->next = p->next;', explanation: '新节点next指向p的后继' },
      { line: '    newNode->prev = p;', explanation: '新节点prev指向p' },
      { line: '    if (p->next != NULL)', explanation: '如果p不是尾节点' },
      { line: '        p->next->prev = newNode;', explanation: 'p后继的prev指向新节点' },
      { line: '    p->next = newNode;', explanation: 'p的next指向新节点' },
      { line: '}', explanation: '函数结束' },
      { line: '', explanation: '' },
      { line: 'void deleteNode(DNode *p) {', explanation: '删除p节点' },
      { line: '    if (p->prev != NULL)', explanation: '如果有前驱' },
      { line: '        p->prev->next = p->next;', explanation: '前驱指向p的后继' },
      { line: '    if (p->next != NULL)', explanation: '如果有后继' },
      { line: '        p->next->prev = p->prev;', explanation: '后继指向p的前驱' },
      { line: '    free(p);', explanation: '释放p节点内存' },
      { line: '}', explanation: '函数结束' },
    ];
  }

  applyStep(stepIndex: number) {
    const steps: Record<number, () => void> = {
      0: () => { this.operation = 'init'; this.pPtr = null; this.message = '初始化双向链表: 10 ⟷ 20 ⟷ 30'; },
      1: () => { this.operation = 'struct'; this.message = '定义双向链表节点'; },
      2: () => { this.operation = 'data'; this.message = 'data字段存储数据'; },
      3: () => { this.operation = 'prev'; this.message = 'prev指向前驱节点'; },
      4: () => { this.operation = 'next'; this.message = 'next指向后继节点'; },
      5: () => { this.operation = 'typedef'; this.message = '类型别名'; },
      6: () => { this.operation = 'ins_func'; this.pPtr = 1; this.message = '调用insertAfter(p, 25): 在p(20)后插入25'; },
      7: () => { this.operation = 'malloc'; this.message = 'malloc: 分配新节点内存'; },
      8: () => { this.operation = 'set_data'; this.message = 'newNode->data = 25'; },
      9: () => { this.operation = 'link_next'; this.message = 'newNode->next = p->next: 新节点指向30'; },
      10: () => { this.operation = 'link_prev'; this.message = 'newNode->prev = p: 新节点指向20'; },
      11: () => { this.operation = 'check_tail'; this.message = '检查p是否为尾节点: p->next=2 != NULL'; },
      12: () => { this.operation = 'link_back'; this.message = 'p->next->prev = newNode: 30的prev指向25'; },
      13: () => { this.operation = 'link_p'; this.listData = [{ val: 10, prev: null, next: 1 }, { val: 20, prev: 0, next: 3 }, { val: 30, prev: 3, next: null }, { val: 25, prev: 1, next: 2 }]; this.highlightIdx = 3; this.message = 'p->next = newNode: 20指向25'; },
      14: () => { this.operation = 'ins_done'; this.message = '插入完成: 10 ⟷ 20 ⟷ 25 ⟷ 30'; },
      15: () => { this.operation = 'idle'; this.pPtr = null; this.highlightIdx = -1; this.message = ''; },
      16: () => { this.operation = 'del_func'; this.pPtr = 1; this.highlightIdx = 1; this.message = '调用deleteNode(p): 删除节点20'; },
      17: () => { this.operation = 'check_prev'; this.message = '检查前驱: p->prev=0 != NULL'; },
      18: () => { this.operation = 'link_prev_next'; this.message = 'p->prev->next = p->next: 10指向25'; },
      19: () => { this.operation = 'check_next'; this.message = '检查后继: p->next=3 != NULL'; },
      20: () => { this.operation = 'link_next_prev'; this.listData = [{ val: 10, prev: null, next: 2 }, { val: 25, prev: 0, next: null }]; this.pPtr = null; this.highlightIdx = -1; this.message = 'p->next->prev = p->prev: 25指向10'; },
      21: () => { this.operation = 'free'; this.message = 'free(p): 释放节点20的内存'; },
      22: () => { this.operation = 'del_done'; this.message = '删除完成: 10 ⟷ 25'; },
      23: () => { this.operation = 'idle'; this.message = ''; },
    };
    steps[stepIndex]?.();
    this.buildNodes();
  }

  private buildNodes() {
    const startX = this.width * 0.1;
    const centerY = this.height * 0.4;
    const nodeW = 80;
    const nodeH = 50;
    const gap = 60;

    this.nodes = [];
    this.arrows = [];

    for (let i = 0; i < this.listData.length; i++) {
      const item = this.listData[i];
      const isHighlighted = i === this.highlightIdx;
      const isP = i === this.pPtr;
      const node: NodeState = {
        id: `dll_${i}`,
        value: item.val,
        x: startX + i * (nodeW + gap) + nodeW / 2,
        y: centerY,
        width: nodeW,
        height: nodeH,
        opacity: 1,
        color: isP ? '#F59E0B' : isHighlighted ? '#10B981' : '#3B82F6',
        scale: isP ? 1.12 : isHighlighted ? 1.08 : 1,
        highlighted: isP || isHighlighted,
      };
      this.nodes.push(node);

      // Forward arrow (next)
      if (item.next !== null) {
        this.arrows.push({
          from: `dll_${i}`,
          to: `dll_${item.next}`,
          color: '#8B5CF6',
          opacity: 1,
          label: 'next',
        });
      }

      // Backward arrow (prev)
      if (item.prev !== null) {
        this.arrows.push({
          from: `dll_${item.prev}`,
          to: `dll_${i}`,
          color: '#10B981',
          opacity: 1,
          label: 'prev',
        });
      }
    }

    // P pointer
    if (this.pPtr !== null && this.pPtr < this.listData.length) {
      this.nodes.push({
        id: 'p_label',
        value: '',
        x: startX + this.pPtr * (nodeW + gap) + nodeW / 2,
        y: centerY - nodeH / 2 - 40,
        width: 30,
        height: 20,
        opacity: 1,
        color: '#F59E0B',
        scale: 1,
        highlighted: true,
      });
      this.arrows.push({
        from: 'p_label',
        to: `dll_${this.pPtr}`,
        color: '#F59E0B',
        opacity: 1,
        label: 'p',
      });
    }
  }
}

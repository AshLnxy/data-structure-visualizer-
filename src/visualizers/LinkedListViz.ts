import { BaseVisualizer } from './BaseVisualizer';
import type { NodeState } from '@/types/visualizer';

export class LinkedListViz extends BaseVisualizer {
  private listData: Array<{ val: number; next: number | null }> = [
    { val: 10, next: 1 },
    { val: 20, next: 2 },
    { val: 30, next: null },
  ];
  private headPtr = 0;
  private pPtr: number | null = null;
  private operation = 'init';
  private newVal = 0;
  private insertAfter = -1;
  private highlightNode = -1;

  getTotalSteps() { return 24; }

  getCode() {
    return [
      { line: 'typedef struct Node {', explanation: '定义链表节点结构体' },
      { line: '    int data;', explanation: '节点存储的数据' },
      { line: '    struct Node *next;', explanation: '指向下一个节点的指针' },
      { line: '} Node;', explanation: '类型别名' },
      { line: '', explanation: '' },
      { line: 'Node* insert(Node *head, int pos, int val) {', explanation: '在指定位置插入节点' },
      { line: '    Node *newNode = malloc(sizeof(Node));', explanation: '为新节点分配内存' },
      { line: '    newNode->data = val;', explanation: '设置新节点的数据' },
      { line: '    if (pos == 0) {', explanation: '在头部插入' },
      { line: '        newNode->next = head;', explanation: '新节点指向原头节点' },
      { line: '        return newNode;', explanation: '新节点成为新头' },
      { line: '    }', explanation: '结束头部插入' },
      { line: '    Node *p = head;', explanation: '指针p从头开始遍历' },
      { line: '    for (int i = 0; i < pos - 1; i++) {', explanation: '遍历到插入位置的前一个' },
      { line: '        p = p->next;', explanation: 'p指针后移' },
      { line: '    }', explanation: '循环结束' },
      { line: '    newNode->next = p->next;', explanation: '新节点指向p的后继' },
      { line: '    p->next = newNode;', explanation: 'p指向新节点' },
      { line: '    return head;', explanation: '返回头指针' },
      { line: '}', explanation: '函数结束' },
      { line: '', explanation: '' },
      { line: 'Node* delete(Node *head, int pos) {', explanation: '删除指定位置节点' },
      { line: '    if (pos == 0) return head->next;', explanation: '删除头节点' },
      { line: '    Node *p = head;', explanation: 'p从头开始遍历' },
      { line: '    for (int i = 0; i < pos - 1; i++)', explanation: '找到待删节点的前驱' },
    ];
  }

  applyStep(stepIndex: number) {
    const steps: Record<number, () => void> = {
      0: () => { this.operation = 'init'; this.headPtr = 0; this.pPtr = null; this.message = '初始化链表: 10 -> 20 -> 30'; },
      1: () => { this.operation = 'struct'; this.message = '定义链表节点结构体'; },
      2: () => { this.operation = 'data_field'; this.message = 'data字段存储节点值'; },
      3: () => { this.operation = 'next_ptr'; this.message = 'next指针指向下一个节点'; },
      4: () => { this.operation = 'typedef'; this.message = '类型别名'; },
      5: () => { this.operation = 'ins_func'; this.newVal = 25; this.insertAfter = 1; this.message = '调用insert函数，在位置2插入25'; },
      6: () => { this.operation = 'malloc'; this.message = 'malloc: 为新节点分配内存'; },
      7: () => { this.operation = 'set_data'; this.message = 'newNode->data = 25'; },
      8: () => { this.operation = 'check_head'; this.message = '检查是否在头部插入: pos=2 != 0'; },
      9: () => { this.operation = 'skip_head'; this.message = '不是头部插入'; },
      10: () => { this.operation = 'set_p'; this.pPtr = 0; this.message = 'p = head: p指向头节点'; },
      11: () => { this.operation = 'for_loop'; this.message = '开始遍历: i=0, pos-1=1'; },
      12: () => { this.operation = 'p_next'; this.pPtr = 1; this.message = 'p = p->next: p后移到节点1'; },
      13: () => { this.operation = 'for_end'; this.message = '循环结束，p指向位置1'; },
      14: () => { this.operation = 'link_new'; this.message = 'newNode->next = p->next: 新节点指向30'; },
      15: () => { this.operation = 'link_p'; this.listData = [{ val: 10, next: 1 }, { val: 20, next: 3 }, { val: 30, next: null }, { val: 25, next: 2 }]; this.message = 'p->next = newNode: 20指向25'; },
      16: () => { this.operation = 'return_head'; this.message = '返回头指针'; },
      17: () => { this.operation = 'ins_done'; this.highlightNode = 3; this.message = '插入完成: 10 -> 20 -> 25 -> 30'; },
      18: () => { this.operation = 'idle'; this.message = ''; },
      19: () => { this.operation = 'del_func'; this.message = '调用delete函数，删除位置2的节点'; },
      20: () => { this.operation = 'check_del_head'; this.message = '检查是否删除头节点: pos=2 != 0'; },
      21: () => { this.operation = 'del_set_p'; this.pPtr = 0; this.message = 'p = head: p指向头节点'; },
      22: () => { this.operation = 'del_p_next'; this.pPtr = 1; this.message = 'p = p->next: p后移到节点1(20)'; },
      23: () => { this.operation = 'del_link'; this.listData = [{ val: 10, next: 1 }, { val: 20, next: 2 }, { val: 30, next: null }]; this.pPtr = null; this.highlightNode = -1; this.message = 'p->next = p->next->next: 20直接指向30，25被删除'; },
    };
    steps[stepIndex]?.();
    this.buildNodes();
  }

  private buildNodes() {
    const startX = this.width * 0.1;
    const centerY = this.height * 0.4;
    const nodeW = 80;
    const nodeH = 50;
    const gap = 50;

    this.nodes = [];
    this.arrows = [];

    // Data nodes
    for (let i = 0; i < this.listData.length; i++) {
      const item = this.listData[i];
      const isHighlighted = i === this.highlightNode;
      const isP = i === this.pPtr;
      const node: NodeState = {
        id: `ll_${i}`,
        value: item.val,
        x: startX + i * (nodeW + gap) + nodeW / 2,
        y: centerY,
        width: nodeW,
        height: nodeH,
        opacity: 1,
        color: isHighlighted ? '#10B981' : isP ? '#F59E0B' : '#3B82F6',
        scale: isHighlighted ? 1.1 : 1,
        highlighted: isHighlighted || isP,
      };
      this.nodes.push(node);

      // Next pointer box (small box on right)
      this.nodes.push({
        id: `ll_next_${i}`,
        value: item.next !== null ? '' : 'NULL',
        x: startX + i * (nodeW + gap) + nodeW + 15,
        y: centerY,
        width: 30,
        height: 30,
        opacity: 0.6,
        color: item.next !== null ? '#8B5CF6' : '#6B7280',
        scale: 1,
        highlighted: false,
      });

      // Arrow to next node
      if (item.next !== null) {
        this.arrows.push({
          from: `ll_next_${i}`,
          to: `ll_${item.next}`,
          color: '#8B5CF6',
          opacity: 1,
        });
      }
    }

    // Head pointer
    if (this.listData.length > 0) {
      this.nodes.push({
        id: 'head_label',
        value: '',
        x: startX - 40,
        y: centerY,
        width: 50,
        height: 25,
        opacity: 1,
        color: '#F43F5E',
        scale: 1,
        highlighted: true,
      });
      this.arrows.push({
        from: 'head_label',
        to: `ll_${this.headPtr}`,
        color: '#F43F5E',
        opacity: 1,
        label: 'head',
      });
    }

    // P pointer
    if (this.pPtr !== null && this.pPtr < this.listData.length) {
      this.nodes.push({
        id: 'p_label',
        value: '',
        x: startX + this.pPtr * (nodeW + gap) + nodeW / 2,
        y: centerY - nodeH / 2 - 35,
        width: 30,
        height: 20,
        opacity: 1,
        color: '#F59E0B',
        scale: 1,
        highlighted: true,
      });
      this.arrows.push({
        from: 'p_label',
        to: `ll_${this.pPtr}`,
        color: '#F59E0B',
        opacity: 1,
        label: 'p',
      });
    }
  }
}

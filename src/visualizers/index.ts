import { StackViz } from './StackViz';
import { QueueViz } from './QueueViz';
import { ArrayViz } from './ArrayViz';
import { LinkedListViz } from './LinkedListViz';
import { CircularLinkedListViz } from './CircularLinkedListViz';
import { DoublyLinkedListViz } from './DoublyLinkedListViz';
import { RecursionViz } from './RecursionViz';
import { BaseVisualizer } from './BaseVisualizer';

export type VisualizerType = 'stack' | 'queue' | 'array' | 'linkedlist' | 'circular' | 'doubly' | 'recursion';

export function createVisualizer(type: VisualizerType): BaseVisualizer {
  switch (type) {
    case 'stack': return new StackViz();
    case 'queue': return new QueueViz();
    case 'array': return new ArrayViz();
    case 'linkedlist': return new LinkedListViz();
    case 'circular': return new CircularLinkedListViz();
    case 'doubly': return new DoublyLinkedListViz();
    case 'recursion': return new RecursionViz();
    default: return new StackViz();
  }
}

export function getTopicTitle(type: VisualizerType): string {
  const titles: Record<VisualizerType, string> = {
    stack: '栈 (Stack)',
    queue: '队列 (Queue)',
    array: '顺序表 (Array)',
    linkedlist: '链表 (LinkedList)',
    circular: '循环链表 (Circular)',
    doubly: '双向链表 (Doubly)',
    recursion: '递归 (Recursion)',
  };
  return titles[type];
}

export function getTopicDescription(type: VisualizerType): string {
  const descs: Record<VisualizerType, string> = {
    stack: '后进先出的线性结构，只允许在栈顶进行插入和删除',
    queue: '先进先出的线性结构，在队尾插入、队头删除',
    array: '用连续内存存储的线性表，支持随机访问',
    linkedlist: '用指针链接的节点序列，插入删除效率高',
    circular: '尾节点指向头节点，形成闭环的链表结构',
    doubly: '每个节点有前驱和后继两个指针的链表',
    recursion: '函数调用自身的编程技巧，分而治之的思想',
  };
  return descs[type];
}

export function getTopicCategory(type: VisualizerType): string {
  const cats: Record<VisualizerType, string> = {
    stack: '线性结构',
    queue: '线性结构',
    array: '线性结构',
    linkedlist: '线性结构',
    circular: '线性结构',
    doubly: '线性结构',
    recursion: '算法思想',
  };
  return cats[type];
}

export function getTopicDifficulty(type: VisualizerType): string {
  const diffs: Record<VisualizerType, string> = {
    stack: '简单',
    queue: '简单',
    array: '简单',
    linkedlist: '中等',
    circular: '中等',
    doubly: '中等',
    recursion: '困难',
  };
  return diffs[type];
}

export const ALL_TOPICS: VisualizerType[] = [
  'array', 'linkedlist', 'circular', 'doubly', 'stack', 'queue', 'recursion'
];

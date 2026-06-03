import type { NodeState, ArrowState } from '@/types/visualizer';

export abstract class BaseVisualizer {
  protected canvas: HTMLCanvasElement | null = null;
  protected ctx: CanvasRenderingContext2D | null = null;
  protected width = 0;
  protected height = 0;
  protected animationId = 0;
  protected nodes: NodeState[] = [];
  protected arrows: ArrowState[] = [];
  protected message = '';
  protected stepIndex = 0;

  abstract getTotalSteps(): number;
  abstract applyStep(stepIndex: number): void;
  abstract getCode(): { line: string; explanation: string }[];

  init(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.resize();
    this.startRenderLoop();
  }

  resize() {
    if (!this.canvas) return;
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = rect.width * dpr;
    this.canvas.height = rect.height * dpr;
    this.canvas.style.width = rect.width + 'px';
    this.canvas.style.height = rect.height + 'px';
    if (this.ctx) {
      this.ctx.scale(dpr, dpr);
    }
  }

  setStep(index: number) {
    this.stepIndex = index;
    this.applyStep(index);
  }

  protected startRenderLoop() {
    const render = () => {
      this.render();
      this.animationId = requestAnimationFrame(render);
    };
    this.animationId = requestAnimationFrame(render);
  }

  protected render() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.drawBackground();
    this.drawArrows();
    this.drawNodes();
    this.drawMessage();
  }

  protected drawBackground() {
    if (!this.ctx) return;
    this.ctx.fillStyle = '#0A0A0A';
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  protected drawNodes() {
    if (!this.ctx) return;
    for (const node of this.nodes) {
      this.drawNode(node);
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
    const r = 8;

    // Shadow
    ctx.shadowColor = node.highlighted ? node.color + '80' : 'transparent';
    ctx.shadowBlur = node.highlighted ? 20 : 0;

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

    ctx.fillStyle = node.color + '30';
    ctx.fill();
    ctx.strokeStyle = node.color;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Text
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#F3F4F6';
    ctx.font = `bold ${14 * node.scale}px "JetBrains Mono", "Fira Code", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(node.value), x, y);

    ctx.restore();
  }

  protected drawArrows() {
    if (!this.ctx) return;
    for (const arrow of this.arrows) {
      this.drawArrow(arrow);
    }
  }

  protected drawArrow(arrow: ArrowState) {
    if (!this.ctx) return;
    const fromNode = this.nodes.find(n => n.id === arrow.from);
    const toNode = this.nodes.find(n => n.id === arrow.to);
    if (!fromNode || !toNode) return;

    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = arrow.opacity;
    ctx.strokeStyle = arrow.color;
    ctx.lineWidth = 2;
    if (arrow.dashed) {
      ctx.setLineDash([6, 4]);
    }

    const startX = fromNode.x;
    const startY = fromNode.y + fromNode.height / 2;
    const endX = toNode.x;
    const endY = toNode.y - toNode.height / 2;

    // Draw curved line
    const midY = (startY + endY) / 2;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.bezierCurveTo(startX, midY, endX, midY, endX, endY);
    ctx.stroke();

    // Arrowhead
    const angle = Math.atan2(endY - midY, endX - endX);
    const headLen = 8;
    ctx.beginPath();
    ctx.moveTo(endX, endY);
    ctx.lineTo(endX - headLen * Math.cos(angle - Math.PI / 6), endY - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(endX - headLen * Math.cos(angle + Math.PI / 6), endY - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fillStyle = arrow.color;
    ctx.fill();

    // Label
    if (arrow.label) {
      ctx.setLineDash([]);
      ctx.fillStyle = arrow.color;
      ctx.font = '12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(arrow.label, (startX + endX) / 2, midY - 8);
    }

    ctx.restore();
  }

  protected drawMessage() {
    if (!this.ctx || !this.message) return;
    const ctx = this.ctx;
    ctx.save();
    ctx.fillStyle = '#F59E0B';
    ctx.font = '14px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(this.message, this.width / 2, 30);
    ctx.restore();
  }

  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }
}

/**
 * The payment sorting machine on the first screen, drawn on a canvas.
 * Every payment here is made up. Sizes are fractions of the canvas, so the
 * same layout works on a phone and on a wide screen.
 */
export type PaymentKind = 'ok' | 'duplicate' | 'wrong';

type Stage = 'belt1' | 'toHeld' | 'toBelt2' | 'belt2' | 'toSettled' | 'gone';

interface Token {
  kind: PaymentKind;
  id: number;
  stage: Stage;
  /** Across, as a fraction of the width. Up and down, in pixels. */
  x: number;
  y: number;
  vx: number;
  vy: number;
  turn: number;
  matched: boolean;
  /** Sent by the visitor, so its result is announced. */
  watched: boolean;
}

const TAU = Math.PI * 2;
const SPEED = 0.11;
const BELT1 = { y: 0.36, trap: 0.335, end: 0.42 };
const BELT2 = { y: 0.68, start: 0.445, gate: 0.6, end: 0.775 };

export class Sorter {
  private tokens: Token[] = [];
  private held: PaymentKind[] = ['wrong'];
  private settled = 3;
  private settledTotal = 3;
  private lastId = 4100;
  private nextAuto = 0.2;
  private clock = 0;
  private flap = 0;
  private stamp = 0;
  private colours!: Record<'belt' | 'dash' | 'onBelt' | 'coin' | 'coinInk' | 'coinEdge' | 'label' | 'held' | 'heldIn' | 'settled' | 'settledIn', string>;

  constructor(
    private canvas: HTMLCanvasElement,
    private say: (message: string) => void,
    private calm: boolean,
  ) {
    this.readColours();
    // Start mid-shift, so the first frame already shows the machine working.
    this.add('ok', 0.06);
    this.add('ok', 0.24);
    this.add('ok', 0.5, 'belt2');
    this.add('ok', 0.7, 'belt2');
  }

  readColours() {
    const css = getComputedStyle(this.canvas);
    const get = (name: string) => css.getPropertyValue(`--m-${name}`).trim();
    this.colours = {
      belt: get('belt'), dash: get('dash'), onBelt: get('on-belt'), label: get('label'),
      coin: get('coin'), coinInk: get('coin-ink'), coinEdge: get('coin-edge'),
      held: get('held'), heldIn: get('held-in'), settled: get('settled'), settledIn: get('settled-in'),
    };
  }

  send(kind: PaymentKind) {
    if (kind === 'duplicate') {
      this.add('ok', -0.04);
      const copy = this.add('duplicate', -0.15);
      copy.id = this.lastId - 1;
      this.lastId--;
      copy.watched = true;
      this.say(`Payment ${copy.id} was sent twice. Only one should get through.`);
      return;
    }
    const token = this.add(kind, -0.04);
    token.watched = true;
    this.say(kind === 'ok'
      ? `Payment ${token.id} is on the belt.`
      : `Payment ${token.id} has the wrong amount. Watch the trapdoor.`);
  }

  /** True while there is something to animate without automatic payments. */
  get busy() {
    return this.tokens.length > 0 || this.flap > 0.01;
  }

  private add(kind: PaymentKind, x: number, stage: Stage = 'belt1'): Token {
    const token: Token = { kind, id: ++this.lastId, stage, x, y: 0, vx: 0, vy: 0, turn: 0, matched: x >= BELT2.gate, watched: false };
    this.tokens.push(token);
    return token;
  }

  frame(dt: number) {
    const box = this.canvas.getBoundingClientRect();
    const scale = Math.min(2, window.devicePixelRatio || 1);
    const pw = Math.round(box.width * scale);
    const ph = Math.round(box.height * scale);
    if (!pw || !ph) return;
    if (this.canvas.width !== pw || this.canvas.height !== ph) {
      this.canvas.width = pw;
      this.canvas.height = ph;
    }
    const ctx = this.canvas.getContext('2d')!;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const W = box.width;
    const H = box.height;
    ctx.clearRect(0, 0, W, H);

    const small = W < 700;
    const R = small ? 13 : Math.min(25, W / 52);
    const beltH = R * 0.85;
    const y1 = BELT1.y * H;
    const y2 = BELT2.y * H;
    const floor = H - 6;
    const fontSize = small ? 15 : 20;
    const trayH = H * (small ? 0.3 : 0.34);
    const held = small ? { x: 0.12, w: 0.27 } : { x: 0.2, w: 0.2 };
    const done = { x: 0.8, w: 0.185 };
    const columns = (w: number) => Math.max(2, Math.floor((w * W - 20) / (R * 2.1)));
    const slot = (tray: { x: number; w: number }, i: number) => ({
      x: tray.x * W + 12 + R + (i % columns(tray.w)) * R * 2.1,
      y: floor - 14 - R - Math.floor(i / columns(tray.w)) * R * 1.95,
    });
    const settledRows = Math.max(1, Math.floor((trayH - 20) / (R * 1.95)));
    const c = this.colours;

    this.clock += dt;
    if (!this.calm) {
      this.nextAuto -= dt;
      if (this.nextAuto < 0) {
        this.nextAuto = small ? 1.9 : 1.35;
        this.add('ok', -0.04);
      }
    }

    /* ---- movement ---- */
    const gravity = H * 3.2;
    for (const t of this.tokens) {
      if (t.stage === 'belt1') {
        t.x += SPEED * dt;
        t.turn += (SPEED * dt * W) / R;
        t.y = y1;
        if (t.kind !== 'ok' && t.x >= BELT1.trap) {
          t.stage = 'toHeld';
          t.vy = 0;
          t.vx = (held.x + held.w / 2 - BELT1.trap) / 0.62;
        } else if (t.x >= BELT1.end) {
          t.stage = 'toBelt2';
          t.vy = -H * 0.35;
        }
      } else if (t.stage === 'toHeld') {
        t.vy += gravity * dt;
        t.y += t.vy * dt;
        t.x = Math.max(held.x + (R + 12) / W, t.x + t.vx * dt);
        t.turn -= dt * 4;
        if (t.y >= slot(held, this.held.length).y) {
          t.stage = 'gone';
          if (this.held.length >= columns(held.w) * 2) this.held = [];
          this.held.push(t.kind);
          this.say(t.kind === 'duplicate'
            ? `Payment ${t.id} was already in, so the copy is held.`
            : `Payment ${t.id} doesn't match its amount. It's held for a person to check.`);
        }
      } else if (t.stage === 'toBelt2') {
        t.vy += gravity * dt;
        t.y += t.vy * dt;
        t.x += SPEED * 0.75 * dt;
        t.turn += dt * 5;
        if (t.y >= y2) {
          t.y = y2;
          if (t.vy > H * 0.3) t.vy *= -0.32;
          else t.stage = 'belt2';
        }
      } else if (t.stage === 'belt2') {
        t.x += SPEED * dt;
        t.y = y2;
        t.turn += (SPEED * dt * W) / R;
        if (!t.matched && t.x >= BELT2.gate) {
          t.matched = true;
          t.turn = 0;
          this.stamp = 1;
        }
        if (t.x >= BELT2.end) {
          t.stage = 'toSettled';
          t.vy = -H * 0.4;
        }
      } else if (t.stage === 'toSettled') {
        const target = slot(done, this.settled);
        t.vy += gravity * dt;
        t.y += t.vy * dt;
        t.x += (target.x / W - t.x) * Math.min(1, dt * 7);
        if (t.vy > 0 && t.y >= target.y) {
          t.stage = 'gone';
          this.settled++;
          this.settledTotal++;
          if (this.settled >= columns(done.w) * settledRows) this.settled = 0;
          if (t.watched) this.say(`Payment ${t.id} matched and settled.`);
        }
      }
    }
    this.tokens = this.tokens.filter((t) => t.stage !== 'gone');
    const open = this.tokens.some((t) => t.stage === 'toHeld' && t.y < y1 + R * 5);
    this.flap += ((open ? 1 : 0) - this.flap) * Math.min(1, dt * 18);
    this.stamp *= Math.exp(-dt * 9);

    /* ---- drawing ---- */
    const block = (x: number, y: number, w: number, h: number, r: number, fill: string) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      ctx.fill();
    };
    const text = (value: string, x: number, y: number, fill: string, size = fontSize, weight = 700) => {
      ctx.fillStyle = fill;
      ctx.font = `${weight} ${size}px 'Anek Latin Variable', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(value, x, y);
    };
    const tray = (at: { x: number; w: number }, outer: string, inner: string) => {
      block(at.x * W, floor - trayH, at.w * W, trayH + 30, 22, outer);
      block(at.x * W + 8, floor - trayH, at.w * W - 16, trayH - 8, 16, inner);
    };
    const belt = (from: number, to: number, y: number) => {
      block(from * W, y, (to - from) * W, beltH, beltH / 2, c.belt);
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(from * W, y, (to - from) * W, beltH, beltH / 2);
      ctx.clip();
      ctx.fillStyle = c.dash;
      const step = beltH * 1.5;
      for (let i = -2; i < W / step + 2; i++) {
        ctx.fillRect(i * step + ((this.clock * W * SPEED) % step), y + beltH * 0.36, step * 0.4, beltH * 0.28);
      }
      ctx.restore();
    };
    const coin = (kind: PaymentKind, x: number, y: number, turn: number, matched: boolean) => {
      ctx.save();
      ctx.translate(x, y);
      // Rock instead of rolling right over, so the symbol stays readable.
      ctx.rotate(Math.sin(turn) * 0.3);
      const face = kind === 'wrong' ? c.settled : kind === 'duplicate' ? c.held : c.coin;
      const edge = kind === 'wrong' ? c.settledIn : kind === 'duplicate' ? c.heldIn : c.coinEdge;
      const shape = (offset: number) => {
        ctx.beginPath();
        if (kind === 'wrong') {
          for (let i = 0; i < 5; i++) {
            const a = (i / 5) * TAU - 0.3;
            ctx.lineTo(Math.cos(a) * R * 1.06, Math.sin(a) * R * 1.06 + offset);
          }
        } else ctx.arc(0, offset, R, 0, TAU);
        ctx.closePath();
        ctx.fill();
      };
      ctx.fillStyle = edge;
      shape(R * 0.13);
      ctx.fillStyle = face;
      shape(0);
      text(matched ? '✓' : kind === 'wrong' ? '?' : kind === 'duplicate' ? '×2' : '₹', 0, R * 0.12, kind === 'ok' ? c.coinInk : '#fff', R * 1.15, 800);
      ctx.restore();
    };

    tray(held, c.held, c.heldIn);
    tray(done, c.settled, c.settledIn);
    belt(-0.05, BELT1.end, y1 + R);
    belt(BELT2.start, BELT2.end, y2 + R);
    ctx.fillStyle = c.belt;
    for (const [x, y] of [[0.05, y1], [0.5, y2], [0.72, y2]]) ctx.fillRect(x * W, y + R + beltH * 0.6, R * 0.45, H);

    ctx.save();
    ctx.translate((BELT1.trap - 0.028) * W, y1 + R + beltH * 0.3);
    ctx.rotate(this.flap * 1.25);
    block(0, -beltH * 0.3, 0.062 * W, beltH, beltH / 2, this.flap > 0.05 ? c.coin : c.dash);
    ctx.restore();

    this.held.forEach((kind, i) => { const s = slot(held, i); coin(kind, s.x, s.y, 0, false); });
    for (let i = 0; i < this.settled; i++) { const s = slot(done, i); coin('ok', s.x, s.y, 0, true); }
    for (const t of this.tokens) coin(t.kind, t.x * W, t.y, t.turn, t.matched);

    const gate = (x: number, y: number, name: string, drop = 0) => {
      const w = small ? 66 : 112;
      const top = y - R * (small ? 4.6 : 4.1);
      ctx.fillStyle = c.belt;
      ctx.fillRect(x * W - w / 2 + 8, top + R, R * 0.34, y - top);
      ctx.fillRect(x * W + w / 2 - 8 - R * 0.34, top + R, R * 0.34, y - top);
      block(x * W - w / 2, top + drop, w, R * 2.5, 14, c.belt);
      text(name, x * W, top + drop + R * 1.33, c.onBelt);
    };
    gate(0.21, y1, 'Check');
    gate(BELT2.gate, y2, 'Match', this.stamp * R * 0.9);
    text('Held', (held.x + held.w / 2) * W, floor - trayH - fontSize * 0.8, c.label);
    text(`Settled ${this.settledTotal}`, (done.x + done.w / 2) * W, floor - trayH - fontSize * 0.8, c.label);
  }
}

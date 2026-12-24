import { clamp, createSilkGrid, silkAppearance } from './silkGrid';

const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;

export function mountParticleSilk(stage: HTMLElement) {
  const canvas = stage.querySelector('canvas');
  const drawingContext = canvas?.getContext('2d');
  if (!canvas || !drawingContext) return;

  const context = drawingContext;
  const colors = getComputedStyle(stage);
  const closing = stage.hasAttribute('data-ember');
  const appearance = silkAppearance(closing);
  const palette = appearance.map(({ color }) => colors.getPropertyValue(color).trim());
  let grid: ReturnType<typeof createSilkGrid>;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(any-hover: hover) and (any-pointer: fine)');
  const scout = stage.parentElement?.querySelector<HTMLElement>('.scout');
  let burst: { x: number; y: number; start: number } | undefined;
  const pointer = { clientX: 0, clientY: 0, active: false, strength: 0 };
  let width = 0;
  let height = 0;
  let pixelRatio = 0;
  let visible = false;
  let elapsed = 0;
  let previousFrame = 0;
  let nextFrame = 0;
  let frameId = 0;

  const canAnimate = () => visible && !document.hidden && !reducedMotion.matches;
  const clearPointer = () => { pointer.active = false; };

  // Store brush energy on the screen grid so the trail outlasts the moving ribbon.
  function paint(x: number, y: number, radius: number, strength: number) {
    const { cell, columns, heat } = grid;
    const cx = x / cell - .5;
    const cy = y / cell - .5;
    const rows = heat.length / columns;
    for (let row = Math.max(0, Math.floor(cy - radius)); row < Math.min(rows, cy + radius); row++) {
      for (let col = Math.max(0, Math.floor(cx - radius)); col < Math.min(columns, cx + radius); col++) {
        const index = row * columns + col;
        const weight = 1 - Math.hypot(col - cx, row - cy) / radius;
        heat[index] = Math.max(heat[index], weight * strength);
      }
    }
  }

  function draw(time: number, scroll: number, pointerX: number, pointerY: number, delta: number) {
    context.clearRect(0, 0, width, height);
    const { cell, columns, heat, density } = grid;
    const decay = Math.exp(-delta / .32);
    if (burst && time - burst.start > 1) burst = undefined;
    grid.project(time, { scroll, pointerX, pointerY, strength: pointer.strength, burst });
    let lastColor: string | undefined;
    let lastOpacity = 1;
    for (let i = 0; i < heat.length; i++) {
      heat[i] = heat[i] > .001 ? heat[i] * decay : 0;
      if (!density[i] && heat[i] < .04) continue;
      const tone = grid.shade(i);
      const energy = heat[i];
      if (tone < 0 && energy < .04) continue;
      const x = i % columns * cell;
      const y = Math.floor(i / columns) * cell;
      const fade = scroll ? clamp(1 - scroll * (1 + y / height)) : 1;
      const base = tone < 0 ? 0 : appearance[tone].opacity * clamp(density[i]);
      const opacity = fade * mix(base, 1, energy);
      const inset = tone < 0 ? (cell - 1) * (1 - energy) / 2 : 0;
      const size = cell - 1 - 2 * inset;
      const color = palette[energy > .14 || tone < 0 ? 6 : tone];
      if (lastColor !== color) {
        context.fillStyle = color;
        lastColor = color;
      }
      if (lastOpacity !== opacity) {
        lastOpacity = opacity;
        context.globalAlpha = lastOpacity;
      }
      context.fillRect(x + inset, y + inset, size, size);
    }
    context.globalAlpha = 1;
  }

  function frame(now: number) {
    frameId = 0;
    if (!canAnimate()) return;
    const interval = now - previousFrame;
    if (width && height && now >= nextFrame - 1) {
      // Keep the cadence on high-refresh displays without replaying missed frames.
      const period = 1000 / (width < 600 ? 30 : 60);
      nextFrame = Math.max(nextFrame, now - period * .5) + period;
      const delta = Math.min(interval / 1000, .045);
      previousFrame = now;
      const bounds = canvas.getBoundingClientRect();
      const scroll = closing ? 0 : clamp(-bounds.top / (bounds.height * .85));
      const pointerX = (pointer.clientX - bounds.left) * width / bounds.width;
      const pointerY = (pointer.clientY - bounds.top) * height / bounds.height;
      const inside = pointer.active && pointerX >= 0 && pointerX <= width
        && pointerY >= 0 && pointerY <= height;
      pointer.strength = mix(pointer.strength, Number(inside), Math.min(1, delta * (inside ? 18 : 9)));
      const robot = scout?.getBoundingClientRect();
      if (robot && robot.width && robot.bottom > bounds.top && robot.top < bounds.bottom
        && robot.right > bounds.left && robot.left < bounds.right) {
        paint((robot.left + robot.width / 2 - bounds.left) * width / bounds.width,
          (robot.top + robot.height / 2 - bounds.top) * height / bounds.height, 6, .85);
      }
      draw(elapsed, scroll, pointerX, pointerY, delta);
      if (!stage.hasAttribute('data-ready')) stage.dataset.ready = '';
      elapsed += delta;
    }
    frameId = requestAnimationFrame(frame);
  }

  function syncPlayback() {
    if (!canAnimate()) {
      cancelAnimationFrame(frameId);
      frameId = 0;
      pointer.strength = 0;
      grid?.heat.fill(0);
      burst = undefined;
      clearPointer();
    } else if (!frameId) {
      previousFrame = nextFrame = performance.now();
      frameId = requestAnimationFrame(frame);
    }
  }

  new ResizeObserver(() => {
    // Match the canvas geometry to pointer coordinates in CSS pixels.
    const bounds = canvas.getBoundingClientRect();
    const nextWidth = Math.round(bounds.width);
    const nextHeight = Math.round(bounds.height);
    if (!nextWidth || !nextHeight) return;
    const ratio = Math.min(devicePixelRatio || 1, nextWidth < 600 ? 1.25 : 1.75);
    if (nextWidth === width && nextHeight === height && ratio === pixelRatio) return;

    width = nextWidth;
    height = nextHeight;
    pixelRatio = ratio;
    grid = createSilkGrid(width, height, closing);
    stage.removeAttribute('data-ready');
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }).observe(stage);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }).observe(stage);

  stage.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || !finePointer.matches || !canAnimate()) return;
    if (!grid) return;
    const bounds = canvas.getBoundingClientRect();
    const x = (event.clientX - bounds.left) * width / bounds.width;
    const y = (event.clientY - bounds.top) * height / bounds.height;
    paint(x, y, 8, 1);
    pointer.clientX = event.clientX;
    pointer.clientY = event.clientY;
    pointer.active = true;
  });
  stage.addEventListener('click', event => {
    if (!canAnimate() || !grid || event.button !== 0) return;
    const bounds = canvas.getBoundingClientRect();
    const x = (event.clientX - bounds.left) * width / bounds.width;
    const y = (event.clientY - bounds.top) * height / bounds.height;
    burst = { x, y, start: elapsed };
    paint(x, y, 12, 1);
  });
  stage.addEventListener('pointerleave', clearPointer);
  stage.addEventListener('pointercancel', clearPointer);
  document.addEventListener('visibilitychange', syncPlayback);
  reducedMotion.addEventListener('change', syncPlayback);
}

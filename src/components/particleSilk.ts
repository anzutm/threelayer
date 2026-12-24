const particleCount = 6500;
const mobileCount = 3100;
const signatureHold = 0.85;
const morphDuration = 1.05;
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;

function createParticles() {
  let seed = 7231;
  function random() {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  return Array.from({ length: particleCount }, (_, index) => ({
    u: (Math.floor(index / 65) + random() * .85) / 100,
    v: (index % 65 + random() * .9) / 65,
    light: random(),
    size: random(),
    scatterX: random(),
    scatterY: random(),
  }));
}

async function sampleLogo(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();

  const mask = document.createElement('canvas');
  mask.width = 240;
  mask.height = Math.round(mask.width * image.naturalHeight / image.naturalWidth);
  const context = mask.getContext('2d');
  if (!context) return [];

  const { width, height } = mask;
  context.drawImage(image, 0, 0, width, height);
  const { data } = context.getImageData(0, 0, width, height);
  const points: { x: number; y: number }[] = [];
  // Keep the logo ordered left to right so neighboring columns flow into the ribbon together.
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      if (data[(y * width + x) * 4 + 3] > 127) {
        points.push({ x: (x - width / 2) / width, y: (y - height / 2) / width });
      }
    }
  }
  if (!points.length) return [];
  return Array.from({ length: particleCount }, (_, index) =>
    points[Math.floor((index + .5) * points.length / particleCount)]);
}

export async function mountParticleSilk(stage: HTMLElement) {
  const canvas = stage.querySelector('canvas');
  const drawingContext = canvas?.getContext('2d');
  const logoSource = stage.dataset.logo;
  if (!canvas || !drawingContext || !logoSource) return;

  const context = drawingContext;
  const signature = await sampleLogo(logoSource).catch(() => []);
  if (!signature.length) return;

  const particles = createParticles();
  const colors = getComputedStyle(stage);
  const accent = colors.getPropertyValue('--color-primary').trim();
  const grayscale = Array.from({ length: 76 }, (_, index) => {
    const channel = 167 + index;
    return `rgb(${channel}, ${channel - 2}, ${channel - 5})`;
  });
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(any-hover: hover) and (any-pointer: fine)');
  const scout = document.querySelector<HTMLElement>('.scout');
  let idle = 0;
  let morph = 0;
  let cell = 0;
  let columns = 0;
  let heat = new Float32Array();
  let burst: { x: number; y: number; start: number } | undefined;
  const pointer = { clientX: 0, clientY: 0, active: false, strength: 0 };
  let width = 0;
  let height = 0;
  let visible = false;
  let elapsed = 0;
  let previousFrame = 0;
  let frameId = 0;

  const canAnimate = () => visible && !document.hidden && !reducedMotion.matches;
  const clearPointer = () => { pointer.active = false; };

  // Store brush energy on the screen grid so the trail outlasts the moving ribbon.
  function paint(x: number, y: number, radius: number, strength: number) {
    const cx = x / cell;
    const cy = y / cell;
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
    const blend = morph * morph * (3 - 2 * morph);
    const decay = Math.exp(-delta / .32);
    const age = burst ? time - burst.start : 0;
    if (age > 1) burst = undefined;
    const wave = age * Math.min(420, width * .65);
    for (let i = 0; i < heat.length; i++) {
      heat[i] *= decay;
      if (heat[i] < .04) continue;
      const size = cell * .75 * heat[i];
      context.fillStyle = accent;
      context.globalAlpha = heat[i] * .65 * (1 - scroll);
      context.fillRect(i % columns * cell - size / 2, Math.floor(i / columns) * cell - size / 2, size, size);
    }
    const phase = Math.max(0, time - signatureHold) * Math.PI * 2 / 12;
    const compact = width < 550;
    const ribbonLength = Math.min(width * (compact ? .456 : .46), height * 1.5);
    const ribbonHeight = Math.min(width * .43, height * .91) * .61;
    const logoScale = Math.min(width * .34, 190);
    const count = compact ? mobileCount : particleCount;
    const radius = Math.min(96, width * .24);

    for (let j = 0; j < count; j++) {
      const index = Math.floor(j * particleCount / count);
      const particle = particles[index];
      const u = particle.u * 2 - 1;
      const v = particle.v * 2 - 1;
      // Silk Flow surface and time constants adapted from src/references/particle-hero.html.
      const envelope = Math.pow(Math.max(0, 1 - u * u), .36);
      const theta = 3.7 * u + .75 * Math.sin(phase) + .32 * Math.sin(u * 5 + phase);
      const cross = v * envelope * (.48 + .16 * Math.cos(u * 5 - phase));
      const x = u * 1.06 + .045 * v * Math.sin(theta);
      const y = .24 * Math.sin(u * 4.7 + .55 * Math.sin(phase)) + .11 * u
        + cross * Math.cos(theta) + .035 * Math.sin(11 * u + v * 5 + phase);
      const z = (cross * Math.sin(theta) + .14 * Math.cos(u * 5 + phase)) * blend;
      const accentBand = Math.abs(v - (.36 + .22 * Math.sin(u * 4 + phase))) < .105;

      const perspective = 1 + z * .22;
      let px = width / 2 + mix(signature[index].x * logoScale, x * ribbonLength * perspective, blend);
      let py = height / 2 + mix(signature[index].y * logoScale, height * .02 + y * ribbonHeight * perspective, blend);
      px += (particle.scatterX - .5) * (2 + scroll * 80);
      py += (particle.scatterY - .5) * (2 + scroll * 70);

      if (pointer.strength > .001) {
        const dx = px - pointerX;
        const dy = py - pointerY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < radius) {
          const force = pointer.strength * 1.35 * (1 - distance / radius) ** 2;
          px += dx * force;
          py += dy * force;
        }
      }

      if (burst) {
        const dx = px - burst.x;
        const dy = py - burst.y;
        const distance = Math.max(1, Math.hypot(dx, dy));
        const impulse = clamp(1 - Math.abs(distance - wave) / 78) * (1 - age);
        const kick = impulse * (25 + 85 * particle.size);
        px += dx / distance * kick;
        py += dy / distance * kick;
      }

      const col = Math.round(px / cell);
      const row = Math.round(py / cell);
      const energy = heat[row * columns + col] ?? 0;
      const depth = clamp(z + .55);
      const edge = mix(.95, envelope, blend);
      const alpha = Math.min(.94, (.20 + .65 * depth + particle.light * .19) * (.42 + .58 * edge));
      const size = cell * (.24 + particle.size * .33 + energy * .36) * (1 + z * .23);
      const orange = energy > .17 || (blend > .35 ? accentBand : particle.light > .96);
      context.fillStyle = orange ? accent : grayscale[Math.round(75 * depth)];
      context.globalAlpha = (alpha * .75 + energy * .25) * (1 - scroll);
      context.fillRect(col * cell - size / 2, row * cell - size / 2, size, size);
    }
    context.globalAlpha = 1;
  }

  function frame(now: number) {
    frameId = 0;
    if (!canAnimate()) return;
    const interval = now - previousFrame;
    if (width && height && interval >= (width < 550 ? 30 : 15)) {
      const delta = Math.min(interval / 1000, .045);
      previousFrame = now;
      const bounds = canvas.getBoundingClientRect();
      const scroll = clamp(-bounds.top / (bounds.height * .85));
      const pointerX = (pointer.clientX - bounds.left) * width / bounds.width;
      const pointerY = (pointer.clientY - bounds.top) * height / bounds.height;
      const inside = pointer.active && pointerX >= 0 && pointerX <= width
        && pointerY >= 0 && pointerY <= height;
      pointer.strength = mix(pointer.strength, Number(inside), Math.min(1, delta * (inside ? 18 : 9)));
      idle += delta;
      const robot = scout?.getBoundingClientRect();
      if (robot && robot.width && robot.bottom > bounds.top && robot.top < bounds.bottom
        && robot.right > bounds.left && robot.left < bounds.right) {
        paint((robot.left + robot.width / 2 - bounds.left) * width / bounds.width,
          (robot.top + robot.height / 2 - bounds.top) * height / bounds.height, 6, .85);
      }
      if (idle > 12) idle = 0;
      const showLogo = elapsed < signatureHold || idle > 9;
      morph = clamp(morph + delta * (showLogo ? -1 : 1) / morphDuration);
      draw(elapsed, scroll, pointerX, pointerY, delta);
      stage.dataset.ready = '';
      elapsed += delta;
    }
    frameId = requestAnimationFrame(frame);
  }

  function syncPlayback() {
    if (!canAnimate()) {
      cancelAnimationFrame(frameId);
      frameId = 0;
      pointer.strength = 0;
      heat.fill(0);
      burst = undefined;
      clearPointer();
    } else if (!frameId) {
      previousFrame = performance.now();
      frameId = requestAnimationFrame(frame);
    }
  }

  new ResizeObserver(([entry]) => {
    ({ width, height } = entry.contentRect);
    cell = Math.max(4, Math.round(width / 175));
    columns = Math.ceil(width / cell) + 1;
    heat = new Float32Array(columns * (Math.ceil(height / cell) + 1));
    const ratio = Math.min(devicePixelRatio || 1, width < 550 ? 1.25 : 1.75);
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
    if (!cell) return;
    const bounds = canvas.getBoundingClientRect();
    const x = (event.clientX - bounds.left) * width / bounds.width;
    const y = (event.clientY - bounds.top) * height / bounds.height;
    paint(x, y, 8, 1);
    idle = 0;
    pointer.clientX = event.clientX;
    pointer.clientY = event.clientY;
    pointer.active = true;
  });
  stage.addEventListener('click', event => {
    if (!canAnimate() || !cell) return;
    const bounds = canvas.getBoundingClientRect();
    const x = (event.clientX - bounds.left) * width / bounds.width;
    const y = (event.clientY - bounds.top) * height / bounds.height;
    idle = 0;
    burst = { x, y, start: elapsed };
    paint(x, y, 12, 1);
  });
  stage.addEventListener('pointerleave', clearPointer);
  stage.addEventListener('pointercancel', clearPointer);
  document.addEventListener('visibilitychange', syncPlayback);
  reducedMotion.addEventListener('change', syncPlayback);
}

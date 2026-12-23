type Point = { x: number; y: number };
type GoldPalette = { primary: string; glow: string; highlight: string };

// Build the directional grain once so it stays fixed on the moving metal.
function brushedTexture() {
  const texture = document.createElement('canvas');
  texture.width = 1600;
  texture.height = 500;
  const brush = texture.getContext('2d')!;
  const pixels = brush.createImageData(texture.width, texture.height);
  let seed = 42;
  function noise() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296 - .5;
  }
  for (let y = 0; y < texture.height; y++) {
    let grain = 0;
    const stripe = noise() * 20;
    for (let x = 0; x < texture.width; x++) {
      grain = grain * .94 + noise() * 44;
      const value = 128 + grain + stripe + noise() * 32;
      const index = (y * texture.width + x) * 4;
      pixels.data.fill(value, index, index + 3);
      pixels.data[index + 3] = 255;
    }
  }
  brush.putImageData(pixels, 0, 0);
  return texture;
}

function drawSheet(
  ctx: CanvasRenderingContext2D, layer: number, view: Point, time: number,
  texture: HTMLCanvasElement, gold: GoldPalette,
) {
  const phase = time + layer * 0.85;
  const yaw = 0.46 + view.x * 0.16 + layer * 0.015;
  const pitch = 0.22 + view.y * 0.065;
  const cos = Math.cos(yaw);
  const sin = Math.sin(yaw);
  const offset = layer * (91 + view.x * 24);
  const lift = layer * (65 + view.y * 9) + 5 * Math.sin(phase);

  ctx.save();
  ctx.translate(offset + view.x * 24, -lift * Math.cos(pitch));

  // Rotate the folded sheet about its vertical axis, then tilt toward the viewer.
  function project(x: number, z: number): Point {
    const height = 31 * Math.tanh(x / 76);
    return {
      x: x * cos - z * sin,
      y: (z * cos + x * sin) * Math.sin(pitch) - height * Math.cos(pitch),
    };
  }

  const front: Point[] = [];
  const back: Point[] = [];
  for (let x = -340; x <= 340; x += 5) {
    front.push(project(x, 155));
    back.push(project(x, -155));
  }

  const face = new Path2D();
  const edge = new Path2D();
  for (const point of front) {
    face.lineTo(point.x, point.y);
    edge.lineTo(point.x, point.y);
  }
  edge.lineTo(back.at(-1)!.x, back.at(-1)!.y);
  for (const point of back.reverse()) face.lineTo(point.x, point.y);
  face.closePath();

  // A recessed dark lip below a narrow polished bevel.
  ctx.save();
  ctx.translate(0, 1.4);
  ctx.strokeStyle = '#27272a';
  ctx.lineWidth = 2.4;
  ctx.stroke(edge);
  ctx.restore();
  ctx.save();
  ctx.clip(face);

  const reflection = view.x * 32 - view.y * 15 + 4 * Math.sin(phase);
  const steel = ctx.createLinearGradient(reflection - 390, 155, reflection + 390, -155);
  steel.addColorStop(0, '#17181a');
  steel.addColorStop(.15, '#858588');
  steel.addColorStop(.29, '#414245');
  steel.addColorStop(.41, '#121315');
  steel.addColorStop(.49, '#292a2c');
  steel.addColorStop(.55, '#999a9d');
  steel.addColorStop(.575, '#545559');
  steel.addColorStop(.66, '#151618');
  steel.addColorStop(.8, '#343538');
  steel.addColorStop(1, '#76777a');
  ctx.fillStyle = steel;
  ctx.fillRect(-450, -160, 900, 320);

  const shade = ctx.createLinearGradient(0, -70, 0, 67);
  shade.addColorStop(0, '#00000000');
  shade.addColorStop(.47, layer === 1 ? '#00000070' : '#000000dd');
  shade.addColorStop(1, '#00000000');
  ctx.fillStyle = shade;
  ctx.fillRect(-450, -160, 900, 320);

  if (layer < 1) {
    // Offset the occlusion with the separation of the sheet above.
    ctx.save();
    ctx.translate(91 + view.x * 24, -26 - view.y * 9);
    const occlusion = ctx.createLinearGradient(front[0].x, 0, front.at(-1)!.x, 0);
    occlusion.addColorStop(0, '#00000000');
    occlusion.addColorStop(.14, '#00000015');
    occlusion.addColorStop(.84, '#00000015');
    occlusion.addColorStop(1, '#00000000');
    ctx.strokeStyle = occlusion;
    ctx.lineJoin = 'round';
    for (let width = 64; width > 0; width -= 8) {
      ctx.lineWidth = width;
      ctx.stroke(edge);
    }
    ctx.restore();
  }

  ctx.save();
  ctx.translate(reflection - 24, 18);
  ctx.rotate(-.34);
  ctx.scale(1, .23);
  const goldLight = ctx.createRadialGradient(0, 0, 0, 0, 0, 142);
  goldLight.addColorStop(0, gold.highlight);
  goldLight.addColorStop(.15, gold.primary + "de");
  goldLight.addColorStop(.42, gold.glow + "66");
  goldLight.addColorStop(1, gold.glow + "00");
  ctx.globalAlpha = layer === 1 ? .28 : .9;
  ctx.fillStyle = goldLight;
  ctx.fillRect(-142, -142, 284, 284);
  ctx.restore();

  ctx.save();
  ctx.rotate(Math.atan2(sin * Math.sin(pitch), cos));
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = .36;
  ctx.drawImage(texture, -450, -155 + layer * 12, 900, 310);
  ctx.restore();

  // Etch a distinct motif into each sheet using the same surface projection.
  function trace(points: Point[]) {
    ctx.beginPath();
    for (const { x, y } of points) {
      const point = project(x, y);
      ctx.lineTo(point.x, point.y);
    }
    ctx.stroke();
  }

  ctx.lineWidth = 1.1;
  ctx.strokeStyle = gold.primary + "bb";
  if (layer === 1) {
    // Design: nested layout guides.
    for (let inset = 0; inset <= 36; inset += 18) {
      const left = 40 + inset;
      const right = 262 - inset;
      const top = -86 + inset;
      const bottom = 88 - inset;
      trace([{ x: left, y: top }, { x: right, y: top }, { x: right, y: bottom },
        { x: left, y: bottom }, { x: left, y: top }]);
    }
  } else if (layer === 0) {
    // Motion: a waveform with evenly spaced sample marks.
    trace(Array.from({ length: 51 }, (_, i) => ({
      x: -308 + i * 4,
      y: 102 + Math.sin(i * .43) * Math.sin(i * Math.PI / 50) * 34,
    })));
    for (let x = -308; x <= -108; x += 20) {
      trace([{ x, y: 135 }, { x, y: 144 }]);
    }
  } else {
    // Code: a grid with selected cells.
    for (let x = -308; x <= -116; x += 24) {
      trace([{ x, y: 64 }, { x, y: 144 }]);
    }
    for (let y = 64; y <= 144; y += 20) {
      trace([{ x: -308, y }, { x: -116, y }]);
    }
    ctx.lineWidth = 3;
    for (const [x, y] of [[-296, 74], [-248, 114], [-176, 94], [-128, 134]]) {
      trace([{ x: x - 5, y }, { x: x + 5, y }]);
    }
  }
  ctx.restore();

  const rim = ctx.createLinearGradient(-400 + reflection, 0, 400 + reflection, 0);
  rim.addColorStop(0, '#49494c');
  rim.addColorStop(.16, '#dedfe0');
  rim.addColorStop(.33, '#69676a');
  rim.addColorStop(.42, gold.primary);
  rim.addColorStop(.47, gold.primary);
  rim.addColorStop(.48, gold.highlight);
  rim.addColorStop(.56, '#c4c4c6');
  rim.addColorStop(.72, '#48484a');
  rim.addColorStop(.9, '#ddddde');
  rim.addColorStop(1, '#525254');
  ctx.strokeStyle = rim;
  ctx.lineWidth = 1.15;
  ctx.stroke(edge);
  ctx.restore();
}

export function mountSculpture(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  const stage = canvas.parentElement;
  if (!ctx || !stage) return;

  const texture = brushedTexture();
  const colors = getComputedStyle(stage);
  const gold = {
    primary: colors.getPropertyValue('--color-primary').trim(),
    glow: colors.getPropertyValue('--color-primary').trim(),
    highlight: colors.getPropertyValue('--color-muted').trim(),
  };
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const hover = matchMedia('(any-hover: hover) and (any-pointer: fine)');
  const target = { x: 0, y: 0 };
  const view = { x: 0, y: 0 };
  const velocity = { x: 0, y: 0 };
  let visible = false;
  let frame = 0;
  let previous = 0;
  let time = 0;

  const render = (now: number) => {
    const dt = Math.min((now - previous) / 1000, 1 / 30);
    previous = now;
    time += dt * 0.85;
    for (const axis of ['x', 'y'] as const) {
      const force = 100 * (target[axis] - view[axis]) - 10 * velocity[axis];
      velocity[axis] += force * dt;
      view[axis] += velocity[axis] * dt;
    }
    paint(view, time);
    frame = requestAnimationFrame(render);
  };

  const paint = (position: Point, phase: number) => {
    const width = canvas.width;
    const height = canvas.height;
    const scale = Math.min(width / 1110, height / 350);
    ctx.resetTransform();
    ctx.clearRect(0, 0, width, height);
    ctx.setTransform(scale, 0, 0, scale, width / 2, height * 0.48);
    for (const layer of [-1, 0, 1]) drawSheet(ctx, layer, position, phase, texture, gold);
    if (!stage.hasAttribute('data-ready')) stage.dataset.ready = '';
  };

  const sync = () => {
    cancelAnimationFrame(frame);
    if (!motion.matches && canvas.width && canvas.height) paint({ x: 0, y: 0 }, 0);
    if (visible && motion.matches && !document.hidden) frame = requestAnimationFrame(render);
  };

  function reset() {
    target.x = target.y = 0;
  }

  stage.addEventListener('pointermove', event => {
    if (!motion.matches || event.pointerType === 'touch') return;
    if (event.pointerType !== 'mouse' && !hover.matches) return;
    const bounds = stage.getBoundingClientRect();
    target.x = 2 * (event.clientX - bounds.left) / bounds.width - 1;
    target.y = 2 * (event.clientY - bounds.top) / bounds.height - 1;
  });
  stage.addEventListener('pointerleave', reset);
  stage.addEventListener('pointercancel', reset);
  hover.addEventListener('change', reset);
  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(stage.clientWidth * ratio);
    canvas.height = Math.round(stage.clientHeight * ratio);
    if (!motion.matches && canvas.width && canvas.height) paint({ x: 0, y: 0 }, 0);
  }).observe(stage);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(stage);
}

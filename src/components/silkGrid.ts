// Shared by the live canvas and the still frames rendered at build time.
export const silkColors = Array.from({ length: 9 }, (_, i) => `--silk-${i}`);

// Let charcoal recede into the page while retaining a narrow ember highlight.
export const silkOpacity = [.14, .19, .23, .26, .39, .52, .68, .78, .84];

export function silkAppearance(ember: boolean) {
  return silkColors.map((color, index) => ({
    color: ember && index < 5 ? silkColors[6] : color,
    opacity: ember && index < 5 ? .12 + index * .045 : silkOpacity[index],
  }));
}

export const clamp = (value: number) => Math.min(1, Math.max(0, value));
type Burst = { x: number; y: number; start: number };
type Motion = {
  scroll: number;
  pointerX: number;
  pointerY: number;
  strength: number;
  burst?: Burst;
};

export function createSilkGrid(width: number, height: number, closing = false) {
  const compact = width < 600;
  const cell = compact ? 5 : Math.min(9, Math.max(7, Math.round(width / 190)));
  const columns = Math.ceil(width / cell);
  const rows = Math.ceil(height / cell);
  const density = new Float32Array(columns * rows);
  const light = new Float32Array(density.length);
  const heat = new Float32Array(density.length);
  const across = columns * 2;
  const sections = Array.from({ length: across }, (_, i) => {
    const u = (i + .5) * 2 / across - 1;
    return { u, envelope: (1 - u * u) ** .36, rest: .23 * Math.sin(u * 4.7) };
  });
  // Cache the transverse wave for the lifetime of the grid.
  const slices = Array.from({ length: rows }, (_, j) => {
    const v = (j + .5) * 2 / rows - 1;
    // Taper in surface coordinates so the edges fade as the ribbon twists.
    const weight = 1 - v ** 4;
    return { v, weight, sin: Math.sin(v * 5), cos: Math.cos(v * 5) };
  });
  const length = width * (compact ? .8 : .55);
  const amplitude = height * (closing ? .88 : .61);
  const radius = Math.min(77, width * .24);

  // Distribute each projected point over its neighbours to prevent flicker at cell boundaries.
  function deposit(index: number, amount: number, brightness: number) {
    density[index] += amount;
    light[index] += amount * brightness;
  }

  function project(time: number, motion?: Motion) {
    density.fill(0);
    light.fill(0);
    const phase = time * Math.PI * 2 / 12;
    const phaseShift = .55 * Math.sin(phase);
    const rotation = .75 * Math.sin(phase);
    const scroll = motion?.scroll ?? 0;
    const pointerX = motion?.pointerX ?? 0;
    const pointerY = motion?.pointerY ?? 0;
    const pointerStrength = motion?.strength ?? 0;
    const pointerForce = pointerStrength * (closing ? .45 : 1.35);
    const burst = motion?.burst;
    const age = burst ? time - burst.start : 0;
    const wave = age * Math.min(336, width * .65);
    for (let i = 0; i < across; i++) {
      // Silk Flow surface and time constants from src/references/particle-hero.html.
      const { u, envelope, rest } = sections[i];
      const theta = 3.7 * u + rotation + .32 * Math.sin(u * 5 + phase);
      const twist = envelope * (.48 + .16 * Math.cos(u * 5 - phase));
      // Move the inner folds while keeping the ends steady.
      const travelingFold = u * 5.2 - phase;
      const center = closing
        ? rest + envelope * (.085 * Math.sin(travelingFold) + .025 * Math.sin(2 * travelingFold))
        : .24 * Math.sin(u * 4.7 + phaseShift) + .11 * u;
      const depth = .14 * Math.cos(u * 5 + phase);
      const band = .36 + .22 * Math.sin(u * 4 + phase);
      const foldWidth = closing ? .46 + .14 * Math.cos(travelingFold) : 1;
      const highlight = closing ? .78 + .17 * Math.cos(travelingFold - .8) ** 3 : .85;
      const tilt = Math.sin(theta);
      const roll = Math.cos(theta);
      const rippleSin = Math.sin(11 * u + phase);
      const rippleCos = Math.cos(11 * u + phase);
      for (let j = 0; j < rows; j++) {
        const { v, weight, sin, cos } = slices[j];
        const cross = v * twist * foldWidth;
        const x = u * 1.06 + .045 * v * tilt;
        const y = center + cross * roll + .035 * (rippleSin * cos + rippleCos * sin);
        const z = cross * tilt + depth;
        const perspective = 1 + z * .22;
        let px = width * .5 + x * length * perspective;
        let py = height * .52 + y * amplitude * perspective;

        if (scroll) {
          // Stable offsets keep the fold from shimmering while it disperses on scroll.
          const seed = Math.imul(i * rows + j, 2654435761);
          px += ((seed & 255) / 255 - .5) * scroll * 64;
          py += ((seed >>> 16 & 255) / 255 - .5) * scroll * 56;
        }
        if (pointerStrength > .001) {
          const dx = px - pointerX;
          const dy = py - pointerY;
          const squared = dx * dx + dy * dy;
          if (squared < radius * radius) {
            const distance = Math.sqrt(squared);
            const force = pointerForce * (1 - distance / radius) ** 2;
            px += dx * force;
            py += dy * force;
          }
        }
        if (burst) {
          const dx = px - burst.x;
          const dy = py - burst.y;
          const distance = Math.max(1, Math.sqrt(dx * dx + dy * dy));
          const kick = clamp(1 - Math.abs(distance - wave) / 62) * (1 - age) * (closing ? 18 : 54);
          px += dx / distance * kick;
          py += dy / distance * kick;
        }

        const cx = px / cell - .5;
        const cy = py / cell - .5;
        const col = Math.floor(cx);
        const row = Math.floor(cy);
        if (col < 0 || row < 0 || col >= columns - 1 || row >= rows - 1) continue;
        const fx = cx - col;
        const fy = cy - row;
        const left = (1 - fx) * weight;
        const right = fx * weight;
        const k = row * columns + col;
        const brightness = z + highlight * clamp(1 - Math.abs(v - band) / .48);
        deposit(k, left * (1 - fy), brightness);
        deposit(k + 1, right * (1 - fy), brightness);
        deposit(k + columns, left * fy, brightness);
        deposit(k + columns + 1, right * fy, brightness);
      }
    }
  }

  function shade(index: number) {
    const mass = density[index];
    if (mass < .08) return -1;
    const hash = Math.imul(index + 7, 2654435761);
    const noise = (Math.imul(hash ^ (hash >>> 16), 2246822519) >>> 24) / 256;
    const value = light[index] / mass * 4 + Math.log2(1 + mass) * 1.65 + noise * 1.6 - 1.6;
    return Math.min(8, Math.max(0, Math.floor(value)));
  }

  return { cell, columns, rows, heat, density, project, shade };
}

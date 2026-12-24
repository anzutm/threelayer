import type { APIRoute } from 'astro';
import colors from '../../styles/colors.css?raw';
import { createSilkGrid, silkAppearance } from '../../components/silkGrid';

export function getStaticPaths() {
  return ['mobile', 'desktop'].map(size => ({ params: { size } }));
}

export const GET: APIRoute = ({ params }) => {
  const [width, height] = params.size === 'mobile' ? [390, 208] : [1440, 352];
  const grid = createSilkGrid(width, height);
  grid.project(0);
  const { columns, cell } = grid;
  const paths = silkAppearance.map(() => '');
  for (let i = 0; i < grid.density.length; i++) {
    const tone = grid.shade(i);
    if (tone < 0) continue;
    paths[tone] += `M${i % columns * cell} ${Math.floor(i / columns) * cell}h${cell - 1}v${cell - 1}h-${cell - 1}Z`;
  }
  const shapes = paths.map((path, i) => `<path fill="var(${silkAppearance[i].color})" opacity="${silkAppearance[i].opacity}" d="${path}"/>`).join('');
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none"><style>${colors}</style>${shapes}</svg>`, {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
};

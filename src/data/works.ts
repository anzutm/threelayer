type Category = 'design' | 'video' | 'code';

interface Work {
  slug: string;
  title: string;
  aspectRatio: string;
  mediaLabel: string;
  mediaStatus: string;
  year: string;
  role: string;
  tools: string;
}

export const works = {
  design: {
    slug: 'contoh-design',
    title: '[ISI: Judul karya design]',
    aspectRatio: '2 / 3',
    mediaLabel: 'Poster',
    mediaStatus: 'Menunggu aset',
    year: '[ISI: Tahun]',
    role: '[ISI: Peran]',
    tools: '[ISI: Tools]',
  },
  video: {
    slug: 'contoh-video',
    title: '[ISI: Judul karya video]',
    aspectRatio: '16 / 9',
    mediaLabel: 'Video',
    mediaStatus: 'Menunggu cuplikan',
    year: '[ISI: Tahun]',
    role: '[ISI: Peran]',
    tools: '[ISI: Tools]',
  },
  code: {
    slug: 'contoh-code',
    title: '[ISI: Judul karya code]',
    aspectRatio: '16 / 10',
    mediaLabel: 'Tangkapan layar',
    mediaStatus: 'Menunggu aset',
    year: '[ISI: Tahun]',
    role: '[ISI: Peran]',
    tools: '[ISI: Tools]',
  },
} satisfies Record<Category, Work>;

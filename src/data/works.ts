import type { Language } from './i18n';

const content = {
  id: {
    design: 'Aset Visual Web & Aplikasi',
    designDescription: 'Merancang aset visual untuk antarmuka web dan aplikasi klien Afila Media Karya agar konsisten dengan panduan merek dan membantu memperjelas navigasi.',
    motionDescription: 'Video explainer berbasis motion graphics untuk memperkenalkan fitur dan mendemonstrasikan alur kerja aplikasi Legaltag.',
    companyDescription: 'Video pengenalan identitas dan layanan Afila Media Karya. Pengerjaan meliputi pengambilan gambar lapangan hingga pascaproduksi.',
    smartickDescription: 'Video iklan 3D untuk smartwatch dengan rendering, keyframing dinamis, dan pencahayaan sinematik.',
    website: 'Website HIMATIK PNUP',
    websiteDescription: 'Pengembangan website termasuk dalam program Departemen Media Kreatif HIMATIK PNUP yang saya koordinasikan selama periode 2024–2025.',
    coordinator: 'Koordinator Departemen Media Kreatif',
    motion: 'Motion graphics dan produksi video explainer',
    production: 'Pengambilan gambar dan pascaproduksi',
    visualization: 'Visualisasi produk 3D',
    frame: 'Frame video', visual: 'Pratinjau desain', screen: 'Tangkapan layar', awaiting: 'Menunggu aset',
  },
  en: {
    design: 'Web & App Visual Assets',
    designDescription: 'Designed visuals for Afila Media Karya client websites and apps to keep the interfaces consistent with brand guidelines and make navigation clearer.',
    motionDescription: 'A motion graphics explainer introducing Legaltag and demonstrating how its features work.',
    companyDescription: 'A video introducing Afila Media Karya and its services. My work covered on-location filming through post-production.',
    smartickDescription: 'A 3D smartwatch commercial made with rendering, dynamic keyframes, and cinematic lighting.',
    website: 'HIMATIK PNUP Website',
    websiteDescription: 'Website development was one of the initiatives of the HIMATIK PNUP Creative Media Department, which I coordinated in 2024–2025.',
    coordinator: 'Creative Media Department Coordinator',
    motion: 'Motion graphics and explainer production',
    production: 'Filming and post-production',
    visualization: '3D product visualization',
    frame: 'Video frame', visual: 'Design preview', screen: 'Screenshot', awaiting: 'Awaiting asset',
  },
};

export function getWorks(lang: Language) {
  const t = content[lang];
  return {
    design: {
      slug: 'contoh-design', title: t.design, description: t.designDescription,
      aspectRatio: '2 / 3', mediaLabel: t.visual, mediaStatus: t.awaiting,
      year: '2024–2025', role: 'Multimedia Designer Intern', tools: 'Figma, Adobe Photoshop',
    },
    video: {
      slug: 'contoh-video', title: 'Legaltag App Motion', description: t.motionDescription,
      aspectRatio: '16 / 9', mediaLabel: t.frame, mediaStatus: t.awaiting,
      year: '2025', role: t.motion,
    },
    code: {
      slug: 'contoh-code', title: t.website, description: t.websiteDescription,
      aspectRatio: '16 / 10', mediaLabel: t.screen, mediaStatus: t.awaiting,
      year: '2024–2025', role: t.coordinator,
    },
  };
}

export function getMoreVideoWorks(lang: Language) {
  const t = content[lang];
  const media = { aspectRatio: '16 / 9', mediaLabel: t.frame, mediaStatus: t.awaiting };
  return [
    {
      ...media, slug: 'afila-company-profile', title: 'Afila Media Karya Company Profile',
      description: t.companyDescription, year: '2024', role: t.production,
    },
    {
      ...media, slug: 'smartick', title: 'Smartick',
      description: t.smartickDescription, year: '2023', role: t.visualization,
    },
  ];
}

export function getAllWorks(lang: Language) {
  return [...Object.values(getWorks(lang)), ...getMoreVideoWorks(lang)];
}

import monevCover from '../assets/works/video/e-monev-poster.webp';
import sakipCover from '../assets/works/video/e-sakip-poster.webp';
import monev from '../assets/works/video/E-Monev logo motion.mp4?url';
import sakip from '../assets/works/video/E-Sakip Logo Motion.mp4?url';
import afilaReelsSecond from '../assets/works/video/reels video afila2.jpg';
import afilaReels from '../assets/works/video/reels video afila.jpg';
import tikProfile from '../assets/works/video/video profil tik.jpg';
import afila from '../assets/works/video/afila-company-profile.jpg';
import smartick from '../assets/works/video/smartick.jpg';
import maritime from '../assets/works/design/Snapinst.app_456387700_18040311634998815_545609381838470830_n_1080.jpg';
import legaltag from '../assets/works/video/legaltag-frame.jpg';
import legaltagVideo from '../assets/works/video/Legaltag Horizontal 1.5x.mp4?url';
import type { Language } from './i18n';

const content = {
  id: {
    logoMotionDescription: 'Animasi logo E-Monev dan E-Sakip.',
    reelsDescription: 'Kumpulan video pendek Afila Media Karya untuk Instagram.',
    tikTitle: 'Video Profil Jurusan TIK PNUP',
    tikDescription: 'Video pengenalan Jurusan Teknik Informatika dan Komputer di Politeknik Negeri Ujung Pandang.',
    design: 'Aset Visual Web & Aplikasi',
    designDescription: 'Merancang aset visual untuk antarmuka web dan aplikasi klien Afila Media Karya agar konsisten dengan panduan merek dan membantu memperjelas navigasi.',
    motionDescription: 'Saya membuat motion graphics untuk video yang memperkenalkan fitur Legaltag dan memperagakan alur penggunaan aplikasinya.',
    companyDescription: 'Video pengenalan identitas dan layanan Afila Media Karya. Pengerjaan meliputi pengambilan gambar lapangan hingga pascaproduksi.',
    smartickDescription: 'Saya membuat visualisasi 3D jam tangan pintar untuk iklan Smartick, mengatur gerak dengan keyframe, menata pencahayaan, dan merender hasilnya.',
    website: 'Website HIMATIK PNUP',
    websiteDescription: 'Pengembangan website termasuk dalam program Departemen Media Kreatif HIMATIK PNUP yang saya koordinasikan selama periode 2024–2025.',
    coordinator: 'Koordinator Departemen Media Kreatif',
    motion: 'Motion graphics dan produksi video explainer',
    production: 'Pengambilan gambar dan pascaproduksi',
    visualization: 'Visualisasi produk 3D',
    designAlt: 'Desain Hari Maritim Nasional untuk Afila dengan ilustrasi kapal layar.',
    designCaption: 'Karya terkait · Media sosial Afila',
    motionAlt: 'Rangkaian tampilan aplikasi Legaltag dalam video pengenalan fitur.',
    frame: 'Video', visual: 'Format desain', screen: 'Tangkapan layar',
  },
  en: {
    logoMotionDescription: 'Logo animations for E-Monev and E-Sakip.',
    reelsDescription: 'A collection of short videos for Afila Media Karya’s Instagram.',
    tikTitle: 'PNUP Informatics and Computer Engineering Department Profile',
    tikDescription: 'An introduction to the Informatics and Computer Engineering Department at Politeknik Negeri Ujung Pandang.',
    design: 'Web & App Visual Assets',
    designDescription: 'Designed visuals for Afila Media Karya client websites and apps to keep the interfaces consistent with brand guidelines and make navigation clearer.',
    motionDescription: 'I created motion graphics for an explainer video that introduces Legaltag’s features and shows how to use the app.',
    companyDescription: 'A video introducing Afila Media Karya and its services. My work covered on-location filming through post-production.',
    smartickDescription: 'I created a 3D smartwatch visualization for the Smartick commercial, keyframing the animation, lighting the scene, and rendering the result.',
    website: 'HIMATIK PNUP Website',
    websiteDescription: 'Website development was one of the initiatives of the HIMATIK PNUP Creative Media Department, which I coordinated in 2024–2025.',
    coordinator: 'Creative Media Department Coordinator',
    motion: 'Motion graphics and explainer production',
    production: 'Filming and post-production',
    visualization: '3D product visualization',
    designAlt: 'Afila’s National Maritime Day design featuring a sailing ship.',
    designCaption: 'Related work · Afila social media',
    motionAlt: 'Legaltag app screens from the feature explainer.',
    frame: 'Video', visual: 'Design format', screen: 'Screenshot',
  },
};

export function getWorks(lang: Language) {
  const t = content[lang];
  const media = { aspectRatio: '16 / 9', mediaLabel: t.frame };

  // Keep existing public slugs and project indices stable.
  const multimedia = [
    {
      id: 'design',
      slug: 'contoh-design', index: '01', category: lang === 'id' ? 'Desain' : 'Design',
      title: t.design, description: t.designDescription,
      aspectRatio: '2 / 3', mediaLabel: t.visual,
      cover: maritime, alt: t.designAlt, caption: t.designCaption,
      year: '2024–2025', role: 'Multimedia Designer Intern', tools: 'Figma, Adobe Photoshop',
    },
    {
      id: 'profil-tik-pnup', ...media,
      slug: 'profil-tik-pnup', index: '05', category: 'Video',
      title: t.tikTitle, description: t.tikDescription,
      cover: tikProfile, youtubeId: 'z-MlPbdlwq8', alt: '',
    },
    {
      id: 'video', ...media,
      slug: 'contoh-video', index: '02', category: 'Video',
      title: 'Legaltag App Motion', description: t.motionDescription,
      cover: legaltag, alt: t.motionAlt, video: legaltagVideo,
      year: '2025', role: t.motion,
    },
    {
      id: 'smartick', ...media,
      slug: 'smartick', index: '03', category: 'Video',
      title: 'Smartick',
      cover: smartick, youtubeId: 'gIXTi7bg1xs', alt: '',
      description: t.smartickDescription, year: '2023', role: t.visualization,
    },
    {
      id: 'afila-company-profile', ...media,
      slug: 'afila-company-profile', index: '04', category: 'Video',
      title: 'Afila Media Karya Company Profile',
      cover: afila, youtubeId: 'NBtu-0s3R_s', alt: '',
      description: t.companyDescription, year: '2024', role: t.production,
    },
    {
      id: 'afila-reels', slug: 'afila-reels', index: '06', category: 'Video',
      title: 'Afila Media Karya Reels', description: t.reelsDescription,
      cover: afilaReels, secondCover: afilaReelsSecond, alt: '', pending: true,
    },
    {
      id: 'motion-logo', slug: 'motion-logo', index: '07', category: 'Video',
      title: 'Motion Logo', description: t.logoMotionDescription,
      clips: [
        { id: 'e-monev', title: 'E-Monev', cover: monevCover, video: monev },
        { id: 'e-sakip', title: 'E-Sakip', cover: sakipCover, video: sakip },
      ],
    },
  ] as const;

  const code = {
    slug: 'contoh-code', index: '01', category: 'Code',
    title: t.website, description: t.websiteDescription,
    aspectRatio: '16 / 10', mediaLabel: t.screen,
    year: '2024–2025', role: t.coordinator,
  } as const;

  return { multimedia, code };
}

export function getAllWorks(lang: Language) {
  const { multimedia, code } = getWorks(lang);
  return [...multimedia, code];
}

export type MultimediaWork = ReturnType<typeof getWorks>['multimedia'][number];
export type Work = ReturnType<typeof getAllWorks>[number];

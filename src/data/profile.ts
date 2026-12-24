import type { Language } from './i18n';

export const fullName = 'Fajar Adillah Darwis';

export const publicCv = '/documents/fajar-adillah-cv.pdf';

export const portfolioTools = {
  motion: ['Adobe Premiere Pro', 'Adobe After Effects', 'CapCut'],
  design: ['Adobe Photoshop', 'Figma'],
} as const;

export type Tool = typeof portfolioTools[keyof typeof portfolioTools][number];

export const contact = {
  email: 'fajaradillahdarwis@gmail.com',
  linkedin: 'https://www.linkedin.com/in/fajar-adillah-darwis/',
};

const id = {
  education: 'D4 Teknik Multimedia dan Jaringan',
  school: 'Politeknik Negeri Ujung Pandang',
  studyPeriod: 'Sep 2021 – Jan 2026',
  organizationRole: 'Koordinator Departemen Media Kreatif',
  organization: 'Himpunan Mahasiswa Teknik Informatika dan Komputer PNUP',
  organizationEnd: '2025-01',
  organizationPeriod: 'Jan 2024 – Jan 2025',
  organizationSummary: 'Memimpin 17 anggota untuk mengembangkan website HIMATIK, mengelola media sosial, merancang desain struktur organisasi, dan memproduksi buku tahunan.',
  awardYear: '2024',
  award: 'Juara 1 Lomba Video Profil Jurusan Teknik Informatika dan Komputer PNUP.',
  experience: [
    {
      end: '2025-02', company: 'Afila Media Karya', location: 'Gowa', role: 'Multimedia Designer Intern', period: 'Agu 2024 – Feb 2025',
      highlights: [
        'Memproduksi dan menyunting lebih dari 50 video promosi dan konten media sosial. Unggahan dengan jangkauan organik tertinggi meraih lebih dari 171.000 penayangan di Instagram.',
        'Membuat video explainer Legaltag dan animasi logo eSakip, eMonev, serta Afila.',
        'Menangani pengambilan gambar hingga pascaproduksi video profil perusahaan, serta merancang aset visual web dan aplikasi di Figma dan Photoshop.',
      ],
    },
    {
      end: '2023-02', company: 'Sangmata Creative', location: 'Makassar', role: 'Video Editor dan Graphic Designer', period: 'Okt 2022 – Feb 2023',
      highlights: [
        'Menangani pascaproduksi video dan desain grafis untuk lima proyek komersial dari lima klien.',
        'Menyunting video, mengerjakan color grading, audio mixing, retouching foto, serta layout media sosial.',
      ],
    },
  ],
};

const en: typeof id = {
  education: 'Applied Bachelor’s Degree in Multimedia and Network Engineering',
  school: 'Politeknik Negeri Ujung Pandang',
  studyPeriod: 'Sep 2021 – Jan 2026',
  organizationRole: 'Creative Media Department Coordinator',
  organization: 'Informatics and Computer Engineering Student Association, PNUP',
  organizationEnd: '2025-01',
  organizationPeriod: 'Jan 2024 – Jan 2025',
  organizationSummary: 'Led 17 members across four initiatives: developing the HIMATIK website, managing social media, designing an organizational chart, and producing a yearbook.',
  awardYear: '2024',
  award: 'First place in the PNUP Informatics and Computer Engineering Department profile video competition.',
  experience: [
    {
      end: '2025-02', company: 'Afila Media Karya', location: 'Gowa', role: 'Multimedia Designer Intern', period: 'Aug 2024 – Feb 2025',
      highlights: [
        'Produced and edited more than 50 promotional videos and social media posts. The top-performing post reached over 171,000 organic views on Instagram.',
        'Created a motion explainer for Legaltag and logo animations for eSakip, eMonev, and Afila.',
        'Handled filming and post-production for the company profile video and designed visual assets for websites and apps in Figma and Photoshop.',
      ],
    },
    {
      end: '2023-02', company: 'Sangmata Creative', location: 'Makassar', role: 'Video Editor and Graphic Designer', period: 'Oct 2022 – Feb 2023',
      highlights: [
        'Handled video post-production and graphic design for five commercial projects across five clients.',
        'Worked on editing, color grading, audio mixing, photo retouching, and social media layouts.',
      ],
    },
  ],
};

export function getProfile(lang: Language) {
  return { id, en }[lang];
}

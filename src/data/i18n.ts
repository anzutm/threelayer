import { fullName } from './profile';

const id = {
  watchOnYoutube: 'Tonton di YouTube',
  portraitAlt: 'Potret Fajar Adillah Darwis dengan jejak cahaya yang berputar.',
  aboutPortraitAlt: 'Fajar Adillah Darwis mengenakan kaus hitam di dataran luas berlatar pegunungan.',
  focus: 'Fokus',
  copyEmail: 'Salin email', copiedEmail: 'Email disalin', copyFailed: 'Gagal menyalin. Gunakan tautan email.',
  aboutIntro: 'Saya desainer multimedia berbasis di Indonesia.', aboutFocus: ['Video', 'Motion graphics', 'Desain visual'], motionTools: 'Video & motion', designTools: 'Desain visual & antarmuka',
  experienceIntro: 'Pekerjaan di agensi, kegiatan organisasi, dan penghargaan selama kuliah di PNUP.',
  toolsIntro: 'Perangkat yang saya gunakan untuk penyuntingan video, motion graphics, dan desain visual.',
  contactLead: 'Untuk membahas proyek dan kolaborasi, hubungi saya lewat email atau LinkedIn.',
  portfolio: 'Portofolio', skip: 'Lewati navigasi',
  homeMultimedia: 'Desain visual, motion graphics, dan video',
  homeCode: 'Pengembangan web dan kontribusi proyek',
  choosePortfolio: 'Pilih portofolio',
  webProjects: 'Proyek web', viewProject: 'Lihat detail proyek',
  placeholderCover: 'Sampul sementara',
  intro: 'Aset visual, motion graphics, dan produksi video.',
  contributions: 'Proyek dan kontribusi',
  education: 'Pendidikan', awards: 'Penghargaan',
  navigation: 'Navigasi utama', language: 'Bahasa',
  about: 'Tentang', work: 'Karya', experience: 'Pengalaman', contact: 'Kontak',
  profession: 'Multimedia Designer', heroLocation: 'Berbasis di Indonesia', heroIntroduction: fullName, heroSubtitle: 'Saya membuat video, motion graphics, dan aset visual untuk merek dan produk digital.', viewWork: 'Lihat karya', reachOut: 'Hubungi', downloadCv: 'Unduh CV',
  aboutTitle: 'Tentang saya',
  bio: 'Pengalaman saya di agensi mencakup video komersial, profil perusahaan, motion graphics untuk aplikasi, serta aset visual untuk web dan media sosial.',
  software: 'Perangkat kerja',
  featured: 'Karya pilihan',
  contribution: 'Kontribusi', role: 'Peran', year: 'Tahun', tools: 'Perangkat lunak',
  talk: 'Mari berkarya', talkEnd: 'bersama',
  backTop: 'Kembali ke atas', backWork: 'Kembali ke karya',
};

const en: typeof id = {
  watchOnYoutube: 'Watch on YouTube',
  portraitAlt: 'Portrait of Fajar Adillah Darwis surrounded by swirling light trails.',
  aboutPortraitAlt: 'Fajar Adillah Darwis in a black shirt on an open plain with mountains in the background.',
  focus: 'Focus',
  copyEmail: 'Copy email', copiedEmail: 'Email copied', copyFailed: 'Could not copy. Use the email link.',
  aboutIntro: 'I’m a multimedia designer based in Indonesia.', aboutFocus: ['Video', 'Motion graphics', 'Visual design'], motionTools: 'Video & motion', designTools: 'Visual & interface design',
  experienceIntro: 'Agency work, student leadership, and an award during my studies at PNUP.',
  toolsIntro: 'The software I use for video editing, motion graphics, and visual design.',
  contactLead: 'For project inquiries and collaborations, reach me by email or LinkedIn.',
  portfolio: 'Portfolio', skip: 'Skip navigation',
  homeMultimedia: 'Visual design, motion graphics, and video',
  homeCode: 'Web development and project contributions',
  choosePortfolio: 'Choose a portfolio',
  webProjects: 'Web projects', viewProject: 'View project details',
  placeholderCover: 'Temporary cover',
  intro: 'Visual assets, motion graphics, and video production.',
  contributions: 'Projects and contributions',
  education: 'Education', awards: 'Awards',
  navigation: 'Main navigation', language: 'Language',
  about: 'About', work: 'Work', experience: 'Experience', contact: 'Contact',
  profession: 'Multimedia Designer', heroLocation: 'Based in Indonesia', heroIntroduction: fullName, heroSubtitle: 'I create videos, motion graphics, and visual assets for brands and digital products.', viewWork: 'View work', reachOut: 'Get in touch', downloadCv: 'Download CV',
  aboutTitle: 'About me',
  bio: 'My agency work spans commercial videos, company profiles, motion graphics for apps, and visual assets for websites and social media.',
  software: 'My tools',
  featured: 'Selected work',
  contribution: 'Contribution', role: 'Role', year: 'Year', tools: 'Tools',
  talk: 'Let’s work', talkEnd: 'together',
  backTop: 'Back to top', backWork: 'Back to work',
};

export type Language = 'id' | 'en';

export function locale(url: URL) {
  const lang: Language = /^\/en(?:\/|$)/.test(url.pathname) ? 'en' : 'id';
  return { lang, t: { id, en }[lang], home: lang === 'en' ? '/en/' : '/' };
}

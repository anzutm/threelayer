import { fullName } from './profile';

const id = {
  location: 'Lokasi', focus: 'Fokus', availability: 'Kolaborasi', periodLabel: 'Periode', roleOrg: 'Peran & organisasi', impact: 'Kontribusi',
  copyEmail: 'Salin email', copiedEmail: 'Email disalin', copyFailed: 'Gagal menyalin. Gunakan tautan email.',
  aboutIntro: 'Saya desainer multimedia berbasis di Indonesia.', aboutFocus: 'Video · Motion graphics · Desain visual', motionTools: 'Video & motion', designTools: 'Desain visual & antarmuka',
  experienceIntro: 'Pekerjaan di agensi, kegiatan organisasi, dan penghargaan selama kuliah di PNUP.',
  activitiesIntro: 'Kegiatan media kreatif dan kompetisi selama kuliah di PNUP.',
  toolsIntro: 'Perangkat yang saya gunakan untuk penyuntingan video, motion graphics, dan desain visual.',
  contactLead: 'Untuk membahas proyek dan kolaborasi, hubungi saya lewat email atau LinkedIn.',
  spinScout: 'Putar robot piksel',
  portfolio: 'Portofolio', skip: 'Lewati navigasi', explore: 'Jelajahi',
  choosePortfolio: 'Pilih portofolio',
  webProjects: 'Proyek web', viewProject: 'Lihat detail proyek',
  placeholderCover: 'Sampul sementara',
  intro: 'Aset visual, motion graphics, dan produksi video.',
  poster: 'Desain poster', film: 'Cuplikan video', web: 'Antarmuka web',
  journey: 'Perjalanan kerja.', contributions: 'Proyek dan kontribusi',
  activities: 'Aktivitas', activityTitle: 'Di luar pekerjaan.',
  education: 'Pendidikan', awards: 'Penghargaan', relatedWorks: 'Karya video lainnya',
  technology: 'Teknologi', stack: 'Di balik situs ini.',
  navigation: 'Navigasi utama', language: 'Bahasa', categories: 'Indeks bidang',
  about: 'Tentang', work: 'Karya', experience: 'Pengalaman', contact: 'Kontak',
  profession: 'Multimedia Designer', heroLocation: 'Berbasis di Indonesia', heroIntroduction: fullName, heroSubtitle: 'Saya membuat video, motion graphics, dan aset visual untuk merek dan produk digital.', viewWork: 'Lihat karya', reachOut: 'Hubungi', downloadCv: 'Unduh CV',
  aboutTitle: 'Tentang saya', aboutProcess: 'Cara saya berkarya.',
  bio: 'Pengalaman saya di agensi mencakup video komersial, profil perusahaan, motion graphics untuk aplikasi, serta aset visual untuk web dan media sosial.',
  software: 'Perangkat kerja', toolkit: 'Adobe Premiere Pro, After Effects, Photoshop, Figma, dan CapCut.',
  featured: 'Karya pilihan', workIntro: '[ISI: Satu kalimat tentang karya]',
  contribution: 'Kontribusi', role: 'Peran', year: 'Tahun', tools: 'Perangkat lunak',
  talk: 'Mari berkarya', talkEnd: 'bersama', contactIntro: '[ISI: Pengantar untuk proyek atau kolaborasi]',
  email: '[ISI: Alamat email]', channels: 'Kanal lain', social: '[ISI: WhatsApp atau media sosial]',
  backTop: 'Kembali ke atas', backWork: 'Kembali ke karya',
};

const en: typeof id = {
  location: 'Location', focus: 'Focus', availability: 'Collaboration', periodLabel: 'Period', roleOrg: 'Role & organization', impact: 'Impact / notes',
  copyEmail: 'Copy email', copiedEmail: 'Email copied', copyFailed: 'Could not copy. Use the email link.',
  aboutIntro: 'I’m a multimedia designer based in Indonesia.', aboutFocus: 'Video · Motion graphics · Visual design', motionTools: 'Video & motion', designTools: 'Visual & interface design',
  experienceIntro: 'Agency work, student leadership, and an award during my studies at PNUP.',
  activitiesIntro: 'Creative media activities and competitions during my time at PNUP.',
  toolsIntro: 'The software I use for video editing, motion graphics, and visual design.',
  contactLead: 'For project inquiries and collaborations, reach me by email or LinkedIn.',
  spinScout: 'Spin the pixel robot',
  portfolio: 'Portfolio', skip: 'Skip navigation', explore: 'Explore',
  choosePortfolio: 'Choose a portfolio',
  webProjects: 'Web projects', viewProject: 'View project details',
  placeholderCover: 'Temporary cover',
  intro: 'Visual assets, motion graphics, and video production.',
  poster: 'Poster design', film: 'Video clips', web: 'Web interfaces',
  journey: 'Work history.', contributions: 'Projects and contributions',
  activities: 'Activities', activityTitle: 'Outside work.',
  education: 'Education', awards: 'Awards', relatedWorks: 'More video work',
  technology: 'Technology', stack: 'Behind this site.',
  navigation: 'Main navigation', language: 'Language', categories: 'Work categories',
  about: 'About', work: 'Work', experience: 'Experience', contact: 'Contact',
  profession: 'Multimedia Designer', heroLocation: 'Based in Indonesia', heroIntroduction: fullName, heroSubtitle: 'I create videos, motion graphics, and visual assets for brands and digital products.', viewWork: 'View work', reachOut: 'Get in touch', downloadCv: 'Download CV',
  aboutTitle: 'About me', aboutProcess: 'How I work.',
  bio: 'My agency work spans commercial videos, company profiles, motion graphics for apps, and visual assets for websites and social media.',
  software: 'My tools', toolkit: 'Adobe Premiere Pro, After Effects, Photoshop, Figma, and CapCut.',
  featured: 'Selected work', workIntro: '[ISI: One sentence about my work]',
  contribution: 'Contribution', role: 'Role', year: 'Year', tools: 'Tools',
  talk: 'Let’s work', talkEnd: 'together', contactIntro: '[ISI: Introduction for projects or collaborations]',
  email: '[ISI: Email address]', channels: 'Other channels', social: '[ISI: WhatsApp or social media]',
  backTop: 'Back to top', backWork: 'Back to work',
};

export type Language = 'id' | 'en';

export function locale(url: URL) {
  const lang: Language = /^\/en(?:\/|$)/.test(url.pathname) ? 'en' : 'id';
  return { lang, t: { id, en }[lang], home: lang === 'en' ? '/en/' : '/' };
}

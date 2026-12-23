const id = {
  location: 'Lokasi', focus: 'Fokus', availability: 'Kolaborasi', periodLabel: 'Periode', roleOrg: 'Peran & organisasi', impact: 'Kontribusi',
  copyEmail: 'Salin email', copiedEmail: 'Email disalin', copyFailed: 'Gagal menyalin. Gunakan tautan email.',
  editorial: 'Berbasis di Makassar.', motionTools: 'Video & motion', designTools: 'Desain visual & antarmuka',
  experienceIntro: 'Produksi video, pascaproduksi, dan desain visual bersama Afila Media Karya dan Sangmata Creative.',
  activitiesIntro: 'Kegiatan media kreatif dan kompetisi selama kuliah di PNUP.',
  toolsIntro: 'Perangkat yang saya gunakan untuk penyuntingan video, motion graphics, dan desain visual.',
  contactLead: 'Untuk membahas proyek dan kolaborasi, hubungi saya lewat email atau LinkedIn.',
  portfolio: 'Portofolio', skip: 'Lewati navigasi', explore: 'Jelajahi',
  intro: 'Aset visual, motion graphics, produksi video, dan proyek web.',
  poster: 'Desain poster', film: 'Cuplikan video', web: 'Antarmuka web',
  journey: 'Perjalanan kerja.', contributions: 'Proyek dan kontribusi',
  activities: 'Aktivitas', activityTitle: 'Di luar pekerjaan.',
  education: 'Pendidikan', awards: 'Penghargaan', relatedWorks: 'Karya video lainnya',
  technology: 'Teknologi', stack: 'Di balik situs ini.',
  navigation: 'Navigasi utama', language: 'Bahasa', categories: 'Indeks bidang',
  about: 'Tentang', work: 'Karya', experience: 'Pengalaman', contact: 'Kontak',
  profession: 'Multimedia Designer', heroHeadline: 'Cerita lewat', heroAccent: 'gerak', heroDescription: 'Saya mengerjakan produksi video, motion graphics, dan desain visual untuk web dan aplikasi.', viewWork: 'Lihat karya', reachOut: 'Hubungi', downloadCv: 'Unduh CV',
  aboutTitle: 'Tentang saya.', aboutProcess: 'Cara saya berkarya.',
  bio: 'Saya Multimedia Designer lulusan D4 Teknik Multimedia dan Jaringan. Pengalaman saya di agensi mencakup video komersial, profil perusahaan, motion graphics untuk aplikasi, serta aset visual untuk web dan media sosial.',
  software: 'Software dan tools', toolkit: 'Adobe Premiere Pro, After Effects, Photoshop, Figma, dan CapCut.',
  featured: 'Karya pilihan.', workIntro: '[ISI: Satu kalimat tentang karya]',
  role: 'Peran', year: 'Tahun', tools: 'Tools',
  talk: 'Mari ngobrol', contactIntro: '[ISI: Pengantar untuk proyek atau kolaborasi]',
  email: '[ISI: Alamat email]', channels: 'Kanal lain', social: '[ISI: WhatsApp atau media sosial]',
  backTop: 'Kembali ke atas', backWork: 'Kembali ke karya',
};

const en: typeof id = {
  location: 'Location', focus: 'Focus', availability: 'Collaboration', periodLabel: 'Period', roleOrg: 'Role & organization', impact: 'Impact / notes',
  copyEmail: 'Copy email', copiedEmail: 'Email copied', copyFailed: 'Could not copy. Use the email link.',
  editorial: 'Based in Makassar.', motionTools: 'Video & motion', designTools: 'Visual & interface design',
  experienceIntro: 'Video production, post-production, and visual design with Afila Media Karya and Sangmata Creative.',
  activitiesIntro: 'Creative media activities and competitions during my time at PNUP.',
  toolsIntro: 'The software I use for video editing, motion graphics, and visual design.',
  contactLead: 'For project inquiries and collaborations, reach me by email or LinkedIn.',
  portfolio: 'Portfolio', skip: 'Skip navigation', explore: 'Explore',
  intro: 'Visual assets, motion graphics, video production, and web projects.',
  poster: 'Poster design', film: 'Video clips', web: 'Web interfaces',
  journey: 'Work history.', contributions: 'Projects and contributions',
  activities: 'Activities', activityTitle: 'Outside work.',
  education: 'Education', awards: 'Awards', relatedWorks: 'More video work',
  technology: 'Technology', stack: 'Behind this site.',
  navigation: 'Main navigation', language: 'Language', categories: 'Work categories',
  about: 'About', work: 'Work', experience: 'Experience', contact: 'Contact',
  profession: 'Multimedia Designer', heroHeadline: 'Stories told', heroAccent: 'through motion', heroDescription: 'I work across video production, motion graphics, and visual design for websites and apps.', viewWork: 'View work', reachOut: 'Get in touch', downloadCv: 'Download CV',
  aboutTitle: 'About me.', aboutProcess: 'How I work.',
  bio: 'I’m a multimedia designer with an applied bachelor’s degree in Multimedia and Network Engineering. My agency work spans commercial videos, company profiles, motion graphics for apps, and visual assets for websites and social media.',
  software: 'Software and tools', toolkit: 'Adobe Premiere Pro, After Effects, Photoshop, Figma, and CapCut.',
  featured: 'Selected work.', workIntro: '[ISI: One sentence about my work]',
  role: 'Role', year: 'Year', tools: 'Tools',
  talk: 'Let’s talk', contactIntro: '[ISI: Introduction for projects or collaborations]',
  email: '[ISI: Email address]', channels: 'Other channels', social: '[ISI: WhatsApp or social media]',
  backTop: 'Back to top', backWork: 'Back to work',
};

export type Language = 'id' | 'en';

export function locale(url: URL) {
  const lang: Language = /^\/en(?:\/|$)/.test(url.pathname) ? 'en' : 'id';
  return { lang, t: { id, en }[lang], home: lang === 'en' ? '/en/' : '/' };
}

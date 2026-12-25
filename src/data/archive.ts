import type { ImageMetadata } from 'astro';
import type { Language } from './i18n';
import { getWorks } from './works';
import yoshimi from '../assets/works/design/01 - Yoshimi.jpg';
import ako from '../assets/works/design/02 - Ako.jpg';
import eid from '../assets/works/design/02 - Eid Mubarak.jpg';
import seele from '../assets/works/design/04 - Selee Vollerei.jpg';
import mika from '../assets/works/design/07 - Mika.jpg';
import kanatan from '../assets/works/design/09  - Kanatan.jpg';
import fuXuan from '../assets/works/design/10 - Fu Xuan.jpg';
import arisu from '../assets/works/design/12 - Arisu.jpg';
import bloom from '../assets/works/design/12.jpg';
import kita from '../assets/works/design/13 - Kita chan.jpg';
import friends from '../assets/works/design/13.jpg';
import dragon from '../assets/works/design/14.jpg';
import shindou from '../assets/works/design/15.jpg';
import sunsetPoster from '../assets/works/design/16.jpg';
import kaguya from '../assets/works/design/17.jpg';
import noon from '../assets/works/design/19.jpg';
import suisei from '../assets/works/design/23.jpg';
import flip from '../assets/works/design/6.jpg';
import brochure from '../assets/works/design/Brosur.webp';
import mockup from '../assets/works/design/Mockup_Brosur.webp';
import maritime from '../assets/works/design/Snapinst.app_456387700_18040311634998815_545609381838470830_n_1080.jpg';
import customers from '../assets/works/design/Snapinst.app_458267892_18041753641998815_2441807713910333012_n_1080.jpg';
import redCross from '../assets/works/design/Snapinst.app_460234080_18043085869998815_4184223248910844835_n_1080.jpg';
import teachers from '../assets/works/design/Snapinst.app_468368724_18050171551998815_7157435751081157315_n_1080.jpg';
import christmas from '../assets/works/design/Snapinst.app_471324184_18053158492998815_268631240871814833_n_1080.jpg';
import lunar from '../assets/works/design/Snapinst.app_475476640_18056587141998815_4095364089174421987_n_1080.jpg';
import banner from '../assets/works/design/Untitled.jpeg';
import stationery from '../assets/works/design/Untitled2.jpeg';
import boat from '../assets/works/photo/fajar-adillah-darwis-5LvZ8qaW36o-unsplash.jpg';
import doorway from '../assets/works/photo/fajar-adillah-darwis-9Tmy7Rw1OyM-unsplash.jpg';
import windows from '../assets/works/photo/fajar-adillah-darwis-Ab21OzfbXaA-unsplash.jpg';
import drink from '../assets/works/photo/fajar-adillah-darwis-B1By-ACkBXY-unsplash.jpg';
import rooftops from '../assets/works/photo/fajar-adillah-darwis-B6JY0enV9S0-unsplash.jpg';
import clouds from '../assets/works/photo/fajar-adillah-darwis-GWiRciMkrx8-unsplash.jpg';
import tower from '../assets/works/photo/fajar-adillah-darwis-HA71Hw69MFo-unsplash.jpg';
import courtyard from '../assets/works/photo/fajar-adillah-darwis-XJ5QGo-l-C8-unsplash.jpg';
import steel from '../assets/works/photo/fajar-adillah-darwis-XhCXNVg5ydA-unsplash.jpg';
import statue from '../assets/works/photo/fajar-adillah-darwis-akt62st_wCU-unsplash.jpg';
import dusk from '../assets/works/photo/fajar-adillah-darwis-b5_JkGVvwsY-unsplash.jpg';
import cup from '../assets/works/photo/fajar-adillah-darwis-bnD5VTpOJAI-unsplash.jpg';
import guitar from '../assets/works/photo/fajar-adillah-darwis-k4ouj7GvYvE-unsplash.jpg';
import hills from '../assets/works/photo/fajar-adillah-darwis-qKZXLuV9-BU-unsplash.jpg';
import meadow from '../assets/works/photo/fajar-adillah-darwis-sak6mI0bgus-unsplash.jpg';
import phone from '../assets/works/photo/fajar-adillah-darwis-w5QmfXCQni0-unsplash.jpg';

export type ArchiveCategory = 'design' | 'video' | 'photo';

interface ArchiveImage {
  src: ImageMetadata;
  alt: string;
}

interface Entry {
  id: string;
  title: string;
}

type Design = Entry & {
  category: 'design';
  images: [ArchiveImage, ...ArchiveImage[]];
  label?: 'fan art / personal project';
};

export type ArchivePhoto = Entry & {
  category: 'photo';
  image: ArchiveImage;
};

export type ArchiveVideo = Entry & { category: 'video'; detailSlug?: string; cover: ImageMetadata } & (
  | { source: 'local'; video: string }
  | { source: 'youtube'; youtubeId: string }
  | { source: 'pending'; detailSlug: string; secondCover: ImageMetadata }
);

export type ArchiveEntry = Design | ArchivePhoto | ArchiveVideo;

// Only explicitly catalogued assets belong in the archive. A file in works/ may be a draft.
export function getArchive(lang: Language): ArchiveEntry[] {
  const text = (id: string, en: string) => lang === 'id' ? id : en;
  const image = (src: ImageMetadata, id: string, en: string): ArchiveImage => ({
    src, alt: text(id, en),
  });
  const fanArt = (id: string, title: string, src: ImageMetadata, idAlt: string, enAlt: string): Design => ({
    id, title, category: 'design', label: 'fan art / personal project',
    images: [image(src, idAlt, enAlt)],
  });
  const photo = (id: string, src: ImageMetadata, idCaption: string, enCaption: string): ArchivePhoto => ({
    id, category: 'photo', title: text(idCaption, enCaption), image: image(src, idCaption, enCaption),
  });

  const designs: Design[] = [
    {
      id: 'afila-social', category: 'design',
      title: text('Media sosial Afila', 'Afila social media'),
      images: [
        image(maritime, 'Kapal layar pada poster Hari Maritim Nasional.', 'Sailing ship on the National Maritime Day poster.'),
        image(customers, 'Ilustrasi dua pelanggan untuk Hari Pelanggan Nasional.', 'Two illustrated customers for National Customer Day.'),
        image(redCross, 'Relawan pada poster Hari Palang Merah Indonesia.', 'Volunteers on the Indonesian Red Cross Day poster.'),
        image(teachers, 'Guru dan murid pada poster Hari Guru Nasional.', 'Teacher and student on the National Teachers’ Day poster.'),
        image(christmas, 'Poster Natal dengan hiasan lonceng emas.', 'Christmas poster with golden bells.'),
        image(lunar, 'Poster Imlek 2025 dengan lentera merah.', 'Lunar New Year 2025 poster with red lanterns.'),
      ],
    },
    {
      id: 'natural-cosmetics', category: 'design',
      title: text('Brosur kosmetik', 'Cosmetics brochure'),
      images: [
        image(brochure, 'Brosur merah muda dengan rangkaian kosmetik.', 'Pink brochure featuring a range of cosmetics.'),
        image(mockup, 'Tampilan brosur kosmetik di atas bidang abu-abu.', 'Cosmetics brochure mockup on a grey surface.'),
      ],
    },
    {
      id: 'grand-opening', category: 'design', title: 'Grand Opening',
      images: [image(banner, 'Banner promosi biru dengan diskon 25%.', 'Blue promotional banner advertising 25% off.')],
    },
    {
      id: 'print-layout', category: 'design', title: text('Tata letak cetak', 'Print layout'),
      images: [image(stationery, 'Lembaran desain cetak hitam putih.', 'Black and white printed layouts.')],
    },
    {
      id: 'eid-mubarak', category: 'design', title: 'Eid Mubarak',
      images: [image(eid, 'Tipografi kuning di atas latar hijau tua.', 'Yellow type on a dark green background.')],
    },
    fanArt('bloom-into-you', 'Bloom Into You', bloom,
      'Dua tokoh dalam panel manga hitam putih.', 'Two figures in a monochrome manga panel.'),
    fanArt('friends', 'Friends', friends,
      'Panel manga dengan garis merah melintasi teks.', 'Manga panels with red lines crossing the type.'),
    fanArt('ruri-dragon', 'Ruri Dragon', dragon,
      'Kolase manga dengan aksara vertikal.', 'Manga collage with vertical lettering.'),
    fanArt('ruri-aoki-shindou-masaki', 'Ruri Aoki / Shindou Masaki', shindou,
      'Potret manga dan tipografi serif dengan aksen merah.', 'Manga portraits and serif type with red accents.'),
    fanArt('evangelion', 'Evangelion', sunsetPoster,
      'Foto senja di atas tipografi Jepang.', 'Sunset photograph above Japanese lettering.'),
    fanArt('kaguya-sama', 'Kaguya-sama', kaguya,
      'Panel biru dan merah muda di atas latar hitam.', 'Blue and pink panels against black.'),
    fanArt('somewhere-in-the-school-at-noon', 'Somewhere in the school at noon', noon,
      'Tipografi merah dan hitam bertumpuk.', 'Layered red and black type.'),
    fanArt('flip-flappers', 'Flip Flappers', flip,
      'Judul putih dan panel adegan berwarna.', 'White title with full-colour scene panels.'),
    fanArt('hoshimachi-suisei', 'Hoshimachi Suisei', suisei,
      'Karakter berambut biru di tengah motif bintang.', 'Blue-haired character surrounded by stars.'),
    fanArt('yoshimi', 'Yoshimi', yoshimi,
      'Karakter berambut pirang dengan aksen kuning.', 'Blonde character with yellow accents.'),
    fanArt('ako', 'Ako', ako,
      'Karakter di bawah cahaya ungu.', 'Character under purple light.'),
    fanArt('seele-vollerei', 'Seele Vollerei', seele,
      'Dua figur dengan kontras biru dan ungu.', 'Two figures in contrasting blue and purple.'),
    fanArt('mika', 'Mika', mika,
      'Karakter berambut merah muda di atas tipografi neon.', 'Pink-haired character over neon lettering.'),
    fanArt('kanatan', 'Kanatan', kanatan,
      'Banner karakter dengan aksara emas.', 'Character banner with gold lettering.'),
    fanArt('fu-xuan', 'Fu Xuan', fuXuan,
      'Karakter merah muda di atas latar putih.', 'Pink character on a white background.'),
    fanArt('arisu', 'Arisu', arisu,
      'Karakter dengan aksen ungu pada latar gelap.', 'Character with violet accents on a dark background.'),
    fanArt('kita', 'Kita', kita,
      'Gitaris berambut merah dengan gitar biru.', 'Red-haired guitarist with a blue guitar.'),
  ];

  const videos: ArchiveVideo[] = [];
  for (const work of getWorks(lang).multimedia) {
    if (work.category !== 'Video') continue;
    if ('clips' in work) {
      for (const clip of work.clips) {
        videos.push({ ...clip, category: 'video', source: 'local', detailSlug: work.slug });
      }
      continue;
    }
    const entry = {
      id: work.slug, title: work.title, category: 'video', cover: work.cover, detailSlug: work.slug,
    } as const;
    if ('youtubeId' in work) videos.push({ ...entry, source: 'youtube', youtubeId: work.youtubeId });
    else if ('video' in work) videos.push({ ...entry, source: 'local', video: work.video });
    else videos.push({ ...entry, source: 'pending', secondCover: work.secondCover });
  }

  const photos: ArchivePhoto[] = [
    photo('photo-5LvZ8qaW36o', boat, 'Kapal di laut saat senja', 'Boat at sea at sunset'),
    photo('photo-B1By-ACkBXY', drink, 'Seseorang menikmati minuman di luar ruangan', 'A person having a drink outdoors'),
    photo('photo-akt62st_wCU', statue, 'Siluet patung dengan tangan terulur', 'Silhouette of a statue with outstretched arms'),
    photo('photo-9Tmy7Rw1OyM', doorway, 'Pintu di antara pepohonan', 'Doorway framed by trees'),
    photo('photo-XJ5QGo-l-C8', courtyard, 'Sosok melintasi halaman', 'Figure crossing a courtyard'),
    photo('photo-bnD5VTpOJAI', cup, 'Secangkir minuman di tangan', 'A cup held in one hand'),
    photo('photo-k4ouj7GvYvE', guitar, 'Gitaris di depan tirai', 'Guitarist in front of curtains'),
    photo('photo-GWiRciMkrx8', clouds, 'Cahaya senja di balik awan', 'Sunset light behind clouds'),
    photo('photo-HA71Hw69MFo', tower, 'Menara dan matahari terbenam', 'Tower at sunset'),
    photo('photo-qKZXLuV9-BU', hills, 'Dua orang menghadap perbukitan berkabut', 'Two people overlooking misty hills'),
    photo('photo-b5_JkGVvwsY', dusk, 'Dua sosok saat senja', 'Two figures at dusk'),
    photo('photo-Ab21OzfbXaA', windows, 'Deretan jendela kayu', 'Row of wooden windows'),
    photo('photo-XhCXNVg5ydA', steel, 'Rangka baja di bawah langit biru', 'Steel framework against blue sky'),
    photo('photo-w5QmfXCQni0', phone, 'Layar ponsel dalam gelap', 'Phone screen in the dark'),
    photo('photo-B6JY0enV9S0', rooftops, 'Atap rumah di kaki bukit', 'Rooftops at the foot of a hill'),
    photo('photo-sak6mI0bgus', meadow, 'Sosok di padang rumput', 'Figure in a meadow'),
  ];

  return [...designs, ...videos, ...photos];
}

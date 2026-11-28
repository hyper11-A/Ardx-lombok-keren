import { CulinaryItem } from '../types';
import { LOMBOK_IMAGES } from './images';

export const CULINARY_ITEMS: CulinaryItem[] = [
  {
    id: 'ayam-taliwang',
    name: 'Ayam Taliwang',
    category: 'Hidangan Utama',
    origin: 'Karang Taliwang, Mataram',
    spiceLevel: 3,
    description: {
      id: 'Ayam kampung muda yang dibelah dan dibakar di atas bara batok kelapa setelah direndam bumbu cabai merah keriting, cabai rawit, bawang putih, terasi Lombok, dan kencur yang gurih pedas.',
      en: 'Young free-range chicken split and char-grilled over coconut husks, basted with a fiery paste of Lombok red chilies, shrimp paste, shallots, garlic, and aromatic galangal.',
    },
    recommendedPlaces: [
      { name: 'Ayam Taliwang Irama', area: 'Cakranegara, Mataram', coordinates: [-8.5877, 116.1264] },
      { name: 'RM Taliwang Khas Pak Udin', area: 'Karang Taliwang, Mataram', coordinates: [-8.5855, 116.1189] },
    ],
    media: { type: 'photo', src: LOMBOK_IMAGES.ayamTaliwang },
    pairingNote: {
      id: 'Paling nikmat disantap hangat bersama Plecing Kangkung, beberuk terong, dan nasi putih pulen.',
      en: 'Best served sizzling hot alongside chilled Plecing Kangkung, fresh eggplant sambal, and steamed rice.',
    },
  },
  {
    id: 'plecing-kangkung',
    name: 'Plecing Kangkung',
    category: 'Sambal & Sayur',
    origin: 'Mataram & Lombok Barat',
    spiceLevel: 3,
    description: {
      id: 'Kangkung air khas Lombok yang berbatang renyah dan besar direbus sebentar lalu disiram sambal tomat terasi segar dengan perasan jeruk limau, tauge, dan taburan kacang tanah goreng.',
      en: 'Crisp hollow-stem Lombok water spinach blanched briefly and topped with vibrant tomato-chili shrimp-paste sambal, calamansi lime juice, bean sprouts, and roasted peanuts.',
    },
    recommendedPlaces: [
      { name: 'Warung Plecing Ibu Yanti', area: 'Ampenan, Mataram', coordinates: [-8.5735, 116.0772] },
      { name: 'Lesehan Taliwang Nada', area: 'Mataram', coordinates: [-8.5912, 116.1145] },
    ],
    media: { type: 'photo', src: LOMBOK_IMAGES.ayamTaliwang, objectPosition: 'left bottom' },
    pairingNote: {
      id: 'Hidangan pendamping wajib bagi hampir seluruh sajian bakar maupun kuah di Lombok.',
      en: 'An indispensable vibrant side dish accompanying almost every grilled or savory meal in Lombok.',
    },
  },
  {
    id: 'sate-rembiga',
    name: 'Sate Rembiga',
    category: 'Sate & Bakar',
    origin: 'Desa Rembiga, Selaparang, Mataram',
    spiceLevel: 2,
    description: {
      id: 'Sate daging sapi has dalam yang dimarinasi berjam-jam dengan gula merah, ketumbar, bawang, dan cabai merah sehingga menghasilkan cita rasa manis, gurih, pedas, dan tekstur sangat empuk tanpa bumbu kacang.',
      en: 'Tender beef tenderloin skewers marinated for hours in palm sugar, coriander, shallots, and red chili, grilled to smoky perfection without peanut sauce.',
    },
    recommendedPlaces: [
      { name: 'Warung Sate Rembiga Ibu Sinnaseh', area: 'Rembiga, Mataram', coordinates: [-8.5546, 116.1032] },
      { name: 'Sate Rembiga Utama', area: 'Jl. Dr. Wahidin, Mataram', coordinates: [-8.5579, 116.1058] },
    ],
    media: { type: 'plate', motif: 'culinary-satay', palette: 'spice', label: 'Sate Rembiga', subtitle: 'Rembiga · Mataram' },
    pairingNote: {
      id: 'Disajikan bersama lontong lembut dan kuah gurih atau pepes kelapa parut.',
      en: 'Traditionally paired with soft rice cakes (lontong) and savory spiced broth.',
    },
  },
  {
    id: 'sate-bulayak',
    name: 'Sate Bulayak',
    category: 'Sate & Bakar',
    origin: 'Narmada & Suranadi, Lombok Barat',
    spiceLevel: 2,
    description: {
      id: 'Sate daging sapi atau ayam bersaus santan kacang kental berbumbu rempah Sasak, disajikan bersama "bulayak"—lontong berbentuk silinder kecil yang dibungkus melilit daun enau atau aren.',
      en: 'Savory beef skewers bathed in rich spiced coconut-peanut gravy, served with bulayak—compact cylindrical rice cakes spirally wrapped in young palm leaves.',
    },
    recommendedPlaces: [
      { name: 'Kawasan Taman Narmada', area: 'Narmada, Lombok Barat', coordinates: [-8.5924, 116.2039] },
      { name: 'Sentra Sate Bulayak Suranadi', area: 'Suranadi, Lombok Barat', coordinates: [-8.5678, 116.2361] },
    ],
    media: { type: 'plate', motif: 'culinary-satay', palette: 'sunset', label: 'Sate Bulayak', subtitle: 'Narmada · Lombok Barat' },
    pairingNote: {
      id: 'Cara makannya unik: buka lilitan daun aren bulayak lalu cocol langsung ke saus santan pedas.',
      en: 'Unwrap the spiral palm leaf and dip the aromatic rice cake directly into the spiced coconut sauce.',
    },
  },
  {
    id: 'beberuk-terong',
    name: 'Beberuk Terong',
    category: 'Sambal & Sayur',
    origin: 'Lombok Tengah & Mataram',
    spiceLevel: 3,
    description: {
      id: 'Lalapan segar khas Sasak berupa irisan terong bulat ungu dan kacang panjang mentah yang diaduk bersama sambal tomat mentah, terasi bakar, bawang merah, dan kucuran jeruk limau.',
      en: 'Refreshing Sasak raw salad of crisp round purple eggplant and yardlong beans tossed in bright roasted-shrimp-paste tomato chili sambal and calamansi lime.',
    },
    recommendedPlaces: [
      { name: 'RM Ramayana Ayam Taliwang', area: 'Cakranegara, Mataram', coordinates: [-8.5841, 116.1292] },
      { name: 'Warung Sasak Mandalika', area: 'Kuta, Lombok Tengah', coordinates: [-8.8902, 116.2804] },
    ],
    media: { type: 'plate', motif: 'culinary-sambal', palette: 'emerald', label: 'Beberuk Terong', subtitle: 'Segar & Pedas Sasak' },
    pairingNote: {
      id: 'Sensasi renyah terong mentah menyeimbangkan cita rasa bakaran berlemak seperti Ayam Taliwang.',
      en: 'The crisp, cooling crunch of raw eggplant balances rich smoky grilled meats.',
    },
  },
  {
    id: 'nasi-balap-puyung',
    name: 'Nasi Balap Puyung',
    category: 'Hidangan Utama',
    origin: 'Desa Puyung, Jonggat, Lombok Tengah',
    spiceLevel: 3,
    description: {
      id: 'Nasi campur legendaris berisi ayam suwir pedas cabai kering, kacang kedelai goreng renyah, kentang kering mustofa, abon, dan sambal khas Desa Puyung yang membangkitkan selera.',
      en: 'Beloved Lombok mixed rice topped with fiery shredded chicken, crispy fried soybeans, shoestring potato crunch, and signature Puyung red chili oil.',
    },
    recommendedPlaces: [
      { name: 'Nasi Balap Puyung Inaq Esun', area: 'Desa Puyung, Lombok Tengah', coordinates: [-8.6987, 116.2452] },
      { name: 'Nasi Balap Cahaya', area: 'Jl. Raya Bypass Bandara', coordinates: [-8.7241, 116.2623] },
    ],
    media: { type: 'plate', motif: 'culinary-rice', palette: 'spice', label: 'Nasi Balap Puyung', subtitle: 'Puyung · Lombok Tengah' },
    pairingNote: {
      id: 'Cocok sebagai sarapan cepat atau santapan pertama setibanya di Bandara Lombok menuju Kuta.',
      en: 'Ideal savory stop right after landing at Lombok Airport on the route south to Kuta.',
    },
  },
  {
    id: 'poteng-jaje-tujak',
    name: 'Poteng Jaje Tujak',
    category: 'Kue & Tradisional',
    origin: 'Tradisi Sasak Lombok',
    spiceLevel: 1,
    description: {
      id: 'Hidangan penutup tradisional bersejarah khas Lebaran Topat dan upacara adat Sasak: perpaduan tape ketan hijau wangi daun pandan (poteng) dengan ketan tumbuk lembut berbalut parutan kelapa (jaje tujak).',
      en: 'Ceremonial Sasak dessert served at Lebaran Topat and family feasts: sweet fermented green pandan glutinous rice (poteng) paired with pounded sticky rice cake (jaje tujak).',
    },
    recommendedPlaces: [
      { name: 'Pasar Tradisional Kebon Roek', area: 'Ampenan, Mataram', coordinates: [-8.5731, 116.0844] },
      { name: 'Pasar Seni Sayang-Sayang', area: 'Mataram', coordinates: [-8.5622, 116.1121] },
    ],
    media: { type: 'plate', motif: 'culinary-sweet', palette: 'sand', label: 'Poteng Jaje Tujak', subtitle: 'Kudapan Adat Sasak' },
    pairingNote: {
      id: 'Dinikmati dingin di pagi hari bersama secangkir kopi tubruk Lombok atau teh hangat tanpa gula.',
      en: 'Enjoyed cool alongside freshly brewed Lombok black coffee or unsweetened tea.',
    },
  },
];

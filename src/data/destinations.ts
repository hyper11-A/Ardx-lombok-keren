import { Destination } from '../types';
import { LOMBOK_IMAGES } from './images';

export const DESTINATIONS: Destination[] = [
  {
    id: 'kuta-mandalika',
    slug: 'pantai-kuta-mandalika',
    name: 'Pantai Kuta Mandalika',
    region: 'Lombok Tengah',
    locationLabel: {
      id: 'Pujut, Lombok Tengah',
      en: 'Pujut, Central Lombok',
    },
    category: 'Pantai',
    coordinates: [-8.8955, 116.2836],
    rating: 4.9,
    featured: true,
    shortDesc: {
      id: 'Garis pantai berpasir merica putih dengan teluk tenang berlatar perbukitan hijau Mandalika.',
      en: 'Iconic pepper-grain white sand shoreline framing calm turquoise bays and rolling southern headlands.',
    },
    fullDesc: {
      id: 'Pantai Kuta Mandalika adalah gerbang utama pesisir selatan Lombok yang memadukan pasir putih berbutir bulat seperti merica dengan air laut biru jernih dan fasilitas promenade modern. Teluknya yang melengkung luas menjadi pusat tradisi tahunan Bau Nyale sekaligus titik awal terbaik untuk menjelajahi deretan pantai eksotis di sekitarnya.',
      en: 'Kuta Mandalika anchors Lombok’s southern coast, blending distinctive pepper-corn white sand with translucent turquoise bays and a breezy coastal promenade. The sweeping bay hosts the annual Bau Nyale sea-worm festival and serves as an ideal base for exploring neighboring southern coves.',
    },
    uniqueness: [
      { id: 'Butiran pasir putih berbentuk bulat menyerupai biji merica', en: 'Distinctive round pepper-grain white sand texture' },
      { id: 'Lokasi tradisi sakral Bau Nyale setiap Februari–Maret', en: 'Sacred site of the annual Bau Nyale coastal tradition' },
      { id: 'Dikelilingi perbukitan karst hijau dan sirkuit pesisir Mandalika', en: 'Framed by lush karst headlands and coastal trails' },
    ],
    activities: [
      { id: 'Jalan santai di boardwalk tepi pantai saat pagi atau senja', en: 'Sunrise and sunset strolls along the coastal promenade' },
      { id: 'Berenang di area teluk yang relatif tenang', en: 'Swimming in sheltered bay waters' },
      { id: 'Kulineran kafe pesisir dan menyewa skuter menjelajah teluk selatan', en: 'Beachfront dining and scooter exploration across southern bays' },
    ],
    bestTime: {
      id: 'Mei – Oktober (musim kemarau), pukul 06.30–09.30 atau 16.30–18.15 WITA',
      en: 'May – October (dry season), 06:30–09:30 or 16:30–18:15 WITA',
    },
    duration: { id: '2 – 4 Jam', en: '2 – 4 Hours' },
    accessInfo: {
      id: '25 menit berkendara dari Bandara Internasional Zainuddin Abdul Madjid (LOP) melalui Jalan Bypass BIL–Mandalika.',
      en: '25 minutes drive from Lombok International Airport (LOP) via the smooth BIL–Mandalika bypass.',
    },
    tips: [
      { id: 'Gunakan tabir surya ramah terumbu karang karena terik matahari selatan cukup kuat.', en: 'Wear reef-safe sunscreen as southern coastal UV is strong.' },
      { id: 'Lanjutkan perjalanan 10 menit ke arah timur menuju Tanjung Aan dan Bukit Merese.', en: 'Continue 10 minutes east to combine with Tanjung Aan and Bukit Merese.' },
    ],
    coverMedia: { type: 'photo', src: LOMBOK_IMAGES.mandalikaHero, objectPosition: 'center bottom' },
    galleryMedia: [
      {
        media: { type: 'photo', src: LOMBOK_IMAGES.mandalikaHero, objectPosition: 'center bottom' },
        caption: { id: 'Panorama garis pantai Mandalika di penghujung hari', en: 'Mandalika coastline sweeping bays at golden hour' },
      },
      {
        media: { type: 'plate', motif: 'bay', palette: 'ocean', label: 'Teluk Mandalika', subtitle: '8.8955° S · 116.2836° E' },
        caption: { id: 'Kontur teluk dan garis pantai berpasir merica', en: 'Coastal bay contours and pepper-sand shoreline' },
      },
    ],
  },
  {
    id: 'tanjung-aan',
    slug: 'tanjung-aan',
    name: 'Pantai Tanjung Aan',
    region: 'Lombok Tengah',
    locationLabel: { id: 'Mandalika Timur, Lombok Tengah', en: 'East Mandalika, Central Lombok' },
    category: 'Pantai',
    coordinates: [-8.9102, 116.3228],
    rating: 4.9,
    featured: true,
    shortDesc: {
      id: 'Teluk kembar berair pirus dengan dua tekstur pasir berbeda yang menghadap langsung Samudra Hindia.',
      en: 'Twin crescent bays featuring turquoise shallows and two contrasting sand textures facing the Indian Ocean.',
    },
    fullDesc: {
      id: 'Tanjung Aan terkenal sebagai salah satu teluk terindah di Lombok Selatan. Dipisahkan oleh tanjung batu karang yang mengarah ke Bukit Merese, sisi baratnya memiliki pasir halus selembut tepung sementara sisi timurnya berpasir merica. Airnya tenang di pagi hari dan berubah memukau saat cahaya sore memantul di permukaannya.',
      en: 'Tanjung Aan is celebrated for its twin crescent shoreline divided by a rocky headland leading up to Bukit Merese. One side features flour-soft sand while the adjacent curve offers coarser pepper-grain sand, bordered by shallow emerald-blue waters ideal for swimming and paddleboarding.',
    },
    uniqueness: [
      { id: 'Dua jenis tekstur pasir alami dalam satu kawasan teluk kembar', en: 'Two distinct natural sand textures within twin crescent bays' },
      { id: 'Perairan gradasi biru toska yang jernih dan tenang di pagi hari', en: 'Calm turquoise water gradient ideal for morning swimming' },
      { id: 'Terhubung langsung dengan jalur pendakian ringan Bukit Merese', en: 'Direct trail access to Bukit Merese headland' },
    ],
    activities: [
      { id: 'Berenang dan bermain stand-up paddleboard di teluk tenang', en: 'Swimming and stand-up paddleboarding' },
      { id: 'Belajar selancar ombak pemula di area tengah teluk', en: 'Beginner-friendly surf sessions near the mid-bay break' },
      { id: 'Menikmati kelapa muda segar di warung tepi pantai beratap jerami', en: 'Relaxing with fresh coconut under thatched beach shelters' },
    ],
    bestTime: {
      id: 'April – November, pagi hari untuk berenang atau sore hari sebelum naik ke Merese',
      en: 'April – November, morning for swimming or late afternoon before Merese sunset',
    },
    duration: { id: '3 – 5 Jam', en: '3 – 5 Hours' },
    accessInfo: {
      id: 'Sekitar 15 menit dari Kuta Mandalika atau 35 menit dari Bandara Lombok dengan jalan beraspal mulus.',
      en: 'About 15 minutes east of Kuta Mandalika or 35 minutes from Lombok Airport via paved road.',
    },
    tips: [
      { id: 'Bawa alas kaki yang nyaman jika berencana langsung mendaki ke Bukit Merese.', en: 'Bring sturdy sandals or sneakers if walking directly up to Bukit Merese.' },
      { id: 'Cek jadwal pasang surut air laut untuk hasil foto warna toska paling kontras.', en: 'Mid-to-high tide reveals the richest turquoise contrast in the bay.' },
    ],
    coverMedia: { type: 'photo', src: LOMBOK_IMAGES.mandalikaHero, objectPosition: 'right center' },
    galleryMedia: [
      {
        media: { type: 'photo', src: LOMBOK_IMAGES.mandalikaHero, objectPosition: 'right center' },
        caption: { id: 'Lengkungan pasir putih Tanjung Aan dari ketinggian', en: 'Aerial sweep of Tanjung Aan white sand crescent' },
      },
      {
        media: { type: 'plate', motif: 'surf', palette: 'emerald', label: 'Tanjung Aan', subtitle: 'Twin Crescent Bay' },
        caption: { id: 'Gradasi terumbu dan gelombang lembut Tanjung Aan', en: 'Reef depth gradient and gentle bay swell' },
      },
    ],
  },
  {
    id: 'bukit-merese',
    slug: 'bukit-merese',
    name: 'Bukit Merese',
    region: 'Lombok Tengah',
    locationLabel: { id: 'Sengkol, Pujut, Lombok Tengah', en: 'Sengkol, Pujut, Central Lombok' },
    category: 'Hidden Gems',
    coordinates: [-8.9129, 116.3167],
    rating: 4.9,
    featured: true,
    shortDesc: {
      id: 'Padang rumput bukit pesisir dengan panorama 360 derajat Tanjung Aan, Batu Payung, dan matahari terbenam.',
      en: 'Grassy coastal headland delivering 360-degree views over Tanjung Aan, Batu Payung, and Indian Ocean sunsets.',
    },
    fullDesc: {
      id: 'Bukit Merese merupakan titik pandang senja paling ikonik di Lombok Selatan. Hanya butuh 10–15 menit berjalan kaki mendaki jalur landai dari area parkir Tanjung Aan, pengunjung langsung disambut hamparan bukit bergelombang yang menghadap tebing karang, laut lepas Samudra Hindia, serta lengkung pantai di kiri dan kanan.',
      en: 'Bukit Merese is South Lombok’s premier sunset headland. A gentle 10 to 15-minute walk from Tanjung Aan brings travelers onto rolling grassy ridges overlooking dramatic sea cliffs, crashing Indian Ocean swells, and panoramic golden-hour skies.',
    },
    uniqueness: [
      { id: 'Lanskap sabana pesisir yang berubah hijau saat musim hujan dan keemasan saat kemarau', en: 'Coastal savanna shifting from emerald green to golden amber across seasons' },
      { id: 'Sudut pandang 360 derajat menghadap beberapa teluk sekaligus', en: '360-degree vantage across multiple southern bays' },
      { id: 'Jalur jalan kaki singkat yang ramah bagi hampir semua usia', en: 'Short accessible ridge walk suitable for most travelers' },
    ],
    activities: [
      { id: 'Berburu matahari terbenam dan fotografi lanskap golden hour', en: 'Golden hour sunset watching and landscape photography' },
      { id: 'Trekking ringan menyusuri punggungan bukit hingga ujung tebing barat', en: 'Ridge trekking toward the western cliff promontory' },
      { id: 'Menyaksikan langit malam bertabur bintang jauh dari cahaya kota', en: 'Early evening stargazing above the ocean horizon' },
    ],
    bestTime: {
      id: 'Pukul 16.45 – 18.30 WITA untuk sunset; atau 06.00 WITA untuk suasana sunyi',
      en: '16:45 – 18:30 WITA for sunset, or 06:00 WITA for peaceful sunrise solitude',
    },
    duration: { id: '1,5 – 2,5 Jam', en: '1.5 – 2.5 Hours' },
    accessInfo: {
      id: 'Berada tepat di sisi barat Pantai Tanjung Aan, sekitar 15 menit dari Kuta Mandalika.',
      en: 'Located directly at the western edge of Tanjung Aan, 15 minutes from Kuta Mandalika.',
    },
    tips: [
      { id: 'Bawa senter atau gunakan lampu ponsel saat turun setelah matahari benar-benar terbenam.', en: 'Carry a small headlamp or phone light for walking down after dusk.' },
      { id: 'Hindari berdiri terlalu dekat dengan bibir tebing berangin kencang.', en: 'Stay safely back from steep cliff edges during strong ocean gusts.' },
    ],
    coverMedia: { type: 'photo', src: LOMBOK_IMAGES.mandalikaHero },
    galleryMedia: [
      {
        media: { type: 'photo', src: LOMBOK_IMAGES.mandalikaHero },
        caption: { id: 'Cahaya senja menyapu punggungan Bukit Merese', en: 'Sunset light washing across Bukit Merese ridge' },
      },
    ],
  },
  {
    id: 'gunung-rinjani',
    slug: 'gunung-rinjani',
    name: 'Gunung Rinjani',
    region: 'Lombok Utara',
    locationLabel: { id: 'Taman Nasional Gunung Rinjani, Lombok Utara & Timur', en: 'Mount Rinjani National Park, North & East Lombok' },
    category: 'Gunung',
    coordinates: [-8.4113, 116.4573],
    rating: 5.0,
    featured: true,
    shortDesc: {
      id: 'Gunung berapi tertinggi kedua di Indonesia (3.726 mdpl) dengan Danau Segara Anak yang megah di dalam kaldera.',
      en: 'Indonesia’s second-highest volcano (3,726m) cradling the emerald Segara Anak crater lake inside a vast caldera.',
    },
    fullDesc: {
      id: 'Gunung Rinjani adalah mahkota alam Pulau Lombok sekaligus bagian dari UNESCO Global Geopark. Dengan puncak setinggi 3.726 mdpl, pendakiannya melintasi hutan hujan tropis Senaru maupun sabana terbuka Sembalun menuju Danau Segara Anak berwarna zamrud dan kerucut vulkanik aktif Gunung Barujari.',
      en: 'Mount Rinjani crowns Lombok as a UNESCO Global Geopark peak rising to 3,726 meters. Trails wind through Senaru’s cloud forest and Sembalun’s sweeping savannas to reveal the surreal emerald Segara Anak crater lake and smoking Barujari cone.',
    },
    uniqueness: [
      { id: 'Kaldera vulkanik megah dengan Danau Segara Anak dan sumber air panas alami', en: 'Monumental volcanic caldera housing Segara Anak lake and natural hot springs' },
      { id: 'UNESCO Global Geopark dengan keanekaragaman flora montana endemik', en: 'UNESCO Global Geopark with rich alpine and montane biodiversity' },
      { id: 'Panorama lautan awan dari Plawangan Sembalun dan Puncak Dewi Anjani', en: 'Above-the-clouds vistas from Plawangan Sembalun crater rim and summit' },
    ],
    activities: [
      { id: 'Pendakian 2H1M ke Plawangan atau ekspedisi 3H2M–4H3M menuju Puncak & Danau', en: '2D1N crater rim trek or 3D2N–4D3N summit and lake expedition' },
      { id: 'Berkemah di tepi Danau Segara Anak dan berendam di air panas Aik Kalak', en: 'Camping beside Segara Anak and soaking in Aik Kalak hot springs' },
      { id: 'Fotografi matahari terbit dari ketinggian lebih dari 3.700 meter', en: 'High-altitude sunrise photography above 3,700 meters' },
    ],
    bestTime: {
      id: 'April – November (jalur resmi biasanya tutup Januari – Maret saat puncak musim hujan)',
      en: 'April – November (official trails close January – March during peak monsoon)',
    },
    duration: { id: '2 – 4 Hari', en: '2 – 4 Days' },
    accessInfo: {
      id: 'Gerbang pendakian utama melalui Desa Sembalun (Lombok Timur) atau Desa Senaru (Lombok Utara), ±2,5–3 jam dari Mataram.',
      en: 'Main trailheads via Sembalun (East Lombok) or Senaru (North Lombok), roughly 2.5–3 hours from Mataram.',
    },
    tips: [
      { id: 'Wajib mendaftar kuota e-Rinjani dan menggunakan pemandu berlisensi resmi.', en: 'Book official e-Rinjani park permits in advance and hike with licensed local guides.' },
      { id: 'Siapkan jaket thermal tahan angin karena suhu puncak turun di bawah 5°C.', en: 'Pack windproof thermal layers as summit temperatures drop below 5°C before dawn.' },
    ],
    coverMedia: { type: 'photo', src: LOMBOK_IMAGES.rinjaniSunrise },
    galleryMedia: [
      {
        media: { type: 'photo', src: LOMBOK_IMAGES.rinjaniSunrise },
        caption: { id: 'Kaldera Segara Anak dan Gunung Barujari di cahaya fajar', en: 'Segara Anak caldera and Barujari cone at dawn' },
      },
    ],
  },
  {
    id: 'gili-trawangan',
    slug: 'gili-trawangan',
    name: 'Gili Trawangan',
    region: 'Lombok Utara',
    locationLabel: { id: 'Pemenang, Lombok Utara', en: 'Pemenang, North Lombok' },
    category: 'Gili & Pulau',
    coordinates: [-8.3483, 116.0384],
    rating: 4.8,
    featured: true,
    shortDesc: {
      id: 'Pulau bebas kendaraan bermotor dengan terumbu karang penyu hijau, sepeda santai, dan senja berlatar Gunung Agung.',
      en: 'Car-free coral island renowned for green sea turtle reefs, coastal cycling, and sunsets silhouetting Mount Agung.',
    },
    fullDesc: {
      id: 'Sebagai pulau terbesar di antara tiga Gili barat laut Lombok, Gili Trawangan menawarkan perpaduan energi pesisir yang hidup di sisi timur dan ketenangan senja di sisi barat. Tanpa mobil maupun sepeda motor, seluruh pulau dijelajahi dengan sepeda atau cidomo di atas jalan berpasir putih.',
      en: 'The largest of Lombok’s three northwest Gilis, Gili Trawangan pairs vibrant beachfront cafés on the east side with serene sunset shores to the west. Completely free of motorized traffic, the island moves to the rhythm of bicycles and horse-drawn cidomo carts.',
    },
    uniqueness: [
      { id: '100% bebas kendaraan bermotor—hanya sepeda, jalan kaki, dan cidomo', en: 'Zero motorized vehicles—explored entirely by bicycle, foot, or cidomo' },
      { id: 'Titik berenang bersama penyu hijau langsung dari pantai timur laut', en: 'Direct shore-entry snorkeling with wild green sea turtles' },
      { id: 'Pemandangan matahari terbenam spektakuler dengan siluet Gunung Agung Bali', en: 'Dramatic west-coast sunsets framing Bali’s Mount Agung across the strait' },
    ],
    activities: [
      { id: 'Bersepeda mengelilingi lingkar pulau sepanjang ±7 km', en: 'Cycling the flat 7 km island perimeter loop' },
      { id: 'Snorkeling dan menyelam di Shark Point serta Turtle Point', en: 'Snorkeling and scuba diving at Turtle Point and Shark Point' },
      { id: 'Menikmati pasar malam kuliner laut dan bioskop pantai terbuka', en: 'Evening seafood night market and open-air beachfront cinema' },
    ],
    bestTime: {
      id: 'Mei – Oktober untuk langit cerah dan jarak pandang bawah laut paling jernih',
      en: 'May – October for clear skies and peak underwater visibility',
    },
    duration: { id: '1 – 3 Hari', en: '1 – 3 Days' },
    accessInfo: {
      id: '15 menit speedboat atau 35 menit kapal publik dari Pelabuhan Bangsal / Teluk Nare, Lombok Utara.',
      en: '15-minute speedboat or 35-minute public boat from Bangsal or Teluk Nare harbor in North Lombok.',
    },
    tips: [
      { id: 'Berangkat snorkeling pagi hari (07.30–09.30) saat arus tenang dan penyu aktif mencari makan.', en: 'Snorkel early morning (07:30–09:30) for calm currents and active sea turtles.' },
      { id: 'Selalu jaga jarak minimal 2 meter dari penyu dan jangan menyentuh terumbu karang.', en: 'Keep respectful distance from turtles and never stand on living coral.' },
    ],
    coverMedia: { type: 'photo', src: LOMBOK_IMAGES.giliTurquoise },
    galleryMedia: [
      {
        media: { type: 'photo', src: LOMBOK_IMAGES.giliTurquoise },
        caption: { id: 'Perairan jernih dan perahu tradisional di gugusan Gili', en: 'Crystal lagoon and traditional jukung boat in the Gilis' },
      },
    ],
  },
  {
    id: 'gili-air',
    slug: 'gili-air',
    name: 'Gili Air',
    region: 'Lombok Utara',
    locationLabel: { id: 'Pemenang, Lombok Utara', en: 'Pemenang, North Lombok' },
    category: 'Gili & Pulau',
    coordinates: [-8.3568, 116.0825],
    rating: 4.9,
    shortDesc: {
      id: 'Pulau tropis harmonis dengan ritme lokal Sasak, pantai dangkal jernih, dan kafe tepi laut yang intim.',
      en: 'Laid-back island balancing authentic Sasak village warmth, shallow coral reefs, and boutique beachfront stays.',
    },
    fullDesc: {
      id: 'Gili Air berada paling dekat dengan daratan utama Lombok dan menawarkan keseimbangan sempurna antara kenyamanan resor butik dan kehidupan desa nelayan yang hangat. Pantainya landai dengan air sebening kaca yang langsung menghadap megahnya puncak Gunung Rinjani di kejauhan.',
      en: 'Closest to mainland Lombok, Gili Air strikes an effortless balance between bohemian beachfront cafés and warm Sasak island life. Its shallow crystalline shallows open onto sweeping morning views toward Mount Rinjani.',
    },
    uniqueness: [
      { id: 'Atmosfer tenang namun tetap hidup dengan komunitas lokal Sasak yang ramah', en: 'Peaceful island rhythm intertwined with welcoming local village life' },
      { id: 'Pemandangan langsung siluet Gunung Rinjani dari pantai timur saat fajar', en: 'Unobstructed dawn views of Mount Rinjani from the eastern beach' },
      { id: 'Terumbu karang dangkal mudah diakses langsung dari bibir pantai', en: 'Healthy shallow coral gardens accessible straight from the sand' },
    ],
    activities: [
      { id: 'Snorkeling di dinding karang timur dan berenang saat air pasang', en: 'East-coast coral wall snorkeling at high tide' },
      { id: 'Kelas memasak masakan Sasak dan yoga tepi pantai saat matahari terbit', en: 'Sasak cooking classes and sunrise beachfront yoga' },
      { id: 'Berjalan kaki santai mengelilingi pulau dalam 90 menit', en: 'Leisurely 90-minute barefoot walk around the entire island' },
    ],
    bestTime: {
      id: 'April – Oktober; waktu fajar di sisi timur memberikan cahaya terbaik ke arah Rinjani',
      en: 'April – October; dawn on the eastern shore offers crisp Rinjani silhouettes',
    },
    duration: { id: '1 – 2 Hari', en: '1 – 2 Days' },
    accessInfo: {
      id: '10 menit dengan speedboat atau 20 menit perahu kayu reguler dari Pelabuhan Bangsal.',
      en: '10 minutes by speedboat or 20 minutes by public boat from Bangsal Harbor.',
    },
    tips: [
      { id: 'Gunakan sepatu air (reef shoes) jika berenang saat air surut di sisi timur.', en: 'Wear reef-safe water booties when wading out at low tide on the east coast.' },
      { id: 'Siapkan uang tunai secukupnya karena jumlah ATM di pulau terbatas.', en: 'Carry adequate Indonesian Rupiah cash as island ATMs can occasionally run empty.' },
    ],
    coverMedia: { type: 'photo', src: LOMBOK_IMAGES.giliTurquoise, objectPosition: 'left center' },
    galleryMedia: [
      {
        media: { type: 'photo', src: LOMBOK_IMAGES.giliTurquoise, objectPosition: 'left center' },
        caption: { id: 'Laguna biru kehijauan Gili Air berlatar pegunungan Lombok', en: 'Gili Air turquoise lagoon framed by Lombok peaks' },
      },
    ],
  },
  {
    id: 'gili-meno',
    slug: 'gili-meno',
    name: 'Gili Meno',
    region: 'Lombok Utara',
    locationLabel: { id: 'Pemenang, Lombok Utara', en: 'Pemenang, North Lombok' },
    category: 'Gili & Pulau',
    coordinates: [-8.3489, 116.0574],
    rating: 4.8,
    shortDesc: {
      id: 'Pulau paling hening di gugusan tiga Gili, rumah bagi danau air asin alami dan patung bawah laut ikonik.',
      en: 'The quietest of the three Gilis, home to a natural saltwater lake, pristine white sands, and underwater sculptures.',
    },
    fullDesc: {
      id: 'Terletak tepat di tengah antara Trawangan dan Air, Gili Meno adalah tempat pelarian sunyi bagi pencari ketenangan sejati. Pulau kecil ini memiliki danau air asin di tengah daratan, pantai berpasir putih paling lembut, serta instalasi patung bawah laut "Nest" yang menjadi habitat baru terumbu karang.',
      en: 'Positioned between Trawangan and Air, Gili Meno is a tranquil sanctuary for slow travelers and honeymooners. Beyond powder-soft beaches and an inland saltwater lake, its western reef houses the famous Nest underwater sculpture garden.',
    },
    uniqueness: [
      { id: 'Instalasi patung bawah laut Nest karya Jason deCaires Taylor', en: 'Famous Nest underwater sculpture ring by Jason deCaires Taylor' },
      { id: 'Danau air asin alami di tengah pulau yang dikelilingi bakau', en: 'Tranquil inland saltwater lake bordered by mangroves' },
      { id: 'Suasana paling sunyi dengan garis pantai luas hampir tanpa keramaian', en: 'The quietest shoreline of the archipelago with uncrowded beaches' },
    ],
    activities: [
      { id: 'Snorkeling pagi di Meno Wall dan patung bawah laut Nest', en: 'Early morning snorkeling at the Nest sculptures and Meno Wall' },
      { id: 'Mengunjungi penangkaran tukik penyu kecil di pesisir pantai', en: 'Visiting the small beachfront sea turtle sanctuary' },
      { id: 'Menikmati makan malam tenang di tepi pasir putih diterangi lentera', en: 'Lantern-lit quiet beachfront dining along the sand' },
    ],
    bestTime: {
      id: 'Mei – September; datanglah sebelum pukul 08.00 WITA untuk snorkeling di Nest tanpa keramaian',
      en: 'May – September; arrive at the Nest sculptures before 08:00 WITA for crowd-free water',
    },
    duration: { id: '1 – 2 Hari (atau trip setengah hari)', en: '1 – 2 Days (or half-day island hop)' },
    accessInfo: {
      id: '15 menit boat dari Bangsal atau 5 menit perahu antarpulau dari Gili Trawangan / Gili Air.',
      en: '15 minutes from Bangsal or 5 minutes via inter-island boat from Trawangan or Air.',
    },
    tips: [
      { id: 'Pakai pelampung jika belum mahir berenang di arus selat antara Trawangan dan Meno.', en: 'Wear a life vest if currents pick up in the channel between Meno and Trawangan.' },
      { id: 'Ideal dikombinasikan dalam paket island hopping tiga Gili dalam satu hari.', en: 'Easily combined into a single-day three-Gili boat itinerary.' },
    ],
    coverMedia: { type: 'plate', motif: 'island', palette: 'ocean', label: 'Gili Meno', subtitle: '8.3489° S · 116.0574° E' },
    galleryMedia: [
      {
        media: { type: 'plate', motif: 'island', palette: 'ocean', label: 'Gili Meno', subtitle: 'Sanctuary & Nest Reef' },
        caption: { id: 'Ilustrasi batimetri laguna sunyi Gili Meno', en: 'Bathymetric lagoon plate of serene Gili Meno' },
      },
    ],
  },
  {
    id: 'selong-belanak',
    slug: 'pantai-selong-belanak',
    name: 'Pantai Selong Belanak',
    region: 'Lombok Tengah',
    locationLabel: { id: 'Praya Barat, Lombok Tengah', en: 'West Praya, Central Lombok' },
    category: 'Pantai',
    coordinates: [-8.8726, 116.1611],
    rating: 4.9,
    shortDesc: {
      id: 'Teluk bulan sabit berpasir sehalus sutra dengan ombak lembut kelas dunia untuk belajar selancar.',
      en: 'Sweeping crescent bay with silk-soft sand and gentle rolling waves hailed as Lombok’s best beginner surf beach.',
    },
    fullDesc: {
      id: 'Pantai Selong Belanak membentang dalam lengkungan bulan sabit yang elegan di barat daya Lombok. Dasar lautnya landai berpasir tanpa karang tajam, menghasilkan ombak berbusa putih yang konsisten—menjadikannya surga bagi peselancar pemula maupun penikmat senja yang menyaksikan kawanan kerbau lokal melintasi bibir pantai sore hari.',
      en: 'Selong Belanak curves in a majestic crescent along southwest Lombok. Its sandy, rock-free ocean floor generates long, forgiving whitewater waves—making it a world-class beginner surf bay and famous for local water buffalo herds crossing the beach at dusk.',
    },
    uniqueness: [
      { id: 'Dasar pantai landai 100% berpasir halus, sangat aman untuk berenang dan belajar surfing', en: 'Rock-free sandy seabed ideal for swimming and beginner surfing' },
      { id: 'Tradisi unik penggembala mengarak kerbau melintasi pantai saat sore', en: 'Iconic sight of local herders walking water buffalo across the sand at dusk' },
      { id: 'Dikelilingi bukit hijau curam yang melindungi teluk dari angin kencang', en: 'Sheltered by steep green amphitheater hills' },
    ],
    activities: [
      { id: 'Sesi pelajaran selancar privat dengan instruktur lokal berpengalaman', en: 'Beginner surf lessons with local wave instructors' },
      { id: 'Fotografi golden hour saat kawanan kerbau melintasi pantai', en: 'Golden hour photography along the curved shoreline' },
      { id: 'Menikmati hidangan laut bakar segar di pinggir teluk', en: 'Fresh grilled seafood lunches by the bay' },
    ],
    bestTime: {
      id: 'Sepanjang tahun; ombak paling ramah April – November pada pukul 08.00–11.00 WITA',
      en: 'Year-round; cleanest beginner surf April – November between 08:00 and 11:00 WITA',
    },
    duration: { id: '3 – 5 Jam', en: '3 – 5 Hours' },
    accessInfo: {
      id: '35 menit ke arah barat dari Kuta Mandalika melalui jalan berbukit yang indah.',
      en: '35 minutes west of Kuta Mandalika via scenic coastal hill roads.',
    },
    tips: [
      { id: 'Sewa papan longboard langsung di pantai sekaligus instruktur lokal selama 2 jam.', en: 'Hire a foam longboard and local surf coach right on the beachfront.' },
      { id: 'Jalur menuju Pantai Mawun dan Mawi searah untuk perjalanan satu hari.', en: 'Pair easily with Mawun Beach and Mawi surf break along the same coastal road.' },
    ],
    coverMedia: { type: 'plate', motif: 'surf', palette: 'ocean', label: 'Selong Belanak', subtitle: 'Crescent Surf Bay' },
    galleryMedia: [
      {
        media: { type: 'plate', motif: 'surf', palette: 'ocean', label: 'Selong Belanak', subtitle: '8.8726° S · 116.1611° E' },
        caption: { id: 'Garis gelombang lembut dan teluk bulan sabit Selong Belanak', en: 'Gentle surf lines of Selong Belanak crescent bay' },
      },
    ],
  },
  {
    id: 'sembalun',
    slug: 'sembalun',
    name: 'Lembah Sembalun',
    region: 'Lombok Timur',
    locationLabel: { id: 'Sembalun Lawang, Lombok Timur', en: 'Sembalun Lawang, East Lombok' },
    category: 'Petualangan',
    coordinates: [-8.3746, 116.5335],
    rating: 4.9,
    shortDesc: {
      id: 'Lembah dataran tinggi sejuk di kaki Gunung Rinjani dengan petak kebun stroberi, bukit Pergasingan, dan desa adat.',
      en: 'Cool highland valley beneath Mount Rinjani lined with patchwork farms, Pergasingan Hill, and heritage Sasak cottages.',
    },
    fullDesc: {
      id: 'Berada pada ketinggian sekitar 1.150 meter di atas permukaan laut, Lembah Sembalun menyuguhkan suasana pegunungan yang sejuk dan tenang di sisi timur Gunung Rinjani. Dari atas Bukit Pergasingan atau Bukit Selong, hamparan petak sawah dan kebun bawang putih tampak seperti mozaik warna-warni yang dibingkai dinding kaldera raksasa.',
      en: 'Sitting at 1,150 meters above sea level on Rinjani’s eastern flank, Sembalun Valley offers crisp mountain air and dramatic caldera backdrops. From Pergasingan and Selong hills, terraced vegetable fields unfold below like a vibrant patchwork quilt.',
    },
    uniqueness: [
      { id: 'Pemandangan petak ladang warna-warni khas dataran tinggi dari Bukit Selong', en: 'Signature patchwork agricultural valley viewed from Selong Hill' },
      { id: 'Gerbang pendakian terfavorit menuju Puncak Rinjani dan Bukit Pergasingan', en: 'Primary gateway to Rinjani summit and Pergasingan Hill' },
      { id: 'Kompleks Rumah Adat Bale Beleq peninggalan leluhur Sembalun', en: 'Historic Bale Beleq ancestral houses preserved in Sembalun Lawang' },
    ],
    activities: [
      { id: 'Mendaki matahari terbit atau berkemah di Bukit Pergasingan (1.700 mdpl)', en: 'Sunrise hiking and ridge camping at Pergasingan Hill (1,700m)' },
      { id: 'Memetik stroberi segar dan mencicipi kopi Arabika Sembalun langsung dari kebun', en: 'Strawberry picking and tasting single-origin Sembalun Arabica coffee' },
      { id: 'Berfoto di titik pandang Bukit Selong dan jalur Pusuk Sembalun', en: 'Visiting Selong Hill viewpoint and Pusuk Sembalun pass' },
    ],
    bestTime: {
      id: 'Mei – Oktober; datanglah pagi hari (06.00–09.30 WITA) sebelum kabut turun menutupi puncak',
      en: 'May – October; mornings (06:00–09:30 WITA) offer crystal-clear Rinjani views',
    },
    duration: { id: '1 Hari – 2 Hari 1 Malam', en: 'Full Day – 2D1N' },
    accessInfo: {
      id: '±2,5 jam perjalanan darat dari Mataram melalui Suela atau jalur pesisir utara Bayan.',
      en: 'Approx. 2.5 hours by car from Mataram via scenic mountain passes.',
    },
    tips: [
      { id: 'Bawa jaket hangat karena suhu malam dan pagi hari berkisar 12–16°C.', en: 'Pack a warm fleece as highland mornings and nights drop to 12–16°C.' },
      { id: 'Hati-hati berkendara saat melewati tanjakan berkelok di Pusuk Sembalun.', en: 'Drive carefully along the steep winding switchbacks of Pusuk Sembalun.' },
    ],
    coverMedia: { type: 'photo', src: LOMBOK_IMAGES.rinjaniSunrise, objectPosition: 'left bottom' },
    galleryMedia: [
      {
        media: { type: 'photo', src: LOMBOK_IMAGES.rinjaniSunrise, objectPosition: 'left bottom' },
        caption: { id: 'Bentang pegunungan Rinjani menjulang di atas lembah Sembalun', en: 'Rinjani massif rising above Sembalun highlands' },
      },
      {
        media: { type: 'plate', motif: 'savanna', palette: 'emerald', label: 'Lembah Sembalun', subtitle: '1.150 mdpl · Highlands' },
        caption: { id: 'Kontur elevasi lembah Sembalun dan Bukit Pergasingan', en: 'Topographic elevation plate of Sembalun and Pergasingan' },
      },
    ],
  },
  {
    id: 'sendang-gile',
    slug: 'air-terjun-sendang-gile',
    name: 'Air Terjun Sendang Gile',
    region: 'Lombok Utara',
    locationLabel: { id: 'Senaru, Bayan, Lombok Utara', en: 'Senaru, Bayan, North Lombok' },
    category: 'Air Terjun',
    coordinates: [-8.3037, 116.4086],
    rating: 4.8,
    shortDesc: {
      id: 'Air terjun bertingkat setinggi 30 meter yang membelah rimbunnya hutan hujan kaki Gunung Rinjani.',
      en: 'Two-tiered 30-meter jungle waterfall cascading through lush rainforest cliffs on Rinjani’s northern slope.',
    },
    fullDesc: {
      id: 'Terletak di Desa Senaru di kaki utara Gunung Rinjani, Air Terjun Sendang Gile mengalirkan air pegunungan yang jernih dan menyegarkan melalui tebing hijau berlumut. Perjalanan menuruni tangga batu di tengah hutan tropis membawa pengunjung langsung ke kolam alami yang kerap memancarkan pelangi tipis di tengah kabut air.',
      en: 'Tucked inside Senaru village on Rinjani’s northern foothills, Sendang Gile plunges 30 meters down fern-draped volcanic rock. A stone stairway winding through rainforest canopy leads to cool mountain mist and a sister trail onward to Tiu Kelep.',
    },
    uniqueness: [
      { id: 'Aliran air dua tingkat yang bersumber langsung dari mata air pegunungan Rinjani', en: 'Two-tiered cascade fed directly by Mount Rinjani mountain springs' },
      { id: 'Berada di satu kawasan dengan Air Terjun Tiu Kelep yang spektakuler', en: 'Gateway to the deeper rainforest trail toward Tiu Kelep Waterfall' },
      { id: 'Suhu udara hutan tropis yang sejuk dan asri sepanjang hari', en: 'Cool, shaded rainforest microclimate throughout the day' },
    ],
    activities: [
      { id: 'Trekking menyusuri hutan Senaru menuju Sendang Gile dan Tiu Kelep', en: 'Rainforest trekking combining Sendang Gile and Tiu Kelep' },
      { id: 'Berenang dan merasakan kesegaran kabut air terjun pegunungan', en: 'Refreshing dip in the cool mountain plunge pool' },
      { id: 'Mengamati flora hutan hujan dan kera ekor panjang di jalur setapak', en: 'Spotting tropical ferns and wild macaques along the canyon path' },
    ],
    bestTime: {
      id: 'Pukul 08.00 – 11.30 WITA saat sinar matahari menembus kanopi hutan',
      en: '08:00 – 11:30 WITA when morning sunbeams pierce the canyon mist',
    },
    duration: { id: '2 – 3,5 Jam', en: '2 – 3.5 Hours' },
    accessInfo: {
      id: '±2 jam perjalanan dari Mataram atau 1 jam dari Pelabuhan Bangsal menuju Desa Senaru.',
      en: 'About 2 hours from Mataram or 1 hour northeast of Bangsal Harbor to Senaru.',
    },
    tips: [
      { id: 'Gunakan sandal gunung anti-selip karena jalur menuju Tiu Kelep menyeberangi aliran sungai.', en: 'Wear sturdy grip water sandals especially if continuing across the river to Tiu Kelep.' },
      { id: 'Sebaiknya gunakan jasa pemandu lokal desa Senaru demi keamanan jalur.', en: 'Hiring an official Senaru local guide is recommended for the Tiu Kelep river crossing.' },
    ],
    coverMedia: { type: 'plate', motif: 'waterfall', palette: 'emerald', label: 'Sendang Gile', subtitle: 'Senaru · 8.3037° S' },
    galleryMedia: [
      {
        media: { type: 'plate', motif: 'waterfall', palette: 'emerald', label: 'Sendang Gile & Tiu Kelep', subtitle: 'Northern Rinjani Foothills' },
        caption: { id: 'Aliran air terjun bertingkat di rimba Senaru', en: 'Cascading waterfall tiers in Senaru canyon' },
      },
    ],
  },
  {
    id: 'desa-sade',
    slug: 'desa-sade',
    name: 'Desa Adat Sade',
    region: 'Lombok Tengah',
    locationLabel: { id: 'Rembitan, Pujut, Lombok Tengah', en: 'Rembitan, Pujut, Central Lombok' },
    category: 'Budaya',
    coordinates: [-8.8394, 116.2921],
    rating: 4.8,
    featured: true,
    shortDesc: {
      id: 'Perkampungan asli Suku Sasak dengan rumah Bale Tani beratap alang-alang dan tradisi tenun ikat turun-temurun.',
      en: 'Historic Sasak village preserving alang-alang thatched Bale Tani dwellings and ancestral handloom weaving.',
    },
    fullDesc: {
      id: 'Desa Sade di Rembitan adalah cermin hidup kebudayaan asli Suku Sasak yang telah berdiri lebih dari lima belas generasi. Rumah-rumah tradisional Bale Tani masih dibangun dari anyaman bambu, tiang kayu, atap rumput alang-alang, dan lantai tanah liat yang rutin dibersihkan dengan cara tradisional.',
      en: 'Sade Village in Rembitan stands as a living monument to Sasak heritage spanning over fifteen generations. Traditional Bale Tani homes are crafted from woven bamboo, timber beams, and pitched alang-alang grass roofs, while women weave intricate Songket textiles on wooden backstrap looms.',
    },
    uniqueness: [
      { id: 'Arsitektur Bale Tani, Bale Kodong, dan Lumbung padi ikonik Pulau Lombok', en: 'Authentic Bale Tani dwellings and iconic Lumbung rice granaries' },
      { id: 'Tradisi menenun kain Songket dan Ikat menggunakan pewarna alami', en: 'Ancestral Songket and Ikat weaving using natural plant dyes' },
      { id: 'Pelestarian bahasa, musik Gendang Beleq, dan tari Peresean', en: 'Living preservation of Sasak customs, Gendang Beleq, and Peresean' },
    ],
    activities: [
      { id: 'Tur budaya dipandu warga lokal mengenal sejarah dan struktur rumah adat', en: 'Guided cultural walk exploring ancestral Sasak architecture' },
      { id: 'Mencoba menenun kain tradisional menggunakan alat tenun gedogan', en: 'Trying traditional backstrap handloom weaving with village artisans' },
      { id: 'Menyaksikan pertunjukan tari dan musik tradisional Sasak', en: 'Watching traditional Sasak music and stick-fighting demonstrations' },
    ],
    bestTime: {
      id: 'Sepanjang tahun, pukul 09.00 – 16.30 WITA',
      en: 'Year-round, 09:00 – 16:30 WITA',
    },
    duration: { id: '1 – 2 Jam', en: '1 – 2 Hours' },
    accessInfo: {
      id: 'Terletak tepat di jalur utama antara Bandara Lombok (15 menit) dan Kuta Mandalika (12 menit).',
      en: 'Directly on the main road between Lombok Airport (15 mins) and Kuta Mandalika (12 mins).',
    },
    tips: [
      { id: 'Berpakaian sopan dan minta izin sebelum memotret warga dari jarak dekat.', en: 'Dress modestly and ask politely before taking close-up portraits of residents.' },
      { id: 'Mendukung pengrajin lokal dengan membeli kain tenun asli langsung dari penenunnya.', en: 'Support the village economy by purchasing handwoven textiles directly from weavers.' },
    ],
    coverMedia: { type: 'photo', src: LOMBOK_IMAGES.sasakSade },
    galleryMedia: [
      {
        media: { type: 'photo', src: LOMBOK_IMAGES.sasakSade },
        caption: { id: 'Deretan rumah adat alang-alang dan penenun Songket di Desa Sade', en: 'Thatched Bale Tani roofs and Songket weaver at Sade Village' },
      },
    ],
  },
  {
    id: 'pink-beach',
    slug: 'pink-beach-lombok',
    name: 'Pink Beach (Pantai Tangsi)',
    region: 'Lombok Timur',
    locationLabel: { id: 'Sekaroh, Jerowaru, Lombok Timur', en: 'Sekaroh, Jerowaru, East Lombok' },
    category: 'Hidden Gems',
    coordinates: [-8.8473, 116.5625],
    rating: 4.9,
    featured: true,
    shortDesc: {
      id: 'Salah satu dari sedikit pantai berpasir merah muda alami di dunia, tersembunyi di semenanjung tenggara Lombok.',
      en: 'One of the world’s rare natural rose-tinted beaches tucked into Lombok’s secluded southeastern peninsula.',
    },
    fullDesc: {
      id: 'Pantai Tangsi atau Pink Beach Lombok memperoleh rona merah mudanya yang lembut dari serpihan koral merah mikroskopis (Foraminifera) yang bercampur dengan pasir putih bersih. Dikelilingi tanjung hijau sepi dan perairan sebening kristal, kawasan ini juga menjadi pintu gerbang menuju pulau pasir muncul Pasir Timbul dan Gili Petelu.',
      en: 'Known locally as Pantai Tangsi, Lombok’s Pink Beach gets its natural blush hue from crushed red coral foraminifera mingling with bright white sand. Framed by quiet green headlands and crystalline reefs, it pairs effortlessly with boat trips to Gili Petelu and Pasir Timbul sandbar.',
    },
    uniqueness: [
      { id: 'Warna pasir merah muda alami yang tampak paling kuat saat tersapu ombak dan sinar matahari', en: 'Natural blush-pink coral sand most vivid under midday sun and wet tide' },
      { id: 'Tebing bukit hijau di ujung pantai dengan pemandangan semenanjung timur', en: 'Scenic headland trails overlooking the quiet eastern peninsula' },
      { id: 'Akses perahu ke taman terumbu karang Gili Petelu dan Pulau Pasir', en: 'Boat gateway to Gili Petelu coral gardens and vanishing sandbars' },
    ],
    activities: [
      { id: 'Snorkeling di Gili Petelu yang kaya ikan karang warna-warni', en: 'Snorkeling among vibrant reef fish at nearby Gili Petelu' },
      { id: 'Mendaki bukit kecil di sisi kiri pantai untuk melihat panorama teluk pink', en: 'Short cliff-hill walk for panoramic views of the pink shoreline' },
      { id: 'Menyusuri pulau-pulau kecil dengan perahu tradisional dari Pelabuhan Tanjung Luar', en: 'Private outrigger boat hopping from Tanjung Luar harbor' },
    ],
    bestTime: {
      id: 'Mei – Oktober, pukul 10.00 – 15.00 WITA saat matahari tegak memunculkan warna pink pasir',
      en: 'May – October, 10:00 – 15:00 WITA when overhead sunlight intensifies the pink hue',
    },
    duration: { id: 'Setengah Hari – 1 Hari Penuh', en: 'Half Day – Full Day' },
    accessInfo: {
      id: '±2 jam berkendara dari Mataram/Kuta ke arah Jerowaru, atau 45 menit naik perahu sewa dari Pelabuhan Tanjung Luar.',
      en: 'Approx. 2 hours overland from Mataram/Kuta to Jerowaru, or 45 minutes by charter boat from Tanjung Luar.',
    },
    tips: [
      { id: 'Perjalanan dengan perahu dari Tanjung Luar sering lebih cepat sekaligus bisa singgah di Pulau Pasir.', en: 'Taking a boat from Tanjung Luar saves bumpy final road sections and adds sandbar stops.' },
      { id: 'Jangan mengambil pasir pantai sebagai suvenir agar kelestarian warna alami pantai terjaga.', en: 'Leave the coral sand untouched so the beach preserves its natural rose tint.' },
    ],
    coverMedia: { type: 'photo', src: LOMBOK_IMAGES.pinkBeachTangsi },
    galleryMedia: [
      {
        media: { type: 'photo', src: LOMBOK_IMAGES.pinkBeachTangsi },
        caption: { id: 'Pasir merah muda alami Pantai Tangsi bertemu air laut pirus', en: 'Natural pink sand shoreline of Pantai Tangsi' },
      },
    ],
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.slug === slug);
}

export function getNearbyDestinations(current: Destination, limit = 3): Destination[] {
  const toRad = (v: number) => (v * Math.PI) / 180;
  const dist = (a: [number, number], b: [number, number]) => {
    const R = 6371;
    const dLat = toRad(b[0] - a[0]);
    const dLon = toRad(b[1] - a[1]);
    const lat1 = toRad(a[0]);
    const lat2 = toRad(b[0]);
    const x =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
    return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  };

  return DESTINATIONS.filter((d) => d.id !== current.id)
    .map((d) => ({ dest: d, km: dist(current.coordinates, d.coordinates) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, limit)
    .map((x) => x.dest);
}

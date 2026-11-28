import { CultureTopic } from '../types';
import { LOMBOK_IMAGES } from './images';

export const CULTURE_TOPICS: CultureTopic[] = [
  {
    id: 'suku-sasak',
    number: '01',
    title: { id: 'Suku Sasak — Penjaga Jiwa Pulau Lombok', en: 'The Sasak People — Keepers of Lombok’s Soul' },
    subtitle: { id: 'Akar sejarah, filosofi Wetu Telu & Waktu Lima, dan tata krama adat', en: 'Ancestral roots, social philosophy, and living etiquette' },
    summary: {
      id: 'Suku Sasak merupakan penduduk asli Pulau Lombok yang membentuk lebih dari 85% populasi pulau. Kehidupan mereka berlandaskan gotong royong, penghormatan pada alam, dan pelestarian adat "Awig-Awig".',
      en: 'The indigenous Sasak people make up over 85% of Lombok’s population. Their social fabric centers on mutual cooperation (gotong royong), harmony with Mount Rinjani, and customary community law known as Awig-Awig.',
    },
    story: [
      {
        id: 'Nama "Sasak" secara historis berasal dari kata "sa-saq" yang bermakna satu perahu atau satu rakit—menggambarkan persatuan masyarakat yang berlayar dan bermukim bersama di tanah Lombok (Lomboq: lurus/jujur).',
        en: 'Historically linked to "sa-saq" (one raft or vessel), the name symbolizes unity and shared stewardship on the island of Lombok—derived from "lomboq", meaning straight, honest, and sincere.',
      },
      {
        id: 'Dalam keseharian, masyarakat Sasak dikenal lembut dalam bertutur namun teguh menjaga kehormatan tamu ("Tamu adalah raja yang membawa berkah").',
        en: 'In daily life, Sasak communities blend gentle hospitality with deep reverence for guests, guided by ancestral proverbs emphasizing honesty and balance.',
      },
    ],
    highlights: [
      { id: 'Bahasa daerah Sasak dengan dialek Ngeno-Ngene, Meno-Mene, hingga Kuto-Kute', en: 'Distinct Sasak dialects spanning central, northern, and eastern regions' },
      { id: 'Konsep ruang adat yang selalu menghormati arah gunung (Kaja) dan laut (Kelod)', en: 'Spatial orientation balancing sacred mountain heights and ocean horizons' },
    ],
    location: 'Seluruh Pulau Lombok',
    media: { type: 'photo', src: LOMBOK_IMAGES.sasakSade },
  },
  {
    id: 'rumah-adat',
    number: '02',
    title: { id: 'Rumah Adat Bale Tani & Lumbung Sasak', en: 'Bale Tani Dwellings & Iconic Lumbung Barns' },
    subtitle: { id: 'Arsitektur organik tahan gempa dari bambu, kayu, dan alang-alang', en: 'Earthquake-resilient vernacular architecture in bamboo and thatch' },
    summary: {
      id: 'Arsitektur tradisional Sasak bukan hanya menawan secara visual, melainkan bukti kecerdasan ekologis: struktur tanpa paku besi, atap alang-alang yang sejuk di siang hari, dan pintu rendah yang mengajarkan kerendahan hati.',
      en: 'Traditional Sasak architecture is a triumph of ecological engineering: peg-and-mortise timber frames without iron nails, cooling alang-alang grass roofs, and low doorways designed to teach humility upon entry.',
    },
    story: [
      {
        id: 'Bale Tani adalah rumah tinggal keluarga yang lantainya terbuat dari campuran tanah liat, sekam padi, dan kotoran kerbau kering yang berfungsi sebagai isolator panas alami sekaligus mengusir serangga.',
        en: 'The Bale Tani family home features an earthen clay floor traditionally polished with natural binders that insulate against midday heat and keep insects away.',
      },
      {
        id: 'Sementara itu, "Lumbung" (Sambi) dengan atap melengkung menyerupai kubah lancip berdiri di atas empat tiang kayu bertutup cakram anti-tikus untuk menyimpan hasil panen padi sebagai simbol ketahanan pangan desa.',
        en: 'Beside it rises the iconic domed Lumbung rice granary perched on four wooden pillars fitted with round rodent-guard discs, safeguarding harvest reserves.',
      },
    ],
    highlights: [
      { id: 'Pintu masuk rendah (~1,5 m) agar setiap tamu membungkuk sebagai tanda hormat', en: 'Low 1.5m entrance encouraging every visitor to bow respectfully' },
      { id: 'Tangga dalam rumah terdiri atas tiga undakan bermakna siklus kelahiran, hidup, dan kembali ke Pencipta', en: 'Three interior steps symbolizing the cycle of human existence' },
    ],
    location: 'Desa Sade & Sembalun',
    media: { type: 'photo', src: LOMBOK_IMAGES.sasakSade, objectPosition: 'left top' },
  },
  {
    id: 'desa-adat',
    number: '03',
    title: { id: 'Desa Adat Sade, Ende & Bayan Beleq', en: 'Living Traditional Villages: Sade, Ende & Bayan' },
    subtitle: { id: 'Komunitas yang memelihara ritme hidup leluhur di tengah modernitas', en: 'Ancestral villages keeping centuries-old customs alive' },
    summary: {
      id: 'Berkunjung ke Desa Sade, Desa Ende di Lombok Tengah, maupun Masjid Kuno Bayan Beleq di Lombok Utara memberi kesempatan langka menyaksikan tatanan pemukiman adat yang masih aktif dihuni.',
      en: 'Visiting Sade and Ende in Central Lombok or ancient Bayan Beleq in the north offers rare insight into active traditional settlements governed by customary elders.',
    },
    story: [
      {
        id: 'Desa Sade telah dihuni sekitar 150 kepala keluarga dari satu garis keturunan besar yang konsisten mempertahankan bentuk pemukiman sejak ratusan tahun lalu.',
        en: 'Sade Village is home to roughly 150 closely knit families who have maintained their communal layout, craft guilds, and thatched homes for centuries.',
      },
      {
        id: 'Di utara, Bayan Beleq menyimpan salah satu masjid kayu beratap bilah bambu tertua di Nusantara yang menjadi pusat perayaan adat Maulid Adat.',
        en: 'In the northern foothills, Bayan Beleq houses one of Indonesia’s oldest surviving timber-and-bamboo mosques, central to traditional seasonal ceremonies.',
      },
    ],
    highlights: [
      { id: 'Desa Sade & Ende mudah dikunjungi dari kawasan Mandalika', en: 'Sade and Ende sit minutes north of Kuta Mandalika' },
      { id: 'Kawasan Adat Bayan memadukan situs bersejarah dan hutan adat alami', en: 'Bayan preserves both historic timber heritage and sacred forest groves' },
    ],
    location: 'Pujut (Lombok Tengah) & Bayan (Lombok Utara)',
    media: { type: 'plate', motif: 'culture-craft', palette: 'sand', label: 'Desa Adat Sasak', subtitle: 'Sade · Ende · Bayan' },
  },
  {
    id: 'bau-nyale',
    number: '04',
    title: { id: 'Tradisi Bau Nyale & Legenda Putri Mandalika', en: 'Bau Nyale Tradition & Princess Mandalika' },
    subtitle: { id: 'Ritual pesisir tahunan menyambut kemunculan cacing laut suci', en: 'Annual dawn coastal festival honoring Princess Mandalika’s sacrifice' },
    summary: {
      id: 'Setiap hari ke-20 bulan ke-10 penanggalan Sasak (sekitar Februari–Maret), ribuan warga berkumpul sebelum fajar di Pantai Seger dan Kuta Mandalika untuk menangkap "nyale"—cacing laut warna-warni yang diyakini sebagai jelmaan Putri Mandalika.',
      en: 'On the 20th day of the 10th Sasak lunar month (February–March), thousands gather before dawn along Seger and Kuta beaches to catch "nyale"—bioluminescent sea worms believed to embody the noble Princess Mandalika.',
    },
    story: [
      {
        id: 'Kisah Putri Mandalika mengisahkan seorang putri jelita yang menolak memilih satu pangeran agar tidak memicu perang saudara di Lombok. Ia memilih menceburkan diri ke laut selatan dan berjanji kembali setahun sekali sebagai nyale demi kemakmuran rakyatnya.',
        en: 'According to legend, Princess Mandalika chose to merge with the southern ocean rather than ignite a war among rival suitors, promising to return each year as sacred nyale to bless her people’s harvests.',
      },
      {
        id: 'Perayaan ini dimeriahkan pantun berbalas (Bepantun), pertunjukan wayang, dan doa keselamatan laut bersama para pemuka adat.',
        en: 'The night before the catch comes alive with poetic Sasak verse duels (Bepantun), traditional theater, and dawn ocean blessings.',
      },
    ],
    highlights: [
      { id: 'Berpusat di Pantai Seger & Kuta Mandalika setiap Februari atau Maret', en: 'Centered at Seger & Kuta Mandalika every February or March' },
      { id: 'Nyale dipercaya membawa kesuburan panen serta keharmonisan sosial', en: 'Revered as a symbol of agricultural fertility and communal peace' },
    ],
    location: 'Pantai Seger & Kuta Mandalika',
    media: { type: 'photo', src: LOMBOK_IMAGES.mandalikaHero, objectPosition: 'left center' },
  },
  {
    id: 'peresean',
    number: '05',
    title: { id: 'Peresean — Seni Tarung Ksatria Sasak', en: 'Peresean — Sasak Stick-Fighting Heritage' },
    subtitle: { id: 'Uji ketangkasan rotan dan perisai kulit dengan sportivitas tinggi', en: 'Ceremonial rattan-staff duel celebrating courage and sportsmanship' },
    summary: {
      id: 'Peresean mempertemukan dua "Pepadu" (petarung) bersenjatakan tongkat rotan (penjalin) dan perisai kulit kerbau (ende). Dahulu digelar sebagai ritual memanggil hujan saat kemarau panjang dan menguji keberanian prajurit.',
      en: 'Peresean pits two "Pepadu" challengers armed with rattan staves (penjalin) and buffalo-hide shields (ende). Historically performed to summon rain during droughts and test warrior agility, it remains an electrifying cultural spectacle.',
    },
    story: [
      {
        id: 'Pertarungan selalu dipimpin wasit adat bernama "Pekembar" dan diiringi tabuhan gamelan cepat yang membakar semangat tanpa menumbuhkan dendam—setelah pertandingan selesai, kedua pepadu selalu berpelukan erat.',
        en: 'Guided by a traditional referee (Pekembar) and thunderous gamelan percussion, bouts emphasize honor above rivalry—combatants always embrace warmly the moment the duel ends.',
      },
    ],
    highlights: [
      { id: 'Pakaian khas Pepadu meliputi ikat kepala Sapuq dan kain Bebet', en: 'Fighters wear traditional Sapuq headbands and woven waist sashes' },
      { id: 'Rutin ditampilkan pada festival budaya Mandalika dan acara desa adat', en: 'Regularly showcased during regional festivals and cultural gatherings' },
    ],
    location: 'Lombok Tengah & Lombok Barat',
    media: { type: 'plate', motif: 'culture-dance', palette: 'sunset', label: 'Peresean', subtitle: 'Pepadu · Ende & Penjalin' },
  },
  {
    id: 'tenun-sasak',
    number: '06',
    title: { id: 'Tenun Songket & Ikat Sasak', en: 'Handwoven Sasak Songket & Ikat Textiles' },
    subtitle: { id: 'Benang emas, pewarna alami akar dan daun, serta simbol filosofis', en: 'Natural botanical dyes, gold threadwork, and ancestral motifs' },
    summary: {
      id: 'Bagi perempuan Sasak di Sukarara, Sade, dan Pringgasela, menenun adalah warisan kehormatan. Sehelai kain Songket bermutu tinggi membutuhkan waktu 1 hingga 3 bulan pengerjaan manual dengan alat tenun gedogan.',
      en: 'In Sukarara, Sade, and Pringgasela, backstrap loom weaving is a sacred rite of passage. A single intricate Songket cloth can take one to three months of meticulous handwork.',
    },
    story: [
      {
        id: 'Motif ikonik seperti Subahnale, Kekeren, Bintang Empat, hingga Lumbung menyimpan doa kesabaran, ketekunan, dan keharmonisan rumah tangga.',
        en: 'Traditional patterns such as Subahnale, Kekeren, and Lumbung encode prayers for patience, resilience, and familial harmony.',
      },
    ],
    highlights: [
      { id: 'Pewarna alami berasal dari kunyit, kulit manggis, daun indigo, dan kayu secang', en: 'Organic dyes extracted from turmeric, mangosteen rind, indigo, and sappanwood' },
      { id: 'Desa Sukarara (Jonggat) dan Pringgasela adalah pusat utama sentra tenun Lombok', en: 'Sukarara and Pringgasela serve as Lombok’s premier weaving hubs' },
    ],
    location: 'Sukarara, Sade & Pringgasela',
    media: { type: 'photo', src: LOMBOK_IMAGES.sasakSade, objectPosition: 'right bottom' },
  },
  {
    id: 'gendang-beleq',
    number: '07',
    title: { id: 'Gendang Beleq & Upacara Nyongkolan', en: 'Gendang Beleq Ensembles & Nyongkolan' },
    subtitle: { id: 'Dentuman drum raksasa pengiring arak-arakan sakral suku Sasak', en: 'Thunderous ceremonial drums leading Sasak wedding processions' },
    summary: {
      id: 'Gendang Beleq ("gendang besar") adalah ansambel musik tradisional yang dahulu dimainkan untuk menyemangati prajurit sebelum berangkat tugas. Kini, iramanya yang gagah mengiringi upacara pernikahan adat Nyongkolan dan penyambutan tamu kehormatan.',
      en: 'Gendang Beleq ("great drum") is Lombok’s most recognizable ceremonial ensemble. Once played to rally royal guards, its dynamic rhythms and synchronized choreography now lead festive Nyongkolan wedding processions.',
    },
    story: [
      {
        id: 'Para penabuh memainkan gendang berukuran besar yang digantung di bahu sambil menari kompak mengikuti ketukan gong, ceng-ceng, dan suling bambu.',
        en: 'Musicians sling massive carved wooden drums across their shoulders, dancing in formation alongside bronze gongs, cymbals, and bamboo flutes.',
      },
    ],
    highlights: [
      { id: 'Upacara Nyongkolan kerap berlangsung pada akhir pekan di jalan raya desa Lombok', en: 'Vibrant Nyongkolan processions are frequently seen on weekends across village roads' },
      { id: 'Memadukan gerak tari heroik dan poliritmik musik perkusi tradisional', en: 'Unites athletic choreography with polyrhythmic bronze and drum percussion' },
    ],
    location: 'Merata di Pulau Lombok',
    media: { type: 'plate', motif: 'culture-dance', palette: 'emerald', label: 'Gendang Beleq', subtitle: 'Musik & Upacara Nyongkolan' },
  },
];

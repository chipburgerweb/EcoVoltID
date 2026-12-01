export interface HeroFact {
  value: string;
  label: string;
  detail: string;
}

export interface EnergyTip {
  number: string;
  title: string;
  summary: string;
  impact: string;
  actionNote: string;
}

export interface RenewableOption {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  benefits: string[];
  metricLabel: string;
  metricValue: string;
  aiPrompt: string;
}

export interface EcoProduct {
  id: string;
  name: string;
  price: number;
  category: string;
  specLine: string;
  description: string;
  image: string;
  imageAlt: string;
  savingsNote: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_ecovolt_home_1796112420922.jpg',
  alt: 'Rumah modern ramah lingkungan dengan panel surya atap dan taman hijau tropis saat sinar matahari keemasan',
};

export const HERO_FACTS: HeroFact[] = [
  {
    value: '85%',
    label: 'Hemat Daya dengan LED',
    detail: 'Konsumsi listrik jauh lebih rendah dibanding lampu pijar konvensional.',
  },
  {
    value: '25 Tahun',
    label: 'Usia Panel Surya',
    detail: 'Investasi energi bersih jangka panjang dengan perawatan sangat minimal.',
  },
  {
    value: '1,8 Ton',
    label: 'Hemat Emisi Karbon',
    detail: 'Reduksi jejak karbon CO₂ per rumah tangga setiap tahunnya.',
  },
];

export const ENERGY_TIPS: EnergyTip[] = [
  {
    number: '01.',
    title: 'Cabut Vampir Listrik / Colokan Nganggur',
    summary:
      'Charger ponsel, televisi standby, dan dispenser tetap menyedot daya diam-diam sepanjang hari meski tidak dipakai.',
    impact: 'Pangkas hingga 10% beban standby',
    actionNote: 'Gunakan stopkontak sakelar tunggal atau pantau otomatis dengan smart plug.',
  },
  {
    number: '02.',
    title: 'Atur Suhu AC 24°C',
    summary:
      'Setiap penurunan 1°C di bawah 24°C memaksa kompresor bekerja 6–8% lebih keras dan mempercepat keausan unit.',
    impact: 'Hemat 15–20% daya pendingin ruangan',
    actionNote: 'Padukan mode kipas rendah dan bersihkan filter setiap dua bulan sekali.',
  },
  {
    number: '03.',
    title: 'Ganti Semua ke Lampu LED',
    summary:
      'Lampu LED modern menghasilkan cahaya seterang lampu pijar 60W hanya dengan daya 9W dan usia pakai hingga 25.000 jam.',
    impact: 'Efisiensi penerangan hingga 85%',
    actionNote: 'Mengurangi limbah bohlam bekas sekaligus menjaga suhu ruangan tetap sejuk.',
  },
  {
    number: '04.',
    title: 'Pakai Cahaya Matahari Siang Hari',
    summary:
      'Buka tirai dan optimalkan ventilasi silang antara pukul 07.00–16.00 untuk menggantikan lampu serta mengurangi lembap.',
    impact: 'Nol watt penerangan sepanjang siang',
    actionNote: 'Cat dinding warna cerah memantulkan cahaya alami lebih merata ke seluruh ruang.',
  },
];

export const RENEWABLE_OPTIONS: RenewableOption[] = [
  {
    id: 'solar-panel',
    kicker: 'Tenaga Surya Residensial',
    title: 'Panel Surya Atap (Solar Panel)',
    subtitle:
      'Manfaatkan paparan sinar matahari tropis Indonesia sepanjang tahun untuk memproduksi listrik bersih langsung dari atap rumah Anda.',
    image: '/src/assets/images/renewable_solar_roof_1796112419804.jpg',
    imageAlt: 'Deretan panel surya atap monokristalin terpasang rapi pada atap rumah modern',
    benefits: [
      'Memangkas tagihan listrik bulanan secara drastis pada jam beban puncak siang hari.',
      'Umur pakai modul hingga 25 tahun dengan garansi performa stabil dan minim limbah.',
      'Meningkatkan nilai properti sekaligus menurunkan suhu panas pada plafon atap rumah.',
    ],
    metricLabel: 'Potensi Produksi Harian',
    metricValue: '4,2 – 5,5 kWh / kWp',
    aiPrompt:
      'Halo EcoTech AI, saya tertarik memasang Panel Surya Atap di rumah. Bagaimana estimasi kapasitas dan penghematannya?',
  },
  {
    id: 'micro-wind',
    kicker: 'Tenaga Angin Skala Rumah',
    title: 'Turbin Angin Mikro untuk Rumah',
    subtitle:
      'Solusi pembangkit skala kompak bersuara senyap yang mengubah hembusan angin malam dan musim penghujan menjadi cadangan listrik hijau.',
    image: '/src/assets/images/renewable_micro_wind_1796112420922.jpg',
    imageAlt: 'Turbin angin mikro vertikal berwarna putih terpasang rapi di teras atap hijau modern',
    benefits: [
      'Bekerja 24 jam termasuk malam hari dan cuaca mendung saat panel surya beristirahat.',
      'Desain bilah vertikal aerodinamis dengan tingkat kebisingan rendah dan aman bagi lingkungan sekitar.',
      'Ideal dipadukan dalam sistem hibrida surya-angin untuk rumah pesisir, dataran tinggi, atau rooftop terbuka.',
    ],
    metricLabel: 'Kecepatan Angin Awal',
    metricValue: 'Mulai 2,5 m/detik',
    aiPrompt:
      'Halo EcoTech AI, bagaimana cara kerja Turbin Angin Mikro untuk rumah tangga dan apakah cocok digabung dengan panel surya?',
  },
];

export const ECO_PRODUCTS: EcoProduct[] = [
  {
    id: 'ecoglow-led-9w',
    name: 'EcoGlow Smart LED Bulb 9W',
    price: 65000,
    category: 'Pencahayaan Pintar',
    specLine: '9W Setara 60W · Warm & Cool White · Usia 25.000 Jam',
    description:
      'Bohlam LED pintar yang dapat dijadwalkan nyala-mati otomatis lewat ponsel, terang maksimal dengan konsumsi daya super irit.',
    image: '/src/assets/images/product_ecoglow_led_1796112422210.jpg',
    imageAlt: 'EcoGlow Smart LED Bulb 9W dengan aksen emas hangat di atas batu travertine bersih',
    savingsNote: 'Hemat hingga 85% dibanding bohlam pijar',
  },
  {
    id: 'greenplug-wifi-monitor',
    name: 'GreenPlug Wi-Fi Energy Monitor',
    price: 135000,
    category: 'Pemantau Daya',
    specLine: 'Pantau Real-Time kWh · Timer Otomatis · Anti Vampir Listrik',
    description:
      'Stopkontak pintar dengan pembacaan watt langsung untuk melacak perangkat boros listrik dan memutus arus standby dari jarak jauh.',
    image: '/src/assets/images/product_greenplug_monitor_1796112422784.jpg',
    imageAlt: 'GreenPlug Wi-Fi Energy Monitor berwarna putih dengan layar watt digital dan cincin hijau emerald',
    savingsNote: 'Hentikan kebocoran daya standby 24/7',
  },
  {
    id: 'solargarden-motion-light',
    name: 'SolarGarden Motion Wall Light',
    price: 189000,
    category: 'Lampu Tenaga Surya',
    specLine: '100% Tenaga Surya · Sensor Gerak PIR · Tahan Hujan IP65',
    description:
      'Lampu dinding luar ruang tanpa kabel listrik PLN. Mengisi daya otomatis di siang hari dan menyala terang saat mendeteksi gerakan malam hari.',
    image: '/src/assets/images/product_solargarden_light_1796112424488.jpg',
    imageAlt: 'SolarGarden Motion Wall Light warna hijau gelap berbingkai emas dengan panel surya di bagian atas',
    savingsNote: 'Rp 0 biaya listrik taman & teras',
  },
];

export const QUICK_AI_PROMPTS: string[] = [
  'Cara cepat pangkas tagihan listrik rumah?',
  'Rekomendasi produk hemat listrik untuk pemula',
  'Berapa penghematan jika pasang panel surya?',
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace('Rp', 'Rp ')
    .replace(/\s+/g, ' ')
    .trim();
}

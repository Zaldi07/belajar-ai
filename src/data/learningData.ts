export type TrashCategory = "organik" | "anorganik";

export interface TrashItem {
  id: string;
  name: string;
  hint: string;
  image: string;
  category: TrashCategory;
  traits: string[];
  features: string[];
}

export interface ConveyorItem extends TrashItem {
  displayName: string;
  displayHint: string;
}

export interface Stage4QueueEntry {
  baseId: string;
  label: string;
  hint: string;
}

export interface MateriSlide {
  img: string;
  title: string;
  body: string;
  highlight: string;
}

export interface DiamondMateri {
  heading: string;
  coverNote: string;
  slides: MateriSlide[];
}

export type DiamondLevel = 1 | 5 | 7;

export interface LevelMeta {
  level: number;
  isDiamond: boolean;
  title: string;
}

export const LEVELS_META: LevelMeta[] = [
  { level: 1, isDiamond: true, title: "Tahap 1: Video Apa itu Machine Learning?" },
  { level: 2, isDiamond: false, title: "Tahap 2: Latih AI Memilah Sampah" },
  { level: 3, isDiamond: false, title: "Tahap 3: Hasil Pemilahan AI" },
  { level: 4, isDiamond: false, title: "Tahap 4: Data Latih & Bias AI" },
  { level: 5, isDiamond: true, title: "Tahap 5: Materi Data & Bias" },
  { level: 6, isDiamond: false, title: "Tahap 6: Bagaimana AI Mengenali Ciri?" },
  { level: 7, isDiamond: true, title: "Tahap 7: Materi Dampak AI di Dunia Nyata" },
  { level: 8, isDiamond: false, title: "Tahap 8: Uji Mandiri Model AI" },
];

export const DEFAULT_YOUTUBE_URLS: Record<DiamondLevel, string> = {
  1: "",
  5: "",
  7: "",
};

export const YT_STORAGE_KEY = "belajar_ai_sampah_yt_v2";

export const TRASH_CATALOG: TrashItem[] = [
  {
    id: "apel",
    name: "Sisa Apel",
    hint: "Sisa buah alami",
    image: "/assets/organik-apel.png",
    category: "organik",
    traits: ["Bahan Alami", "Sisa Makanan", "Mudah Terurai"],
    features: ["bahan_alami", "sisa_makanan", "mudah_terurai", "obj_apel"],
  },
  {
    id: "botol",
    name: "Botol Plastik",
    hint: "Plastik kemasan air",
    image: "/assets/anorganik-botol.png",
    category: "anorganik",
    traits: ["Plastik Polimer", "Buatan Pabrik", "Sulit Terurai"],
    features: ["buatan_pabrik", "plastik", "sulit_terurai", "obj_botol"],
  },
  {
    id: "pisang",
    name: "Kulit Pisang",
    hint: "Kulit buah matang",
    image: "/assets/organik-pisang.png",
    category: "organik",
    traits: ["Bahan Alami", "Bahan Kompos", "Mudah Terurai"],
    features: ["bahan_alami", "sisa_makanan", "mudah_terurai", "obj_pisang"],
  },
  {
    id: "kaleng",
    name: "Kaleng Minuman",
    hint: "Logam aluminium",
    image: "/assets/anorganik-kaleng.png",
    category: "anorganik",
    traits: ["Logam Aluminium", "Buatan Pabrik", "Dapat Didaur Ulang"],
    features: ["buatan_pabrik", "logam", "sulit_terurai", "obj_kaleng"],
  },
  {
    id: "daun",
    name: "Daun Kering",
    hint: "Guguran tanaman",
    image: "/assets/organik-daun.png",
    category: "organik",
    traits: ["Bagian Tumbuhan", "Bahan Kompos", "Mudah Terurai"],
    features: ["bahan_alami", "tumbuhan", "mudah_terurai", "obj_daun"],
  },
  {
    id: "kemasan",
    name: "Kemasan Plastik",
    hint: "Bungkus makanan ringan",
    image: "/assets/anorganik-kemasan.png",
    category: "anorganik",
    traits: ["Plastik Berlapis", "Buatan Pabrik", "Sulit Terurai"],
    features: ["buatan_pabrik", "plastik", "sulit_terurai", "obj_kemasan"],
  },
  {
    id: "telur",
    name: "Cangkang Telur",
    hint: "Sisa kulit telur dapur",
    image: "/assets/Cangkang%20Telur%20Retak%20Bergaya%203D.png",
    category: "organik",
    traits: ["Bahan Alami", "Bahan Kompos", "Mudah Terurai"],
    features: ["bahan_alami", "sisa_makanan", "mudah_terurai", "obj_telur"],
  },
  {
    id: "gelas",
    name: "Gelas Plastik",
    hint: "Gelas minuman & sedotan",
    image: "/assets/Gelas%20Plastik%20Transparan%20dengan%20Sedotan%20Hijau.png",
    category: "anorganik",
    traits: ["Plastik Polimer", "Buatan Pabrik", "Sulit Terurai"],
    features: ["buatan_pabrik", "plastik", "sulit_terurai", "obj_gelas"],
  },
  {
    id: "jagung",
    name: "Tongkol Jagung",
    hint: "Sisa jagung & daun",
    image: "/assets/Jagung%20Tongkol%20Tergigit%20dengan%20Daun%20Hijau.png",
    category: "organik",
    traits: ["Bahan Alami", "Sisa Makanan", "Mudah Terurai"],
    features: [
      "bahan_alami",
      "sisa_makanan",
      "tumbuhan",
      "mudah_terurai",
      "obj_jagung",
    ],
  },
  {
    id: "styrofoam",
    name: "Wadah Styrofoam",
    hint: "Kotak makanan gabus",
    image: "/assets/Wadah%20Makanan%20Styrofoam%20Terbuka.png",
    category: "anorganik",
    traits: ["Polistirena", "Buatan Pabrik", "Sulit Terurai"],
    features: ["buatan_pabrik", "plastik", "sulit_terurai", "obj_styrofoam"],
  },
];

export const QUEUE_STAGE_2: string[] = [
  "apel",
  "botol",
  "pisang",
  "kaleng",
  "telur",
  "gelas",
  "daun",
  "kemasan",
  "jagung",
  "styrofoam",
];

export const QUEUE_STAGE_4: Stage4QueueEntry[] = [
  { baseId: "telur", label: "Cangkang Telur Retak", hint: "Sisa dapur kaya kalsium" },
  { baseId: "gelas", label: "Gelas & Sedotan Plastik", hint: "Plastik sekali pakai" },
  { baseId: "jagung", label: "Tongkol Jagung", hint: "Sisa makanan & kelobot" },
  { baseId: "styrofoam", label: "Kotak Styrofoam", hint: "Wadah makanan polistirena" },
  { baseId: "daun", label: "Daun Taman Kering", hint: "Serasah dedaunan" },
  { baseId: "kemasan", label: "Bungkus Snack Plastik", hint: "Kemasan berlapis" },
  { baseId: "pisang", label: "Kulit Pisang", hint: "Sisa buah organik" },
  { baseId: "kaleng", label: "Kaleng Soda Penyok", hint: "Kaleng logam minuman" },
  { baseId: "apel", label: "Potongan Apel", hint: "Sisa buah membusuk" },
  { baseId: "botol", label: "Botol Air Remuk", hint: "Botol plastik sekali pakai" },
];

export const DIAMOND_MATERI: Record<DiamondLevel, DiamondMateri> = {
  1: {
    heading: "Bagian 1: Apa itu Machine Learning?",
    coverNote:
      "Tonton video pengantar Machine Learning, atau buka tab Baca Materi Singkat di kanan atas.",
    slides: [
      {
        img: "/assets/mascot-rubo.png",
        title: "Komputer yang Belajar dari Contoh",
        body: "Pada program komputer biasa, manusia harus menulis aturan satu per satu. Namun dengan Machine Learning (Pembelajaran Mesin), komputer bisa menemukan pola sendiri dari contoh data yang kita berikan!",
        highlight:
          "Inti Konsep: Manusia memberi contoh data → A.I. mempelajari pola → A.I. membuat prediksi.",
      },
      {
        img: "/assets/bin-organik.png",
        title: "Mengapa Sampah Harus Dipilah?",
        body: "Sampah Organik (seperti sisa buah dan daun kering) mudah membusuk dan bisa diolah menjadi pupuk kompos. Sebaliknya, sampah Anorganik (plastik dan kaleng) sulit terurai namun bisa didaur ulang.",
        highlight:
          "Jika keduanya tercampur di TPA, kompos tercemar plastik dan bahan daur ulang menjadi rusak.",
      },
      {
        img: "/assets/bin-anorganik.png",
        title: "Misi Kamu: Menjadi Pelatih Rubo A.I.",
        body: "Di tahap berikutnya, kamu akan melatih robot rubah bernama Rubo A.I. menggunakan metode Supervised Learning (pembelajaran terarah): kamu memberi label tong yang benar pada setiap contoh sampah.",
        highlight: "Klik tombol 'Lanjut' di kanan bawah untuk mulai melatih Rubo A.I.!",
      },
    ],
  },
  5: {
    heading: "Bagian 2: Mengapa Data Latih & Bias Itu Penting?",
    coverNote:
      "Pelajari bagaimana jumlah dan keberagaman data memengaruhi kecerdasan buatan.",
    slides: [
      {
        img: "/assets/mascot-rubo.png",
        title: "Apa Itu Bias pada A.I.?",
        body: "A.I. hanya tahu apa yang pernah ditunjukkan kepadanya. Jika kamu hanya melatih A.I. dengan contoh botol plastik tetapi tidak pernah menunjukkan kaleng, A.I. bisa salah menebak saat melihat kaleng!",
        highlight:
          "Bias Data terjadi ketika contoh latihan tidak seimbang atau kurang beragam.",
      },
      {
        img: "/assets/organik-pisang.png",
        title: "Garbage In, Garbage Out",
        body: "Dalam ilmu komputer ada istilah 'Garbage In, Garbage Out' (Masukan Sampah, Keluaran Sampah). Artinya, jika manusia memberi label latihan yang keliru, maka keputusan A.I. pasti ikut keliru.",
        highlight:
          "Kecerdasan A.I. sangat bergantung pada ketelitian manusia yang melatihnya.",
      },
      {
        img: "/assets/anorganik-kaleng.png",
        title: "Semakin Banyak Data Seimbang, Semakin Yakin",
        body: "Saat contoh Organik dan Anorganik diberikan secara seimbang dan konsisten, tingkat keyakinan (Confidence Score) A.I. akan meningkat tajam ketika menghadapi sampah baru.",
        highlight:
          "Selanjutnya kita akan mengintip bagaimana isi pikiran A.I. saat mengenali ciri sampah!",
      },
    ],
  },
  7: {
    heading: "Bagian 3: A.I. Pemilah Sampah di Dunia Nyata",
    coverNote:
      "Lihat bagaimana teknologi yang baru saja kamu pelajari dipakai di fasilitas daur ulang modern.",
    slides: [
      {
        img: "/assets/mascot-rubo.png",
        title: "Robot Pemilah di Fasilitas Daur Ulang",
        body: "Di pabrik daur ulang modern, kamera berkecepatan tinggi dan model Computer Vision (penglihatan komputer) memindai ban berjalan dan menggerakkan lengan robot untuk memisahkan plastik, logam, dan sisa organik.",
        highlight:
          "Robot tersebut dilatih dengan ribuan foto sampah asli—persis seperti cara kamu melatih Rubo!",
      },
      {
        img: "/assets/anorganik-botol.png",
        title: "Cepat, tetapi Tetap Butuh Manusia",
        body: "Mesin A.I. mampu memilah ratusan objek per menit tanpa lelah. Namun kemasan bentuk baru terus bermunculan, sehingga manusia tetap dibutuhkan untuk memperbarui data latih dan mengawasi kesalahan A.I.",
        highlight:
          "Teknologi A.I. hadir untuk membantu manusia, bukan menggantikan kepedulian kita.",
      },
      {
        img: "/assets/bin-organik.png",
        title: "Dimulai dari Tempat Sampah Kita",
        body: "Secanggih apa pun robot pemilah sampah, cara paling ampuh menjaga bumi tetaplah memilah sampah organik dan anorganik langsung dari rumah dan sekolah kita sendiri.",
        highlight:
          "Klik 'Lanjut' untuk mencoba tahap uji mandiri terakhir bersama Rubo A.I.!",
      },
    ],
  },
};

export const MASCOT_DIALOGUES = {
  level2Intro: [
    "Halo! Aku Rubo. Sampah yang tercampur sembarangan membuat daur ulang gagal dan mencemari tanah serta air kita.",
    "Di kegiatan ini, kamu akan melatihku—kecerdasan buatan (A.I.)—untuk membedakan sampah Organik dan Anorganik.",
    "Otakku masih kosong sekarang! Lihat benda di dalam bingkai pemindai, lalu klik atau seret ke tong Anorganik atau Organik ya.",
  ],
  level3Intro: [
    "Terima kasih! Dari contoh-contoh yang kamu berikan tadi, aku mulai menemukan pola sendiri.",
    "Sekarang perhatikan bagaimana aku memindai tumpukan sampah ini dan memilahnya secara otomatis tanpa bantuanmu!",
  ],
  level3AfterGood: [
    "Wah, lihat hasil pilahanku! Karena contoh datamu tadi konsisten, aku berhasil mengelompokkan sampah dengan rapi.",
    "Tapi di dunia nyata kondisi sampah sangat beragam. Yuk lanjut ke Tahap 4 supaya pengetahuanku tidak bias!",
  ],
  level3AfterMistake: [
    "Hmm, ternyata masih ada sampah yang salah kupilah (ditandai warna merah). Aku hanya menebak berdasarkan data yang kamu berikan!",
    "Kesalahan ini wajar jika contoh latihan masih sedikit atau ada label yang tertukar. Yuk perbaiki latihanku di Tahap 4!",
  ],
  level4Intro: [
    "Dalam Machine Learning, contoh data yang kurang beragam disebut 'Bias Data'. Kalau dataku berat sebelah, tebakanku mudah meleset!",
    "Bantu aku berlatih dengan lebih banyak variasi sampah organik dan anorganik supaya keputusanku makin akurat.",
  ],
  level6Intro: [
    "Pernahkah kamu penasaran: bagaimana sebenarnya caraku memilih tong sampah?",
    "Aku tidak memahami benda seperti manusia. Aku membaca ciri-ciri (Fitur)—seperti bahan alami, plastik, atau logam—lalu menghitung persentase keyakinan (Confidence).",
    "Klik salah satu kartu sampah di layar ini untuk mengintip cara kerja pikiranku!",
  ],
  level8Intro: [
    "Selamat! Kita sudah tiba di tahap uji mandiri terakhir.",
    "Sekarang setiap kali sampah masuk ke pemindai, aku akan menampilkan tebakanku beserta skor keyakinanku di atas kepalaku. Silakan coba uji beberapa sampah lagi, lalu klik 'Selesai!'.",
  ],
};

export const DID_YOU_KNOW_CARDS = {
  trainingData:
    "Setiap pilihan yang kamu klik barusan menjadi 'Data Latih' (Training Data). Tanpa contoh data berlabel dari manusia, komputer tidak tahu bedanya sisa buah dengan botol plastik!",
  environmentFact:
    "Sampah organik seperti sisa buah dan daun kering bisa terurai alami menjadi pupuk kompos dalam hitungan minggu. Sebaliknya, botol plastik butuh ratusan tahun untuk hancur!",
  garbageInOut:
    "Prinsip penting Machine Learning adalah 'Garbage In, Garbage Out': jika manusia memasukkan label data yang salah saat latihan, maka prediksi A.I. juga akan ikut salah!",
};

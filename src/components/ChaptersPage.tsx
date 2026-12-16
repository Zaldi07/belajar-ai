import { LEVELS_META } from "../data/learningData";
import { sfx } from "../utils/soundFx";
import {
  IconArrowLeft,
  IconCheck,
  IconLock,
  IconVolumeOff,
  IconVolumeOn,
} from "./Icons";

interface ChaptersPageProps {
  currentLevel: number;
  doneLevels: Set<number>;
  soundOn: boolean;
  onToggleSound: () => void;
  onGoHome: () => void;
  onStartChapter1: () => void;
}

const LOCKED_CHAPTERS = [
  {
    number: "02",
    topic: "Multi-Class Classification",
    title: "Multi-Class Classification: Klasifikasi Lebih dari Dua Kelas",
    desc: "Latih model A.I. untuk membedakan tiga atau lebih kategori objek sekaligus serta pelajari cara membaca confusion matrix sederhana.",
    accent: "is-cyan",
  },
  {
    number: "03",
    topic: "Regression",
    title: "Regression: Prediksi Nilai dari Pola Data",
    desc: "Pahami perbedaan klasifikasi dan regresi dengan memprediksi angka berkelanjutan dari tren data historis secara interaktif.",
    accent: "is-violet",
  },
  {
    number: "04",
    topic: "Computer Vision",
    title: "Computer Vision: Bagaimana A.I. Melihat Gambar",
    desc: "Eksplorasi bagaimana model mengenali bentuk, warna, dan tekstur dari susunan piksel gambar nyata.",
    accent: "is-indigo",
  },
];

export function ChaptersPage({
  currentLevel,
  doneLevels,
  soundOn,
  onToggleSound,
  onGoHome,
  onStartChapter1,
}: ChaptersPageProps) {
  const completedCount = doneLevels.size;
  const totalStages = LEVELS_META.length;
  const chapter1Done = doneLevels.has(8) || completedCount >= totalStages;
  const hasProgress = completedCount > 0 || currentLevel > 1;

  return (
    <div className="landing-page chapters-page">
      {/* Top Navbar */}
      <header className="landing-nav">
        <div className="landing-container landing-nav-inner">
          <a
            href="#beranda"
            className="brand-mark landing-brand"
            onClick={(e) => {
              e.preventDefault();
              sfx.click();
              onGoHome();
            }}
          >
            <span className="brand-box">BELAJAR</span>
            <span className="brand-ai">AI</span>
          </a>

          <nav className="landing-nav-links" aria-label="Navigasi Chapter">
            <button
              type="button"
              className="landing-sound-btn"
              aria-pressed={soundOn}
              title={soundOn ? "Matikan Musik & Suara" : "Hidupkan Musik & Suara"}
              aria-label={soundOn ? "Matikan Musik & Suara" : "Hidupkan Musik & Suara"}
              onClick={onToggleSound}
            >
              {soundOn ? <IconVolumeOn size={16} /> : <IconVolumeOff size={16} />}
            </button>
            <button
              type="button"
              className="btn-game btn-primary landing-nav-cta"
              onClick={() => {
                sfx.chime();
                onStartChapter1();
              }}
            >
              {chapter1Done
                ? "Buka Chapter 1"
                : hasProgress
                ? `Lanjut Tahap ${currentLevel}`
                : "Mulai Chapter 1"}
            </button>
          </nav>
        </div>
      </header>

      <main className="chapters-main">
        <div className="landing-container">
          <div className="chapters-page-head">
            <button
              type="button"
              className="chapters-back-link"
              onClick={() => {
                sfx.click();
                onGoHome();
              }}
            >
              <IconArrowLeft size={16} strokeWidth={2.4} />
              <span>Kembali ke Beranda</span>
            </button>
            <h1 className="chapters-page-title">Daftar Chapter</h1>
            <p className="chapters-page-sub">
              Selesaikan chapter secara berurutan untuk memahami Machine
              Learning lewat praktik langsung di browser. Gratis tanpa daftar
              akun.
            </p>
          </div>

          <div className="chapters-card-stack">
            {/* CHAPTER 01 — ACTIVE CHAPTER CARD */}
            <section
              className={`chapter-featured-card ${
                chapter1Done ? "is-completed" : ""
              }`}
              aria-labelledby="chapter1Title"
            >
              <div className="chapter-featured-top">
                <div className="chapter-featured-copy">
                  <div className="chapter-badges-row">
                    <span className="chapter-num-badge mono">CHAPTER 01</span>
                    {chapter1Done ? (
                      <span className="chapter-status-badge is-done">
                        <IconCheck size={13} strokeWidth={2.8} />
                        <span>Selesai</span>
                      </span>
                    ) : (
                      <span className="chapter-status-badge is-live">
                        Tersedia Gratis
                      </span>
                    )}
                    <span className="chapter-meta-chip mono">
                      {completedCount}/{totalStages} Tahap Selesai
                    </span>
                  </div>

                  <h2 id="chapter1Title" className="chapter-featured-title">
                    Supervised Learning: Klasifikasi 2 Kelas (Pemilahan Sampah)
                  </h2>
                  <p className="chapter-featured-desc">
                    Latih model A.I. bernama <strong>Rubo</strong> membedakan
                    dua kelas (<strong>Organik</strong> dan{" "}
                    <strong>Anorganik</strong>) menggunakan 10 sampel nyata.
                    Kamu akan memberi label data, menguji prediksi otomatis,
                    menemukan bias data, dan mengintip bobot fitur di balik
                    setiap keputusan model.
                  </p>

                  <div className="chapter-featured-actions">
                    <button
                      type="button"
                      className="btn-game btn-primary hero-cta-btn"
                      onClick={() => {
                        sfx.chime();
                        onStartChapter1();
                      }}
                    >
                      {chapter1Done
                        ? "Buka Lagi Chapter 1"
                        : hasProgress
                        ? `Lanjutkan Chapter 1 (Tahap ${currentLevel})`
                        : "Mulai Chapter 1"}
                    </button>
                  </div>
                </div>

                <div className="chapter-featured-mascot" aria-hidden="true">
                  <img
                    src="/assets/mascot-rubo.png"
                    alt=""
                    draggable={false}
                  />
                </div>
              </div>
            </section>

            {/* LOCKED UPCOMING CHAPTER CARDS (SAME CARD ANATOMY) */}
            {LOCKED_CHAPTERS.map((ch) => (
              <section
                key={ch.number}
                className={`chapter-featured-card is-locked ${ch.accent}`}
                aria-labelledby={`chapter${ch.number}Title`}
                aria-disabled="true"
              >
                <div className="chapter-featured-top">
                  <div className="chapter-featured-copy">
                    <div className="chapter-badges-row">
                      <span className="chapter-num-badge is-locked mono">
                        CHAPTER {ch.number}
                      </span>
                      <span className="chapter-status-badge is-locked">
                        <IconLock size={12} strokeWidth={2.5} />
                        <span>Terkunci</span>
                      </span>
                      <span className="chapter-meta-chip mono">
                        Coming Soon
                      </span>
                    </div>

                    <h2
                      id={`chapter${ch.number}Title`}
                      className="chapter-featured-title"
                    >
                      {ch.title}
                    </h2>
                    <p className="chapter-featured-desc">{ch.desc}</p>

                    <div className="chapter-featured-actions">
                      <button
                        type="button"
                        className="btn-game chapter-locked-btn"
                        disabled
                      >
                        <IconLock size={15} strokeWidth={2.3} />
                        <span>
                          {chapter1Done
                            ? "Segera Hadir (Terkunci)"
                            : "Terkunci · Selesaikan Chapter 1"}
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="chapter-locked-emblem" aria-hidden="true">
                    <span className="chapter-lock-disc">
                      <IconLock size={38} strokeWidth={2.2} />
                    </span>
                    <span className="chapter-lock-caption mono">
                      {ch.topic}
                    </span>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>

      <footer className="landing-footer">
        <div className="landing-container landing-footer-inner">
          <span className="landing-footer-brand">
            <strong>BELAJAR AI</strong> · Belajar Machine Learning Interaktif
          </span>
          <span className="landing-footer-note">
            Gratis untuk Pelajar &amp; Pemula · Supervised Learning Lab
          </span>
        </div>
      </footer>
    </div>
  );
}

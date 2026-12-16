import { sfx } from "../utils/soundFx";
import {
  IconBookOpen,
  IconCheck,
  IconCpu,
  IconLock,
  IconStar,
  IconVolumeOff,
  IconVolumeOn,
} from "./Icons";

interface LandingPageProps {
  currentLevel: number;
  doneLevels: Set<number>;
  soundOn: boolean;
  onToggleSound: () => void;
  onOpenChapters: () => void;
  onStartLearning: () => void;
}

const ML_CONCEPTS = [
  {
    step: "01",
    term: "Training Data",
    title: "Data Latih Berlabel",
    body: "Komputer belajar bukan dari aturan kaku, melainkan dari kumpulan contoh data yang sudah kamu beri label kelasnya.",
    theme: "card-t1",
  },
  {
    step: "02",
    term: "Features",
    title: "Ekstraksi Ciri Objek",
    body: "Model memecah tiap objek menjadi ciri-ciri terukur (bahan alami, plastik, logam) untuk menemukan pola pembeda.",
    theme: "card-t2",
  },
  {
    step: "03",
    term: "Data Bias",
    title: "Bias & Kualitas Data",
    body: "Contoh yang sedikit, timpang, atau salah label langsung membuat hasil prediksi meleset (Garbage In, Garbage Out).",
    theme: "card-t3",
  },
  {
    step: "04",
    term: "Confidence",
    title: "Skor Keyakinan Model",
    body: "Setiap prediksi disertai persentase keyakinan berdasarkan seberapa kuat bukti fitur yang pernah dipelajari model.",
    theme: "card-t4",
  },
];

const CHAPTER_ROADMAP = [
  {
    step: "01",
    status: "available" as const,
    topic: "Supervised Learning",
    title: "Klasifikasi 2 Kelas",
    body: "Latih model A.I. membedakan Organik & Anorganik lewat 10 sampel nyata, uji bias data, dan intip bobot fiturnya.",
    theme: "card-t1",
  },
  {
    step: "02",
    status: "soon" as const,
    topic: "Multi-Class",
    title: "Klasifikasi Multi-Kelas",
    body: "Latih model membedakan tiga atau lebih kategori objek sekaligus dan pahami confusion matrix sederhana.",
    theme: "card-t6",
  },
  {
    step: "03",
    status: "soon" as const,
    topic: "Regression",
    title: "Prediksi Nilai Data",
    body: "Pahami perbedaan klasifikasi dan regresi dengan memprediksi angka berkelanjutan dari pola historis.",
    theme: "card-t7",
  },
  {
    step: "04",
    status: "soon" as const,
    topic: "Computer Vision",
    title: "A.I. Membaca Gambar",
    body: "Pelajari bagaimana model mengenali bentuk, tepi, dan warna dari susunan piksel gambar nyata.",
    theme: "card-t8",
  },
];

export function LandingPage({
  currentLevel,
  doneLevels,
  soundOn,
  onToggleSound,
  onOpenChapters,
  onStartLearning,
}: LandingPageProps) {
  const hasProgress = doneLevels.size > 0 || currentLevel > 1;
  const primaryCtaLabel = hasProgress
    ? `Lanjutkan Tahap ${currentLevel}`
    : "Mulai Belajar Gratis";

  return (
    <div className="landing-page">
      {/* Top Navbar */}
      <header className="landing-nav">
        <div className="landing-container landing-nav-inner">
          <a
            href="#beranda"
            className="brand-mark landing-brand"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <span className="brand-box">BELAJAR</span>
            <span className="brand-ai">AI</span>
          </a>

          <nav className="landing-nav-links" aria-label="Navigasi Utama">
            <a href="#konsep-ml" className="landing-nav-link">
              Konsep ML
            </a>
            <button
              type="button"
              className="landing-nav-link landing-nav-btn-link"
              onClick={() => {
                sfx.click();
                onOpenChapters();
              }}
            >
              Chapter
            </button>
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
                sfx.click();
                if (hasProgress) {
                  onStartLearning();
                } else {
                  onOpenChapters();
                }
              }}
            >
              {hasProgress ? `Tahap ${currentLevel}` : "Mulai Belajar"}
            </button>
          </nav>
        </div>
      </header>

      <main id="beranda">
        {/* BAND 1: CLEAN SPLIT HERO WITH RUBO MASCOT */}
        <section className="landing-hero">
          <div className="landing-container landing-hero-grid">
            <div className="hero-copy-col">
              <h1 className="hero-title">
                Pahami cara kerja Machine Learning — lewat praktik langsung.
              </h1>
              <p className="hero-lead">
                Belajar konsep <strong>Supervised Learning</strong> tanpa
                menulis satu baris kode pun. Latih model A.I. sendiri lewat
                simulasi interaktif, uji akurasinya, dan lihat bagaimana
                komputer mengambil keputusan dari data.
              </p>

              <div className="hero-actions">
                <button
                  type="button"
                  className="btn-game btn-primary hero-cta-btn"
                  onClick={() => {
                    sfx.chime();
                    if (hasProgress) {
                      onStartLearning();
                    } else {
                      onOpenChapters();
                    }
                  }}
                >
                  {primaryCtaLabel}
                </button>
                <button
                  type="button"
                  className="btn-game btn-secondary hero-cta-btn"
                  onClick={() => {
                    sfx.click();
                    onOpenChapters();
                  }}
                >
                  Lihat Daftar Chapter
                </button>
              </div>

              <ul className="hero-badge-list" aria-label="Ringkasan kelas">
                <li className="hero-badge is-free">
                  <IconCheck size={15} strokeWidth={2.5} />
                  <span>Gratis sepenuhnya</span>
                </li>
                <li className="hero-badge is-interactive">
                  <IconCpu size={15} />
                  <span>Supervised Learning interaktif</span>
                </li>
                <li className="hero-badge is-chapter">
                  <IconBookOpen size={15} />
                  <span>Belajar bertahap per chapter</span>
                </li>
              </ul>
            </div>

            {/* Mascot-only Hero Visual */}
            <div className="hero-mascot-stage">
              <div className="hero-mascot-bubble">
                Halo! Aku <strong>Rubo A.I.</strong> — yuk pelajari cara otak
                A.I. belajar dari data!
              </div>
              <div className="hero-mascot-figure">
                <img
                  src="/assets/mascot-rubo.png"
                  alt="Rubo A.I., maskot pembelajaran Machine Learning"
                  className="hero-mascot-img"
                  draggable={false}
                />
                <span className="hero-mascot-shadow" aria-hidden="true" />
              </div>
              <span className="ai-nameplate mono">Rubo A.I.</span>
            </div>
          </div>
        </section>

        {/* BAND 2: 4 CORE MACHINE LEARNING CONCEPTS IN ROADMAP STYLE */}
        <section id="konsep-ml" className="landing-section landing-dataset">
          <div className="landing-container">
            <div className="roadmap-header">
              <h2 className="section-title">
                Konsep Machine Learning yang langsung kamu praktikkan
              </h2>
              <p className="section-sub">
                Alih-alih rumus rumit, kamu memahami empat fondasi{" "}
                <strong>Supervised Learning</strong> langsung lewat simulasi
                pelatihan model di browser.
              </p>
            </div>

            <ol className="roadmap-grid concepts-roadmap-grid">
              {ML_CONCEPTS.map((c, idx) => (
                <li key={c.term} className="roadmap-cell">
                  <article className={`roadmap-card ${c.theme} is-static`}>
                    <span className="roadmap-ribbon" aria-hidden="true">
                      <span className="roadmap-ribbon-sub">Pilar</span>
                      <span className="roadmap-ribbon-num mono">{c.step}</span>
                    </span>

                    <span className="roadmap-top-row">
                      <span className="roadmap-phase mono">{c.term}</span>
                    </span>

                    <h3 className="roadmap-card-title">{c.title}</h3>
                    <p className="roadmap-card-desc">{c.body}</p>

                    <span className="roadmap-bottom-bar" aria-hidden="true" />
                  </article>

                  {idx < ML_CONCEPTS.length - 1 && (
                    <svg
                      className="roadmap-connector-svg"
                      viewBox="0 0 42 48"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle cx="5" cy="14" r="3.5" fill="var(--ai-cyan)" />
                      <path
                        d="M8 14C20 14 22 34 34 34"
                        stroke="var(--border-card)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray="1 6"
                      />
                      <circle cx="37" cy="34" r="3.5" fill="var(--ai-cyan)" />
                    </svg>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* BAND 3: DAFTAR CHAPTER (LANDSCAPE DUOLINGO-STYLE PATH) */}
        <section id="daftar-chapter" className="landing-section landing-chapters-band">
          <div className="landing-container">
            <div className="duo-land-head">
              <div>
                <h2 className="section-title">Jalur Belajar per Chapter</h2>
                <p className="section-sub">
                  Ikuti jalur belajar secara berurutan. Mulai praktik langsung
                  dari Chapter 01, sementara chapter lanjutan sedang disiapkan.
                </p>
              </div>
              <button
                type="button"
                className="btn-game btn-secondary duo-head-btn"
                onClick={() => {
                  sfx.click();
                  onOpenChapters();
                }}
              >
                Lihat Daftar Chapter
              </button>
            </div>

            <div className="duo-land-board">
              {/* Sweeping natural S-curve road trail connecting the 4 stepping stones (desktop) */}
              <svg
                className="duo-land-trail"
                viewBox="0 0 1000 164"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M 125 46 C 225 46, 275 116, 375 116 C 475 116, 525 46, 625 46 C 725 46, 775 110, 875 110"
                  stroke="#EEF0FF"
                  strokeWidth="22"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M 125 46 C 225 46, 275 116, 375 116 C 475 116, 525 46, 625 46 C 725 46, 775 110, 875 110"
                  stroke="#CBD5E1"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="8 10"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M 125 46 C 175 46, 212.5 63.5, 250 81"
                  stroke="#4328D9"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="8 10"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              <ol className="duo-land-grid">
                {CHAPTER_ROADMAP.map((ch, idx) => {
                  const isAvailable = ch.status === "available";
                  const isCompleted = isAvailable && doneLevels.size === 8;

                  return (
                    <li
                      key={ch.step}
                      className={`duo-land-col is-pos-${idx + 1} ${
                        isAvailable ? "is-live" : "is-locked"
                      }`}
                    >
                      <div className="duo-land-stone-lane">
                        <div className="duo-stone-wrap">
                          {isAvailable && (
                            <span className="duo-start-callout mono">
                              {isCompleted
                                ? "SELESAI"
                                : hasProgress
                                ? "LANJUT"
                                : "MULAI"}
                            </span>
                          )}

                          {isAvailable ? (
                            <div
                              className={`duo-node-btn is-live is-static ${
                                isCompleted ? "is-completed" : ""
                              }`}
                              aria-label={`Chapter ${ch.step}: ${ch.title}`}
                            >
                              <span
                                className="duo-node-ring"
                                aria-hidden="true"
                              />
                              {isCompleted ? (
                                <IconCheck size={30} strokeWidth={2.8} />
                              ) : (
                                <IconStar
                                  size={28}
                                  fill="currentColor"
                                  strokeWidth={2}
                                />
                              )}
                            </div>
                          ) : (
                            <div
                              className="duo-node-btn is-locked"
                              aria-disabled="true"
                            >
                              <IconLock size={24} strokeWidth={2.3} />
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="duo-land-copy">
                        <div className="duo-land-meta">
                          <span className="duo-step-label mono">
                            CHAPTER {ch.step}
                          </span>
                          {isAvailable ? (
                            <span className="duo-pill is-live">
                              {hasProgress
                                ? `${doneLevels.size}/8 Tahap`
                                : "Tersedia"}
                            </span>
                          ) : (
                            <span className="duo-pill is-soon">
                              Coming Soon
                            </span>
                          )}
                        </div>
                        <h3 className="duo-land-title">{ch.title}</h3>
                        <p className="duo-land-desc">{ch.body}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>

        {/* BAND 3: COMMITTED ROYAL INDIGO CLOSING BAND */}
        <section className="landing-closing">
          <div className="landing-container landing-closing-inner">
            <div className="closing-copy">
              <h2 className="closing-title">
                Siap belajar Machine Learning lewat praktik langsung?
              </h2>
              <p className="closing-sub">
                Gratis sepenuhnya, tanpa instalasi dan tanpa daftar akun—mulai
                dari Chapter 1 untuk melatih model klasifikasi pertamamu.
              </p>
              <button
                type="button"
                className="btn-game closing-cta-btn"
                onClick={() => {
                  sfx.chime();
                  onOpenChapters();
                }}
              >
                {hasProgress
                  ? "Buka Daftar Chapter"
                  : "Lihat Chapter & Mulai Belajar"}
              </button>
            </div>

            <div className="closing-cast" aria-hidden="true">
              <img
                src="/assets/mascot-rubo.png"
                alt=""
                className="closing-mascot-solo"
                draggable={false}
              />
            </div>
          </div>
        </section>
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

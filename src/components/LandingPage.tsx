import { sfx } from "../utils/soundFx";

interface LandingPageProps {
  currentLevel: number;
  doneLevels: Set<number>;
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
                  className="hero-secondary-link hero-secondary-btn"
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
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  <span>Gratis sepenuhnya</span>
                </li>
                <li className="hero-badge is-interactive">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                  </svg>
                  <span>Supervised Learning interaktif</span>
                </li>
                <li className="hero-badge is-chapter">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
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
                {hasProgress
                  ? `Progres Chapter 1 (${doneLevels.size}/8)`
                  : "Lihat Detail Chapter 1"}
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
                  stroke="#E2E8F0"
                  strokeWidth="22"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M 125 46 C 225 46, 275 116, 375 116 C 475 116, 525 46, 625 46 C 725 46, 775 110, 875 110"
                  stroke="#94A3B8"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="8 10"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M 125 46 C 175 46, 212.5 63.5, 250 81"
                  stroke="#65C41C"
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
                              {hasProgress ? "LANJUT" : "MULAI"}
                            </span>
                          )}

                          {isAvailable ? (
                            <button
                              type="button"
                              className={`duo-node-btn is-live ${
                                isCompleted ? "is-completed" : ""
                              }`}
                              aria-label={`Mulai Chapter ${ch.step}: ${ch.title}`}
                              onClick={() => {
                                sfx.chime();
                                onOpenChapters();
                              }}
                            >
                              <span
                                className="duo-node-ring"
                                aria-hidden="true"
                              />
                              {isCompleted ? (
                                <svg
                                  width="30"
                                  height="30"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M20 6L9 17l-5-5" />
                                </svg>
                              ) : (
                                <svg
                                  width="30"
                                  height="30"
                                  viewBox="0 0 24 24"
                                  fill="currentColor"
                                  aria-hidden="true"
                                >
                                  <path d="M12 2.5l2.78 5.64 6.22.9-4.5 4.39 1.06 6.2L12 16.7l-5.56 2.93 1.06-6.2-4.5-4.39 6.22-.9L12 2.5z" />
                                </svg>
                              )}
                            </button>
                          ) : (
                            <div
                              className="duo-node-btn is-locked"
                              aria-disabled="true"
                            >
                              <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <rect
                                  x="5"
                                  y="11"
                                  width="14"
                                  height="10"
                                  rx="2.5"
                                />
                                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                              </svg>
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
                        {isAvailable && (
                          <button
                            type="button"
                            className="duo-card-action"
                            onClick={() => {
                              sfx.click();
                              onOpenChapters();
                            }}
                          >
                            Buka Studi Kasus →
                          </button>
                        )}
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

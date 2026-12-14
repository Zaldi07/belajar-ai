import { useState } from "react";
import {
  LEVELS_META,
  TRASH_CATALOG,
  type TrashCategory,
} from "../data/learningData";
import { sfx } from "../utils/soundFx";

interface ChaptersPageProps {
  currentLevel: number;
  doneLevels: Set<number>;
  onGoHome: () => void;
  onStartChapter1: () => void;
}

const UPCOMING_CHAPTERS = [
  {
    number: "02",
    topic: "Multi-Class Classification",
    title: "Klasifikasi Lebih dari Dua Kelas",
    desc: "Latih model untuk membedakan tiga atau lebih kategori objek sekaligus dan pelajari cara membaca confusion matrix sederhana.",
    accent: "is-cyan",
  },
  {
    number: "03",
    topic: "Regression",
    title: "Prediksi Nilai dari Pola Data",
    desc: "Pahami bedanya klasifikasi dan regresi dengan memprediksi angka berkelanjutan dari tren data historis.",
    accent: "is-violet",
  },
  {
    number: "04",
    topic: "Computer Vision",
    title: "Bagaimana A.I. Melihat Gambar",
    desc: "Eksplorasi bagaimana model mengenali bentuk, warna, dan tekstur dari piksel gambar di dunia nyata.",
    accent: "is-indigo",
  },
];

export function ChaptersPage({
  currentLevel,
  doneLevels,
  onGoHome,
  onStartChapter1,
}: ChaptersPageProps) {
  const [datasetFilter, setDatasetFilter] = useState<"all" | TrashCategory>(
    "all"
  );

  const completedCount = doneLevels.size;
  const totalStages = LEVELS_META.length;
  const hasProgress = completedCount > 0 || currentLevel > 1;

  const filteredCatalog =
    datasetFilter === "all"
      ? TRASH_CATALOG
      : TRASH_CATALOG.filter((item) => item.category === datasetFilter);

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
              className="chapters-back-link"
              onClick={() => {
                sfx.click();
                onGoHome();
              }}
            >
              ← Kembali ke Beranda
            </button>
            <button
              type="button"
              className="btn-game btn-primary landing-nav-cta"
              onClick={() => {
                sfx.chime();
                onStartChapter1();
              }}
            >
              {hasProgress ? `Lanjut Tahap ${currentLevel}` : "Mulai Chapter 1"}
            </button>
          </nav>
        </div>
      </header>

      <main className="chapters-main">
        <div className="landing-container">
          <div className="chapters-page-head">
            <h1 className="chapters-page-title">Daftar Chapter &amp; Studi Kasus</h1>
            <p className="chapters-page-sub">
              Pilih studi kasus untuk mempraktikkan konsep Machine Learning
              secara langsung di browser. Semua chapter gratis tanpa daftar akun.
            </p>
          </div>

          {/* CHAPTER 01 — ACTIVE FEATURED CHAPTER */}
          <section
            className="chapter-featured-card"
            aria-labelledby="chapter1Title"
          >
            <div className="chapter-featured-top">
              <div className="chapter-featured-copy">
                <div className="chapter-badges-row">
                  <span className="chapter-num-badge mono">CHAPTER 01</span>
                  <span className="chapter-status-badge is-live">
                    Tersedia Gratis
                  </span>
                  <span className="chapter-meta-chip mono">
                    {completedCount}/{totalStages} Tahap Selesai
                  </span>
                </div>

                <h2 id="chapter1Title" className="chapter-featured-title">
                  Supervised Learning: Klasifikasi 2 Kelas (Pemilahan Sampah)
                </h2>
                <p className="chapter-featured-desc">
                  Latih model A.I. bernama <strong>Rubo</strong> membedakan dua
                  kelas (<strong>Organik</strong> dan <strong>Anorganik</strong>)
                  menggunakan 10 sampel nyata. Kamu akan memberi label data,
                  menguji prediksi otomatis, menemukan bias data, dan mengintip
                  bobot fitur di balik setiap keputusan model.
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
                    {hasProgress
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

            {/* Dataset Preview inside Chapter 1 */}
            <div className="chapter-dataset-panel">
              <div className="section-head-row">
                <div>
                  <h3 className="dataset-sub-title">
                    Studi Kasus Latihan: Dataset Klasifikasi (10 Sampel)
                  </h3>
                  <p className="dataset-sub-desc">
                    Setiap sampel membawa atribut ciri (<em>features</em>) yang
                    dipakai model untuk belajar membedakan dua kelas.
                  </p>
                </div>

                <div
                  className="dataset-filter-bar"
                  role="tablist"
                  aria-label="Filter kelas dataset Chapter 1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={datasetFilter === "all"}
                    className={`dataset-tab ${
                      datasetFilter === "all" ? "is-active" : ""
                    }`}
                    onClick={() => {
                      sfx.click();
                      setDatasetFilter("all");
                    }}
                  >
                    Semua <span className="mono">({TRASH_CATALOG.length})</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={datasetFilter === "organik"}
                    className={`dataset-tab is-org ${
                      datasetFilter === "organik" ? "is-active" : ""
                    }`}
                    onClick={() => {
                      sfx.click();
                      setDatasetFilter("organik");
                    }}
                  >
                    Kelas Organik <span className="mono">(5)</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={datasetFilter === "anorganik"}
                    className={`dataset-tab is-ano ${
                      datasetFilter === "anorganik" ? "is-active" : ""
                    }`}
                    onClick={() => {
                      sfx.click();
                      setDatasetFilter("anorganik");
                    }}
                  >
                    Kelas Anorganik <span className="mono">(5)</span>
                  </button>
                </div>
              </div>

              <div className="specimen-grid">
                {filteredCatalog.map((item) => {
                  const isOrg = item.category === "organik";
                  return (
                    <article
                      key={item.id}
                      className={`specimen-card ${isOrg ? "is-org" : "is-ano"}`}
                    >
                      <div className="specimen-img-box">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          draggable={false}
                        />
                      </div>
                      <div className="specimen-meta">
                        <div className="specimen-title-line">
                          <span className="specimen-name">{item.name}</span>
                          <span
                            className={`specimen-dot ${
                              isOrg ? "is-org" : "is-ano"
                            }`}
                            title={isOrg ? "Organik" : "Anorganik"}
                          />
                        </div>
                        <span className="specimen-trait">{item.traits[0]}</span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* UPCOMING CHAPTERS (COMING SOON) */}
          <section className="chapters-upcoming-section" aria-labelledby="upcomingHeading">
            <h2 id="upcomingHeading" className="chapters-upcoming-heading">
              Chapter Berikutnya
            </h2>

            <div className="chapters-upcoming-grid">
              {UPCOMING_CHAPTERS.map((ch) => (
                <article
                  key={ch.number}
                  className={`chapter-soon-card ${ch.accent}`}
                  aria-disabled="true"
                >
                  <div className="chapter-soon-top">
                    <span className="chapter-soon-num mono">
                      CHAPTER {ch.number}
                    </span>
                    <span className="chapter-soon-badge">Coming Soon</span>
                  </div>
                  <span className="chapter-soon-topic mono">{ch.topic}</span>
                  <h3 className="chapter-soon-title">{ch.title}</h3>
                  <p className="chapter-soon-desc">{ch.desc}</p>
                </article>
              ))}
            </div>
          </section>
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

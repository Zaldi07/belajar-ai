import { useEffect, useState } from "react";
import { DIAMOND_MATERI, type DiamondLevel } from "../data/learningData";
import { sfx } from "../utils/soundFx";
import { parseYoutubeId, type YoutubeMap } from "../utils/youtube";

interface DiamondLevelViewProps {
  level: DiamondLevel;
  isDone: boolean;
  youtubeMap: YoutubeMap;
  onNext: () => void;
}

export function DiamondLevelView({
  level,
  isDone,
  youtubeMap,
  onNext,
}: DiamondLevelViewProps) {
  const materi = DIAMOND_MATERI[level] || DIAMOND_MATERI[1];
  const ytId = parseYoutubeId(youtubeMap[level]);

  const [tabMode, setTabMode] = useState<"player" | "slides">(
    !ytId && (level === 5 || level === 7) ? "slides" : "player"
  );
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const nextYtId = parseYoutubeId(youtubeMap[level]);
    setTabMode(!nextYtId && (level === 5 || level === 7) ? "slides" : "player");
    setSlideIndex(0);
  }, [level, youtubeMap]);

  const currentSlide = materi.slides[slideIndex] || materi.slides[0];
  const nextDisabled =
    !isDone &&
    !ytId &&
    (tabMode !== "slides" || slideIndex < materi.slides.length - 1);

  return (
    <section className="screen-view is-active" id="screenVideo">
      <div className="video-container">
        <div className="video-title-bar">
          <h1 className="video-heading">{materi.heading}</h1>
          <div className="video-mode-tabs">
            <button
              className={`tab-btn ${tabMode === "player" ? "is-selected" : ""}`}
              type="button"
              onClick={() => {
                sfx.click();
                setTabMode("player");
              }}
            >
              Tonton Video
            </button>
            <button
              className={`tab-btn ${tabMode === "slides" ? "is-selected" : ""}`}
              type="button"
              onClick={() => {
                sfx.click();
                setTabMode("slides");
              }}
            >
              Baca Materi Singkat
            </button>
          </div>
        </div>

        <div className="video-frame-card">
          {tabMode === "player" ? (
            <div className="video-player-stage">
              {ytId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${ytId}?rel=0`}
                  title={materi.heading}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <div className="video-cover">
                  <img
                    src="/assets/bg-stage.png"
                    alt=""
                    className="video-cover-bg"
                  />
                  <div className="video-cover-actors">
                    <img
                      src="/assets/bin-organik.png"
                      alt="Tong Organik"
                      className="cover-bin"
                    />
                    <img
                      src="/assets/mascot-rubo.png"
                      alt="Rubo A.I."
                      className="cover-mascot"
                    />
                    <img
                      src="/assets/bin-anorganik.png"
                      alt="Tong Anorganik"
                      className="cover-bin"
                    />
                  </div>
                  <div className="video-cover-banner">
                    <div>
                      <p>Tempat Video Pembelajaran YouTube</p>
                      <span>{materi.coverNote}</span>
                    </div>
                    <button
                      className="btn-game btn-secondary"
                      type="button"
                      onClick={() => {
                        sfx.click();
                        setTabMode("slides");
                      }}
                    >
                      Baca Materi
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="materi-slide-stage">
              <div className="materi-reader">
                <div className="materi-visual-col">
                  <img src={currentSlide.img} alt="" />
                </div>
                <div className="materi-text-col">
                  <span className="materi-step-indicator mono">
                    MATERI {slideIndex + 1} / {materi.slides.length}
                  </span>
                  <h2 className="materi-slide-title">{currentSlide.title}</h2>
                  <p className="materi-slide-body">{currentSlide.body}</p>
                  <div className="materi-highlight-box">
                    {currentSlide.highlight}
                  </div>
                  <div className="materi-nav-row">
                    <button
                      className="btn-game btn-secondary"
                      type="button"
                      disabled={slideIndex === 0}
                      onClick={() => {
                        if (slideIndex > 0) {
                          sfx.click();
                          setSlideIndex((prev) => prev - 1);
                        }
                      }}
                    >
                      Sebelumnya
                    </button>
                    <button
                      className="btn-game btn-secondary"
                      type="button"
                      disabled={slideIndex === materi.slides.length - 1}
                      onClick={() => {
                        if (slideIndex < materi.slides.length - 1) {
                          sfx.click();
                          setSlideIndex((prev) => prev + 1);
                        }
                      }}
                    >
                      Berikutnya
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="video-footer-bar">
          <button
            className="btn-game btn-primary"
            type="button"
            disabled={nextDisabled}
            onClick={onNext}
          >
            Lanjut
          </button>
        </div>
      </div>
    </section>
  );
}

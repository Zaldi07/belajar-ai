import { LEVELS_META } from "../data/learningData";
import { IconVideo, IconVolumeOff, IconVolumeOn } from "./Icons";

interface TopBarProps {
  currentLevel: number;
  doneLevels: Set<number>;
  soundOn: boolean;
  onGoHome: () => void;
  onSelectLevel: (level: number) => void;
  onFinishClick: () => void;
  onOpenYtModal: () => void;
  onToggleSound: () => void;
}

export function TopBar({
  currentLevel,
  doneLevels,
  soundOn,
  onGoHome,
  onSelectLevel,
  onFinishClick,
  onOpenYtModal,
  onToggleSound,
}: TopBarProps) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <a
          href="#beranda"
          className="brand-mark"
          title="Kembali ke Beranda"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
        >
          <span className="brand-box">BELAJAR</span>
          <span className="brand-ai">AI</span>
        </a>
      </div>

      <nav className="topbar-center" aria-label="Tahapan Belajar">
        <span className="course-name">AI Pemilah Sampah</span>
        <div className="level-pill" id="levelPill">
          {LEVELS_META.map((item) => {
            const isCurrent = item.level === currentLevel;
            const isDone = doneLevels.has(item.level);
            const isUnlocked =
              item.level === 1 ||
              doneLevels.has(item.level) ||
              doneLevels.has(item.level - 1);
            const classes = [
              "lvl-dot",
              item.level === 1 || item.level === 5 ? "is-diamond" : "is-circle",
              isCurrent ? "is-current" : "",
              isDone ? "is-done" : "",
              !isUnlocked ? "is-locked" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <button
                key={item.level}
                className={classes}
                type="button"
                disabled={!isUnlocked}
                title={
                  isUnlocked
                    ? item.title
                    : "Selesaikan tahap sebelumnya terlebih dahulu"
                }
                onClick={() => {
                  if (isUnlocked) onSelectLevel(item.level);
                }}
              >
                <span className="lvl-num">{item.level}</span>
              </button>
            );
          })}
        </div>
        <button className="finish-link" type="button" onClick={onFinishClick}>
          Selesai!
        </button>
      </nav>

      <div className="topbar-right">
        <button
          className="icon-btn"
          type="button"
          title="Atur Link Video YouTube"
          onClick={onOpenYtModal}
        >
          <IconVideo size={16} />
          <span>Video YT</span>
        </button>
        <button
          className="icon-btn"
          type="button"
          aria-pressed={soundOn}
          title={soundOn ? "Matikan Musik & Efek Suara" : "Hidupkan Musik & Efek Suara"}
          aria-label={soundOn ? "Matikan Musik & Efek Suara" : "Hidupkan Musik & Efek Suara"}
          onClick={onToggleSound}
        >
          {soundOn ? <IconVolumeOn size={16} /> : <IconVolumeOff size={16} />}
        </button>
      </div>
    </header>
  );
}

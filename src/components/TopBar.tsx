import { LEVELS_META } from "../data/learningData";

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
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="5" width="20" height="14" rx="4" />
            <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" />
          </svg>
          <span>Video YT</span>
        </button>
        <button
          className="icon-btn"
          type="button"
          aria-pressed={soundOn}
          title="Suara Efek"
          onClick={onToggleSound}
        >
          {soundOn ? (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          ) : (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
